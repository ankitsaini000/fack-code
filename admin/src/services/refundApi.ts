export interface Refund {
  _id: string;
  order: { _id: string; orderID?: string } | string;
  payment: { _id: string; transactionId?: string } | string;
  initiatedBy: { _id: string; fullName?: string; email?: string } | string;
  amount: number;
  reason: string;
  status: 'requested' | 'approved' | 'processed' | 'failed';
  processedAt?: string;
  processorRef?: string;
  createdAt: string;
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL || process.env.NEXT_PUBLIC_BACKEND_URL || '';

export async function fetchRefunds(params: { status?: string } = {}) {
  const qs = new URLSearchParams(params as any).toString();
  const res = await fetch(`${API_BASE}/api/refunds${qs ? `?${qs}` : ''}`, { credentials: 'include' });
  if (!res.ok) throw new Error('Failed to fetch refunds');
  const json = await res.json();
  return json.data as Refund[];
}

export async function approveRefund(id: string) {
  const res = await fetch(`${API_BASE}/api/refunds/${id}/approve`, { method: 'PATCH', credentials: 'include' });
  if (!res.ok) throw new Error('Failed to approve refund');
}

export async function processRefundApi(id: string, body: { processorRef?: string; notes?: string }) {
  const res = await fetch(`${API_BASE}/api/refunds/${id}/process`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error('Failed to process refund');
}



