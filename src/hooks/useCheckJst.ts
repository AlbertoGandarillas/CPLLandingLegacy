import { useMutation } from "@tanstack/react-query";

interface CheckJstResponse {
  isJST: boolean;
}

export function useCheckJst() {
  return useMutation<CheckJstResponse, Error, File>({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/check-jst', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to check JST');
      }

      return response.json();
    },
  });
} 