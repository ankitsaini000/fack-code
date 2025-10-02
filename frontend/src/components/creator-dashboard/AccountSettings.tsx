import React, { useState, useEffect } from 'react';
import { CreditCard, User, Bell, Shield, CheckCircle, Plus, Trash2, Pencil, Loader2, RefreshCw } from 'lucide-react';

import VerificationHistory from './VerificationHistory';
import { toast } from 'react-hot-toast';
import { useModal } from '../../context/ModalContext';

interface BankAccount {
  _id?: string;
  id?: number;
  accountHolderName: string;
  bankName: string;
  accountNumber: string;
  ifscOrSwift: string;
  branch: string;
  accountType: string;
  isDefault: boolean;
}

interface AccountSettingsProps {
  bankAccounts: BankAccount[];
  onAddBankAccount: (accountData: {
    accountHolderName: string;
    bankName: string;
    accountNumber: string;
    ifscOrSwift: string;
    branch: string;
    accountType: string;
    document: File | null;
    isDefault: boolean;
  }) => void;
  onDeleteBankAccount: (id: string) => void;
  onEditBankAccount: (account: BankAccount) => void;
}

const AccountSettings: React.FC<AccountSettingsProps> = ({ bankAccounts, onAddBankAccount, onDeleteBankAccount, onEditBankAccount }) => {
  const { setIsBankAccountModalOpen } = useModal();
  const [activeTab, setActiveTab] = useState<'payment' | 'profile' | 'notifications' | 'security' | 'verifications'>('payment');
  const [showAddAccount, setShowAddAccount] = useState(false);
  const [accountData, setAccountData] = useState({
    accountHolderName: '',
    bankName: '',
    accountNumber: '',
    ifscOrSwift: '',
    branch: '',
    accountType: '',
    document: null as File | null,
    isDefault: false
  });

  const [editingAccount, setEditingAccount] = useState<BankAccount | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteAccountId, setDeleteAccountId] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);

  // Handle body scroll locking and footer hiding when modal is open
  useEffect(() => {
    if (editingAccount) {
      // Update global modal state
      setIsBankAccountModalOpen(true);
      
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden';
      document.body.classList.add('edit-modal-open');
      
      // Hide footer when modal is open
      const footerSelectors = ['footer', '[class*="footer"]', '[class*="Footer"]'];
      footerSelectors.forEach(selector => {
        const footer = document.querySelector(selector);
        if (footer) {
          (footer as HTMLElement).style.display = 'none';
        }
      });
    } else {
      // Update global modal state
      setIsBankAccountModalOpen(false);
      
      // Restore body scroll when modal is closed
      document.body.style.overflow = '';
      document.body.classList.remove('edit-modal-open');
      
      // Show footer when modal is closed
      const footerSelectors = ['footer', '[class*="footer"]', '[class*="Footer"]'];
      footerSelectors.forEach(selector => {
        const footer = document.querySelector(selector);
        if (footer) {
          (footer as HTMLElement).style.display = '';
        }
      });
    }

    // Cleanup on unmount
    return () => {
      setIsBankAccountModalOpen(false);
      document.body.style.overflow = '';
      document.body.classList.remove('edit-modal-open');
      const footerSelectors = ['footer', '[class*="footer"]', '[class*="Footer"]'];
      footerSelectors.forEach(selector => {
        const footer = document.querySelector(selector);
        if (footer) {
          (footer as HTMLElement).style.display = '';
        }
      });
    };
  }, [editingAccount, setIsBankAccountModalOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsVerifying(true);
    
    try {
      // Directly add the bank account without payment verification
      onAddBankAccount({
          accountHolderName: accountData.accountHolderName,
          bankName: accountData.bankName,
          accountNumber: accountData.accountNumber,
          ifscOrSwift: accountData.ifscOrSwift,
          branch: accountData.branch,
          accountType: accountData.accountType,
          document: accountData.document,
          isDefault: accountData.isDefault
        });
        
        // Reset form
        setAccountData({
          accountHolderName: '',
          bankName: '',
          accountNumber: '',
          ifscOrSwift: '',
          branch: '',
          accountType: '',
          document: null,
          isDefault: false
        });
        setShowAddAccount(false);
        
        // Show success message
      toast.success('Bank account added successfully!');
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 
                           typeof error === 'string' ? error : 'Unknown error occurred';
      toast.error('Failed to add bank account: ' + errorMessage);
    } finally {
      setIsVerifying(false);
    }
  };



  return (
    <>
      {/* Custom styles for modal */}
      <style jsx>{`
        .edit-modal-overlay {
          position: fixed !important;
          top: 0 !important;
          left: 0 !important;
          right: 0 !important;
          bottom: 0 !important;
          width: 100vw !important;
          height: 100vh !important;
          min-width: 100vw !important;
          min-height: 100vh !important;
          z-index: 9999 !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          background-color: rgba(0, 0, 0, 0.5) !important;
          backdrop-filter: blur(4px) !important;
          overflow: hidden !important;
          margin: 0 !important;
          padding: 1rem !important;
          box-sizing: border-box !important;
        }
        
        .edit-modal-content {
          background: white !important;
          border-radius: 0.75rem !important;
          box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04) !important;
          width: 100% !important;
          max-width: 28rem !important;
          max-height: 80vh !important;
          overflow-y: auto !important;
          margin: 0 !important;
          position: relative !important;
          transform: translateZ(0) !important;
        }
        
        @media (min-width: 640px) {
          .edit-modal-content {
            max-width: 32rem !important;
          }
        }
        
        @media (min-width: 1024px) {
          .edit-modal-content {
            max-width: 36rem !important;
          }
        }
        
        /* Hide footer when edit modal is open */
        body.edit-modal-open footer,
        body.edit-modal-open [class*="footer"],
        body.edit-modal-open [class*="Footer"] {
          display: none !important;
        }
        
        /* Ensure modal overlay covers entire viewport */
        .edit-modal-overlay * {
          box-sizing: border-box !important;
        }
        
        /* Prevent any content from showing through */
        .edit-modal-overlay::before {
          content: '' !important;
          position: absolute !important;
          top: 0 !important;
          left: 0 !important;
          right: 0 !important;
          bottom: 0 !important;
          width: 100% !important;
          height: 100% !important;
          background-color: rgba(0, 0, 0, 0.5) !important;
          z-index: -1 !important;
        }
        
        /* Ensure perfect centering on all devices */
        @media (max-width: 640px) {
          .edit-modal-overlay {
            padding: 0.5rem !important;
          }
          .edit-modal-content {
            max-width: calc(100vw - 1rem) !important;
            max-height: calc(100vh - 1rem) !important;
          }
        }
        
        @media (min-width: 641px) and (max-width: 1024px) {
          .edit-modal-overlay {
            padding: 1rem !important;
          }
          .edit-modal-content {
            max-width: calc(100vw - 2rem) !important;
            max-height: calc(100vh - 2rem) !important;
          }
        }
        
        /* Desktop view - shift modal slightly to the left */
        @media (min-width: 1025px) {
          .edit-modal-overlay {
            justify-content: flex-start !important;
            padding-left: 8rem !important;
            padding-right: 2rem !important;
            padding-top: 2rem !important;
            padding-bottom: 2rem !important;
          }
          .edit-modal-content {
            max-width: 32rem !important;
            max-height: calc(100vh - 4rem) !important;
            margin-left: 0 !important;
            margin-right: auto !important;
          }
        }
      `}</style>
      
      <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden h-full">
      <div className="p-4 sm:p-6 md:p-8 h-full">
        <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-4 sm:mb-6">Account Settings</h3>
        

        
        <div className="flex flex-row border-b border-gray-200 mb-4 sm:mb-6 overflow-x-auto scrollbar-hide">
          <button
            onClick={() => setActiveTab('payment')}
            className={`flex-shrink-0 px-2 sm:px-3 lg:px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap ${
              activeTab === 'payment'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <CreditCard className="w-3 h-3 sm:w-4 sm:h-4 inline-block mr-1 sm:mr-2" />
            Payment Methods
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex-shrink-0 px-2 sm:px-3 lg:px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap ${
              activeTab === 'profile'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <User className="w-3 h-3 sm:w-4 sm:h-4 inline-block mr-1 sm:mr-2" />
            Profile
          </button>
          <button
            onClick={() => setActiveTab('notifications')}
            className={`flex-shrink-0 px-2 sm:px-3 lg:px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap ${
              activeTab === 'notifications'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Bell className="w-3 h-3 sm:w-4 sm:h-4 inline-block mr-1 sm:mr-2" />
            Notifications
          </button>
          <button
            onClick={() => setActiveTab('security')}
            className={`flex-shrink-0 px-2 sm:px-3 lg:px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap ${
              activeTab === 'security'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Shield className="w-3 h-3 sm:w-4 sm:h-4 inline-block mr-1 sm:mr-2" />
            Security
          </button>
          <button
            onClick={() => setActiveTab('verifications')}
            className={`flex-shrink-0 px-2 sm:px-3 lg:px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap ${
              activeTab === 'verifications'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 inline-block mr-1 sm:mr-2" />
            Verifications
          </button>
        </div>
        
        {activeTab === 'payment' && (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3 sm:mb-4">
              <h4 className="text-sm sm:text-base font-medium text-gray-900">Bank Accounts</h4>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowAddAccount(!showAddAccount)}
                  className="inline-flex items-center text-xs sm:text-sm font-medium text-blue-600 hover:text-blue-800"
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Add Account
                </button>
              </div>
            </div>
            
            {showAddAccount && (
              <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                <h5 className="text-sm font-medium text-gray-900 mb-3">Add New Payment Method</h5>
                <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-md">
                  <p className="text-sm text-green-800">
                    <strong>Add Bank Account:</strong> Your bank account information will be stored securely for future transactions.
                  </p>
                </div>
                <form onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label htmlFor="account-holder-name" className="block text-sm font-medium text-gray-700 mb-1">
                        Account Holder Name
                      </label>
                      <input
                        id="account-holder-name"
                        type="text"
                        required
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        value={accountData.accountHolderName}
                        onChange={(e) => setAccountData({ ...accountData, accountHolderName: e.target.value })}
                      />
                    </div>
                    <div>
                      <label htmlFor="bank-name" className="block text-sm font-medium text-gray-700 mb-1">
                        Bank Name
                      </label>
                      <input
                        id="bank-name"
                        type="text"
                        required
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        value={accountData.bankName}
                        onChange={(e) => setAccountData({ ...accountData, bankName: e.target.value })}
                      />
                    </div>
                    <div>
                      <label htmlFor="account-number" className="block text-sm font-medium text-gray-700 mb-1">
                        Account Number
                      </label>
                      <input
                        id="account-number"
                        type="text"
                        required
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        value={accountData.accountNumber}
                        onChange={(e) => setAccountData({ ...accountData, accountNumber: e.target.value })}
                      />
                    </div>
                    <div>
                      <label htmlFor="ifsc-or-swift" className="block text-sm font-medium text-gray-700 mb-1">
                        IFSC / SWIFT Code
                      </label>
                      <input
                        id="ifsc-or-swift"
                        type="text"
                        required
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        value={accountData.ifscOrSwift}
                        onChange={(e) => setAccountData({ ...accountData, ifscOrSwift: e.target.value })}
                      />
                    </div>
                    <div>
                      <label htmlFor="branch" className="block text-sm font-medium text-gray-700 mb-1">
                        Bank Branch
                      </label>
                      <input
                        id="branch"
                        type="text"
                        required
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        value={accountData.branch}
                        onChange={(e) => setAccountData({ ...accountData, branch: e.target.value })}
                      />
                    </div>
                    <div>
                      <label htmlFor="account-type" className="block text-sm font-medium text-gray-700 mb-1">
                        Account Type
                      </label>
                      <select
                        id="account-type"
                        required
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        value={accountData.accountType}
                        onChange={(e) => setAccountData({ ...accountData, accountType: e.target.value })}
                      >
                        <option value="">Select type</option>
                        <option value="savings">Savings</option>
                        <option value="current">Current</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div className="md:col-span-2">
                      <label htmlFor="document" className="block text-sm font-medium text-gray-700 mb-1">
                        Supporting Document <span className="text-gray-400">(optional)</span>
                      </label>
                      <input
                        id="document"
                        type="file"
                        accept="image/*,application/pdf"
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        onChange={(e) => setAccountData({ ...accountData, document: e.target.files ? e.target.files[0] : null })}
                      />
                    </div>
                  </div>
                  <div className="flex items-center mb-4">
                    <input
                      id="default-account"
                      type="checkbox"
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      checked={accountData.isDefault}
                      onChange={(e) => setAccountData({ ...accountData, isDefault: e.target.checked })}
                    />
                    <label htmlFor="default-account" className="ml-2 text-sm text-gray-700">
                      Set as default payment account
                    </label>
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      className="px-3 py-2 text-xs sm:text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                      onClick={() => setShowAddAccount(false)}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isVerifying}
                      className="px-3 py-2 text-xs sm:text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isVerifying ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Adding...
                        </>
                      ) : (
                        'Add Bank Account'
                      )}
                    </button>
                  </div>
                </form>
              </div>
            )}
            

            
            {editingAccount && (
              <div 
                className="edit-modal-overlay"
                onClick={(e) => {
                  if (e.target === e.currentTarget) {
                    setEditingAccount(null);
                  }
                }}
              >
                <div 
                  className="edit-modal-content animate-fadeIn border border-gray-100" 
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Header */}
                  <div className="relative bg-gradient-to-r from-blue-50 to-indigo-50 p-3 sm:p-4 rounded-t-xl border-b border-gray-100">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 sm:space-x-3">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center shadow-md">
                          <Pencil className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                        </div>
                        <div>
                          <h3 className="text-base sm:text-lg font-bold text-gray-900">Edit Bank Account</h3>
                          <p className="text-xs sm:text-sm text-gray-600">Update your banking information</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setEditingAccount(null)}
                        className="text-gray-400 hover:text-gray-600 hover:bg-white/60 transition-all duration-200 p-1.5 sm:p-2 rounded-full"
                      >
                        <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  </div>
            
                  {/* Form */}
                  <form
                    onSubmit={e => {
                      e.preventDefault();
                      onEditBankAccount(editingAccount);
                      setEditingAccount(null);
                    }}
                    className="p-3 sm:p-4"
                  >
                    <div className="space-y-3 sm:space-y-4">
                      {/* Personal Information Section */}
                      <div>
                        <h4 className="text-sm sm:text-base font-semibold text-gray-900 mb-2 flex items-center">
                          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></div>
                          Personal Information
                        </h4>
                        <div className="grid grid-cols-1 gap-2 sm:gap-3">
                          <div>
                            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                              Account Holder Name
                              <span className="text-red-500 ml-1">*</span>
                            </label>
                            <div className="relative group">
                              <input
                                type="text"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-sm bg-white"
                                value={editingAccount.accountHolderName}
                                onChange={e => setEditingAccount({ ...editingAccount, accountHolderName: e.target.value })}
                                placeholder="Enter account holder's full name"
                                required
                              />
                              <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Bank Details Section */}
                      <div>
                        <h4 className="text-sm sm:text-base font-semibold text-gray-900 mb-2 flex items-center">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></div>
                          Bank Details
                        </h4>
                        <div className="grid grid-cols-1 gap-2 sm:gap-3">
                          {/* Bank Name */}
                          <div>
                            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                              Bank Name
                              <span className="text-red-500 ml-1">*</span>
                            </label>
                            <div className="relative group">
                              <input
                                type="text"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-sm bg-white"
                                value={editingAccount.bankName}
                                onChange={e => setEditingAccount({ ...editingAccount, bankName: e.target.value })}
                                placeholder="e.g., State Bank of India"
                                required
                              />
                              <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                                <CreditCard className="w-4 h-4 text-gray-400" />
                              </div>
                            </div>
                          </div>

                          {/* Account Type */}
                          <div>
                            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                              Account Type
                              <span className="text-red-500 ml-1">*</span>
                            </label>
                            <div className="relative">
                              <select
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-sm bg-white appearance-none cursor-pointer"
                                value={editingAccount.accountType}
                                onChange={e => setEditingAccount({ ...editingAccount, accountType: e.target.value })}
                                required
                              >
                                <option value="">Select account type</option>
                                <option value="savings">💰 Savings Account</option>
                                <option value="current">🏢 Current Account</option>
                                <option value="salary">💼 Salary Account</option>
                                <option value="other">📋 Other</option>
                              </select>
                              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                              </div>
                            </div>
                          </div>

                          {/* Account Number */}
                          <div>
                            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                              Account Number
                              <span className="text-red-500 ml-1">*</span>
                            </label>
                            <div className="relative group">
                              <input
                                type="text"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-sm bg-white font-mono"
                                value={editingAccount.accountNumber}
                                onChange={e => setEditingAccount({ ...editingAccount, accountNumber: e.target.value })}
                                placeholder="Enter your account number"
                                required
                              />
                              <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                              </div>
                            </div>
                          </div>

                          {/* IFSC Code */}
                          <div>
                            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                              IFSC / SWIFT Code
                              <span className="text-red-500 ml-1">*</span>
                            </label>
                            <div className="relative group">
                              <input
                                type="text"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-sm bg-white uppercase font-mono"
                                value={editingAccount.ifscOrSwift}
                                onChange={e => setEditingAccount({ ...editingAccount, ifscOrSwift: e.target.value.toUpperCase() })}
                                placeholder="e.g., SBIN0001234"
                                required
                              />
                              <div className="absolute inset-y-0 right-0 flex items-center pr-3 sm:pr-4">
                                <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                </svg>
                              </div>
                            </div>
                          </div>

                          {/* Branch */}
                          <div>
                            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                              Branch Name
                              <span className="text-red-500 ml-1">*</span>
                            </label>
                            <div className="relative group">
                              <input
                                type="text"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-sm bg-white"
                                value={editingAccount.branch}
                                onChange={e => setEditingAccount({ ...editingAccount, branch: e.target.value })}
                                placeholder="e.g., Connaught Place Branch"
                                required
                              />
                              <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Preferences Section */}
                      <div>
                        <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3 lg:mb-4 flex items-center">
                          <div className="w-2 h-2 bg-purple-500 rounded-full mr-2 sm:mr-3"></div>
                          Account Preferences
                        </h4>
                        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-3 sm:p-4 lg:p-6 rounded-lg sm:rounded-xl lg:rounded-2xl border border-blue-100">
                          <div className="flex items-start space-x-2 sm:space-x-3 lg:space-x-4">
                            <input
                              type="checkbox"
                              id="edit-default-account"
                              className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 border-2 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 mt-0.5"
                              checked={editingAccount.isDefault}
                              onChange={e => setEditingAccount({ ...editingAccount, isDefault: e.target.checked })}
                            />
                            <label htmlFor="edit-default-account" className="flex-1 cursor-pointer">
                              <div className="flex items-center space-x-2 mb-1">
                                <span className="text-sm sm:text-base font-semibold text-gray-900">Set as default account</span>
                                <div className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full">
                                  Primary
                                </div>
                              </div>
                              <p className="text-xs sm:text-sm text-gray-600">This account will be used as your primary payment method for all transactions</p>
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-3 mt-3 pt-3 border-t border-gray-200">
                      <button
                        type="button"
                        onClick={() => setEditingAccount(null)}
                        className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-indigo-600 border border-transparent rounded-md hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200"
                      >
                        💾 Save Changes
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
            
            {bankAccounts.length > 0 ? (
              <div className="space-y-3 sm:space-y-4">
                {bankAccounts.map((account) => (
                  <div
                    key={account._id || account.id}
                    className="border border-gray-200 rounded-xl p-3 sm:p-4 flex justify-between items-center"
                  >
                    <div className="flex items-center">
                      <div className="bg-blue-100 rounded-full p-2 mr-3">
                        <CreditCard className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <div className="flex items-center">
                          <span className="text-xs sm:text-sm font-medium text-gray-900">{account.accountHolderName}</span>
                          {account.isDefault && (
                            <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-medium bg-blue-100 text-blue-800">
                              Default
                            </span>
                          )}
                        </div>
                        <div className="text-xs sm:text-sm text-gray-500">
                          {account.bankName} • ****{account.accountNumber ? account.accountNumber.slice(-4) : ''}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 group"
                        onClick={() => setEditingAccount(account)}
                        title="Edit account"
                      >
                        <Pencil className="w-4 h-4 group-hover:scale-110 transition-transform" />
                      </button>
                      <button
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200 group"
                        onClick={() => {
                          const id = account._id ? String(account._id) : account.id !== undefined ? String(account.id) : '';
                          if (id) {
                            setDeleteAccountId(id);
                            setShowDeleteConfirm(true);
                          }
                        }}
                        title="Delete account"
                      >
                        <Trash2 className="w-4 h-4 group-hover:scale-110 transition-transform" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 border border-dashed border-gray-300 rounded-lg">
                <CreditCard className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-sm text-gray-500 mb-2">No bank accounts added yet</p>
                <button
                  onClick={() => setShowAddAccount(true)}
                  className="text-sm font-medium text-blue-600 hover:text-blue-800"
                >
                  Add your first bank account
                </button>
              </div>
            )}
            {/* Delete Confirmation Modal */}
            {showDeleteConfirm && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
                <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md relative">
                  <button
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl"
                    onClick={() => setShowDeleteConfirm(false)}
                    aria-label="Close"
                  >
                    &times;
                  </button>
                  <h3 className="text-xl font-semibold mb-4">Delete Bank Account</h3>
                  <p className="mb-6">Are you sure you want to delete this bank account? This action cannot be undone.</p>
                  <div className="flex gap-3">
                    <button
                      className="bg-red-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-700 transition w-full"
                      onClick={() => {
                        if (deleteAccountId) onDeleteBankAccount(deleteAccountId);
                        setShowDeleteConfirm(false);
                        setDeleteAccountId(null);
                      }}
                    >
                      Delete
                    </button>
                    <button
                      className="bg-gray-200 px-4 py-2 rounded-lg font-medium w-full"
                      onClick={() => setShowDeleteConfirm(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
        
        {activeTab === 'profile' && (
          <div className="text-center py-8">
            <User className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">Profile settings coming soon</p>
          </div>
        )}
        
        {activeTab === 'notifications' && (
          <div className="text-center py-8">
            <Bell className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">Notification settings coming soon</p>
          </div>
        )}
        
        {activeTab === 'security' && (
          <div className="text-center py-8">
            <Shield className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">Security settings coming soon</p>
          </div>
        )}

        {activeTab === 'verifications' && (
          <div className="mt-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
              <h4 className="text-sm sm:text-base font-medium text-gray-900">Payment Verification History</h4>
              <button
                onClick={() => window.location.reload()}
                className="inline-flex items-center text-xs sm:text-sm font-medium text-blue-600 hover:text-blue-800 border border-blue-200 bg-blue-50 px-3 py-1 rounded-md"
              >
                <RefreshCw className="w-3 h-3 mr-1" />
                Refresh
              </button>
            </div>
            <VerificationHistory />
          </div>
        )}
      </div>
    </div>
    </>
  );
};

export default AccountSettings; 