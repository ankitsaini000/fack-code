export interface Settlement {
  _id: string;
  order: { _id: string; orderID?: string } | string;
  payment: { _id: string; transactionId?: string } | string;
  creator: { _id: string; fullName?: string; email?: string } | string;
  amountGross: number;
  platformFee: number;
  amountNet: number;
  currency: string;
  status: 'pending' | 'processing' | 'settled' | 'failed';
  settledAt?: string;
  settlementRef?: string;
  createdAt: string;
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL || process.env.NEXT_PUBLIC_BACKEND_URL || '';

export async function fetchSettlements(params: { status?: string; creatorId?: string } = {}) {
  const qs = new URLSearchParams(params as any).toString();
  const res = await fetch(`${API_BASE}/api/settlements${qs ? `?${qs}` : ''}`, { credentials: 'include' });
  if (!res.ok) throw new Error('Failed to fetch settlements');
  const json = await res.json();
  return json.data as Settlement[];
}

export async function updateSettlementStatus(id: string, body: { status: 'processing' | 'settled' | 'failed'; settlementRef?: string; notes?: string }) {
  const res = await fetch(`${API_BASE}/api/settlements/${id}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error('Failed to update settlement');
  const json = await res.json();
  return json.data as Settlement;
}



