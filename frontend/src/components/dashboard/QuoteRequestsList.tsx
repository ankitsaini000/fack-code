import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'react-toastify';
import { Calendar, DollarSign, MessageSquare, CheckCircle, XCircle, Clock, MapPin, Users, FileText } from 'lucide-react';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import 'react-toastify/dist/ReactToastify.css';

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
  timeline: {
    startDate: string;
    endDate: string;
    deliveryDeadlines: string;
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
    specialRequirements: string;
  };
}

export default function QuoteRequestsList() {
  const { user } = useAuth();
  const [quoteRequests, setQuoteRequests] = useState<QuoteRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedRequest, setSelectedRequest] = useState<QuoteRequest | null>(null);

  useEffect(() => {
    if (user?._id) {
      fetchQuoteRequests();
    } else {
      setLoading(false);
      setError('User not authenticated or ID not available.');
      console.error('User ID not available for fetching quote requests.');
    }
  }, [user?._id]);

  const fetchQuoteRequests = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      if (!user?._id) {
        throw new Error('User ID is missing for API request');
      }

      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/custom-quotes/creator/${user._id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setQuoteRequests(response.data.data);
      console.log('Successfully fetched quote requests:', response.data.data);
    } catch (err: any) {
      console.error('Error fetching quote requests:', err);
      setError(err.response?.data?.message || err.message || 'Failed to fetch quote requests');
      toast.error('Failed to fetch quote requests');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (requestId: string, status: 'accepted' | 'rejected', response?: string) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      await axios.patch(
        `${process.env.NEXT_PUBLIC_API_URL}/custom-quotes/${requestId}/status`,
        { status, response },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success(`Quote request ${status}`);
      fetchQuoteRequests();
      setSelectedRequest(null);
    } catch (err: any) {
      console.error('Error updating quote request:', err);
      toast.error('Failed to update quote request');
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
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
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Quote Requests</h2>
      
      {quoteRequests.length === 0 ? (
        <div className="text-center text-gray-500 py-8">
          <MessageSquare className="w-12 h-12 mx-auto mb-4 text-gray-400" />
          <p>No quote requests yet</p>
        </div>
      ) : (
        <div className="grid gap-6">
          {quoteRequests.map((request) => (
            <div
              key={request._id}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => setSelectedRequest(request)}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-4">
                  <img
                    src={request.requesterId?.avatar || '/images/default-avatar.png'}
                    alt={request.requesterId?.fullName || 'Brand User'}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="font-semibold text-gray-900">{request.requesterId?.fullName || 'Unknown Brand'}</h3>
                    <p className="text-sm text-gray-500">@{request.requesterId?.username || 'unknown_brand'}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(request.status)}`}>
                  {getStatusIcon(request.status)}
                  {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center text-gray-600">
                  <Calendar className="w-5 h-5 mr-2" />
                  <span className="text-sm">
                    {formatDate(request.timeline.startDate)} - {formatDate(request.timeline.endDate)}
                  </span>
                </div>
                <div className="flex items-center text-gray-600">
                  <DollarSign className="w-5 h-5 mr-2" />
                  <span className="text-sm">
                    {request.budget.min} - {request.budget.max} {request.budget.currency}
                  </span>
                </div>
                <div className="flex items-center text-gray-600">
                  <MessageSquare className="w-5 h-5 mr-2" />
                  <span className="text-sm">{request.promotionType}</span>
                </div>
              </div>

              {/* Attachments Section */}
              {request.attachments && request.attachments.length > 0 && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <FileText className="w-5 h-5" /> Attachments
                  </h4>
                  <div className="space-y-2">
                    {request.attachments.map((url, index) => {
                      // Extract filename from URL
                      const filename = url.split('/').pop() || `Attachment ${index + 1}`;
                      // Determine file type icon
                      const fileType = url.toLowerCase().includes('.pdf') ? 'PDF' :
                                     url.toLowerCase().includes('.doc') ? 'DOC' :
                                     url.toLowerCase().includes('.jpg') || url.toLowerCase().includes('.png') ? 'IMG' :
                                     'FILE';
                      
                      return (
                        <a
                          key={index}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between p-2 bg-white rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                        >
                          <div className="flex items-center space-x-3">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                              fileType === 'PDF' ? 'bg-red-100 text-red-600' :
                              fileType === 'DOC' ? 'bg-blue-100 text-blue-600' :
                              fileType === 'IMG' ? 'bg-green-100 text-green-600' :
                              'bg-gray-100 text-gray-600'
                            }`}>
                              {fileType}
                            </div>
                            <span className="text-sm text-gray-700 truncate max-w-[200px]">
                              {filename}
                            </span>
                          </div>
                          <svg
                            className="w-5 h-5 text-gray-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                            />
                          </svg>
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}

              {request.isPrivateEvent && request.eventDetails && (
                <div className="mt-6 p-4 bg-purple-50 rounded-lg border border-purple-100">
                  <h4 className="font-semibold text-purple-900 mb-3 flex items-center gap-2">
                    <Calendar className="w-5 h-5" /> Private Event Details
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-purple-800">Event Name</p>
                      <p className="text-gray-700">{request.eventDetails.eventName}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-purple-800">Event Type</p>
                      <p className="text-gray-700">{request.eventDetails.eventType}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-purple-800">Event Date</p>
                      <p className="text-gray-700">{formatDate(request.eventDetails.eventDate)}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-purple-800">Location</p>
                      <p className="text-gray-700 flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {request.eventDetails.eventLocation}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-purple-800">Expected Attendance</p>
                      <p className="text-gray-700 flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {request.eventDetails.expectedAttendance} people
                      </p>
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="text-sm font-medium text-purple-800">Event Description</p>
                    <p className="text-gray-700 mt-1">{request.eventDetails.eventDescription}</p>
                  </div>
                  {request.eventDetails.specialRequirements && (
                    <div className="mt-4">
                      <p className="text-sm font-medium text-purple-800">Special Requirements</p>
                      <p className="text-gray-700 mt-1">{request.eventDetails.specialRequirements}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Modern Modal for viewing request details */}
      {selectedRequest && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 z-50">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[95vh] overflow-hidden shadow-2xl border border-gray-200/50">
            <div className="overflow-y-auto max-h-[95vh]">
              {/* Modern Header Section with Enhanced Gradient */}
              <div className="relative bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 px-8 py-8 text-white overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-30">
                  <div className="w-full h-full" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    backgroundRepeat: 'repeat'
                  }}></div>
                </div>
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-6">
                      <div className="relative group">
                        <div className="absolute inset-0 bg-white/20 rounded-full blur-lg group-hover:blur-xl transition-all duration-300"></div>
                        <img
                          src={selectedRequest.requesterId?.avatar || '/images/default-avatar.png'}
                          alt={selectedRequest.requesterId?.fullName || 'Brand User'}
                          className="relative w-20 h-20 rounded-full object-cover border-4 border-white/30 shadow-2xl group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-emerald-500 rounded-full border-3 border-white shadow-lg flex items-center justify-center">
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                      </div>
                      <div>
                        <h2 className="text-3xl font-bold text-white mb-1 tracking-tight">
                          {selectedRequest.requesterId?.fullName || 'Brand info not available'}
                        </h2>
                        <p className="text-indigo-100 text-base font-medium">
                          @{selectedRequest.requesterId?.username || 'brand_username'}
                        </p>
                        <div className="flex items-center mt-2">
                          <div className="w-2 h-2 bg-emerald-400 rounded-full mr-2 animate-pulse"></div>
                          <span className="text-sm text-indigo-100">Active now</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className={`px-5 py-2.5 rounded-2xl text-sm font-semibold flex items-center gap-2 shadow-lg ${
                        selectedRequest.status === 'pending' 
                          ? 'bg-amber-100 text-amber-800 border border-amber-200' 
                          : selectedRequest.status === 'accepted' 
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' 
                          : selectedRequest.status === 'rejected' 
                          ? 'bg-red-100 text-red-800 border border-red-200' 
                          : 'bg-gray-100 text-gray-800 border border-gray-200'
                      }`}>
                        <Clock className="w-4 h-4" />
                        {selectedRequest.status ? selectedRequest.status.charAt(0).toUpperCase() + selectedRequest.status.slice(1) : 'Status'}
                      </div>
                      <button
                        onClick={() => setSelectedRequest(null)}
                        className="p-3 rounded-2xl hover:bg-white/20 transition-all duration-200 group"
                      >
                        <XCircle className="w-6 h-6 group-hover:rotate-90 transition-transform duration-200" />
                      </button>
                    </div>
                  </div>
                  
                  {/* Enhanced Summary Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 group">
                      <div className="flex items-center text-white mb-3">
                        <div className="p-2 bg-white/20 rounded-xl mr-3 group-hover:bg-white/30 transition-colors duration-300">
                          <Calendar className="w-5 h-5" />
                        </div>
                        <span className="text-sm font-semibold uppercase tracking-wide">Timeline</span>
                      </div>
                      <p className="text-white font-medium text-lg">
                        {formatDate(selectedRequest.timeline.startDate)} - {formatDate(selectedRequest.timeline.endDate)}
                      </p>
                    </div>
                    
                    <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 group">
                      <div className="flex items-center text-white mb-3">
                        <div className="p-2 bg-white/20 rounded-xl mr-3 group-hover:bg-white/30 transition-colors duration-300">
                          <DollarSign className="w-5 h-5" />
                        </div>
                        <span className="text-sm font-semibold uppercase tracking-wide">Budget</span>
                      </div>
                      <p className="text-white font-medium text-lg">
                        {selectedRequest.budget.min} - {selectedRequest.budget.max} {selectedRequest.budget.currency}
                      </p>
                    </div>
                    
                    <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 group">
                      <div className="flex items-center text-white mb-3">
                        <div className="p-2 bg-white/20 rounded-xl mr-3 group-hover:bg-white/30 transition-colors duration-300">
                          <MessageSquare className="w-5 h-5" />
                        </div>
                        <span className="text-sm font-semibold uppercase tracking-wide">Type</span>
                      </div>
                      <p className="text-white font-medium text-lg truncate">
                        {selectedRequest.promotionType}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Modern Action Buttons Section */}
              <div className="px-8 py-6 bg-gradient-to-r from-gray-50 to-gray-100/50 border-b border-gray-200/50">
                <div className="flex flex-col sm:flex-row justify-end gap-4">
                  {selectedRequest.status === 'pending' && (
                    <>
                      <button
                        className="group inline-flex items-center px-8 py-4 border-2 border-red-200 text-base font-semibold rounded-2xl text-red-700 bg-white hover:bg-red-50 hover:border-red-300 focus:outline-none focus:ring-4 focus:ring-red-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                        onClick={() => handleStatusUpdate(selectedRequest._id, 'rejected')}
                      >
                        <XCircle className="w-5 h-5 mr-3 group-hover:rotate-90 transition-transform duration-300" />
                        <span>Decline Request</span>
                      </button>
                      <button
                        className="group inline-flex items-center px-8 py-4 border-2 border-transparent text-base font-semibold rounded-2xl text-white bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 focus:outline-none focus:ring-4 focus:ring-emerald-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-0.5"
                        onClick={() => handleStatusUpdate(selectedRequest._id, 'accepted')}
                      >
                        <CheckCircle className="w-5 h-5 mr-3 group-hover:scale-110 transition-transform duration-300" />
                        <span>Accept Request</span>
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Enhanced Campaign Details Section */}
              <div className="px-8 py-8 bg-white">
                <div className="bg-gradient-to-br from-white to-gray-50/50 border border-gray-200/50 rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="flex items-center mb-8">
                    <div className="p-3 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl mr-4 shadow-lg">
                      <MessageSquare className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h4 className="text-2xl font-bold text-gray-900">Campaign Details</h4>
                      <p className="text-gray-600 text-sm mt-1">Comprehensive project information</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <div className="group">
                        <div className="flex items-center mb-2">
                          <div className="w-2 h-2 bg-indigo-500 rounded-full mr-3 group-hover:scale-125 transition-transform duration-200"></div>
                          <span className="text-sm font-bold text-gray-700 uppercase tracking-wide">Campaign Objective</span>
                        </div>
                        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
                          <p className="text-gray-900 font-medium leading-relaxed">
                            {selectedRequest.campaignObjective}
                          </p>
                        </div>
                      </div>
                      
                      <div className="group">
                        <div className="flex items-center mb-2">
                          <div className="w-2 h-2 bg-purple-500 rounded-full mr-3 group-hover:scale-125 transition-transform duration-200"></div>
                          <span className="text-sm font-bold text-gray-700 uppercase tracking-wide">Platforms</span>
                        </div>
                        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
                          <div className="flex flex-wrap gap-2">
                            {selectedRequest.platformPreference.map((platform, index) => (
                              <span key={index} className="px-3 py-1.5 bg-gradient-to-r from-purple-100 to-indigo-100 text-purple-800 text-sm font-medium rounded-full border border-purple-200">
                                {platform}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      <div className="group">
                        <div className="flex items-center mb-2">
                          <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3 group-hover:scale-125 transition-transform duration-200"></div>
                          <span className="text-sm font-bold text-gray-700 uppercase tracking-wide">Content Guidelines</span>
                        </div>
                        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
                          <p className="text-gray-900 font-medium leading-relaxed">
                            {selectedRequest.contentGuidelines}
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      <div className="group">
                        <div className="flex items-center mb-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mr-3 group-hover:scale-125 transition-transform duration-200"></div>
                          <span className="text-sm font-bold text-gray-700 uppercase tracking-wide">Content Formats</span>
                        </div>
                        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
                          <div className="flex flex-wrap gap-2">
                            {selectedRequest.contentFormat.map((format, index) => (
                              <span key={index} className="px-3 py-1.5 bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800 text-sm font-medium rounded-full border border-blue-200">
                                {format}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      <div className="group">
                        <div className="flex items-center mb-2">
                          <div className="w-2 h-2 bg-pink-500 rounded-full mr-3 group-hover:scale-125 transition-transform duration-200"></div>
                          <span className="text-sm font-bold text-gray-700 uppercase tracking-wide">Timeline</span>
                        </div>
                        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
                          <p className="text-gray-900 font-medium leading-relaxed">
                            {formatDate(selectedRequest.timeline.startDate)} - {formatDate(selectedRequest.timeline.endDate)}
                          </p>
                          {selectedRequest.timeline.deliveryDeadlines && (
                            <p className="text-gray-600 text-sm mt-2">
                              <strong>Deadlines:</strong> {selectedRequest.timeline.deliveryDeadlines}
                            </p>
                          )}
                        </div>
                      </div>
                      
                      <div className="group">
                        <div className="flex items-center mb-2">
                          <div className="w-2 h-2 bg-orange-500 rounded-full mr-3 group-hover:scale-125 transition-transform duration-200"></div>
                          <span className="text-sm font-bold text-gray-700 uppercase tracking-wide">Budget Range</span>
                        </div>
                        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
                          <p className="text-gray-900 font-medium leading-relaxed text-lg">
                            {selectedRequest.budget.min} - {selectedRequest.budget.max} {selectedRequest.budget.currency}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 