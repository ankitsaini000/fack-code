// Normalize API base to ensure it includes /api
// - If NEXT_PUBLIC_API_URL is provided, use it as is
// - If not provided, default to the local backend URL with /api
const rawApiBase = (process.env.NEXT_PUBLIC_API_URL || '').trim();
const cleanedApiBase = rawApiBase.replace(/\/+$/, '');
export const API_BASE_URL = cleanedApiBase || 'http://localhost:5001/api';