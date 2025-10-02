import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { MessageSquare, DollarSign, Calendar, User, Loader2, Check, X, FileText, MapPin, Users, Eye, Clock, Info } from 'lucide-react';
import { sendMessageToCreator } from '@/services/api';
import toast from 'react-hot-toast';
import { getCreatorByUsername } from '@/services/creatorApi';

// 1. Update QuoteRequest interface to match brand dashboard
interface QuoteRequest {
  _id: string;
  requesterId: {
    fullName: string;
    username: string;
    avatar?: string;
  };
  promotionType: string;
  campaignObjective: string;
  platformPreference: string[];
  contentFormat: string[];
  contentGuidelines: string;
  attachments: string[];
  audienceTargeting?: {
    demographics?: string;
    interests?: string;
    geography?: string;
  };
  timeline: {
    startDate: string;
    endDate: string;
    deliveryDeadlines?: string;
  };
  budget: {
    min: number;
    max: number;
    currency: string;
  };
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
  isPrivateEvent: boolean;
  eventDetails?: {
    eventName: string;
    eventType: string;
    eventDate: string;
    eventLocation: string;
    expectedAttendance: number;
    eventDescription: string;
    specialRequirements?: string;
  };
  demographics?: string;
  interests?: string;
  geography?: string;
}

interface QuoteRequestsListProps {
  title?: string;
  showAllLink?: boolean;
  limit?: number;
  onSectionViewed?: () => void;
}

