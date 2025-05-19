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
      console.log('Attempting login through proxy...'); // Debug log
      
      const response = await fetch('/api/auth/proxy', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({}), // Empty body since credentials are handled by the proxy
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('Login failed:', response.status, errorData);
        throw new Error(`Authentication failed: ${response.statusText} ${JSON.stringify(errorData)}`);
      }

      const data: LoginResponse = await response.json();
      if (!data.token) {
        throw new Error('No token received in response');
      }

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
      'Accept': 'application/json',
    };

    return fetch(url, {
      ...options,
      headers,
    });
  }
} 