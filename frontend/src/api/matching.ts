import axios from 'axios';

export async function fetchBrandMatches(brandId: string, campaignId?: string) {
  try {
    // Normalize API base URL
const rawApiBase = (process.env.NEXT_PUBLIC_API_URL || '').trim();
const cleanedApiBase = rawApiBase.replace(/\/+$/, '');
const API_BASE = cleanedApiBase || 'https://rwew.onrender.com/api';

let url = `${API_BASE}/match/brand/${brandId}`;
    if (campaignId) url += `?campaignId=${campaignId}`;
    const response = await axios.get(url);
    return response.data.matches || [];
  } catch (error) {
    console.error('Error fetching brand matches:', error);
    return []; // Return empty array instead of throwing error
  }
}