export default function QuoteRequestsList({ 
  title = "Quote Requests", 
  showAllLink = false,
  limit,
  onSectionViewed
}: QuoteRequestsListProps) {
  const [quoteRequests, setQuoteRequests] = useState<QuoteRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'date' | 'budget'>('date');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [respondingTo, setRespondingTo] = useState<string | null>(null);
  // 2. Add modal state
  const [selectedRequest, setSelectedRequest] = useState<QuoteRequest | null>(null);
  const [showContactModal, setShowContactModal] = useState(false);
  const [contactMessage, setContactMessage] = useState('');
  const [contactSuccess, setContactSuccess] = useState(false);
  const [sendingMessage, setSendingMessage] = useState(false);
  const [hasNewRequests, setHasNewRequests] = useState(false);
  const [lastViewedTime, setLastViewedTime] = useState<Date | null>(null);

  // Handle modal open/close effects
  useEffect(() => {
    if (selectedRequest) {
      // Store current scroll position
      const scrollY = window.scrollY;
      
      // Add class to body to hide bottom bar and footer
      document.body.classList.add('quote-request-modal-open');
      
      // Add class to html to blur and disable background
      document.documentElement.classList.add('modal-open');
      
      // Prevent body scroll and maintain position
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
      document.body.style.height = '100%';
      document.documentElement.style.overflow = 'hidden';
      
      // Store scroll position for restoration
      document.body.setAttribute('data-scroll-y', scrollY.toString());
    } else {
      // Remove class from body
      document.body.classList.remove('quote-request-modal-open');
      
      // Remove class from html
      document.documentElement.classList.remove('modal-open');
      
      // Restore body scroll and position
      document.body.style.overflow = 'unset';
      document.body.style.position = 'unset';
      document.body.style.top = 'unset';
      document.body.style.width = 'unset';
      document.body.style.height = 'unset';
      document.documentElement.style.overflow = 'unset';
      
      // Restore scroll position
      const scrollY = document.body.getAttribute('data-scroll-y');
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY));
        document.body.removeAttribute('data-scroll-y');
      }
    }

    // Cleanup on unmount
    return () => {
      document.body.classList.remove('quote-request-modal-open');
      document.documentElement.classList.remove('modal-open');
      document.body.style.overflow = 'unset';
      document.body.style.position = 'unset';
      document.body.style.top = 'unset';
      document.body.style.width = 'unset';
      document.body.style.height = 'unset';
      document.documentElement.style.overflow = 'unset';
      
      const scrollY = document.body.getAttribute('data-scroll-y');
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY));
        document.body.removeAttribute('data-scroll-y');
      }
    };
  }, [selectedRequest]);

  // Fetch quote requests
  const fetchQuoteRequests = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
      const response = await fetch(`${API_BASE_URL}/custom-quotes/creator`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error('Failed to fetch quote requests');
      }

      const data = await response.json();
      if (data.success && data.data) {
        setQuoteRequests(data.data);
      } else {
        setQuoteRequests([]);
      }
    } catch (error) {
      console.error('Error fetching quote requests:', error);
      setError(error instanceof Error ? error.message : 'Failed to fetch quote requests');
      // For now, use mock data
      setQuoteRequests(generateMockQuoteRequests());
    } finally {
      setLoading(false);
    }
  };

  // Generate mock quote requests for development
  const generateMockQuoteRequests = (): QuoteRequest[] => {
    return [
      {
        _id: '1',
        requesterId: { fullName: 'TechStart Inc.', username: 'techstart', avatar: '/images/techstart.png' },
        promotionType: 'Social Media Campaign',
        campaignObjective: 'Launch new mobile app',
        platformPreference: ['Instagram', 'TikTok', 'YouTube'],
        contentFormat: ['Post', 'Story', 'Video'],
        contentGuidelines: 'Must be tech-savvy, engaging, and relevant to the audience.',
        attachments: ['https://example.com/attachment1.pdf', 'https://example.com/attachment2.jpg'],
        timeline: {
          startDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
          deliveryDeadlines: '1 week after campaign start'
        },
        budget: { min: 500, max: 2000, currency: 'USD' },
        status: 'pending',
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        isPrivateEvent: false,
        eventDetails: undefined,
        demographics: 'Tech-savvy audience, 18-35 years',
        interests: 'Technology, Mobile Apps, Social Media',
        geography: 'Global'
      },
      {
        _id: '2',
        requesterId: { fullName: 'Fashion Forward', username: 'fashionforward', avatar: '/images/fashionforward.png' },
        promotionType: 'Fashion Collaboration',
        campaignObjective: 'Promote summer clothing line',
        platformPreference: ['Instagram', 'YouTube'],
        contentFormat: ['Post', 'Story', 'Video'],
        contentGuidelines: 'Must be fashion-focused, high-quality, and engaging.',
        attachments: ['https://example.com/attachment3.jpg'],
        timeline: {
          startDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
          endDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
          deliveryDeadlines: '2 days after campaign start'
        },
        budget: { min: 800, max: 3000, currency: 'USD' },
        status: 'pending',
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        isPrivateEvent: false,
        eventDetails: undefined,
        demographics: 'Fashion-focused, 20-45 years',
        interests: 'Fashion, Lifestyle, Shopping',
        geography: 'US, UK'
      },
      {
        _id: '3',
        requesterId: { fullName: 'HealthPlus', username: 'healthplus', avatar: '/images/healthplus.png' },
        promotionType: 'Wellness Product Review',
        campaignObjective: 'Review new protein powder and supplements',
        platformPreference: ['YouTube', 'Instagram'],
        contentFormat: ['Review', 'Story'],
        contentGuidelines: 'Must be authentic, informative, and highlight benefits.',
        attachments: [],
        timeline: {
          startDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
          endDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
          deliveryDeadlines: '1 week after review'
        },
        budget: { min: 300, max: 1500, currency: 'USD' },
        status: 'accepted',
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        isPrivateEvent: false,
        eventDetails: undefined,
        demographics: 'Health/fitness audience, 30-65 years',
        interests: 'Health, Fitness, Nutrition',
        geography: 'Global'
      }
    ];
  };

  useEffect(() => {
    fetchQuoteRequests();
    // Load last viewed time from localStorage
    const storedTime = localStorage.getItem('quoteRequestsLastViewed');
    if (storedTime) {
      setLastViewedTime(new Date(storedTime));
    }
  }, []);

  // Check for new requests when quoteRequests change
  useEffect(() => {
    if (quoteRequests.length > 0 && lastViewedTime) {
      const hasNew = quoteRequests.some(request => 
        new Date(request.createdAt) > lastViewedTime
      );
      setHasNewRequests(hasNew);
    } else if (quoteRequests.length > 0 && !lastViewedTime) {
      // If no last viewed time, consider all requests as new
      setHasNewRequests(true);
    }
  }, [quoteRequests, lastViewedTime]);

  const sortedAndFilteredRequests = quoteRequests
    .filter(request => filterStatus === 'all' || request.status === filterStatus)
    .sort((a, b) => {
      if (sortBy === 'date') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      return b.budget.max - a.budget.max;
    });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'accepted':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Technology': 'bg-blue-100 text-blue-800',
      'Fashion': 'bg-pink-100 text-pink-800',
      'Health & Wellness': 'bg-green-100 text-green-800',
      'Food & Beverage': 'bg-orange-100 text-orange-800',
      'Travel': 'bg-purple-100 text-purple-800',
      'Lifestyle': 'bg-indigo-100 text-indigo-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  const handleRespond = async (requestId: string, response: 'accept' | 'reject') => {
    try {
      setRespondingTo(requestId);
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
      const responseData = await fetch(`${API_BASE_URL}/custom-quotes/${requestId}/${response}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (!responseData.ok) {
        throw new Error(`Failed to ${response} quote request`);
      }

      // Update local state
      setQuoteRequests(prev => 
        prev.map(req => 
          req._id === requestId 
            ? { ...req, status: response === 'accept' ? 'accepted' : 'rejected' }
            : req
        )
      );

      // Close modal and refresh page
      setSelectedRequest(null);
      window.location.reload();

    } catch (error) {
      console.error(`Error ${response}ing quote request:`, error);
      setError(error instanceof Error ? error.message : `Failed to ${response} quote request`);
    } finally {
      setRespondingTo(null);
    }
  };

  const formatBudget = (budget: { min: number; max: number }) => {
    return `$${budget.min.toLocaleString()} - $${budget.max.toLocaleString()}`;
  };

  const isExpired = (deadline: string) => {
    return new Date(deadline) < new Date();
  };

  // Handle section being viewed
  const handleSectionViewed = () => {
    const now = new Date();
    setLastViewedTime(now);
    setHasNewRequests(false);
    localStorage.setItem('quoteRequestsLastViewed', now.toISOString());
    if (onSectionViewed) {
      onSectionViewed();
    }
  };

  // Helper to fetch brand userId by username
  async function getBrandUserIdByUsername(username: string): Promise<string> {
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
    const res = await fetch(`${API_BASE_URL}/brand-profiles/${username}`);
    if (!res.ok) throw new Error('Brand profile not found');
    const data = await res.json();
    // userId may be an object or string
    const userId = data?.data?.userId?._id || data?.data?.userId;
    if (!userId) throw new Error('Brand user ID not found in profile');
    return userId;
  }

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex justify-center items-center py-8">
          <Loader2 className="animate-spin h-8 w-8 text-blue-600" />
          <span className="ml-2 text-gray-600">Loading quote requests...</span>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="bg-white rounded-2xl shadow-md border border-gray-100 p-4 sm:p-6"
      onClick={(e) => {
        // Only trigger if clicking on the container itself, not on interactive elements
        if (e.target === e.currentTarget) {
          handleSectionViewed();
        }
      }}
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 sm:mb-6">
        <div 
          className="flex items-center gap-3 cursor-pointer"
          onClick={handleSectionViewed}
        >
          <h2 className="text-base md:text-xl font-semibold text-gray-900">{title}</h2>
          {hasNewRequests && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 animate-pulse">
              NEW
            </span>
          )}
        </div>
        {showAllLink && (
          <a 
            href="/quote-requests" 
            className="text-blue-600 hover:text-blue-800 text-xs sm:text-sm font-medium"
            onClick={handleSectionViewed}
          >
            View All
          </a>
        )}
      </div>

      <div className="flex gap-2 sm:gap-4 mb-4">
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as 'date' | 'budget')}
          className="rounded-md border-gray-300 text-xs sm:text-sm"
        >
          <option value="date">Sort by Date</option>
          <option value="budget">Sort by Budget</option>
        </select>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="rounded-md border-gray-300 text-xs sm:text-sm"
        >
          <option value="all">All Status</option>
          <option value="pending">Pending</option>
          <option value="accepted">Accepted</option>
          <option value="rejected">Rejected</option>
          <option value="expired">Expired</option>
        </select>
      </div>

      {error && (
        <div className="mb-4 p-4 rounded-md bg-red-50 text-red-800">
          {error}
        </div>
      )}

      <div className="space-y-3 sm:space-y-4">
        {(limit ? sortedAndFilteredRequests.slice(0, limit) : sortedAndFilteredRequests).map((request) => (
          <div
            key={request._id}
            className="border rounded-xl p-4 sm:p-5 hover:shadow-md transition-shadow cursor-pointer h-full"
            onClick={() => setSelectedRequest(request)}
          >
            <div className="flex justify-between items-center mb-2">
              <div className="flex items-center gap-3">
                <img
                  src={request.requesterId?.avatar || '/images/default-avatar.png'}
                  alt={request.requesterId?.fullName || 'Brand User'}
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-sm sm:text-base md:text-lg font-semibold text-gray-900">{request.promotionType}</h3>
                  <p className="text-xs sm:text-sm text-gray-500">@{request.requesterId?.username || 'unknown_brand'}</p>
                </div>
              </div>
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
              </span>
            </div>
            <div className="flex items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-600 mb-2">
              <span>{request.campaignObjective || 'Not provided'}</span>
              <span>
                {typeof request.budget?.min === 'number' && typeof request.budget?.max === 'number'
                  ? `${request.budget.min} - ${request.budget.max} ${request.budget.currency || ''}`
                  : 'Budget not provided'}
              </span>
              <span>
                Due: {request.timeline && request.timeline.endDate ? format(new Date(request.timeline.endDate), 'MMM d, yyyy') : 'Not provided'}
              </span>
            </div>
            <div className="flex flex-wrap gap-2 mb-2">
              {(request.platformPreference && request.platformPreference.length > 0)
                ? request.platformPreference.map((platform) => (
                    <span key={platform} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-medium bg-gray-100 text-gray-800">{platform}</span>
                  ))
                : <span className="text-xs text-gray-400">Platforms not provided</span>
              }
              {(request.contentFormat && request.contentFormat.length > 0)
                ? request.contentFormat.map((format) => (
                    <span key={format} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-medium bg-blue-100 text-blue-800">{format}</span>
                  ))
                : <span className="text-xs text-gray-400">Formats not provided</span>
              }
            </div>
          </div>
        ))}

        {sortedAndFilteredRequests.length === 0 && (
          <div className="text-center py-12">
            <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No quote requests found</h3>
            <p className="text-gray-500">
              {filterStatus === 'all' 
                ? "You don't have any quote requests yet. They will appear here when brands send you requests."
                : `No ${filterStatus} quote requests found.`
              }
            </p>
          </div>
        )}
      </div>
      {/* Modal for details */}
      {selectedRequest && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-1 sm:p-4 z-[9999]">
          <div className="bg-white rounded-lg max-w-2xl sm:max-w-3xl w-full h-[95vh] sm:h-[80vh] overflow-hidden shadow-2xl flex flex-col mx-1 sm:mx-0">
            {/* Header with Back Button */}
            <div className="flex items-center justify-between px-3 sm:px-4 md:px-6 py-3 sm:py-4 border-b border-gray-200 bg-white">
              <div className="flex items-center space-x-2 sm:space-x-4">
                <button
                  onClick={() => setSelectedRequest(null)}
                  className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <h2 className="text-lg sm:text-xl font-bold text-gray-900">Quote Request Details</h2>
              </div>
              <button
                onClick={() => setSelectedRequest(null)}
                className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
              </button>
            </div>

            {/* User Info Section */}
            <div className="px-3 sm:px-4 md:px-6 py-3 sm:py-4 bg-gray-50 border-b border-gray-200">
              <div className="flex items-center space-x-3 sm:space-x-4">
                <div className="relative">
                  <img
                    src={selectedRequest.requesterId?.avatar || '/images/default-avatar.png'}
                    alt={selectedRequest.requesterId?.fullName || 'Brand User'}
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover border-2 border-white shadow-sm"
                  />
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 bg-emerald-500 rounded-full border-2 border-white"></div>
                </div>
                <div className="flex-1">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900">
                    {selectedRequest.requesterId?.fullName || 'Brand info not available'}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600">
                    @{selectedRequest.requesterId?.username || 'brand_username'}
                  </p>
                </div>
                <div className={`px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-xs font-semibold flex items-center gap-1 sm:gap-1.5 ${
                  selectedRequest.status === 'pending' 
                    ? 'bg-amber-100 text-amber-800' 
                    : selectedRequest.status === 'accepted' 
                    ? 'bg-emerald-100 text-emerald-800' 
                    : selectedRequest.status === 'rejected' 
                    ? 'bg-red-100 text-red-800' 
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  <Clock className="w-3 h-3" />
                  {selectedRequest.status ? selectedRequest.status.charAt(0).toUpperCase() + selectedRequest.status.slice(1) : 'Status'}
                </div>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto">
              {/* Order Summary Section */}
              <div className="bg-purple-600 px-3 sm:px-4 md:px-6 py-2 sm:py-3">
                <div className="flex items-center text-white">
                  <div className="p-1 sm:p-1.5 bg-white/20 rounded-lg mr-2 sm:mr-3">
                    <Info className="w-3 h-3 sm:w-4 sm:h-4" />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold uppercase tracking-wide">Order Summary</span>
                </div>
              </div>
              <div className="p-3 sm:p-4 md:p-6 border-b border-gray-100">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Timeline</p>
                    <p className="text-sm font-semibold text-gray-900">
                      {selectedRequest.timeline && selectedRequest.timeline.startDate && selectedRequest.timeline.endDate
                        ? `${format(new Date(selectedRequest.timeline.startDate), 'MMM d')} - ${format(new Date(selectedRequest.timeline.endDate), 'MMM d')}`
                        : 'Not set'}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Budget</p>
                    <p className="text-sm font-semibold text-gray-900">
                      {typeof selectedRequest.budget?.min === 'number' && typeof selectedRequest.budget?.max === 'number'
                        ? `${selectedRequest.budget.min} - ${selectedRequest.budget.max} ${selectedRequest.budget.currency || ''}`
                        : 'Not set'}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Deliverable</p>
                    <p className="text-sm font-semibold text-gray-900">
                      {selectedRequest.promotionType || 'Promotion'}
                    </p>
                  </div>
                </div>
              </div>
              {/* Campaign Details Section */}
              <div className="bg-blue-600 px-4 sm:px-6 py-3">
                <div className="flex items-center text-white">
                  <div className="p-1.5 bg-white/20 rounded-lg mr-3">
                    <Info className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-semibold uppercase tracking-wide">Campaign Details</span>
                </div>
              </div>
              <div className="p-4 sm:p-6">
                
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Deliverable</label>
                      <p className="text-sm font-semibold text-gray-900 mt-1">
                        {selectedRequest.promotionType || 'Not provided'}
                      </p>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Campaign Objective</label>
                      <p className="text-sm font-semibold text-gray-900 mt-1">
                        {selectedRequest.campaignObjective || 'Not provided'}
                      </p>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Target Demographics</label>
                      <p className="text-sm font-semibold text-gray-900 mt-1">
                        {selectedRequest.audienceTargeting?.demographics || 'Not provided'}
                      </p>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Platforms</label>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {(selectedRequest.platformPreference && selectedRequest.platformPreference.length > 0) 
                          ? selectedRequest.platformPreference.map((platform, index) => (
                              <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                                {platform}
                              </span>
                            ))
                          : <span className="text-sm text-gray-500">Not provided</span>
                        }
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Content Guidelines</label>
                      <p className="text-sm font-semibold text-gray-900 mt-1">
                        {selectedRequest.contentGuidelines || 'Not provided'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Enhanced Attachments Section */}
              {selectedRequest.attachments && selectedRequest.attachments.length > 0 && (
                <div className="p-6 border-t border-gray-100">
                  <div className="flex items-center mb-4">
                    <div className="p-2 bg-emerald-100 rounded-lg mr-3">
                      <FileText className="w-5 h-5 text-emerald-600" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">Project Attachments</h3>
                  </div>
                    
                  <div className="grid grid-cols-1 gap-3">
                    {selectedRequest.attachments.map((url, idx) => {
                      const filename = url.split('/').pop() || `Attachment ${idx + 1}`;
                      const fileType = url.toLowerCase().includes('.pdf') ? 'PDF' :
                        url.toLowerCase().includes('.doc') ? 'DOC' :
                        url.toLowerCase().includes('.jpg') || url.toLowerCase().includes('.png') || url.toLowerCase().includes('.jpeg') ? 'IMG' :
                        url.toLowerCase().includes('.mp4') || url.toLowerCase().includes('.mov') ? 'VID' :
                        'FILE';
                      
                      return (
                        <a
                          key={idx}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-gray-300 transition-all duration-200 hover:bg-gray-100"
                        >
                          <div className="flex items-center space-x-3">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${
                              fileType === 'PDF' ? 'bg-red-100 text-red-700' :
                              fileType === 'DOC' ? 'bg-blue-100 text-blue-700' :
                              fileType === 'IMG' ? 'bg-emerald-100 text-emerald-700' :
                              fileType === 'VID' ? 'bg-purple-100 text-purple-700' :
                              'bg-gray-100 text-gray-700'
                            }`}>
                              {fileType === 'PDF' ? '📄' : fileType === 'DOC' ? '📝' : fileType === 'IMG' ? '🖼️' : fileType === 'VID' ? '🎥' : '📎'}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-gray-900 font-medium text-sm truncate">
                                {filename}
                              </p>
                              <p className="text-gray-500 text-xs">
                                {fileType} Document
                              </p>
                            </div>
                          </div>
                          <Eye className="w-4 h-4 text-gray-400" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Private Event Details */}
              {selectedRequest.isPrivateEvent && selectedRequest.eventDetails && (
                <div className="p-6 border-t border-gray-100">
                  <div className="flex items-center mb-4">
                    <div className="p-2 bg-purple-100 rounded-lg mr-3">
                      <Calendar className="w-5 h-5 text-purple-600" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">Private Event Details</h3>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Event Name</label>
                      <p className="text-sm font-semibold text-gray-900 mt-1">
                        {selectedRequest.eventDetails.eventName || 'Not provided'}
                      </p>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Event Type</label>
                      <p className="text-sm font-semibold text-gray-900 mt-1">
                        {selectedRequest.eventDetails.eventType || 'Not provided'}
                      </p>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Event Date</label>
                      <p className="text-sm font-semibold text-gray-900 mt-1">
                        {selectedRequest.eventDetails.eventDate ? format(new Date(selectedRequest.eventDetails.eventDate), 'MMM d, yyyy') : 'Not provided'}
                      </p>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Location</label>
                      <p className="text-sm font-semibold text-gray-900 mt-1">
                        {selectedRequest.eventDetails.eventLocation || 'Not provided'}
                      </p>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Expected Attendance</label>
                      <p className="text-sm font-semibold text-gray-900 mt-1">
                        {selectedRequest.eventDetails.expectedAttendance ? `${selectedRequest.eventDetails.expectedAttendance} people` : 'Not provided'}
                      </p>
                    </div>
                    {selectedRequest.eventDetails.eventDescription && (
                      <div>
                        <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Event Description</label>
                        <p className="text-sm font-semibold text-gray-900 mt-1">
                          {selectedRequest.eventDetails.eventDescription}
                        </p>
                      </div>
                    )}
                    {selectedRequest.eventDetails.specialRequirements && (
                      <div>
                        <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Special Requirements</label>
                        <p className="text-sm font-semibold text-gray-900 mt-1">
                          {selectedRequest.eventDetails.specialRequirements}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Sticky Footer with Action Buttons */}
            <div className="flex-shrink-0 border-t border-gray-200 bg-white px-3 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4">
              <div className="flex flex-col sm:flex-row justify-end gap-1.5 sm:gap-2 md:gap-3">
                  {selectedRequest.status === 'pending' && (
                    <>
                      <button
                        className="group inline-flex items-center px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 border-2 border-red-200 text-xs sm:text-sm font-semibold rounded-lg sm:rounded-xl text-red-700 bg-white hover:bg-red-50 hover:border-red-300 focus:outline-none focus:ring-4 focus:ring-red-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                        disabled={respondingTo === selectedRequest._id}
                        onClick={() => handleRespond(selectedRequest._id, 'reject')}
                      >
                        {respondingTo === selectedRequest._id ? (
                          <>
                            <span className="animate-spin w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-1.5 md:mr-2 border-2 border-red-600 border-t-transparent rounded-full"></span>
                            <span>Denying...</span>
                          </>
                        ) : (
                          <>
                            <X className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-1.5 md:mr-2 group-hover:rotate-90 transition-transform duration-300" />
                            <span>Deny</span>
                          </>
                        )}
                      </button>
                      <button
                        className="group inline-flex items-center px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 border-2 border-transparent text-xs sm:text-sm font-semibold rounded-lg sm:rounded-xl text-white bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 focus:outline-none focus:ring-4 focus:ring-emerald-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                        disabled={respondingTo === selectedRequest._id}
                        onClick={() => handleRespond(selectedRequest._id, 'accept')}
                      >
                        {respondingTo === selectedRequest._id ? (
                          <>
                            <span className="animate-spin w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-1.5 md:mr-2 border-2 border-white border-t-transparent rounded-full"></span>
                            <span>Accepting...</span>
                          </>
                        ) : (
                          <>
                            <Check className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-1.5 md:mr-2 group-hover:scale-110 transition-transform duration-300" />
                            <span>Accept</span>
                          </>
                        )}
                      </button>
                    </>
                  )}
                  <button
                    className="group inline-flex items-center px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 border-2 border-transparent text-xs sm:text-sm font-semibold rounded-lg sm:rounded-xl text-white bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 focus:outline-none focus:ring-4 focus:ring-blue-200 transition-all duration-300"
                    onClick={() => { setShowContactModal(true); setContactMessage(''); setContactSuccess(false); }}
                  >
                    <MessageSquare className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-1.5 md:mr-2 group-hover:scale-110 transition-transform duration-300" />
                    <span>Contact Brand</span>
                  </button>
                </div>
              </div>
          </div>
        </div>
      )}
      
      {/* Enhanced Contact Brand Modal */}
      {showContactModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg relative border border-gray-200/50 overflow-hidden">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 px-8 py-6 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="p-2 bg-white/20 rounded-xl">
                    <MessageSquare className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">Contact Brand</h3>
                    <p className="text-blue-100 text-sm">Send a message to {selectedRequest?.requesterId?.fullName || 'the brand'}</p>
                  </div>
                </div>
                <button
                  className="p-2 rounded-xl hover:bg-white/20 transition-all duration-200 group"
                  onClick={() => setShowContactModal(false)}
                >
                  <X className="w-6 h-6 group-hover:rotate-90 transition-transform duration-200" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-8">
                    {contactSuccess ? (
                      <div className="text-center py-8">
                        <div className="w-20 h-20 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                          <Check className="w-10 h-10 text-emerald-600" />
                        </div>
                        <h4 className="text-2xl font-bold text-gray-900 mb-3">Message Sent!</h4>
                        <p className="text-emerald-600 font-semibold text-lg">Your message has been sent successfully.</p>
                        <div className="mt-6">
                          <div className="w-12 h-1 bg-emerald-500 rounded-full mx-auto"></div>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="mb-8">
                          <label className="block text-sm font-semibold text-gray-700 mb-3">
                            Your Message
                          </label>
                          <textarea
                            className="w-full border-2 border-gray-200 rounded-2xl p-6 min-h-[140px] focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-400 text-base resize-none transition-all duration-200 placeholder-gray-400"
                            placeholder="Type your message to the brand..."
                            value={contactMessage}
                            onChange={e => setContactMessage(e.target.value)}
                            disabled={sendingMessage}
                          />
                          <div className="flex justify-between items-center mt-2">
                            <span className="text-xs text-gray-500">
                              {contactMessage.length}/500 characters
                            </span>
                            <span className="text-xs text-gray-400">
                              Be professional and clear
                            </span>
                          </div>
                        </div>
                        
                        <button
                          className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-4 rounded-2xl font-bold text-lg hover:from-blue-600 hover:to-indigo-700 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-0.5"
                          disabled={!contactMessage.trim() || sendingMessage}
                          onClick={async () => {
                            if (!contactMessage.trim()) return;
                            setSendingMessage(true);
                            try {
                              // Fetch the brand's user ObjectId by username (brand endpoint)
                              const username = selectedRequest?.requesterId?.username;
                              let receiverId = null;
                              if (username) {
                                receiverId = await getBrandUserIdByUsername(username);
                              } else {
                                throw new Error('Brand username not found.');
                              }
                              await sendMessageToCreator({
                                receiverId,
                                content: contactMessage,
                              });
                              setContactSuccess(true);
                              toast.success('Message sent successfully!');
                              setTimeout(() => {
                                setShowContactModal(false);
                                setContactSuccess(false);
                                setContactMessage('');
                              }, 1200);
                            } catch (err: any) {
                              toast.error(err?.message || 'Failed to send message');
                            } finally {
                              setSendingMessage(false);
                            }
                          }}
                        >
                          {sendingMessage ? (
                            <div className="flex items-center justify-center">
                              <span className="animate-spin w-5 h-5 mr-3 border-2 border-white border-t-transparent rounded-full"></span>
                              <span>Sending Message...</span>
                            </div>
                          ) : (
                            <div className="flex items-center justify-center">
                              <MessageSquare className="w-5 h-5 mr-3" />
                              <span>Send Message</span>
                            </div>
                          )}
                        </button>
                      </>
                    )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 