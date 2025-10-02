import React, { useEffect, useRef } from 'react';
import { X, CheckCircle, Calendar, DollarSign, MessageSquare, MapPin, Users, FileText, Clock, Star, CreditCard, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface QuoteAcceptedModalProps {
  isOpen: boolean;
  onClose: () => void;
  onForceOpen?: () => void; // Function to force open the modal
  onPaymentInitiated?: (quoteId: string) => void; // Function to remove from pending list
  quoteRequest: {
    _id: string;
    creatorId: {
      _id: string;
      fullName: string;
      username: string;
      avatar?: string;
    };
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
    paymentStatus?: string;
  } | null;
}

const QuoteAcceptedModal: React.FC<QuoteAcceptedModalProps> = ({ isOpen, onClose, onForceOpen, onPaymentInitiated, quoteRequest }) => {
  const router = useRouter();
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const hasPaidRef = useRef<boolean>(false);

  // Set up the 5-minute timer to reopen the popup
  useEffect(() => {
    if (isOpen && quoteRequest && !hasPaidRef.current) {
      // Clear any existing interval
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }

      // Set up new interval for 5 minutes (300,000 ms)
      intervalRef.current = setInterval(() => {
        if (!hasPaidRef.current && onForceOpen) {
          onForceOpen();
        }
      }, 5 * 60 * 1000); // 5 minutes

      // Cleanup function
      return () => {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
      };
    }
  }, [isOpen, quoteRequest, onForceOpen]);

  // Cleanup interval when component unmounts
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  if (!isOpen || !quoteRequest) return null;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatCurrency = (amount: number, currency: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency === 'INR' ? 'INR' : 'USD'
    }).format(amount);
  };

  const handlePayNow = () => {
    // Mark that user has initiated payment
    hasPaidRef.current = true;
    
    // Clear the interval since user is going to pay
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    
    // Notify parent component that payment was initiated
    if (onPaymentInitiated) {
      onPaymentInitiated(quoteRequest._id);
    }
    
    // Redirect to checkout with quote request details
    const params = new URLSearchParams({
      quoteRequestId: quoteRequest._id,
      creatorId: quoteRequest.creatorId.username,
      amount: String(quoteRequest.budget.max || quoteRequest.budget.min),
      promotionType: quoteRequest.promotionType || '',
    });
    router.push(`/checkout?${params.toString()}`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="relative bg-gradient-to-r from-green-500 to-emerald-600 rounded-t-2xl p-6 text-white">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold">Quote Request Accepted!</h2>
                  <p className="text-green-100 mt-1">Your quote request has been accepted by the creator</p>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 border border-white/30">
                    <div className="flex items-center space-x-2">
                      <CreditCard className="w-5 h-5 text-white" />
                      <span className="text-white font-semibold text-sm">Paid</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Creator Info */}
          <div className="bg-gray-50 rounded-xl p-4 mb-6">
            <div className="flex items-center space-x-4">
              <img
                src={quoteRequest.creatorId?.avatar || '/images/default-avatar.png'}
                alt={quoteRequest.creatorId?.fullName || 'Creator'}
                className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-md"
              />
              <div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {quoteRequest.creatorId?.fullName || 'Unknown Creator'}
                </h3>
                <p className="text-gray-600">@{quoteRequest.creatorId?.username || 'unknown_creator'}</p>
                <div className="flex items-center mt-2">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500 mr-1" />
                  <span className="text-sm text-gray-600">Top Rated Creator</span>
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Left Column - Order Details */}
            <div className="space-y-4">
              <div className="bg-white border border-gray-200 rounded-xl p-4">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                  <MessageSquare className="w-5 h-5 mr-2 text-purple-600" />
                  Campaign Details
                </h4>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Type:</span>
                    <span className="ml-2 text-gray-900">{quoteRequest.promotionType}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Objective:</span>
                    <span className="ml-2 text-gray-900">{quoteRequest.campaignObjective}</span>
                  </div>
                  {quoteRequest.platformPreference && quoteRequest.platformPreference.length > 0 && (
                    <div>
                      <span className="font-medium text-gray-700">Platforms:</span>
                      <span className="ml-2 text-gray-900">{quoteRequest.platformPreference.join(', ')}</span>
                    </div>
                  )}
                  {quoteRequest.contentFormat && quoteRequest.contentFormat.length > 0 && (
                    <div>
                      <span className="font-medium text-gray-700">Content Format:</span>
                      <span className="ml-2 text-gray-900">{quoteRequest.contentFormat.join(', ')}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-4">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                  <Calendar className="w-5 h-5 mr-2 text-blue-600" />
                  Timeline
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-2 text-gray-500" />
                    <span className="text-gray-900">
                      {formatDate(quoteRequest.timeline.startDate)} - {formatDate(quoteRequest.timeline.endDate)}
                    </span>
                  </div>
                </div>
              </div>

              {quoteRequest.isPrivateEvent && quoteRequest.eventDetails && (
                <div className="bg-white border border-gray-200 rounded-xl p-4">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <MapPin className="w-5 h-5 mr-2 text-red-600" />
                    Event Details
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="font-medium text-gray-700">Event:</span>
                      <span className="ml-2 text-gray-900">{quoteRequest.eventDetails.eventName}</span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Type:</span>
                      <span className="ml-2 text-gray-900">{quoteRequest.eventDetails.eventType}</span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Date:</span>
                      <span className="ml-2 text-gray-900">{formatDate(quoteRequest.eventDetails.eventDate)}</span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Location:</span>
                      <span className="ml-2 text-gray-900">{quoteRequest.eventDetails.eventLocation}</span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Attendance:</span>
                      <span className="ml-2 text-gray-900">{quoteRequest.eventDetails.expectedAttendance} people</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right Column - Budget & Audience */}
            <div className="space-y-4">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold text-gray-900 flex items-center">
                    <DollarSign className="w-5 h-5 mr-2 text-green-600" />
                    Budget
                  </h4>
                  <div className="flex items-center space-x-2 bg-green-100 text-green-800 px-3 py-1 rounded-full border border-green-200">
                    <CreditCard className="w-4 h-4" />
                    <span className="text-sm font-semibold">Paid</span>
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">
                    {formatCurrency(quoteRequest.budget.max || quoteRequest.budget.min, quoteRequest.budget.currency)}
                  </div>
                  {quoteRequest.budget.min !== quoteRequest.budget.max && (
                    <p className="text-sm text-gray-600">
                      Range: {formatCurrency(quoteRequest.budget.min, quoteRequest.budget.currency)} - {formatCurrency(quoteRequest.budget.max, quoteRequest.budget.currency)}
                    </p>
                  )}
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-4">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                  <Users className="w-5 h-5 mr-2 text-purple-600" />
                  Target Audience
                </h4>
                <div className="space-y-2 text-sm">
                  {quoteRequest.audienceTargeting.demographics && (
                    <div>
                      <span className="font-medium text-gray-700">Demographics:</span>
                      <span className="ml-2 text-gray-900">{quoteRequest.audienceTargeting.demographics}</span>
                    </div>
                  )}
                  {quoteRequest.audienceTargeting.interests && (
                    <div>
                      <span className="font-medium text-gray-700">Interests:</span>
                      <span className="ml-2 text-gray-900">{quoteRequest.audienceTargeting.interests}</span>
                    </div>
                  )}
                  {quoteRequest.audienceTargeting.geography && (
                    <div>
                      <span className="font-medium text-gray-700">Geography:</span>
                      <span className="ml-2 text-gray-900">{quoteRequest.audienceTargeting.geography}</span>
                    </div>
                  )}
                </div>
              </div>

              {quoteRequest.contentGuidelines && (
                <div className="bg-white border border-gray-200 rounded-xl p-4">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <FileText className="w-5 h-5 mr-2 text-blue-600" />
                    Content Guidelines
                  </h4>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {quoteRequest.contentGuidelines}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Attachments */}
          {quoteRequest.attachments && quoteRequest.attachments.length > 0 && (
            <div className="bg-white border border-gray-200 rounded-xl p-4 mb-6">
              <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                <FileText className="w-5 h-5 mr-2 text-gray-600" />
                Reference Materials
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {quoteRequest.attachments.map((url, index) => {
                  const filename = url.split('/').pop() || `Attachment ${index + 1}`;
                  return (
                    <a
                      key={index}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center p-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <FileText className="w-4 h-4 text-gray-500 mr-2" />
                      <span className="text-sm text-gray-700 truncate">{filename}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200">
            <button
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors"
            >
              Close
            </button>
            
            {/* Pay Now Button - Show only if not paid */}
            {quoteRequest.paymentStatus !== 'paid' && quoteRequest.paymentStatus !== 'completed' ? (
              <button
                onClick={handlePayNow}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl font-semibold hover:from-emerald-600 hover:to-emerald-700 transition-all transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                <DollarSign className="w-5 h-5" />
                <span>Pay Now</span>
              </button>
            ) : (
              <button
                disabled
                className="flex-1 px-6 py-3 bg-gradient-to-r from-gray-400 to-gray-500 text-white rounded-xl font-semibold cursor-not-allowed opacity-75 flex items-center justify-center space-x-2"
              >
                <CheckCircle className="w-5 h-5" />
                <span>Paid</span>
              </button>
            )}
            
            <button
              onClick={() => {
                // Navigate to order management or dashboard
                router.push('/brand-dashboard?tab=orders');
                onClose();
              }}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all transform hover:scale-105 flex items-center justify-center space-x-2"
            >
              <MessageSquare className="w-5 h-5" />
              <span>View Order Details</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuoteAcceptedModal;