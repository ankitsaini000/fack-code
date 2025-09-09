// Import centralized configuration
import { API_BASE_URL } from '../config/urls';

// Re-export for backward compatibility
export { API_BASE_URL };

export const getToken = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('token');
  }
  return null;
};