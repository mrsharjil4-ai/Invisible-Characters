'use client';

import { useState } from 'react';
import { z } from 'zod';

export const insertContactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

export type InsertContact = z.infer<typeof insertContactSchema>;

export function useContactForm() {
  const [isPending, setIsPending] = useState(false);

  const mutate = async (
    data: InsertContact,
    options?: {
      onSuccess?: (response: any) => void;
      onError?: (error: Error) => void;
    }
  ) => {
    setIsPending(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        throw new Error(errJson.message || 'Failed to submit contact message');
      }

      const json = await res.json();
      options?.onSuccess?.(json);
    } catch (err: any) {
      options?.onError?.(err instanceof Error ? err : new Error(String(err)));
    } finally {
      setIsPending(false);
    }
  };

  return {
    mutate,
    isPending,
  };
}
