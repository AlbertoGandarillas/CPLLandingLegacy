import { NextRequest, NextResponse } from 'next/server';
import { ComputerVisionClient } from '@azure/cognitiveservices-computervision';
import { CognitiveServicesCredentials } from '@azure/ms-rest-azure-js';
import { Readable } from 'stream';
import crypto from 'crypto';

// JST patterns to look for
const JST_PATTERNS = [
  'JST Official Transcript Explanation',
  'JOINT  SERVICES TRANSCRIPT',
  'All JST transcripts are certified by the American Council on Education',
  'SUMMARY Not An Official Transcript',
  'NO COURSE INFORMATION FOUND FOR SSN',
  'This addendum is provided for your information and academic advisement only and may be incomplete',
  'THE APPROPRIATE OFFICIAL TRANSCRIPT MUST BE ORDERED FROM THE PARENT INSTITUTIONS'
];

// Define types for the operation result
interface ReadOperationResult {
  status: 'notStarted' | 'running' | 'failed' | 'succeeded';
  analyzeResult?: {
    readResults: Array<{
      lines: Array<{
        text: string;
      }>;
    }>;
  };
}

// Simple in-memory cache
const cache = new Map<string, { isJST: boolean; timestamp: number }>();
const CACHE_TTL = 1000 * 60 * 60; // 1 hour

// Function to generate cache key from file content
async function generateCacheKey(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const hash = crypto.createHash('md5').update(new Uint8Array(arrayBuffer)).digest('hex');
  return hash;
}

// Function to check cache
async function checkCache(file: File): Promise<{ isJST: boolean } | null> {
  const cacheKey = await generateCacheKey(file);
  const cached = cache.get(cacheKey);
  
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    console.log('Cache hit for file');
    return { isJST: cached.isJST };
  }
  
  return null;
}

// Function to update cache
async function updateCache(file: File, isJST: boolean): Promise<void> {
  const cacheKey = await generateCacheKey(file);
  cache.set(cacheKey, { isJST, timestamp: Date.now() });
}

export async function POST(request: NextRequest) {
  try {
    // Check if the request has the correct content type
    const contentType = request.headers.get('content-type') || '';
    if (!contentType.includes('multipart/form-data')) {
      console.error('Invalid content type:', contentType);
      return NextResponse.json(
        { error: 'Content-Type must be multipart/form-data' },
        { status: 400 }
      );
    }

    // Get the PDF file from the request
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      console.error('No file provided in the request');
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      );
    }

    // Check if the file is a PDF
    if (!file.type.includes('pdf')) {
      console.error('Invalid file type:', file.type);
      return NextResponse.json(
        { error: 'File must be a PDF' },
        { status: 400 }
      );
    }

    // Check cache first
    const cachedResult = await checkCache(file);
    if (cachedResult) {
      return NextResponse.json(cachedResult);
    }

    // Check if Azure Vision credentials are configured
    if (!process.env.AZURE_VISION_KEY || !process.env.AZURE_VISION_ENDPOINT) {
      console.error('Azure Vision credentials not configured');
      return NextResponse.json(
        { error: 'Azure Vision service not configured' },
        { status: 500 }
      );
    }

    // Initialize Azure Computer Vision client
    const credentials = new CognitiveServicesCredentials(process.env.AZURE_VISION_KEY);
    const client = new ComputerVisionClient(credentials, process.env.AZURE_VISION_ENDPOINT);

    // Convert File to Buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    console.log('Starting PDF text extraction...');

    // Read text from the PDF with optimized parameters
    const result = await client.readInStream(buffer, {
      language: 'en',
      modelVersion: 'latest'
    });
    
    const operation = result.operationLocation.split('/').pop()!;

    console.log('PDF text extraction started, waiting for completion...');

    // Wait for the operation to complete with optimized polling
    let operationResult: ReadOperationResult;
    let attempts = 0;
    const maxAttempts = 30; // Back to 30 seconds timeout
    const initialDelay = 1000; // Start with 1 second delay

    do {
      await new Promise(resolve => setTimeout(resolve, initialDelay));
      operationResult = await client.getReadResult(operation) as unknown as ReadOperationResult;
      attempts++;
      
      if (attempts >= maxAttempts) {
        console.error('PDF text extraction timed out');
        return NextResponse.json(
          { error: 'PDF text extraction timed out' },
          { status: 408 }
        );
      }
    } while (operationResult.status === 'running' || operationResult.status === 'notStarted');

    if (operationResult.status === 'failed') {
      console.error('PDF text extraction failed');
      return NextResponse.json(
        { error: 'Failed to extract text from PDF' },
        { status: 500 }
      );
    }

    console.log('PDF text extraction completed successfully');

    // Extract text from the result
    const text = operationResult.analyzeResult?.readResults
      ?.map(page => page.lines.map(line => line.text).join(' '))
      .join(' ') || '';

    // Check if any JST patterns are found
    const isJST = JST_PATTERNS.some(pattern => 
      text.toUpperCase().includes(pattern.toUpperCase())
    );

    // Update cache
    await updateCache(file, isJST);

    console.log('JST pattern check completed:', { isJST });

    return NextResponse.json({ isJST });
  } catch (error) {
    console.error('Error processing PDF:', error);
    return NextResponse.json(
      { error: 'Failed to process PDF', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
} 