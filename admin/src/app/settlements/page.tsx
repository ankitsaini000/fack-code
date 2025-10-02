"use client";
import { useEffect, useState } from 'react';
import { fetchSettlements, updateSettlementStatus, Settlement } from '../../services/settlementApi';

export default function SettlementsPage() {
  const [items, setItems] = useState<Settlement[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('');

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchSettlements(statusFilter ? { status: statusFilter } : {});
      setItems(data);
    } catch (e: any) {
      setError(e.message || 'Failed to load');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter]);

  async function handleMarkSettled(id: string) {
    const settlementRef = prompt('Enter settlement reference (optional)') || undefined;
    try {
      await updateSettlementStatus(id, { status: 'settled', settlementRef });
      await load();
    } catch (e: any) {
      alert(e.message || 'Failed to update');
    }
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Settlement Info</h1>
      <div className="mb-4 flex gap-3 items-center">
        <label className="text-sm text-gray-500">Filter status</label>
        <select className="border rounded px-2 py-1" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All</option>
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="settled">Settled</option>
          <option value="failed">Failed</option>
        </select>
      </div>
      {loading ? (
        <div>Loading...</div>
      ) : error ? (
        <div className="text-red-600">{error}</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border text-sm">
            <thead>
              <tr className="bg-gray-50">
                <th className="p-2 border">Created</th>
                <th className="p-2 border">Order</th>
                <th className="p-2 border">Payment</th>
                <th className="p-2 border">Creator</th>
                <th className="p-2 border">Gross</th>
                <th className="p-2 border">Fee</th>
                <th className="p-2 border">Net</th>
                <th className="p-2 border">Status</th>
                <th className="p-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((s) => (
                <tr key={s._id}>
                  <td className="p-2 border">{new Date(s.createdAt).toLocaleString()}</td>
                  <td className="p-2 border">{typeof s.order === 'string' ? s.order : s.order.orderID || (s.order as any)._id}</td>
                  <td className="p-2 border">{typeof s.payment === 'string' ? s.payment : s.payment.transactionId || (s.payment as any)._id}</td>
                  <td className="p-2 border">{typeof s.creator === 'string' ? s.creator : s.creator.fullName || s.creator.email || (s.creator as any)._id}</td>
                  <td className="p-2 border">{s.currency} {s.amountGross.toFixed(2)}</td>
                  <td className="p-2 border">{s.currency} {s.platformFee.toFixed(2)}</td>
                  <td className="p-2 border font-medium">{s.currency} {s.amountNet.toFixed(2)}</td>
                  <td className="p-2 border">{s.status}</td>
                  <td className="p-2 border">
                    {s.status !== 'settled' && (
                      <button className="px-3 py-1 text-sm bg-black text-white rounded" onClick={() => handleMarkSettled(s._id)}>
                        Mark Settled
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}



