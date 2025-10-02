// Centralized URL configuration
// This file manages all URLs used throughout the application
// Change URLs here or use environment variables

// API Configuration
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';

// Frontend URL (for redirects, callbacks, etc.)
export const FRONTEND_URL = process.env.NEXT_PUBLIC_FRONTEND_URL || 'http://localhost:3000';

// Socket Configuration
export const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || API_BASE_URL.replace('/api', '');

// Social Media OAuth URLs
export const FACEBOOK_CALLBACK_URL = `${FRONTEND_URL}/auth/facebook/callback`;
export const GOOGLE_CALLBACK_URL = `${FRONTEND_URL}/auth/google/callback`;

// Payment Configuration
export const PAYMENT_SUCCESS_URL = `${FRONTEND_URL}/order-confirmation`;
export const PAYMENT_FAILURE_URL = `${FRONTEND_URL}/checkout?error=payment_failed`;

// Email Configuration
export const EMAIL_VERIFICATION_URL = `${FRONTEND_URL}/auth/verify-email`;
export const PASSWORD_RESET_URL = `${FRONTEND_URL}/auth/reset-password`;

// Profile URLs
export const CREATOR_PROFILE_URL = (username: string) => `${FRONTEND_URL}/creator/${username}`;
export const BRAND_PROFILE_URL = (username: string) => `${FRONTEND_URL}/brand/${username}`;

// Dashboard URLs
export const CREATOR_DASHBOARD_URL = `${FRONTEND_URL}/creator-dashboard`;
export const BRAND_DASHBOARD_URL = `${FRONTEND_URL}/brand-dashboard`;

// Utility function to get full API URL
export const getApiUrl = (endpoint: string) => {
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  return `${API_BASE_URL}${cleanEndpoint}`;
};

// Utility function to get full frontend URL
export const getFrontendUrl = (path: string) => {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${FRONTEND_URL}${cleanPath}`;
};

// Environment detection
export const isDevelopment = process.env.NODE_ENV === 'development';
export const isProduction = process.env.NODE_ENV === 'production';

// Log configuration (only in development)
if (isDevelopment) {
  console.log('🔧 Configuration loaded:');
  console.log('  API Base URL:', API_BASE_URL);
  console.log('  Frontend URL:', FRONTEND_URL);
  console.log('  Socket URL:', SOCKET_URL);
  console.log('  Environment:', process.env.NODE_ENV);
}
