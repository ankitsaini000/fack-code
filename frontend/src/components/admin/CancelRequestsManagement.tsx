"use client";

import { useState, useEffect } from 'react';
import { 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Eye, 
  User, 
  Calendar,
  DollarSign,
  MessageSquare,
  Filter,
  Search,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { getCancelRequests, processCancelRequest } from '../../services/api';

interface CancelRequest {
  _id: string;
  order: {
    _id: string;
    orderID: string;
    service: string;
    amount: number;
    totalAmount: number;
    status: string;
    createdAt: string;
    creator: {
      _id: string;
      fullName: string;
      username: string;
      email: string;
    };
    client: {
      _id: string;
      fullName: string;
      username: string;
      email: string;
    };
  };
  user: {
    _id: string;
    fullName: string;
    username: string;
    email: string;
  };
  reason: string;
  amount: number;
  method: string;
  notes: string;
  status: 'pending' | 'approved' | 'rejected';
  adminNotes: string;
  processedBy?: {
    _id: string;
    fullName: string;
    username: string;
  };
  processedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export default function CancelRequestsManagement() {
  const [cancelRequests, setCancelRequests] = useState<CancelRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedRequest, setSelectedRequest] = useState<CancelRequest | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [processingRequest, setProcessingRequest] = useState<string | null>(null);
  const [adminNotes, setAdminNotes] = useState('');
  const [showAdminNotes, setShowAdminNotes] = useState<string | null>(null);

  useEffect(() => {
    fetchCancelRequests();
  }, [statusFilter, page]);

  const fetchCancelRequests = async () => {
    try {
      setLoading(true);
      const response = await getCancelRequests(statusFilter || undefined, page, 10);
      
      if (response.success && response.data) {
        setCancelRequests(response.data.data || []);
        setTotalPages(response.data.pages || 1);
        setError(null);
      } else {
        setError(response.error || 'Failed to fetch cancellation requests');
      }
    } catch (err) {
      setError('An unexpected error occurred');
      console.error('Error fetching cancellation requests:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleProcessRequest = async (requestId: string, action: 'approve' | 'reject') => {
    try {
      setProcessingRequest(requestId);
      const response = await processCancelRequest(requestId, action, adminNotes);
      
      if (response.success) {
        alert(`Cancellation request ${action}d successfully!`);
        setAdminNotes('');
        setShowAdminNotes(null);
        fetchCancelRequests(); // Refresh the list
      } else {
        alert(`Failed to ${action} request: ${response.error}`);
      }
    } catch (error) {
      console.error(`Error ${action}ing request:`, error);
      alert(`Failed to ${action} request`);
    } finally {
      setProcessingRequest(null);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  };

  const filteredRequests = cancelRequests.filter(request => {
    const matchesSearch = searchTerm === '' || 
      request.order.orderID.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.order.creator.fullName.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesSearch;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin h-8 w-8 border-4 border-blue-600 rounded-full border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Cancellation Requests</h1>
          <p className="text-gray-600">Manage order cancellation requests from users</p>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500">
            {cancelRequests.length} request{cancelRequests.length !== 1 ? 's' : ''}
          </span>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search by order ID, user name, or creator name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">All Status</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>
      </div>

      {/* Requests List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        {error ? (
          <div className="p-8 text-center">
            <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <p className="text-red-600">{error}</p>
            <button 
              onClick={fetchCancelRequests}
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Retry
            </button>
          </div>
        ) : filteredRequests.length === 0 ? (
          <div className="p-8 text-center">
            <Clock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No cancellation requests found</h3>
            <p className="text-gray-500">There are no cancellation requests matching your criteria.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Order Details
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Refund Details
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredRequests.map((request) => (
                  <tr key={request._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-medium text-gray-900">#{request.order.orderID}</div>
                        <div className="text-sm text-gray-500">{request.order.service}</div>
                        <div className="text-sm text-gray-500">
                          Creator: {request.order.creator.fullName}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-medium text-gray-900">{request.user.fullName}</div>
                        <div className="text-sm text-gray-500">@{request.user.username}</div>
                        <div className="text-sm text-gray-500">{request.user.email}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-medium text-gray-900">{formatCurrency(request.amount)}</div>
                        <div className="text-sm text-gray-500">Method: {request.method}</div>
                        <div className="text-sm text-gray-500">Reason: {request.reason}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                        {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {formatDate(request.createdAt)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => {
                            setSelectedRequest(request);
                            setShowDetailsModal(true);
                          }}
                          className="text-blue-600 hover:text-blue-800 p-1"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        {request.status === 'pending' && (
                          <div className="flex space-x-1">
                            <button
                              onClick={() => handleProcessRequest(request._id, 'approve')}
                              disabled={processingRequest === request._id}
                              className="text-green-600 hover:text-green-800 p-1 disabled:opacity-50"
                              title="Approve Request"
                            >
                              <CheckCircle className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleProcessRequest(request._id, 'reject')}
                              disabled={processingRequest === request._id}
                              className="text-red-600 hover:text-red-800 p-1 disabled:opacity-50"
                              title="Reject Request"
                            >
                              <XCircle className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center space-x-2">
          <button
            onClick={() => setPage(prev => Math.max(prev - 1, 1))}
            disabled={page === 1}
            className="px-3 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
          >
            Previous
          </button>
          <span className="px-3 py-2 text-sm text-gray-600">
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage(prev => Math.min(prev + 1, totalPages))}
            disabled={page === totalPages}
            className="px-3 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
          >
            Next
          </button>
        </div>
      )}

      {/* Details Modal */}
      {showDetailsModal && selectedRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-xl p-6 max-w-2xl w-full mx-4 shadow-lg relative max-h-[90vh] overflow-y-auto">
            <button 
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-600" 
              onClick={() => setShowDetailsModal(false)}
            >
              <XCircle className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Cancellation Request Details
              </h3>
              <p className="text-sm text-gray-500">Order #{selectedRequest.order.orderID}</p>
            </div>

            <div className="space-y-4">
              {/* Order Information */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-3">Order Information</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Service:</span>
                    <span className="ml-2 font-medium">{selectedRequest.order.service}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Order Amount:</span>
                    <span className="ml-2 font-medium">{formatCurrency(selectedRequest.order.totalAmount)}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Creator:</span>
                    <span className="ml-2 font-medium">{selectedRequest.order.creator.fullName}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Client:</span>
                    <span className="ml-2 font-medium">{selectedRequest.order.client.fullName}</span>
                  </div>
                </div>
              </div>

              {/* Refund Information */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-3">Refund Information</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Refund Amount:</span>
                    <span className="ml-2 font-medium">{formatCurrency(selectedRequest.amount)}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Refund Method:</span>
                    <span className="ml-2 font-medium">{selectedRequest.method}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Reason:</span>
                    <span className="ml-2 font-medium">{selectedRequest.reason}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Status:</span>
                    <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedRequest.status)}`}>
                      {selectedRequest.status.charAt(0).toUpperCase() + selectedRequest.status.slice(1)}
                    </span>
                  </div>
                </div>
                {selectedRequest.notes && (
                  <div className="mt-3">
                    <span className="text-gray-500">User Notes:</span>
                    <p className="mt-1 text-sm text-gray-700">{selectedRequest.notes}</p>
                  </div>
                )}
              </div>

              {/* Admin Notes */}
              {selectedRequest.status !== 'pending' && (
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-medium text-gray-900 mb-3">Admin Notes</h4>
                  <p className="text-sm text-gray-700">
                    {selectedRequest.adminNotes || 'No admin notes provided'}
                  </p>
                  {selectedRequest.processedBy && (
                    <div className="mt-2 text-xs text-gray-500">
                      Processed by: {selectedRequest.processedBy.fullName} on {formatDate(selectedRequest.processedAt || '')}
                    </div>
                  )}
                </div>
              )}

              {/* Action Buttons for Pending Requests */}
              {selectedRequest.status === 'pending' && (
                <div className="flex space-x-3 pt-4">
                  <button
                    onClick={() => {
                      setAdminNotes('');
                      setShowAdminNotes(selectedRequest._id);
                    }}
                    className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center justify-center"
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Approve Request
                  </button>
                  <button
                    onClick={() => {
                      setAdminNotes('');
                      setShowAdminNotes(selectedRequest._id);
                    }}
                    className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center justify-center"
                  >
                    <XCircle className="w-4 h-4 mr-2" />
                    Reject Request
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Admin Notes Modal */}
      {showAdminNotes && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Add Admin Notes</h3>
            <textarea
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
              placeholder="Enter admin notes (optional)..."
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <div className="flex space-x-3 mt-4">
              <button
                onClick={() => {
                  setShowAdminNotes(null);
                  setAdminNotes('');
                }}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  const action = showAdminNotes === selectedRequest?._id ? 'approve' : 'reject';
                  handleProcessRequest(showAdminNotes, action);
                }}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
