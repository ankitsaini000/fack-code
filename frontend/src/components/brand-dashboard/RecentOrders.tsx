"use client";

import { useState, useEffect } from 'react';
import { ChevronRight, ShoppingBag, Clock, FileText, Filter, ArrowDown, ArrowUp, Copy, Check, Star, X } from 'lucide-react';
// import { getBrandOrders, checkOrderReview, submitBrandReview } from '../../services/api';
// import ReviewModal from '../modals/ReviewModal';
import { getBrandOrders, getReviewByOrderId, createCancelRequest } from '../../services/api';
import BrandReviewModal from './BrandReviewModal';
import CancelOrderModal from './CancelOrderModal';

interface RecentOrdersProps {
  setSelectedOrder: (order: any) => void;
  setShowOrderDetail: (show: boolean) => void;
}

export default function RecentOrders({ setSelectedOrder, setShowOrderDetail }: RecentOrdersProps) {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState<string>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [filterStatus, setFilterStatus] = useState<string | null>(null);
  const [copying, setCopying] = useState<string | null>(null);
  const [orderReviews, setOrderReviews] = useState<{ [orderId: string]: any }>({});
  const [reviewLoading, setReviewLoading] = useState<{ [orderId: string]: boolean }>({});
  const [reviewOrder, setReviewOrder] = useState<any>(null);
  const [cancelOrder, setCancelOrder] = useState<any>(null);
  const [showCancelModal, setShowCancelModal] = useState(false);

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      try {
        const response = await getBrandOrders(10, filterStatus || undefined);
        
        if (response.success && response.data) {
          // Check if the data is an array directly or if it has an 'orders' property
          let ordersData: any[] = [];
          
          if (Array.isArray(response.data)) {
            ordersData = response.data;
          } else if (typeof response.data === 'object') {
            // Use explicit type assertion
            const responseObject = response.data as { orders?: any[] };
            ordersData = responseObject.orders || [];
          }
          
          setOrders(ordersData);
          setError(null);
          // Fetch reviews for completed orders
          ordersData.forEach(async (order) => {
            if (order.status === 'completed') {
              setReviewLoading(prev => ({ ...prev, [order._id]: true }));
              try {
                const review = await getReviewByOrderId(order._id);
                setOrderReviews(prev => ({ ...prev, [order._id]: review }));
              } catch (error) {
                // Silently handle errors for review fetching
                // These are expected when reviews don't exist yet
                console.log('No review found for order:', order._id);
                setOrderReviews(prev => ({ ...prev, [order._id]: null }));
              } finally {
                setReviewLoading(prev => ({ ...prev, [order._id]: false }));
              }
            }
          });
        } else {
          setError(response.error || 'Failed to fetch orders');
        }
      } catch (err) {
        setError('An unexpected error occurred');
        console.error('Error fetching orders:', err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchOrders();
  }, [page, filterStatus]); // Include filterStatus in dependencies

  // Format currency
  const formatCurrency = (amount: any) => {
    if (typeof amount === 'string') {
      // If it's already a formatted string with currency symbol, return as is
      if (amount.includes('₹') || amount.includes('$')) {
        return amount;
      }
      // Try to parse the string to a number
      amount = Number(amount.replace(/[^0-9.-]+/g, ""));
    }
    
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  };

  // Get status badge color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'in_progress':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      case 'refunded':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  // Format status for display
  const formatStatus = (status: string) => {
    return status.split('_').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  // Handle sorting
  const handleSort = (column: string) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('desc');
    }
  };

  // Sort orders
  const sortedOrders = [...orders].sort((a, b) => {
    if (sortBy === 'date') {
      const dateA = new Date(a.createdAt || a.date).getTime();
      const dateB = new Date(b.createdAt || b.date).getTime();
      return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
    } else if (sortBy === 'amount') {
      return sortOrder === 'asc' 
        ? a.totalAmount - b.totalAmount 
        : b.totalAmount - a.totalAmount;
    }
    // Default to date sorting
    return sortOrder === 'asc' 
      ? new Date(a.createdAt || a.date).getTime() - new Date(b.createdAt || b.date).getTime() 
      : new Date(b.createdAt || b.date).getTime() - new Date(a.createdAt || a.date).getTime();
  });

  // Filter orders by status
  const filteredOrders = filterStatus 
    ? sortedOrders.filter(order => order.status === filterStatus)
    : sortedOrders;

  // Only show the three latest orders in the table
  const latestOrders = filteredOrders.slice(0, 3);

  // Handle view order details
  const handleViewOrderDetails = (order: any) => {
    setSelectedOrder(order);
    setShowOrderDetail(true);
  };

  // Copy order ID to clipboard
  const copyOrderId = (event: React.MouseEvent, orderId: string) => {
    event.stopPropagation();
    navigator.clipboard.writeText(orderId).then(() => {
      setCopying(orderId);
      setTimeout(() => setCopying(null), 2000);
    });
  };

  // Handle cancel order
  const handleCancelOrder = (order: any) => {
    setCancelOrder(order);
    setShowCancelModal(true);
  };

  // Process order cancellation request
  const processOrderCancellation = async (orderId: string, refundData: any) => {
    try {
      console.log('Creating cancellation request for order:', orderId, 'with refund data:', refundData);
      
      const response = await createCancelRequest(orderId, refundData);
      
      if (response.success) {
        // Show success message
        alert('Cancellation request submitted successfully! Admin will review your request and notify you of the decision.');
        
        // Refresh orders list
        const ordersResponse = await getBrandOrders(10, filterStatus || undefined);
        if (ordersResponse.success && ordersResponse.data) {
          let ordersData: any[] = [];
          if (Array.isArray(ordersResponse.data)) {
            ordersData = ordersResponse.data;
          } else if (typeof ordersResponse.data === 'object') {
            const responseObject = ordersResponse.data as { orders?: any[] };
            ordersData = responseObject.orders || [];
          }
          setOrders(ordersData);
        }
      } else {
        throw new Error(response.error || 'Failed to create cancellation request');
      }
    } catch (error) {
      console.error('Error creating cancellation request:', error);
      throw error;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
      <div className="p-2 sm:p-3 md:p-5 border-b border-gray-100">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 sm:gap-0">
          <h2 className="text-sm sm:text-base md:text-lg font-semibold text-gray-900 flex items-center">
            <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5 mr-1 sm:mr-1.5 md:mr-2 text-purple-600 flex-shrink-0" />
            Recent Orders
          </h2>
          <div className="flex space-x-2 overflow-x-auto pb-1 sm:pb-0 w-full sm:w-auto">
            <div className="relative flex-shrink-0">
              <button
                className="px-1.5 sm:px-2 md:px-3 py-0.5 sm:py-1 md:py-1.5 border border-gray-300 rounded-lg text-[10px] sm:text-xs md:text-sm text-gray-600 flex items-center hover:bg-gray-50 whitespace-nowrap"
              >
                <Filter className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4 mr-0.5 sm:mr-1 flex-shrink-0" />
                Filter
              </button>
              {/* Filter dropdown would go here */}
            </div>
            <select 
              className="px-1.5 sm:px-2 md:px-3 py-0.5 sm:py-1 md:py-1.5 border border-gray-300 rounded-lg text-[10px] sm:text-xs md:text-sm text-gray-600 bg-white flex-shrink-0"
              value={filterStatus || ''}
              onChange={(e) => setFilterStatus(e.target.value || null)}
            >
              <option value="">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
              <option value="refunded">Refunded</option>
            </select>
          </div>
        </div>
      </div>
      
      {loading ? (
        <div className="p-8 text-center">
          <div className="animate-spin h-8 w-8 border-4 border-purple-600 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">Loading orders...</p>
        </div>
      ) : error ? (
        <div className="p-8 text-center">
          <p className="text-red-500">{error}</p>
          <button 
            className="mt-4 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
            onClick={() => setPage(1)}
          >
            Retry
          </button>
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="p-8 text-center">
          <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <h3 className="text-lg font-medium text-gray-900 mb-1">No orders found</h3>
          <p className="text-gray-500">You haven't placed any orders yet.</p>
        </div>
      ) : (
        <>
          {/* Table Header */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead className="bg-gray-50 text-[9px] sm:text-[10px] md:text-xs text-gray-500 uppercase">
                <tr>
                  <th className="px-2 sm:px-3 md:px-5 py-1.5 sm:py-2 md:py-3 text-left">
                    <button 
                      className="flex items-center"
                      onClick={() => handleSort('id')}
                    >
                      Order ID
                      {sortBy === 'id' && (
                        sortOrder === 'asc' ? <ArrowUp className="w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 ml-0.5 sm:ml-1" /> : <ArrowDown className="w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 ml-0.5 sm:ml-1" />
                      )}
                    </button>
                  </th>
                  <th className="px-2 sm:px-3 md:px-5 py-1.5 sm:py-2 md:py-3 text-left">Creator</th>
                  <th className="px-2 sm:px-3 md:px-5 py-1.5 sm:py-2 md:py-3 text-left">Package</th>
                  <th className="px-2 sm:px-3 md:px-5 py-1.5 sm:py-2 md:py-3 text-left">
                    <button 
                      className="flex items-center"
                      onClick={() => handleSort('date')}
                    >
                      Date
                      {sortBy === 'date' && (
                        sortOrder === 'asc' ? <ArrowUp className="w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 ml-0.5 sm:ml-1" /> : <ArrowDown className="w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 ml-0.5 sm:ml-1" />
                      )}
                    </button>
                  </th>
                  <th className="px-2 sm:px-3 md:px-5 py-1.5 sm:py-2 md:py-3 text-left">
                    <button 
                      className="flex items-center"
                      onClick={() => handleSort('amount')}
                    >
                      Amount
                      {sortBy === 'amount' && (
                        sortOrder === 'asc' ? <ArrowUp className="w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 ml-0.5 sm:ml-1" /> : <ArrowDown className="w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 ml-0.5 sm:ml-1" />
                      )}
                    </button>
                  </th>
                  <th className="px-2 sm:px-3 md:px-5 py-1.5 sm:py-2 md:py-3 text-left">Status</th>
                  <th className="px-2 sm:px-3 md:px-5 py-1.5 sm:py-2 md:py-3 text-left">Review</th>
                  <th className="px-2 sm:px-3 md:px-5 py-1.5 sm:py-2 md:py-3 text-left">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {latestOrders.map((order) => {
                  // Format dates
                  const orderDate = order.createdAt ? new Date(order.createdAt) : new Date();
                  const formattedDate = orderDate.toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                  });
                  
                  return (
                    <tr key={order._id || order.id} className="hover:bg-gray-50">
                      <td className="px-2 sm:px-3 md:px-5 py-1.5 sm:py-2 md:py-4 text-[10px] sm:text-xs md:text-sm font-medium text-gray-900">
                        <div className="flex items-center">
                          <span title={order._id || order.id} className="cursor-help truncate max-w-[40px] sm:max-w-[60px] md:max-w-none">
                            #{typeof order._id === 'string' ? order._id.substring(0, 4) : 
                              typeof order.id === 'string' ? (order.id.length > 4 ? order.id.substring(0, 4) : order.id) : 
                              'N/A'}
                          </span>
                          <button 
                            onClick={(e) => copyOrderId(e, order._id || order.id)}
                            className="ml-0.5 sm:ml-1 md:ml-2 text-gray-400 hover:text-purple-600 transition-colors flex-shrink-0"
                            title="Copy full order ID"
                          >
                            {copying === (order._id || order.id) ? 
                              <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-3.5 md:h-3.5 text-green-600" /> : 
                              <Copy className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-3.5 md:h-3.5" />}
                          </button>
                        </div>
                      </td>
                      <td className="px-2 sm:px-3 md:px-5 py-1.5 sm:py-2 md:py-4 text-[10px] sm:text-xs md:text-sm text-gray-600">
                        <div className="truncate max-w-[50px] sm:max-w-[80px] md:max-w-none whitespace-nowrap">{order.creatorName || order.creatorId}</div>
                      </td>
                      <td className="px-2 sm:px-3 md:px-5 py-1.5 sm:py-2 md:py-4 text-[10px] sm:text-xs md:text-sm text-gray-600 capitalize">
                        <div className="truncate max-w-[50px] sm:max-w-[80px] md:max-w-none whitespace-nowrap">{order.packageType} Pkg</div>
                      </td>
                      <td className="px-2 sm:px-3 md:px-5 py-1.5 sm:py-2 md:py-4 text-[10px] sm:text-xs md:text-sm text-gray-600">
                        <div className="flex items-center">
                          <Clock className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-3.5 md:h-3.5 mr-0.5 sm:mr-1 text-gray-400 flex-shrink-0" />
                          <span className="truncate whitespace-nowrap">{formattedDate}</span>
                        </div>
                      </td>
                      <td className="px-2 sm:px-3 md:px-5 py-1.5 sm:py-2 md:py-4 text-[10px] sm:text-xs md:text-sm text-gray-600">
                        {formatCurrency(order.totalAmount)}
                      </td>
                      <td className="px-2 sm:px-3 md:px-5 py-1.5 sm:py-2 md:py-4 text-[10px] sm:text-xs md:text-sm">
                        <span className={`px-1 sm:px-1.5 md:px-2.5 py-0.5 md:py-1 rounded-full text-[8px] sm:text-[10px] md:text-xs font-medium whitespace-nowrap ${getStatusColor(order.status)}`}>
                          {formatStatus(order.status)}
                        </span>
                      </td>
                      <td className="px-2 sm:px-3 md:px-5 py-1.5 sm:py-2 md:py-4 text-[10px] sm:text-xs md:text-sm">
                        {order.status === 'completed' ? (
                          reviewLoading[order._id] ? (
                            <span className="text-gray-400 text-[8px] sm:text-[10px] md:text-xs">Loading...</span>
                          ) : orderReviews[order._id] ? (
                            <div className="flex flex-col">
                              <div className="flex items-center mb-0.5 md:mb-1">
                                {[1,2,3,4,5].map(star => (
                                  <Star key={star} className={`w-2 h-2 sm:w-3 sm:h-3 md:w-4 md:h-4 ${orderReviews[order._id].rating >= star ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'}`} />
                                ))}
                                <span className="ml-0.5 sm:ml-1 md:ml-2 text-[8px] sm:text-[10px] md:text-xs text-gray-500">{orderReviews[order._id].rating}/5</span>
                              </div>
                              <div className="text-[8px] sm:text-[10px] md:text-xs text-gray-700 italic max-w-[40px] sm:max-w-[80px] md:max-w-xs truncate">{                                orderReviews[order._id].comment.length > 10
                                  ? orderReviews[order._id].comment.slice(0, 10) + '...'
                                  : orderReviews[order._id].comment
                              }</div>
                            </div>
                          ) : (
                            <>
                              <span className="text-purple-600 text-[8px] sm:text-[10px] md:text-xs">No review</span>
                              <button
                                className="mt-0.5 sm:mt-1 md:mt-2 px-1 sm:px-2 md:px-3 py-0.5 md:py-1 bg-gradient-to-r from-purple-600 to-indigo-500 text-white rounded-lg text-[8px] sm:text-[10px] md:text-xs font-semibold shadow hover:from-purple-700 hover:to-indigo-600 transition-all block whitespace-nowrap"
                                onClick={e => {
                                  e.stopPropagation();
                                  setReviewOrder(order);
                                }}
                              >
                                <Star className="w-2 h-2 sm:w-3 sm:h-3 md:w-4 md:h-4 inline-block mr-0.5 md:mr-1" />
                                Review
                              </button>
                            </>
                          )
                        ) : (
                          <span className="text-gray-400 text-[8px] sm:text-[10px] md:text-xs">-</span>
                        )}
                      </td>
                      <td className="px-2 sm:px-3 md:px-5 py-1.5 sm:py-2 md:py-4 text-[10px] sm:text-xs md:text-sm">
                        <div className="flex flex-col sm:flex-row gap-1 sm:gap-2">
                          <button 
                            onClick={() => handleViewOrderDetails(order)}
                            className="text-purple-600 hover:text-purple-800 flex items-center whitespace-nowrap"
                          >
                            <FileText className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4 mr-0.5 md:mr-1 flex-shrink-0" />
                            <span className="sm:inline">Details</span>
                          </button>
                          {(order.status === 'pending' || order.status === 'in_progress') && (
                            <button 
                              onClick={() => handleCancelOrder(order)}
                              className="text-red-600 hover:text-red-800 flex items-center whitespace-nowrap"
                            >
                              <X className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4 mr-0.5 md:mr-1 flex-shrink-0" />
                              <span className="sm:inline">Cancel</span>
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          
          {/* Pagination */}
          <div className="px-2 sm:px-3 md:px-5 py-1.5 sm:py-2 md:py-3 border-t border-gray-100 flex justify-between items-center">
            <button 
              onClick={() => setPage(prev => Math.max(prev - 1, 1))}
              disabled={page === 1}
              className={`px-1.5 sm:px-2 md:px-3 py-0.5 md:py-1 text-[10px] sm:text-xs md:text-sm ${page === 1 ? 'text-gray-400 cursor-not-allowed' : 'text-purple-600 hover:text-purple-800'}`}
            >
              Prev
            </button>
            <span className="text-[10px] sm:text-xs md:text-sm text-gray-600">Page {page}</span>
            <button 
              onClick={() => setPage(prev => prev + 1)}
              disabled={filteredOrders.length < 10}
              className={`px-1.5 sm:px-2 md:px-3 py-0.5 md:py-1 text-[10px] sm:text-xs md:text-sm ${filteredOrders.length < 10 ? 'text-gray-400 cursor-not-allowed' : 'text-purple-600 hover:text-purple-800'}`}
            >
              Next
            </button>
          </div>
        </>
      )}
      {reviewOrder && (
        <BrandReviewModal
          open={!!reviewOrder}
          onClose={() => setReviewOrder(null)}
          order={reviewOrder}
          onReviewSubmitted={() => {
            setReviewOrder(null);
            // Optionally, refresh orders/reviews here
          }}
        />
      )}
      
      {showCancelModal && cancelOrder && (
        <CancelOrderModal
          isOpen={showCancelModal}
          onClose={() => {
            setShowCancelModal(false);
            setCancelOrder(null);
          }}
          order={cancelOrder}
          onCancelOrder={processOrderCancellation}
        />
      )}
    </div>
  );
}