import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { Check, X, Loader2, Search, Filter, Download, Copy, ChevronDown, User, FileText } from 'lucide-react';
import CancelOrderModal from './CancelOrderModal';
import BrandExperienceReviewModal from '../modals/BrandExperienceReviewModal';
import InvoiceModal from '../invoice/InvoiceModal';
import InvoiceButton from '../invoice/InvoiceButton';
import API from '../../services/api';
import { Order } from '@/types/order';

interface OrdersListProps {
  orders: Order[];
  title: string;
  showAllLink?: boolean;
  limit?: number;
  onViewDetails: (order: Order) => void;
  onAcceptOrder: (orderId: string) => void;
  onCancelOrder: (orderId: string, reason: string) => void;
  onSubmitWorkClick: (order: Order) => void;
  acceptingOrder: string | null;
  cancellingOrder: string | null;
  orderMessage: { id: string; type: 'success' | 'error'; message: string } | null;
}

export default function OrdersList({
  orders,
  title,
  showAllLink = false,
  limit,
  onViewDetails,
  onAcceptOrder,
  onCancelOrder,
  onSubmitWorkClick,
  acceptingOrder,
  cancellingOrder,
  orderMessage
}: OrdersListProps) {
  const [sortBy, setSortBy] = useState<'date' | 'amount'>('date');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [reviewedOrders, setReviewedOrders] = useState<{ [orderId: string]: boolean }>({});
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewOrderId, setReviewOrderId] = useState<string | null>(null);
  const [invoiceModalOpen, setInvoiceModalOpen] = useState(false);
  const [selectedInvoiceOrder, setSelectedInvoiceOrder] = useState<Order | null>(null);

  const sortedAndFilteredOrders = orders
    .filter(order => {
      const matchesStatus = filterStatus === 'all' || order.status === filterStatus;
      const matchesSearch = searchTerm === '' || 
        (order.orderID && order.orderID.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (order.service && order.service.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (order.brandId?.brandName && order.brandId.brandName.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (order.brandId?.brandUsername && order.brandId.brandUsername.toLowerCase().includes(searchTerm.toLowerCase()));
      return matchesStatus && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'date') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      return (b.totalAmount || 0) - (a.totalAmount || 0);
    });

  // Check if completed orders have already been reviewed
  useEffect(() => {
    const checkReviews = async () => {
      const completedOrders = orders.filter(order => order.status === 'completed');
      const results: { [orderId: string]: boolean } = {};
      await Promise.all(completedOrders.map(async (order) => {
        try {
          await API.get(`/brand-experience-reviews/order/${order._id}`);
          results[order._id] = true;
        } catch (err: any) {
          // Silently handle 404 errors for brand experience reviews
          // These are expected when reviews don't exist yet
          if (err?.response?.status !== 404) {
            console.error('Error checking review for order:', order._id, err);
          }
          results[order._id] = false;
        }
      }));
      setReviewedOrders(results);
    };
    checkReviews();
  }, [orders]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'in_progress':
        return 'bg-blue-100 text-blue-800';
      case 'delivered':
        return 'bg-purple-100 text-purple-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'refunded':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getSubmissionStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleCancelClick = (order: Order, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedOrder(order);
    setShowCancelModal(true);
  };

  const handleAcceptClick = (order: Order, e: React.MouseEvent) => {
    e.stopPropagation();
    onAcceptOrder(order._id);
  };

  const handleSubmitWorkClick = (order: Order, e: React.MouseEvent) => {
    e.stopPropagation();
    onSubmitWorkClick(order);
  };

  const handleOpenReviewModal = (orderId: string) => {
    setReviewOrderId(orderId);
    setShowReviewModal(true);
  };
  const handleCloseReviewModal = () => {
    setShowReviewModal(false);
    setReviewOrderId(null);
  };
  const handleReviewSubmitted = () => {
    if (reviewOrderId) {
      setReviewedOrders(prev => ({ ...prev, [reviewOrderId]: true }));
    }
    handleCloseReviewModal();
  };

  const handleInvoiceClick = (order: Order, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedInvoiceOrder(order);
    setInvoiceModalOpen(true);
  };

  const handleCopyOrderId = (orderId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(orderId);
    // You could add a toast notification here if you have one
  };

  const handleExportCSV = () => {
    // Prepare CSV data
    const csvData = sortedAndFilteredOrders.map(order => ({
      'Order ID': order.orderID || 'N/A',
      'Brand Name': order.brandId?.brandName || 'N/A',
      'Brand Username': order.brandId?.brandUsername || 'N/A',
      'Service': order.service || 'N/A',
      'Order Date': format(new Date(order.createdAt), 'MMM d, yyyy'),
      'Delivery Date': order.deliveryDate ? format(new Date(order.deliveryDate), 'MMM d, yyyy') : 'N/A',
      'Amount': order.totalAmount || 0,
      'Status': order.status.charAt(0).toUpperCase() + order.status.slice(1).replace('_', ' '),
      'Payment Status': order.paymentStatus || 'pending'
    }));

    // Convert to CSV format
    const headers = Object.keys(csvData[0] || {});
    const csvContent = [
      headers.join(','),
      ...csvData.map(row => 
        headers.map(header => {
          const value = row[header as keyof typeof row];
          // Escape commas and quotes in CSV
          return typeof value === 'string' && (value.includes(',') || value.includes('"')) 
            ? `"${value.replace(/"/g, '""')}"` 
            : value;
        }).join(',')
      )
    ].join('\n');

    // Create and download file
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `orders-export-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Format currency to Indian Rupee
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <FileText className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-gray-900">{title}</h1>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                {sortedAndFilteredOrders.length} {sortedAndFilteredOrders.length === 1 ? 'order' : 'orders'} found
              </p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
            {/* Search and Filter Row */}
            <div className="flex flex-row items-center gap-3">
              {/* Search Bar */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search orders..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 bg-white"
                />
              </div>
              
              {/* Status Filter */}
              <div className="relative">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2.5 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 min-w-[120px]"
                >
                  <option value="all">All Statuses</option>
                  <option value="pending">Pending</option>
                  <option value="in_progress">In Progress</option>
                  <option value="delivered">Delivered</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4 pointer-events-none" />
              </div>
            </div>
            
            {/* Export Button */}
            <button 
              onClick={handleExportCSV}
              className="inline-flex items-center px-4 py-2.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 shadow-sm"
            >
              <Download className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Export CSV</span>
              <span className="sm:hidden">Export</span>
            </button>
          </div>
        </div>
      </div>

      {/* Message Display */}
      {orderMessage && (
        <div
          className={`mx-3 sm:mx-4 md:mx-6 mt-3 sm:mt-4 p-3 sm:p-4 rounded-md ${
            orderMessage.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'
          }`}
        >
          <p className="text-sm sm:text-base">{orderMessage.message}</p>
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
            <tr>
              <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                ORDER ID
              </th>
              <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                BRAND
              </th>
              <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                PACKAGE
              </th>
              <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                ORDER DATE
              </th>
              <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                DELIVERY DATE
              </th>
              <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                AMOUNT
              </th>
              <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                STATUS
              </th>
              <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                PAYMENT STATUS
              </th>
              <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                ACTION
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {(limit ? sortedAndFilteredOrders.slice(0, limit) : sortedAndFilteredOrders).map((order) => (
              <tr key={order._id} className="hover:bg-blue-50 cursor-pointer transition-colors duration-150" onClick={() => onViewDetails(order)}>
                {/* ORDER ID */}
                <td className="px-4 sm:px-6 py-3 whitespace-nowrap">
                  <div className="flex items-center">
                    <span className="text-xs sm:text-sm font-mono text-gray-900">
                      {order.orderID && order.orderID.length > 20 ? `${order.orderID.substring(0, 20)}...` : order.orderID || 'N/A'}
                    </span>
                    <button
                      onClick={(e) => handleCopyOrderId(order.orderID || '', e)}
                      className="ml-1 sm:ml-2 text-gray-400 hover:text-gray-600"
                    >
                      <Copy className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                    </button>
                  </div>
                </td>

                {/* BRAND */}
                <td className="px-4 sm:px-6 py-3 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-6 w-6 sm:h-8 sm:w-8">
                      {order.brandId?.brandImage ? (
                        <img 
                          src={order.brandId.brandImage} 
                          alt={order.brandId.brandName || 'Brand'} 
                          className="h-6 w-6 sm:h-8 sm:w-8 rounded-full object-cover"
                        />
                      ) : (
                        <div className="h-6 w-6 sm:h-8 sm:w-8 rounded-full bg-gray-200 flex items-center justify-center">
                          <User className="h-3 w-3 sm:h-4 sm:w-4 text-gray-600" />
                        </div>
                      )}
                    </div>
                    <div className="ml-2 sm:ml-3">
                      <div className="text-xs sm:text-sm font-medium text-gray-900">
                        {order.brandId?.brandName || 'Brand'}
                      </div>
                      <div className="text-xs sm:text-sm text-gray-500">
                        @{order.brandId?.brandUsername || 'unknown'}
                      </div>
                    </div>
                  </div>
                </td>

                {/* PACKAGE */}
                <td className="px-4 sm:px-6 py-3 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{order.service}</div>
                </td>

                {/* ORDER DATE */}
                <td className="px-4 sm:px-6 py-3 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{format(new Date(order.createdAt), 'MMM d, yyyy')}</div>
                </td>

                {/* DELIVERY DATE */}
                <td className="px-4 sm:px-6 py-3 whitespace-nowrap">
                  <div className="text-sm text-gray-500">
                    {order.deliveryDate ? format(new Date(order.deliveryDate), 'MMM d, yyyy') : 'N/A'}
                  </div>
                </td>

                {/* AMOUNT */}
                <td className="px-4 sm:px-6 py-3 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{formatCurrency(order.totalAmount || 0)}</div>
                </td>

                {/* STATUS */}
                <td className="px-4 sm:px-6 py-3 whitespace-nowrap">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1).replace('_', ' ')}
                  </span>
                </td>

                {/* PAYMENT STATUS */}
                <td className="px-4 sm:px-6 py-3 whitespace-nowrap">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${getPaymentStatusColor(order.paymentStatus || 'pending')}`}>
                    {order.paymentStatus || 'pending'}
                  </span>
                </td>

                {/* ACTION */}
                <td className="px-4 sm:px-6 py-3 whitespace-nowrap text-sm font-medium">
                  <div className="flex items-center space-x-2">
                    <span 
                      className="text-blue-600 hover:text-blue-800 cursor-pointer transition-colors duration-150"
                      onClick={(e) => {
                        e.stopPropagation();
                        onViewDetails(order);
                      }}
                    >
                      View Details
                    </span>
                    {order.status === 'in_progress' && (
                      <button
                        onClick={(e) => handleSubmitWorkClick(order, e)}
                        className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors duration-150"
                      >
                        Submit Work
                      </button>
                    )}
                    {order.status === 'delivered' && order.submittedWork?.status === 'pending' && (
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                        Pending Review
                      </span>
                    )}
                    {order.status === 'delivered' && order.submittedWork?.status === 'approved' && (
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Approved
                      </span>
                    )}
                    {order.status === 'delivered' && order.submittedWork?.status === 'rejected' && (
                      <button
                        onClick={(e) => handleSubmitWorkClick(order, e)}
                        className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors duration-150"
                      >
                        Resubmit Work
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Empty State */}
      {sortedAndFilteredOrders.length === 0 && (
        <div className="text-center py-12">
          <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <FileText className="h-12 w-12 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No orders found</h3>
          <p className="text-gray-500 text-sm">
            {searchTerm || filterStatus !== 'all' 
              ? 'Try adjusting your search or filter criteria'
              : 'Orders will appear here when they are created'
            }
          </p>
        </div>
      )}

      {/* Modals */}
      {showCancelModal && selectedOrder && (
        <CancelOrderModal
          isOpen={showCancelModal}
          onClose={() => setShowCancelModal(false)}
          onCancel={(reason) => {
            onCancelOrder(selectedOrder._id, reason);
            setShowCancelModal(false);
          }}
          orderId={selectedOrder._id}
          isCancelling={cancellingOrder === selectedOrder._id}
        />
      )}
      <BrandExperienceReviewModal
        isOpen={showReviewModal}
        onClose={handleCloseReviewModal}
        orderId={reviewOrderId || ''}
        onSubmitted={handleReviewSubmitted}
      />
      <InvoiceModal
        isOpen={invoiceModalOpen}
        onClose={() => {
          setInvoiceModalOpen(false);
          setSelectedInvoiceOrder(null);
        }}
        order={selectedInvoiceOrder}
      />
    </div>
  );
}