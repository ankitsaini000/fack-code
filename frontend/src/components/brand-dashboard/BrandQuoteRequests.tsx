import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useAuth } from '@/context/AuthContext';
import API, { getOrdersByQuoteRequestId } from '@/services/api';
import { toast } from 'react-toastify';
import { Calendar, DollarSign, MessageSquare, CheckCircle, XCircle, Clock, MapPin, Users, FileText, Eye, X, CreditCard } from 'lucide-react';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { Dialog } from '@headlessui/react';
import { sendMessageToCreator } from '@/services/api';
import { useRouter } from 'next/navigation';

interface QuoteRequest {
  _id: string;
  creatorId: {
    _id: string;
    fullName: string;
    username: string;
    avatar?: string;
  };
  requesterId: string;
  promotionType: string;
  campaignObjective: string;
  platformPreference: string[];
  contentFormat: string[];
  contentGuidelines: string;
  audienceTargeting: {
    demographics: string;
    interests: string;
    geography: string;
  };
  timeline: {
    startDate: string;
    endDate: string;
  };
  budget: {
    min: number;
    max: number;
    currency: string;
  };
  status: string;
  paymentStatus?: string;
  attachments?: string[];
  isPrivateEvent?: boolean;
  eventDetails?: {
    eventName: string;
    eventType: string;
    eventDate: string;
    eventLocation: string;
    expectedAttendance: number;
    eventDescription: string;
    specialRequirements?: string;
  };
  createdAt: string;
  updatedAt: string;
}

interface BrandQuoteRequestsProps {
  limit?: number;
  statusFilter?: string;
  hideHeader?: boolean;
  onQuoteAccepted?: (quoteRequest: QuoteRequest) => void;
}

