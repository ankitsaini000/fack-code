"use client";
import { useEffect, useState } from 'react';
import { fetchRefunds, approveRefund, processRefundApi, Refund } from '../../../services/refundApi';

export default function RefundsPage() {
  const [items, setItems] = useState<Refund[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('');

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchRefunds(statusFilter ? { status: statusFilter } : {});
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

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Refunds</h1>
      <div className="mb-4 flex gap-3 items-center">
        <label className="text-sm text-gray-500">Filter status</label>
        <select className="border rounded px-2 py-1" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All</option>
          <option value="requested">Requested</option>
          <option value="approved">Approved</option>
          <option value="processed">Processed</option>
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
                <th className="p-2 border">Amount</th>
                <th className="p-2 border">Reason</th>
                <th className="p-2 border">Status</th>
                <th className="p-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((r) => (
                <tr key={r._id}>
                  <td className="p-2 border">{new Date(r.createdAt).toLocaleString()}</td>
                  <td className="p-2 border">{typeof r.order === 'string' ? r.order : r.order.orderID || (r.order as any)._id}</td>
                  <td className="p-2 border">{typeof r.payment === 'string' ? r.payment : r.payment.transactionId || (r.payment as any)._id}</td>
                  <td className="p-2 border">{r.amount.toFixed(2)}</td>
                  <td className="p-2 border">{r.reason}</td>
                  <td className="p-2 border">{r.status}</td>
                  <td className="p-2 border space-x-2">
                    {r.status === 'requested' && (
                      <button
                        className="px-3 py-1 text-sm bg-blue-600 text-white rounded"
                        onClick={async () => { await approveRefund(r._id); await load(); }}
                      >
                        Approve
                      </button>
                    )}
                    {r.status !== 'processed' && (
                      <button
                        className="px-3 py-1 text-sm bg-black text-white rounded"
                        onClick={async () => { const ref = prompt('Processor ref (optional)') || undefined; await processRefundApi(r._id, { processorRef: ref }); await load(); }}
                      >
                        Mark Processed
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



