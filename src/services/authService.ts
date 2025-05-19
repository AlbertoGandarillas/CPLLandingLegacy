interface LoginResponse {
  token: string;
}

interface ApplicationLoginRequest {
  applicationIdentifier: string;
  apiKey: string;
}

export class AuthService {
  private static instance: AuthService;
  private token: string | null = null;
  private readonly baseUrl: string;

  private constructor() {
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'https://localhost:7037';
    // Use FORCE_HTTPS environment variable to control HTTPS enforcement
    this.baseUrl = process.env.NEXT_PUBLIC_FORCE_HTTPS === 'true'
      ? baseUrl.replace('http://', 'https://')
      : baseUrl;
    
    // Warn about HTTP usage when FORCE_HTTPS is true
    if (process.env.NEXT_PUBLIC_FORCE_HTTPS === 'true' && this.baseUrl.startsWith('http://')) {
      console.warn('Warning: Using HTTP but FORCE_HTTPS is enabled. This may cause issues.');
    }
  }

  public static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService();
    }
    return AuthService.instance;
  }

  public async login(): Promise<string> {
    try {
      const response = await fetch(`${this.baseUrl}/api/security/Auth/applicationLogin`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          applicationIdentifier: process.env.NEXT_PUBLIC_APPLICATION_IDENTIFIER || 'CplLanding',
          apiKey: process.env.NEXT_PUBLIC_API_KEY || 'Cw5w9P2C3n3cw6xC2Ca2'
        }),
      });

      if (!response.ok) {
        throw new Error('Authentication failed');
      }

      const data: LoginResponse = await response.json();
      this.token = data.token;
      return data.token;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  }

  public getToken(): string | null {
    return this.token;
  }

  public async fetchWithAuth(url: string, options: RequestInit = {}): Promise<Response> {
    if (!this.token) {
      await this.login();
    }

    const headers = {
      ...options.headers,
      'Authorization': `Bearer ${this.token}`,
    };

    return fetch(url, {
      ...options,
      headers,
    });
  }
} 