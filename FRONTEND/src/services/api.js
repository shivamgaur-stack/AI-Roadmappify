// In production the backend serves this frontend, so the API is on the same origin.
// Set VITE_API_URL at build time only if the backend is hosted elsewhere.
export const API_URL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? 'http://localhost:3001/api' : '/api');
