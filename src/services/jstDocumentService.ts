import { AuthService } from './authService';

interface CheckJstResult {
  validPdfFormat: boolean;
  readablePDF: boolean;
  multipleVeterans: boolean;
  errorMessage: string | null;
}

interface RedactJstResult {
  redactable: boolean;
  errorMessage: string | null;
  redactedJST: string | null;
}

interface ProcessJstResult {
  validPdfFormat: boolean;
  readablePDF: boolean;
  multipleVeterans: boolean;
  veteransWithImages: string[];
  veteransWithMultipleJSTs: string[];
  veteransWithErrors: string[];
  veteransWithNotices: string[];
  veteransWithUnreadablePDF: string[];
  veteransWithSetToNA: string[];
}

export const jstDocumentService = {
  async checkValidJst(file: File): Promise<CheckJstResult> {
    console.log('Checking JST validity for file:', file.name);
    const authService = AuthService.getInstance();
    try {
      const response = await authService.fetchWithAuth(
        `${process.env.NEXT_PUBLIC_API_URL}/api/documents/Documents/checkValidJst`,
        {
          method: 'POST',
          body: file,
          headers: {
            'Content-Type': 'application/pdf',
          },
        }
      );

      if (!response.ok) {
        console.error('JST validity check failed:', response.status, response.statusText);
        throw new Error('Failed to check JST validity');
      }

      const result = await response.json();
      console.log('JST validity check result:', {
        filename: file.name,
        validPdfFormat: result.validPdfFormat,
        readablePDF: result.readablePDF,
        multipleVeterans: result.multipleVeterans,
        errorMessage: result.errorMessage
      });
      return result;
    } catch (error) {
      console.error('Error in checkValidJst:', error);
      throw error;
    }
  },

  async redactJstPii(file: File): Promise<RedactJstResult> {
    console.log('Redacting PII from JST file:', file.name);
    const authService = AuthService.getInstance();
    try {
      const response = await authService.fetchWithAuth(
        `${process.env.NEXT_PUBLIC_API_URL}/api/documents/Documents/redactJstPii`,
        {
          method: 'POST',
          body: file,
          headers: {
            'Content-Type': 'application/pdf',
          },
        }
      );

      if (!response.ok) {
        console.error('JST redaction failed:', response.status, response.statusText);
        throw new Error('Failed to redact JST');
      }

      const result = await response.json();
      console.log('JST redaction result:', {
        filename: file.name,
        redactable: result.redactable,
        hasRedactedJST: !!result.redactedJST,
        errorMessage: result.errorMessage
      });
      return result;
    } catch (error) {
      console.error('Error in redactJstPii:', error);
      throw error;
    }
  },

  async parseAndRedactJst(file: File): Promise<ProcessJstResult> {
    console.log('Processing and redacting JST file:', file.name);
    const authService = AuthService.getInstance();
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await authService.fetchWithAuth(
        `${process.env.NEXT_PUBLIC_API_URL}/api/documents/Documents/parseAndRedactJst`,
        {
          method: 'POST',
          body: formData,
        }
      );

      if (!response.ok) {
        console.error('JST processing failed:', response.status, response.statusText);
        throw new Error('Failed to process JST');
      }

      const result = await response.json();
      console.log('JST processing result:', {
        filename: file.name,
        validPdfFormat: result.validPdfFormat,
        readablePDF: result.readablePDF,
        multipleVeterans: result.multipleVeterans,
        veteransWithImages: result.veteransWithImages?.length || 0,
        veteransWithMultipleJSTs: result.veteransWithMultipleJSTs?.length || 0,
        veteransWithErrors: result.veteransWithErrors?.length || 0,
        veteransWithNotices: result.veteransWithNotices?.length || 0,
        veteransWithUnreadablePDF: result.veteransWithUnreadablePDF?.length || 0,
        veteransWithSetToNA: result.veteransWithSetToNA?.length || 0
      });
      return result;
    } catch (error) {
      console.error('Error in parseAndRedactJst:', error);
      throw error;
    }
  }
}; 