export default function BrandQuoteRequests({ limit, statusFilter, hideHeader, onQuoteAccepted }: BrandQuoteRequestsProps) {
  const { user } = useAuth();
  const router = useRouter();
  const [quoteRequests, setQuoteRequests] = useState<QuoteRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedRequest, setSelectedRequest] = useState<QuoteRequest | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalRequest, setModalRequest] = useState<QuoteRequest | null>(null);
  const [showContactModal, setShowContactModal] = useState(false);
  const [contactMessage, setContactMessage] = useState('');
  const [contactSuccess, setContactSuccess] = useState(false);
  const [sendingMessage, setSendingMessage] = useState(false);
  const [quoteRequestOrders, setQuoteRequestOrders] = useState<{[key: string]: any[]}>({});
  const [loadingOrders, setLoadingOrders] = useState<{[key: string]: boolean}>({});
  const previousQuoteRequestsRef = useRef<QuoteRequest[]>([]);
  const fetchTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isFetchingRef = useRef<boolean>(false);

  useEffect(() => {
    if (user && user._id) {
      console.log('BrandQuoteRequests: user', user);
      fetchQuoteRequests();
      
      // Set up polling to check for status updates every 60 seconds (reduced frequency)
      const pollInterval = setInterval(() => {
        fetchQuoteRequests(false); // Don't show loading spinner for polling
      }, 60000);
      
      return () => clearInterval(pollInterval);
    }
  }, [user, user?._id]);

  const fetchQuoteRequests = useCallback(async (showLoading = true) => {
    // Prevent duplicate calls
    if (isFetchingRef.current) {
      console.log('Already fetching quote requests, skipping...');
      return;
    }

    // Clear any existing timeout
    if (fetchTimeoutRef.current) {
      clearTimeout(fetchTimeoutRef.current);
    }

    // Debounce the API call
    fetchTimeoutRef.current = setTimeout(async () => {
      try {
        isFetchingRef.current = true;
        
        if (showLoading) {
          setLoading(true);
        }
        setError(null);
        
        if (!user?._id) {
          setError('User not authenticated');
          return;
        }

        const response = await API.get(`/custom-quotes/brand/${user._id}`);
        console.log('Quote requests response:', response.data);
        
        if (response.data.message === 'Custom quote requests fetched successfully.') {
          const requests = Array.isArray(response.data.data) ? response.data.data : [];
          console.log('Processed quote requests:', requests);
          setQuoteRequests(requests);
          
          // Fetch orders for each quote request
          requests.forEach((request: QuoteRequest) => {
            fetchOrdersForQuoteRequest(request._id);
          });
        } else {
          const errorMessage = response.data.message || 'Failed to fetch quote requests';
          setError(errorMessage);
          if (showLoading) {
            toast.error(errorMessage);
          }
        }
      } catch (err: any) {
        console.error('Error fetching quote requests:', err);
        const errorMessage = err.response?.data?.message || 'Failed to fetch quote requests';
        setError(errorMessage);
        if (showLoading) {
          toast.error(errorMessage);
        }
      } finally {
        if (showLoading) {
          setLoading(false);
        }
        isFetchingRef.current = false;
      }
    }, showLoading ? 0 : 1000); // Immediate for initial load, 1s debounce for polling
  }, [user?._id]);

  const fetchOrdersForQuoteRequest = async (quoteRequestId: string) => {
    try {
      setLoadingOrders(prev => ({ ...prev, [quoteRequestId]: true }));
      
      const response = await getOrdersByQuoteRequestId(quoteRequestId);
      
      if (response.success && response.data) {
        setQuoteRequestOrders(prev => ({
          ...prev,
          [quoteRequestId]: response.data || []
        }));
      }
    } catch (error) {
      console.error(`Error fetching orders for quote request ${quoteRequestId}:`, error);
    } finally {
      setLoadingOrders(prev => ({ ...prev, [quoteRequestId]: false }));
    }
  };

  // Add useEffect to log state changes and detect accepted quotes
  useEffect(() => {
    console.log('Current quote requests:', quoteRequests);
    
    // Check for newly accepted quote requests
    if (previousQuoteRequestsRef.current.length > 0 && onQuoteAccepted) {
      quoteRequests.forEach(currentRequest => {
        const previousRequest = previousQuoteRequestsRef.current.find(prev => prev._id === currentRequest._id);
        
        // If status changed from non-accepted to accepted
        if (previousRequest && 
            previousRequest.status !== 'accepted' && 
            currentRequest.status === 'accepted') {
          console.log('Quote request accepted:', currentRequest);
          onQuoteAccepted(currentRequest);
        }
      });
    }
    
    // Update previous requests for next comparison
    previousQuoteRequestsRef.current = [...quoteRequests];
  }, [quoteRequests, onQuoteAccepted]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'accepted':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'accepted':
        return <CheckCircle className="w-5 h-5" />;
      case 'rejected':
        return <XCircle className="w-5 h-5" />;
      default:
        return <Clock className="w-5 h-5" />;
    }
  };

  const getPaymentStatus = (quoteRequestId: string) => {
    const orders = quoteRequestOrders[quoteRequestId] || [];
    if (orders.length === 0) {
      return { needsPayment: true, status: 'no_orders' };
    }
    
    // Check if any order has completed payment
    const hasPaidOrder = orders.some(order => order.paymentStatus === 'paid' || order.paymentStatus === 'completed');
    if (hasPaidOrder) {
      return { needsPayment: false, status: 'paid' };
    }
    
    // Check if any order has pending payment
    const hasPendingOrder = orders.some(order => order.paymentStatus === 'pending');
    if (hasPendingOrder) {
      return { needsPayment: true, status: 'pending' };
    }
    
    return { needsPayment: true, status: 'no_payment' };
  };

  // Filter and limit quote requests
  let displayedRequests = quoteRequests;
  if (statusFilter) {
    displayedRequests = displayedRequests.filter(q => q.status === statusFilter);
  }
  
  // Sort by creation date (most recent first) when no status filter is applied
  if (!statusFilter) {
    displayedRequests = displayedRequests.sort((a, b) => {
      // Sort by createdAt in descending order for most recent first
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }
  
  if (typeof limit === 'number') {
    displayedRequests = displayedRequests.slice(0, limit);
  }

  if (!user || !user._id) {
    return (
      <div className="flex justify-center items-center h-32">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-600 p-4">
        <p>{error}</p>
      </div>
    );
  }


  return (
    <div className="space-y-3 sm:space-y-6">
      {!hideHeader && (
        <div className="flex justify-between items-center">
          <h2 className="text-lg sm:text-2xl font-bold text-gray-900">Quote Requests</h2>
        </div>
      )}
      
      {displayedRequests.length === 0 ? (
        <div className="text-center text-gray-500 py-4 sm:py-8">
          <MessageSquare className="w-8 h-8 sm:w-12 sm:h-12 mx-auto mb-2 sm:mb-4 text-gray-400" />
          <p className="text-sm sm:text-base">No quote requests yet</p>
        </div>
      ) : (
        <div className="grid gap-3 sm:gap-6">
          {displayedRequests.map((request) => (
            <div
              key={request._id}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-3 sm:p-6 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => { setModalRequest(request); setModalOpen(true); }}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-2 sm:space-x-4">
                  <img
                    src={request.creatorId?.avatar || '/images/default-avatar.png'}
                    alt={request.creatorId?.fullName || 'Creator'}
                    className="w-8 h-8 sm:w-12 sm:h-12 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm sm:text-base">
                      {request.creatorId?.fullName || 'Unknown Creator'}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-500">
                      @{request.creatorId?.username || 'unknown_creator'}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${getStatusColor(request.status)} flex items-center gap-1`}>
                    {getStatusIcon(request.status)}
                    <span className="ml-1">{request.status.charAt(0).toUpperCase() + request.status.slice(1)}</span>
                  </span>
                  {request.status === 'accepted' && (
                    <>
                      {getPaymentStatus(request._id).needsPayment ? (
                        <span className="px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium bg-orange-100 text-orange-800 border border-orange-200 flex items-center gap-1">
                          <CreditCard className="w-3 h-3 sm:w-4 sm:h-4" />
                          <span>Pay to Start</span>
                        </span>
                      ) : (
                        <span className="px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium bg-green-100 text-green-800 border border-green-200 flex items-center gap-1">
                          <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" />
                          <span>Paid</span>
                        </span>
                      )}
                    </>
                  )}
                </div>
              </div>
              <div className="mt-3 sm:mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-4">
                <div className="flex items-center text-gray-600">
                  <Calendar className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" />
                  <span className="text-xs sm:text-sm">
                    {formatDate(request.timeline.startDate)} - {formatDate(request.timeline.endDate)}
                  </span>
                </div>
                <div className="flex items-center text-gray-600">
                  <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" />
                  <span className="text-xs sm:text-sm">
                    {request.budget.min} - {request.budget.max} {request.budget.currency}
                  </span>
                </div>
                <div className="flex items-center text-gray-600 sm:col-span-2 md:col-span-1">
                  <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" />
                  <span className="text-xs sm:text-sm">{request.promotionType}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      {/* Modern Modal for full quote request info */}
      <Dialog open={modalOpen} onClose={() => setModalOpen(false)} className="fixed z-50 inset-0 overflow-y-auto">
        <div className="flex items-center justify-center min-h-screen px-2 sm:px-4">
          <div className="fixed inset-0 bg-black/70 backdrop-blur-md" aria-hidden="true"></div>
          <div className="relative bg-white rounded-xl shadow-2xl max-w-sm sm:max-w-2xl w-full mx-auto z-10 max-h-[85vh] sm:max-h-[90vh] overflow-hidden border border-gray-200/50">
            <div className="overflow-y-auto max-h-[85vh] sm:max-h-[90vh]">
              {modalRequest && (
                <>
                  {/* Modern Header Section with Enhanced Gradient */}
                  <div className="relative bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 px-4 py-4 sm:px-6 sm:py-6 text-white overflow-hidden">
                    {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-30">
                      <div className="w-full h-full" style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                        backgroundRepeat: 'repeat'
                      }}></div>
                    </div>
                    
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-3 sm:mb-4">
                        <div className="flex items-center space-x-3 sm:space-x-4">
                          <div className="relative group">
                            <div className="absolute inset-0 bg-white/20 rounded-full blur-lg group-hover:blur-xl transition-all duration-300"></div>
                            <img
                              src={modalRequest.creatorId?.avatar || '/images/default-avatar.png'}
                              alt={modalRequest.creatorId?.fullName || 'Creator'}
                              className="relative w-12 h-12 sm:w-16 sm:h-16 rounded-full object-cover border-2 sm:border-3 border-white/30 shadow-2xl group-hover:scale-105 transition-transform duration-300"
                            />
                            <div className="absolute -bottom-0.5 -right-0.5 sm:-bottom-1 sm:-right-1 w-4 h-4 sm:w-5 sm:h-5 bg-emerald-500 rounded-full border-2 border-white shadow-lg flex items-center justify-center">
                              <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-white rounded-full"></div>
                            </div>
                          </div>
                          <div>
                            <h2 className="text-lg sm:text-2xl font-bold text-white mb-1 tracking-tight">
                              {modalRequest.creatorId?.fullName || 'Unknown Creator'}
                            </h2>
                            <p className="text-indigo-100 text-xs sm:text-sm font-medium">
                              @{modalRequest.creatorId?.username || 'unknown_creator'}
                            </p>
                            <div className="flex items-center mt-1">
                              <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-emerald-400 rounded-full mr-1 sm:mr-2 animate-pulse"></div>
                              <span className="text-xs text-indigo-100">Active now</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2 sm:space-x-4">
                          <div className={`px-3 py-1.5 sm:px-5 sm:py-2.5 rounded-xl sm:rounded-2xl text-xs sm:text-sm font-semibold flex items-center gap-1 sm:gap-2 shadow-lg ${
                            modalRequest.status === 'pending' 
                              ? 'bg-amber-100 text-amber-800 border border-amber-200' 
                              : modalRequest.status === 'accepted' 
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' 
                              : modalRequest.status === 'rejected' 
                              ? 'bg-red-100 text-red-800 border border-red-200' 
                              : 'bg-gray-100 text-gray-800 border border-gray-200'
                          }`}>
                            {getStatusIcon(modalRequest.status)}
                            <span className="ml-1 hidden sm:inline">{modalRequest.status.charAt(0).toUpperCase() + modalRequest.status.slice(1)}</span>
                          </div>
                          <button
                            onClick={() => setModalOpen(false)}
                            className="p-2 sm:p-3 rounded-xl sm:rounded-2xl hover:bg-white/20 transition-all duration-200 group"
                          >
                            <X className="w-5 h-5 sm:w-6 sm:h-6 group-hover:rotate-90 transition-transform duration-200" />
                          </button>
                        </div>
                      </div>
                      
                      {/* Enhanced Summary Cards */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4">
                        <div className="bg-white/15 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 border border-white/20 hover:bg-white/20 transition-all duration-300 group">
                          <div className="flex items-center text-white mb-1 sm:mb-2">
                            <div className="p-1 sm:p-1.5 bg-white/20 rounded-md sm:rounded-lg mr-1 sm:mr-2 group-hover:bg-white/30 transition-colors duration-300">
                              <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                            </div>
                            <span className="text-xs font-semibold uppercase tracking-wide">Timeline</span>
                          </div>
                          <p className="text-white font-medium text-xs sm:text-sm">
                            {formatDate(modalRequest.timeline.startDate)} - {formatDate(modalRequest.timeline.endDate)}
                          </p>
                        </div>
                        
                        <div className="bg-white/15 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 border border-white/20 hover:bg-white/20 transition-all duration-300 group">
                          <div className="flex items-center text-white mb-1 sm:mb-2">
                            <div className="p-1 sm:p-1.5 bg-white/20 rounded-md sm:rounded-lg mr-1 sm:mr-2 group-hover:bg-white/30 transition-colors duration-300">
                              <DollarSign className="w-3 h-3 sm:w-4 sm:h-4" />
                            </div>
                            <span className="text-xs font-semibold uppercase tracking-wide">Budget</span>
                          </div>
                          <p className="text-white font-medium text-xs sm:text-sm">
                            {modalRequest.budget.min} - {modalRequest.budget.max} {modalRequest.budget.currency}
                          </p>
                        </div>
                        
                        <div className="bg-white/15 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 border border-white/20 hover:bg-white/20 transition-all duration-300 group">
                          <div className="flex items-center text-white mb-1 sm:mb-2">
                            <div className="p-1 sm:p-1.5 bg-white/20 rounded-md sm:rounded-lg mr-1 sm:mr-2 group-hover:bg-white/30 transition-colors duration-300">
                              <MessageSquare className="w-3 h-3 sm:w-4 sm:h-4" />
                            </div>
                            <span className="text-xs font-semibold uppercase tracking-wide">Deliverable</span>
                          </div>
                          <p className="text-white font-medium text-xs sm:text-sm truncate">
                            {modalRequest.promotionType || 'Sponsored Content'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Simplified Campaign Details Section */}
                  <div className="px-4 py-3 sm:px-6 sm:py-4 bg-white">
                    <div className="bg-white border border-gray-200 rounded-lg sm:rounded-xl p-3 sm:p-4">
                      <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">Campaign Details</h4>
                      
                      <div className="space-y-2 sm:space-y-3">
                        <div>
                          <span className="text-xs sm:text-sm font-medium text-gray-600">Objective:</span>
                          <p className="text-gray-900 text-xs sm:text-sm mt-1">
                            {modalRequest.campaignObjective}
                          </p>
                        </div>
                        
                        {modalRequest.promotionType && (
                          <div>
                            <span className="text-xs sm:text-sm font-medium text-gray-600">Deliverable:</span>
                            <p className="text-gray-900 text-xs sm:text-sm mt-1">
                              {modalRequest.promotionType}
                            </p>
                          </div>
                        )}
                        
                        {modalRequest.platformPreference && modalRequest.platformPreference.length > 0 && (
                          <div>
                            <span className="text-xs sm:text-sm font-medium text-gray-600">Platforms:</span>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {modalRequest.platformPreference.map((platform, index) => (
                                <span key={index} className="px-1.5 py-0.5 sm:px-2 sm:py-1 bg-gray-100 text-gray-700 text-xs rounded-md">
                                  {platform}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                        
                        {modalRequest.contentGuidelines && (
                          <div>
                            <span className="text-xs sm:text-sm font-medium text-gray-600">Content Guidelines:</span>
                            <p className="text-gray-900 text-xs sm:text-sm mt-1">
                              {modalRequest.contentGuidelines}
                            </p>
                          </div>
                        )}
                        
                        {modalRequest.contentFormat && modalRequest.contentFormat.length > 0 && (
                          <div>
                            <span className="text-xs sm:text-sm font-medium text-gray-600">Content Formats:</span>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {modalRequest.contentFormat.map((format, index) => (
                                <span key={index} className="px-1.5 py-0.5 sm:px-2 sm:py-1 bg-gray-100 text-gray-700 text-xs rounded-md">
                                  {format}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                        
                        {modalRequest.audienceTargeting && (
                          <div>
                            <span className="text-xs sm:text-sm font-medium text-gray-600">Target Audience:</span>
                            <div className="mt-1 space-y-1">
                              {modalRequest.audienceTargeting.demographics && (
                                <p className="text-gray-900 text-xs sm:text-sm">
                                  <span className="font-medium">Demographics:</span> {modalRequest.audienceTargeting.demographics}
                                </p>
                              )}
                              {modalRequest.audienceTargeting.interests && (
                                <p className="text-gray-900 text-xs sm:text-sm">
                                  <span className="font-medium">Interests:</span> {modalRequest.audienceTargeting.interests}
                                </p>
                              )}
                              {modalRequest.audienceTargeting.geography && (
                                <p className="text-gray-900 text-xs sm:text-sm">
                                  <span className="font-medium">Geography:</span> {modalRequest.audienceTargeting.geography}
                                </p>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  {/* Enhanced Attachments Section */}
                  {modalRequest.attachments && modalRequest.attachments.length > 0 && (
                    <div className="px-4 py-3 sm:px-6 sm:py-6 bg-gradient-to-br from-gray-50 to-white">
                      <div className="bg-white border border-gray-200/50 rounded-lg sm:rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300">
                        <div className="flex items-center mb-4 sm:mb-6">
                          <div className="p-1.5 sm:p-2 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg sm:rounded-xl mr-2 sm:mr-3 shadow-lg">
                            <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                          </div>
                          <div>
                            <h4 className="text-base sm:text-xl font-bold text-gray-900">Project Attachments</h4>
                            <p className="text-gray-600 text-xs mt-1">{modalRequest.attachments.length} file{modalRequest.attachments.length !== 1 ? 's' : ''} attached</p>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {modalRequest.attachments.map((url, index) => {
                            const filename = url.split('/').pop() || `Attachment ${index + 1}`;
                            const fileType = url.toLowerCase().includes('.pdf') ? 'PDF' :
                              url.toLowerCase().includes('.doc') ? 'DOC' :
                              url.toLowerCase().includes('.jpg') || url.toLowerCase().includes('.png') || url.toLowerCase().includes('.jpeg') ? 'IMG' :
                              url.toLowerCase().includes('.mp4') || url.toLowerCase().includes('.mov') ? 'VID' :
                              'FILE';
                            
                            const getFileIcon = (type: string) => {
                              switch (type) {
                                case 'PDF': return '📄';
                                case 'DOC': return '📝';
                                case 'IMG': return '🖼️';
                                case 'VID': return '🎥';
                                default: return '📎';
                              }
                            };
                            
                            return (
                              <a
                                key={index}
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center justify-between p-6 bg-gradient-to-br from-white to-gray-50/50 rounded-2xl border border-gray-200/50 hover:border-gray-300/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                              >
                                <div className="flex items-center space-x-4">
                                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-lg shadow-lg group-hover:scale-110 transition-transform duration-300 ${
                                    fileType === 'PDF' ? 'bg-gradient-to-br from-red-100 to-red-200 text-red-700' :
                                    fileType === 'DOC' ? 'bg-gradient-to-br from-blue-100 to-blue-200 text-blue-700' :
                                    fileType === 'IMG' ? 'bg-gradient-to-br from-emerald-100 to-emerald-200 text-emerald-700' :
                                    fileType === 'VID' ? 'bg-gradient-to-br from-purple-100 to-purple-200 text-purple-700' :
                                    'bg-gradient-to-br from-gray-100 to-gray-200 text-gray-700'
                                  }`}>
                                    {getFileIcon(fileType)}
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <p className="text-gray-900 font-semibold text-base truncate group-hover:text-indigo-600 transition-colors duration-200">
                                      {filename}
                                    </p>
                                    <p className="text-gray-500 text-sm font-medium">
                                      {fileType} Document
                                    </p>
                                  </div>
                                </div>
                                <div className="p-3 rounded-xl bg-gray-100 group-hover:bg-indigo-100 text-gray-500 group-hover:text-indigo-600 transition-all duration-200">
                                  <Eye className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
                                </div>
                              </a>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                {modalRequest.isPrivateEvent && modalRequest.eventDetails && (
                  <div className="mt-6 p-4 bg-purple-50 rounded-lg border border-purple-100">
                    <h4 className="font-semibold text-purple-900 mb-3 flex items-center gap-2">
                      <Calendar className="w-5 h-5" /> Private Event Details
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm font-medium text-purple-800">Event Name</p>
                        <p className="text-gray-700">{modalRequest.eventDetails.eventName}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-purple-800">Event Type</p>
                        <p className="text-gray-700">{modalRequest.eventDetails.eventType}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-purple-800">Event Date</p>
                        <p className="text-gray-700">{formatDate(modalRequest.eventDetails.eventDate)}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-purple-800">Location</p>
                        <p className="text-gray-700 flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {modalRequest.eventDetails.eventLocation}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-purple-800">Expected Attendance</p>
                        <p className="text-gray-700 flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {modalRequest.eventDetails.expectedAttendance} people
                        </p>
                      </div>
                    </div>
                  </div>
                )}
                  {/* Modern Action Buttons Section */}
                  <div className="px-4 py-3 sm:px-6 sm:py-4 bg-gradient-to-r from-gray-50 to-gray-100/50 border-t border-gray-200/50">
                    <div className="flex flex-col sm:flex-row justify-end gap-3 sm:gap-4">
                      {modalRequest.status === 'accepted' && (
                        <>
                          {modalRequest.paymentStatus === 'paid' || modalRequest.paymentStatus === 'completed' ? (
                            <button
                              disabled
                              className="group inline-flex items-center px-4 py-2.5 sm:px-6 sm:py-3 border-2 border-transparent text-xs sm:text-sm font-semibold rounded-lg sm:rounded-xl text-white bg-gradient-to-r from-gray-400 to-gray-500 cursor-not-allowed opacity-75 transition-all duration-300 shadow-lg"
                            >
                              <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3" />
                              <span>Paid</span>
                            </button>
                          ) : (
                            <button
                              className="group inline-flex items-center px-4 py-2.5 sm:px-6 sm:py-3 border-2 border-transparent text-xs sm:text-sm font-semibold rounded-lg sm:rounded-xl text-white bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 focus:outline-none focus:ring-4 focus:ring-emerald-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                              onClick={() => {
                                // Redirect to checkout with quote request details
                                const params = new URLSearchParams({
                                  quoteRequestId: modalRequest._id,
                                  creatorId: modalRequest.creatorId.username, // <-- use username instead of _id
                                  amount: String(modalRequest.budget.max || modalRequest.budget.min),
                                  promotionType: modalRequest.promotionType || '',
                                });
                                router.push(`/checkout?${params.toString()}`);
                              }}
                            >
                              <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 group-hover:scale-110 transition-transform duration-300" />
                              <span>Pay Now</span>
                            </button>
                          )}
                        </>
                      )}
                      <button
                        className="group inline-flex items-center px-4 py-2.5 sm:px-6 sm:py-3 border-2 border-transparent text-xs sm:text-sm font-semibold rounded-lg sm:rounded-xl text-white bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 focus:outline-none focus:ring-4 focus:ring-blue-200 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                        onClick={() => { setShowContactModal(true); setContactMessage(''); setContactSuccess(false); }}
                      >
                        <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 group-hover:scale-110 transition-transform duration-300" />
                        <span>Contact Creator</span>
                      </button>
                    </div>
                  </div>
                {/* Contact Creator Modal */}
                {showContactModal && (
                  <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50 p-2 sm:p-4">
                    <div className="bg-white rounded-xl shadow-lg p-4 sm:p-8 w-full max-w-md relative max-h-[90vh] overflow-y-auto">
                      <button
                        className="absolute top-2 right-2 sm:top-3 sm:right-3 text-gray-400 hover:text-gray-600"
                        onClick={() => setShowContactModal(false)}
                      >
                        <X className="w-5 h-5 sm:w-6 sm:h-6" />
                      </button>
                      <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 text-gray-900">Contact Creator</h3>
                      {contactSuccess ? (
                        <div className="text-green-600 font-medium text-center py-8">Message sent successfully!</div>
                      ) : (
                        <>
                          <textarea
                            className="w-full border border-gray-300 rounded-lg p-2 sm:p-3 mb-3 sm:mb-4 min-h-[80px] sm:min-h-[100px] focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
                            placeholder="Type your message to the creator..."
                            value={contactMessage}
                            onChange={e => setContactMessage(e.target.value)}
                            disabled={contactSuccess || sendingMessage}
                          />
                          <button
                            className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition text-sm sm:text-base"
                            disabled={!contactMessage.trim() || sendingMessage}
                            onClick={async () => {
                              if (!contactMessage.trim()) return;
                              setSendingMessage(true);
                              try {
                                await sendMessageToCreator({
                                  receiverId: modalRequest?.creatorId?._id,
                                  content: contactMessage,
                                });
                                setContactSuccess(true);
                                toast.success('Message sent successfully!');
                                setTimeout(() => {
                                  setShowContactModal(false);
                                  setContactSuccess(false);
                                  setContactMessage('');
                                }, 1200);
                              } catch (err) {
                                toast.error('Failed to send message');
                              } finally {
                                setSendingMessage(false);
                              }
                            }}
                          >
                            {sendingMessage ? 'Sending...' : 'Send'}
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                )}
                </>
              )}
            </div>
          </div>
        </div>
      </Dialog>
    </div>
  );
} 