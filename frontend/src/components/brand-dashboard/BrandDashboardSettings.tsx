"use client";

import { useState, useEffect } from "react";
import { Plus, Edit2, Trash2 } from "lucide-react";
import { useModal } from "../../context/ModalContext";

export default function BrandDashboardSettings() {
  const { setIsBankAccountModalOpen } = useModal();
  const [bankAccounts, setBankAccounts] = useState<any[]>([]);
  const [bankLoading, setBankLoading] = useState(false);
  const [bankError, setBankError] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [addForm, setAddForm] = useState<any>({
    accountHolderName: "",
    bankName: "",
    accountNumber: "",
    ifscOrSwift: "",
    branch: "",
    accountType: "Savings",
  });
  const [addLoading, setAddLoading] = useState(false);
  const [addError, setAddError] = useState<string | null>(null);

  // Edit modal state
  const [showEditForm, setShowEditForm] = useState(false);
  const [editForm, setEditForm] = useState<any>(null);
  const [editLoading, setEditLoading] = useState(false);
  const [editError, setEditError] = useState<string | null>(null);

  // Delete modal state
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteAccountId, setDeleteAccountId] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchBankAccounts() {
      setBankLoading(true);
      setBankError(null);
      try {
        const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
        const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
        const res = await fetch(`${API_BASE_URL}/creator-bank-accounts`, {
          headers: {
            'Content-Type': 'application/json',
            ...(token ? { 'Authorization': `Bearer ${token}` } : {})
          }
        });
        if (!res.ok) throw new Error('Failed to fetch bank accounts');
        const data = await res.json();
        setBankAccounts(data.data || []);
      } catch (err: any) {
        setBankError(err.message || 'Error fetching bank accounts');
      }
      setBankLoading(false);
    }
    fetchBankAccounts();
  }, []);

  // Handle modal state for bottom bar hiding
  useEffect(() => {
    const isAnyModalOpen = showAddForm || showEditForm || showDeleteConfirm;
    setIsBankAccountModalOpen(isAnyModalOpen);
  }, [showAddForm, showEditForm, showDeleteConfirm, setIsBankAccountModalOpen]);

  const handleAddBankAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddLoading(true);
    setAddError(null);
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
      const res = await fetch(`${API_BASE_URL}/creator-bank-accounts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        },
        body: JSON.stringify(addForm)
      });
      if (!res.ok) throw new Error('Failed to add bank account');
      const data = await res.json();
      setBankAccounts((prev) => [...prev, data.data]);
      setShowAddForm(false);
      setAddForm({
        accountHolderName: "",
        bankName: "",
        accountNumber: "",
        ifscOrSwift: "",
        branch: "",
        accountType: "Savings",
      });
    } catch (err: any) {
      setAddError(err.message || 'Error adding bank account');
    }
    setAddLoading(false);
  };

  // Edit handlers
  const openEditModal = (acc: any) => {
    setEditForm({ ...acc });
    setShowEditForm(true);
    setEditError(null);
  };
  const handleEditBankAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    setEditLoading(true);
    setEditError(null);
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
      const res = await fetch(`${API_BASE_URL}/creator-bank-accounts/${editForm._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        },
        body: JSON.stringify(editForm)
      });
      if (!res.ok) throw new Error('Failed to update bank account');
      const data = await res.json();
      setBankAccounts((prev) => prev.map((b) => (b._id === editForm._id ? data.data : b)));
      setShowEditForm(false);
      setEditForm(null);
    } catch (err: any) {
      setEditError(err.message || 'Error updating bank account');
    }
    setEditLoading(false);
  };

  // Delete handlers
  const openDeleteConfirm = (accId: string) => {
    setDeleteAccountId(accId);
    setShowDeleteConfirm(true);
    setDeleteError(null);
  };
  const handleDeleteBankAccount = async () => {
    if (!deleteAccountId) return;
    setDeleteLoading(true);
    setDeleteError(null);
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
      const res = await fetch(`${API_BASE_URL}/creator-bank-accounts/${deleteAccountId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        }
      });
      if (!res.ok) throw new Error('Failed to delete bank account');
      setBankAccounts((prev) => prev.filter((b) => b._id !== deleteAccountId));
      setShowDeleteConfirm(false);
      setDeleteAccountId(null);
    } catch (err: any) {
      setDeleteError(err.message || 'Error deleting bank account');
    }
    setDeleteLoading(false);
  };

  return (
    <div className="max-w-2xl bg-white p-4 sm:p-6 md:p-8 rounded-2xl shadow-sm mt-4 sm:mt-8 mx-auto mb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 sm:mb-8 gap-3 sm:gap-0">
        <h2 className="text-xl sm:text-2xl font-bold">Bank Accounts</h2>
        <button
          className="flex items-center justify-center gap-1 sm:gap-2 bg-purple-600 hover:bg-purple-700 text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-sm sm:text-base font-medium shadow transition"
          onClick={() => setShowAddForm(true)}
        >
          <Plus className="w-4 h-4 sm:w-5 sm:h-5" /> Add Bank Account
        </button>
      </div>
      {bankLoading ? (
        <div className="text-gray-500 py-8">Loading bank accounts...</div>
      ) : bankError ? (
        <div className="text-red-500 py-8">{bankError}</div>
      ) : bankAccounts.length === 0 ? (
        <div className="flex flex-col items-center py-10 sm:py-16 text-gray-400">
          <svg className="w-[60px] h-[60px] sm:w-[80px] sm:h-[80px]" fill="none" viewBox="0 0 24 24"><rect width="24" height="24" rx="12" fill="#F3F4F6"/><path d="M7 10V8a5 5 0 0 1 10 0v2" stroke="#A78BFA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><rect x="3" y="10" width="18" height="10" rx="2" stroke="#A78BFA" strokeWidth="1.5"/><path d="M7 15h.01M12 15h.01M17 15h.01" stroke="#A78BFA" strokeWidth="1.5" strokeLinecap="round"/></svg>
          <div className="mt-3 sm:mt-4 text-base sm:text-lg text-center">No bank accounts added yet.</div>
          <div className="text-xs sm:text-sm text-gray-500 text-center">Add your first bank account to receive payments.</div>
        </div>
      ) : (
        <div className="grid gap-4 sm:gap-6">
          {bankAccounts.map((acc, idx) => (
            <div key={acc._id || idx} className="bg-gray-50 p-4 sm:p-6 rounded-xl border flex flex-col md:flex-row md:items-center md:justify-between shadow-sm">
              <div className="space-y-0.5 sm:space-y-1 text-sm sm:text-base">
                <div><span className="font-semibold text-gray-700">Account Holder:</span> <span className="text-gray-900">{acc.accountHolderName}</span></div>
                <div><span className="font-semibold text-gray-700">Bank:</span> <span className="text-gray-900">{acc.bankName}</span></div>
                <div><span className="font-semibold text-gray-700">Account Number:</span> <span className="text-gray-900">****{acc.accountNumber?.slice(-4)}</span></div>
                <div><span className="font-semibold text-gray-700">IFSC/SWIFT:</span> <span className="text-gray-900">{acc.ifscOrSwift}</span></div>
                <div><span className="font-semibold text-gray-700">Branch:</span> <span className="text-gray-900">{acc.branch}</span></div>
                <div><span className="font-semibold text-gray-700">Type:</span> <span className="text-gray-900">{acc.accountType}</span></div>
              </div>
              <div className="flex gap-2 sm:gap-3 mt-3 sm:mt-4 md:mt-0 md:ml-6">
                <button className="p-1.5 sm:p-2 rounded hover:bg-purple-100 text-purple-600" title="Edit" onClick={() => openEditModal(acc)}><Edit2 className="w-4 h-4 sm:w-5 sm:h-5" /></button>
                <button className="p-1.5 sm:p-2 rounded hover:bg-red-100 text-red-500" title="Delete" onClick={() => openDeleteConfirm(acc._id)}><Trash2 className="w-4 h-4 sm:w-5 sm:h-5" /></button>
              </div>
            </div>
          ))}
        </div>
      )}
      {/* Add Bank Account Modal */}
      {showAddForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4" style={{ width: '100vw', height: '100vh', minWidth: '100vw', minHeight: '100vh', boxSizing: 'border-box' }}>
          <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 md:p-8 w-full max-w-md relative">
            <button
              className="absolute top-3 sm:top-4 right-3 sm:right-4 text-gray-400 hover:text-gray-600 text-xl sm:text-2xl"
              onClick={() => setShowAddForm(false)}
              aria-label="Close"
            >
              &times;
            </button>
            <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">Add Bank Account</h3>
            <form onSubmit={handleAddBankAccount} className="space-y-2 sm:space-y-3">
              <input
                className="border rounded px-2 sm:px-3 py-1.5 sm:py-2 w-full text-sm sm:text-base"
                value={addForm.accountHolderName}
                onChange={e => setAddForm({ ...addForm, accountHolderName: e.target.value })}
                placeholder="Account Holder Name"
                required
              />
              <input
                className="border rounded px-2 sm:px-3 py-1.5 sm:py-2 w-full text-sm sm:text-base"
                value={addForm.bankName}
                onChange={e => setAddForm({ ...addForm, bankName: e.target.value })}
                placeholder="Bank Name"
                required
              />
              <input
                className="border rounded px-2 sm:px-3 py-1.5 sm:py-2 w-full text-sm sm:text-base"
                value={addForm.accountNumber}
                onChange={e => setAddForm({ ...addForm, accountNumber: e.target.value })}
                placeholder="Account Number"
                required
              />
              <input
                className="border rounded px-2 sm:px-3 py-1.5 sm:py-2 w-full text-sm sm:text-base"
                value={addForm.ifscOrSwift}
                onChange={e => setAddForm({ ...addForm, ifscOrSwift: e.target.value })}
                placeholder="IFSC/SWIFT"
                required
              />
              <input
                className="border rounded px-2 sm:px-3 py-1.5 sm:py-2 w-full text-sm sm:text-base"
                value={addForm.branch}
                onChange={e => setAddForm({ ...addForm, branch: e.target.value })}
                placeholder="Branch"
                required
              />
              <select
                className="border rounded px-2 sm:px-3 py-1.5 sm:py-2 w-full text-sm sm:text-base"
                value={addForm.accountType}
                onChange={e => setAddForm({ ...addForm, accountType: e.target.value })}
              >
                <option value="Savings">Savings</option>
                <option value="Current">Current</option>
                <option value="Other">Other</option>
              </select>
              {addError && <div className="text-red-500 text-xs">{addError}</div>}
              <button type="submit" className="w-full bg-purple-600 text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-sm sm:text-base font-medium hover:bg-purple-700 transition" disabled={addLoading}>
                {addLoading ? 'Adding...' : 'Add Account'}
              </button>
            </form>
          </div>
        </div>
      )}
      {/* Edit Bank Account Modal */}
      {showEditForm && editForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4" style={{ width: '100vw', height: '100vh', minWidth: '100vw', minHeight: '100vh', boxSizing: 'border-box' }}>
          <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 md:p-8 w-full max-w-md relative">
            <button
              className="absolute top-3 sm:top-4 right-3 sm:right-4 text-gray-400 hover:text-gray-600 text-xl sm:text-2xl"
              onClick={() => setShowEditForm(false)}
              aria-label="Close"
            >
              &times;
            </button>
            <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">Edit Bank Account</h3>
            <form onSubmit={handleEditBankAccount} className="space-y-2 sm:space-y-3">
              <input
                className="border rounded px-2 sm:px-3 py-1.5 sm:py-2 w-full text-sm sm:text-base"
                value={editForm.accountHolderName}
                onChange={e => setEditForm({ ...editForm, accountHolderName: e.target.value })}
                placeholder="Account Holder Name"
                required
              />
              <input
                className="border rounded px-2 sm:px-3 py-1.5 sm:py-2 w-full text-sm sm:text-base"
                value={editForm.bankName}
                onChange={e => setEditForm({ ...editForm, bankName: e.target.value })}
                placeholder="Bank Name"
                required
              />
              <input
                className="border rounded px-2 sm:px-3 py-1.5 sm:py-2 w-full text-sm sm:text-base"
                value={editForm.accountNumber}
                onChange={e => setEditForm({ ...editForm, accountNumber: e.target.value })}
                placeholder="Account Number"
                required
              />
              <input
                className="border rounded px-2 sm:px-3 py-1.5 sm:py-2 w-full text-sm sm:text-base"
                value={editForm.ifscOrSwift}
                onChange={e => setEditForm({ ...editForm, ifscOrSwift: e.target.value })}
                placeholder="IFSC/SWIFT"
                required
              />
              <input
                className="border rounded px-2 sm:px-3 py-1.5 sm:py-2 w-full text-sm sm:text-base"
                value={editForm.branch}
                onChange={e => setEditForm({ ...editForm, branch: e.target.value })}
                placeholder="Branch"
                required
              />
              <select
                className="border rounded px-2 sm:px-3 py-1.5 sm:py-2 w-full text-sm sm:text-base"
                value={editForm.accountType}
                onChange={e => setEditForm({ ...editForm, accountType: e.target.value })}
              >
                <option value="Savings">Savings</option>
                <option value="Current">Current</option>
                <option value="Other">Other</option>
              </select>
              {editError && <div className="text-red-500 text-xs">{editError}</div>}
              <button type="submit" className="w-full bg-purple-600 text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-sm sm:text-base font-medium hover:bg-purple-700 transition" disabled={editLoading}>
                {editLoading ? 'Saving...' : 'Save Changes'}
              </button>
            </form>
          </div>
        </div>
      )}
      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4" style={{ width: '100vw', height: '100vh', minWidth: '100vw', minHeight: '100vh', boxSizing: 'border-box' }}>
          <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 md:p-8 w-full max-w-md relative">
            <button
              className="absolute top-3 sm:top-4 right-3 sm:right-4 text-gray-400 hover:text-gray-600 text-xl sm:text-2xl"
              onClick={() => setShowDeleteConfirm(false)}
              aria-label="Close"
            >
              &times;
            </button>
            <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-4">Delete Bank Account</h3>
            <p className="mb-4 sm:mb-6 text-sm sm:text-base">Are you sure you want to delete this bank account? This action cannot be undone.</p>
            {deleteError && <div className="text-red-500 text-xs mb-2">{deleteError}</div>}
            <div className="flex gap-2 sm:gap-3">
              <button
                className="bg-red-600 text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-sm sm:text-base font-medium hover:bg-red-700 transition w-full"
                onClick={handleDeleteBankAccount}
                disabled={deleteLoading}
              >
                {deleteLoading ? 'Deleting...' : 'Delete'}
              </button>
              <button
                className="bg-gray-200 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-sm sm:text-base font-medium w-full"
                onClick={() => setShowDeleteConfirm(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}