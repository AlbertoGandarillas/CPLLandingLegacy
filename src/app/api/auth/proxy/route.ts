import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'https://localhost:7037';
    
    // Ensure we're using the correct URL format
    const apiUrl = baseUrl.replace(/\/$/, '') + '/api/security/Auth/applicationLogin';
    
    console.log('Proxying request to:', apiUrl); // Debug log
    
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        applicationIdentifier: process.env.NEXT_PUBLIC_APPLICATION_IDENTIFIER || 'CplLanding',
        apiKey: process.env.NEXT_PUBLIC_API_KEY || 'Cw5w9P2C3n3cw6xC2Ca2'
      }),
    });

    if (!response.ok) {
      console.error('Proxy error response:', response.status, response.statusText);
      return NextResponse.json(
        { error: `Backend request failed: ${response.statusText}` },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Proxy error:', error);
    return NextResponse.json(
      { error: 'Failed to proxy request', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
} 