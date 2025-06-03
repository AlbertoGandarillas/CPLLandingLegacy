'use client';

import { useState } from 'react';
import { AuthService } from '@/services/authService';
import { Button } from '@/components/ui/button';

export function AuthTest() {
  const [token, setToken] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async () => {
    try {
      const authService = AuthService.getInstance();
      const newToken = await authService.login();
      setToken(newToken);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setToken(null);
    }
  };

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-xl font-bold">Authentication Test</h2>
      
      <Button onClick={handleLogin}>
        Test Authentication
      </Button>

      {token && (
        <div className="mt-4">
          <h3 className="font-semibold">JWT Token:</h3>
          <pre className="bg-gray-100 p-4 rounded mt-2 overflow-x-auto">
            {token}
          </pre>
        </div>
      )}

      {error && (
        <div className="mt-4 text-red-500">
          Error: {error}
        </div>
      )}
    </div>
  );
} 