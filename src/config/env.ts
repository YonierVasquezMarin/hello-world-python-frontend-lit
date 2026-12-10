function readApiBaseUrl(): string {
  const value = import.meta.env.VITE_API_BASE_URL;

  if (value === undefined) {
    throw new Error(
      'Missing VITE_API_BASE_URL. Define it in .env.development, .env.production, or .env.development.local.',
    );
  }

  // Empty string is allowed in development to use the Vite proxy (relative /api URLs).
  return value.replace(/\/$/, '');
}

export const env = {
  apiBaseUrl: readApiBaseUrl(),
} as const;
