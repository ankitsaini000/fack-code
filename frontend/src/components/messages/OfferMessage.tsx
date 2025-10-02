import React, { useState } from 'react';
import { DollarSign, Clock, Calendar, CheckCircle, XCircle, MessageSquare, ChevronDown, ChevronUp, Send } from 'lucide-react';
import { acceptOffer, rejectOffer, counterOffer, createOffer } from '@/services/api';
import { toast } from 'react-toastify';
import { useRouter } from 'next/navigation';

interface OfferMessageProps {
  offer: {
    _id: string;
    conversationId: string;
    type: 'brand_to_creator' | 'creator_to_brand';
    service: string;
    description: string;
    price: number;
    currency: string;
    deliveryTime: number;
    revisions: number;
    deliverables: string[];
    terms: string;
    validUntil: string;
    status: 'pending' | 'accepted' | 'rejected' | 'expired' | 'countered';
    counterOffer?: {
      price: number;
      deliveryTime: number;
      revisions: number;
      terms: string;
      message: string;
    };
    senderId: {
      _id: string;
      fullName: string;
      username: string;
      avatar?: string;
      role: string;
    };
    recipientId: {
      _id: string;
      fullName: string;
      username: string;
      avatar?: string;
      role: string;
    };
    createdAt: string;
  };
  isSent: boolean;
  currentUserId: string;
  onOfferUpdate?: (offerId: string, newStatus: string, message?: string) => void;
}

export default function OfferMessage({ offer, isSent, currentUserId, onOfferUpdate }: OfferMessageProps) {
  const [showDetails, setShowDetails] = useState(false);
  const [showCounterForm, setShowCounterForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const [counterData, setCounterData] = useState({
    price: offer.price,
    deliveryTime: offer.deliveryTime,
    revisions: offer.revisions,
    terms: offer.terms,
    message: ''
  });

  // Helper to get recipient id whether it's an object or string
  const getRecipientId = (recipient: any) => {
    if (recipient && typeof recipient === 'object' && '_id' in recipient) {
      return recipient._id;
    }
    return recipient;
  };

  const isRecipient = getRecipientId(offer.recipientId) === currentUserId;
  const isExpired = new Date() > new Date(offer.validUntil);
  const canAct = isRecipient && offer.status === 'pending' && !isExpired;

  const handleAccept = async () => {
    try {
      setLoading(true);
      await acceptOffer(offer._id);
      toast.success('Offer accepted successfully!');
      onOfferUpdate?.(offer._id, 'accepted');
      
      // Automatically display payment message to brand when creator accepts
      if (offer.type === 'brand_to_creator') {
        const paymentMessage = `🎉 Your offer has been accepted! Please make payment of ${offer.currency} ${offer.price} to start the order for ${offer.service}.`;
        // This will be handled by the parent component to display in chat
        if (onOfferUpdate) {
          onOfferUpdate(offer._id, 'accepted', paymentMessage);
        }
      }
    } catch (error: any) {
      toast.error(error.message || 'Failed to accept offer');
    } finally {
      setLoading(false);
    }
  };

  const handleReject = async () => {
    try {
      setLoading(true);
      await rejectOffer(offer._id);
      toast.success('Offer rejected');
      onOfferUpdate?.(offer._id, 'rejected');
    } catch (error: any) {
      toast.error(error.message || 'Failed to reject offer');
    } finally {
      setLoading(false);
    }
  };

  const handleCounter = async () => {
    try {
      setLoading(true);
      await counterOffer(offer._id, counterData);
      toast.success('Counter offer sent!');
      onOfferUpdate?.(offer._id, 'countered');
      setShowCounterForm(false);
      
      // Reset counter form data
      setCounterData({
        price: offer.price,
        deliveryTime: offer.deliveryTime,
        revisions: offer.revisions,
        terms: offer.terms,
        message: ''
      });
    } catch (error: any) {
      toast.error(error.message || 'Failed to send counter offer');
    } finally {
      setLoading(false);
    }
  };

  const handleAcceptCounter = async () => {
    try {
      setLoading(true);
      
      // Accept the counter offer
      await acceptOffer(offer._id);
      toast.success('Counter offer accepted! Redirecting to checkout...');
      onOfferUpdate?.(offer._id, 'accepted');
      
      // Prepare checkout data with counter offer terms
      const checkoutData = {
        service: offer.service,
        description: offer.description,
        price: offer.counterOffer!.price, // Use counter offer price
        currency: offer.currency,
        deliveryTime: offer.counterOffer!.deliveryTime, // Use counter offer delivery time
        revisions: offer.counterOffer!.revisions, // Use counter offer revisions
        deliverables: offer.deliverables,
        terms: offer.counterOffer!.terms || offer.terms, // Use counter offer terms
        offerId: offer._id,
        conversationId: offer.conversationId,
        creatorId: getRecipientId(offer.recipientId),
        creatorName: offer.recipientId.fullName,
        creatorUsername: offer.recipientId.username,
        creatorAvatar: offer.recipientId.avatar
      };

      console.log('Checkout data for counter offer:', checkoutData);
      
      // Store checkout data in localStorage for the checkout page to access
      localStorage.setItem('checkoutData', JSON.stringify(checkoutData));
      
      // Redirect to checkout page with offerId in URL
      router.push(`/checkout?offerId=${offer._id}`);
    } catch (error: any) {
      toast.error(error.message || 'Failed to accept counter offer');
    } finally {
      setLoading(false);
    }
  };

  const handleMakePayment = () => {
    console.log('Original offer data:', offer);
    
    // Prepare checkout data with offer details
    const checkoutData = {
      service: offer.service,
      description: offer.description,
      price: offer.price,
      currency: offer.currency,
      deliveryTime: offer.deliveryTime,
      revisions: offer.revisions,
      deliverables: offer.deliverables,
      terms: offer.terms,
      offerId: offer._id,
      conversationId: offer.conversationId,
      creatorId: getRecipientId(offer.recipientId),
      creatorName: offer.recipientId.fullName,
      creatorUsername: offer.recipientId.username,
      creatorAvatar: offer.recipientId.avatar
    };

    console.log('Checkout data being stored:', checkoutData);
    
    // Store checkout data in localStorage for the checkout page to access
    localStorage.setItem('checkoutData', JSON.stringify(checkoutData));
    
    // Redirect to checkout page with offerId in URL
    router.push(`/checkout?offerId=${offer._id}`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'accepted': return 'text-green-700 bg-green-200 border border-green-300';
      case 'rejected': return 'text-red-700 bg-red-200 border border-red-300';
      case 'expired': return 'text-gray-700 bg-gray-200 border border-gray-300';
      case 'countered': return 'text-orange-700 bg-orange-200 border border-orange-300';
      default: return 'text-blue-700 bg-blue-200 border border-blue-300';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'accepted': return <CheckCircle className="w-4 h-4" />;
      case 'rejected': return <XCircle className="w-4 h-4" />;
      case 'expired': return <Clock className="w-4 h-4" />;
      case 'countered': return <MessageSquare className="w-4 h-4" />;
      default: return <DollarSign className="w-4 h-4" />;
    }
  };

  return (
    <div className={`w-full sm:max-w-[85%] ${isSent ? 'ml-auto' : 'mr-auto'}`}>
      <div className={`rounded-xl md:rounded-2xl px-3 md:px-4 py-2 md:py-3 shadow-lg transition-all duration-200 ${
        isSent 
          ? 'bg-gradient-to-br from-stone-50 to-amber-50 text-gray-900 border-2 border-stone-200 shadow-stone-100' 
          : 'bg-gradient-to-br from-stone-50 to-amber-50 text-gray-900 border-2 border-stone-200 shadow-stone-100'
      }`}>
        {/* Offer Header */}
        <div className="flex items-center justify-between mb-2 md:mb-3">
          <div className="flex items-center gap-1 md:gap-2">
            <DollarSign className="w-4 h-4 md:w-5 md:h-5" />
            <span className="font-bold text-xs md:text-sm tracking-wide">
              {offer.type === 'brand_to_creator' ? 'Brand Offer' : 'Creator Offer'}
            </span>
          </div>
          <div className="flex items-center gap-1 md:gap-2">
            <span className={`px-2 md:px-3 py-1 md:py-1.5 rounded-full text-xs font-bold flex items-center gap-1 ${getStatusColor(offer.status)}`}>
              {getStatusIcon(offer.status)}
              <span>{offer.status.charAt(0).toUpperCase() + offer.status.slice(1)}</span>
            </span>
            {isExpired && (
              <span className="text-xs font-bold text-red-600 bg-red-100 px-1 md:px-2 py-0.5 md:py-1 rounded border border-red-300">Expired</span>
            )}
          </div>
        </div>

        {/* Service and Price */}
        <div className="mb-2 md:mb-4">
          <div className="font-bold text-sm md:text-base mb-1 md:mb-2 tracking-wide">{offer.service}</div>
          <div className="text-xl md:text-3xl font-black tracking-tight">
            {offer.currency} {offer.price.toLocaleString()}
          </div>
        </div>

        {/* Quick Details */}
        <div className="flex items-center gap-3 md:gap-6 text-xs md:text-sm mb-2 md:mb-4 font-semibold">
          <div className="flex items-center gap-1 md:gap-2">
            <Clock className="w-3 h-3 md:w-4 md:h-4" />
            <span>{offer.deliveryTime} days</span>
          </div>
          <div className="flex items-center gap-1 md:gap-2">
            <Calendar className="w-3 h-3 md:w-4 md:h-4" />
            <span>{offer.revisions} revisions</span>
          </div>
        </div>

        {/* Description Preview */}
        <div className="text-xs md:text-sm mb-2 md:mb-4 font-semibold leading-relaxed line-clamp-2 ${
          isSent ? 'text-white/90' : 'text-gray-700'
        }">
          {offer.description}
        </div>

        {/* Action Buttons */}
        {canAct && (
          <div className="space-y-2 mt-2 md:mt-4">
            <div className="flex gap-1 md:gap-3">
              <button
                onClick={handleAccept}
                disabled={loading}
                className="flex-1 px-2 md:px-4 py-1.5 md:py-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white rounded-lg text-xs md:text-sm font-bold transition-all duration-200 disabled:opacity-50 shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98]"
              >
                {loading ? 'Accepting...' : '✓ Accept Offer'}
              </button>
              <button
                onClick={handleReject}
                disabled={loading}
                className="flex-1 px-2 md:px-4 py-1.5 md:py-2 bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white rounded-lg text-xs md:text-sm font-bold transition-all duration-200 disabled:opacity-50 shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98]"
              >
                {loading ? 'Rejecting...' : '✕ Reject'}
              </button>
            </div>
            <button
              onClick={() => setShowCounterForm(!showCounterForm)}
              disabled={loading}
              className="w-full px-2 md:px-4 py-1.5 md:py-2 bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white rounded-lg text-xs md:text-sm font-bold transition-all duration-200 disabled:opacity-50 shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-3 h-3 md:w-4 md:h-4" />
              {showCounterForm ? 'Hide Counter Offer' : '🔄 Send Counter Offer'}
            </button>
          </div>
        )}

        {/* Accept Counter Button - shown when there's a counter offer and user is the original sender (Brand) */}
        {offer.counterOffer && offer.senderId._id === currentUserId && offer.status === 'countered' && (
          <div className="mt-2 md:mt-4 p-3 md:p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border-2 border-blue-300 shadow-lg">
            <div className="flex items-center gap-2 mb-3">
              <MessageSquare className="w-5 h-5 text-blue-600" />
              <h4 className="font-bold text-blue-900 text-sm md:text-base">Counter Offer Received</h4>
            </div>
            <p className="text-xs md:text-sm text-blue-800 mb-3">
              The creator has sent you a counter offer with new terms. Review and decide:
            </p>
            <div className="flex gap-1 md:gap-3">
              <button
                onClick={handleAcceptCounter}
                disabled={loading}
                className="flex-1 px-2 md:px-4 py-2 md:py-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-lg text-xs md:text-sm font-bold transition-all duration-200 disabled:opacity-50 shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
              >
                <CheckCircle className="w-4 h-4" />
                {loading ? 'Accepting...' : '✓ Accept Counter Offer'}
              </button>
              <button
                onClick={handleReject}
                disabled={loading}
                className="flex-1 px-2 md:px-4 py-2 md:py-2.5 bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white rounded-lg text-xs md:text-sm font-bold transition-all duration-200 disabled:opacity-50 shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
              >
                <XCircle className="w-4 h-4" />
                {loading ? 'Rejecting...' : '✕ Reject Counter'}
              </button>
            </div>
          </div>
        )}

        {/* Payment Prompt - shown when offer is accepted and user is the brand */}
        {offer.status === 'accepted' && offer.senderId._id === currentUserId && offer.type === 'brand_to_creator' && (
          <div className="mt-2 md:mt-4 p-2 md:p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border-2 border-green-300 shadow-lg">
            <div className="flex items-center gap-2 mb-2 md:mb-3">
              <div className="w-6 h-6 md:w-8 md:h-8 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xs md:text-sm">💰</span>
              </div>
              <div>
                <h4 className="font-bold text-green-800 text-xs md:text-sm">Payment Required</h4>
                <p className="text-green-700 text-xs hidden md:block">Your offer has been accepted! Please make payment to start the order.</p>
              </div>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm p-2 md:p-3 rounded-lg border border-green-200 mb-2 md:mb-3 shadow-md">
              <div className="flex justify-between items-center mb-1 md:mb-2">
                <span className="text-xs md:text-sm font-semibold text-gray-700">Total Amount:</span>
                <span className="text-sm md:text-lg font-bold text-green-600">{offer.currency} {offer.price.toLocaleString()}</span>
              </div>
              <div className="text-xs text-gray-600">
                Service: {offer.service} • Delivery: {offer.deliveryTime} days
              </div>
            </div>

            <div className="flex gap-1 md:gap-3">
              <button
                onClick={handleMakePayment}
                disabled={loading}
                className="flex-1 px-2 md:px-4 py-1.5 md:py-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white rounded-lg text-xs md:text-sm font-bold transition-all duration-200 disabled:opacity-50 shadow-lg hover:shadow-xl"
              >
                {loading ? 'Processing Payment...' : 'Make Payment & Start Order'}
              </button>
              <button
                onClick={() => {/* Add payment method selection */}}
                className="px-2 md:px-4 py-1.5 md:py-2 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-lg text-xs md:text-sm font-bold transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Payment Methods
              </button>
            </div>
          </div>
        )}

        {/* Counter Offer Form */}
        {showCounterForm && canAct && (
          <div className="mt-2 md:mt-4 p-3 md:p-4 bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl border-2 border-orange-300 shadow-lg">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-orange-900 text-sm md:text-base">Propose Counter Offer</h4>
                <p className="text-xs text-orange-700">Negotiate better terms</p>
              </div>
            </div>
            
            <div className="bg-white/70 backdrop-blur-sm p-2 md:p-3 rounded-lg mb-3 border border-orange-200">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1">
                    💰 Price (₹) *
                  </label>
                  <input
                    type="number"
                    value={counterData.price}
                    onChange={(e) => setCounterData(prev => ({ ...prev, price: Number(e.target.value) }))}
                    className="w-full px-2 md:px-3 py-1.5 md:py-2 text-xs md:text-sm border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 font-semibold"
                    placeholder="New price"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1">
                    ⏱️ Delivery (days) *
                  </label>
                  <input
                    type="number"
                    value={counterData.deliveryTime}
                    onChange={(e) => setCounterData(prev => ({ ...prev, deliveryTime: Number(e.target.value) }))}
                    className="w-full px-2 md:px-3 py-1.5 md:py-2 text-xs md:text-sm border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 font-semibold"
                    placeholder="Days"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1">
                    🔄 Revisions
                  </label>
                  <input
                    type="number"
                    value={counterData.revisions}
                    onChange={(e) => setCounterData(prev => ({ ...prev, revisions: Number(e.target.value) }))}
                    className="w-full px-2 md:px-3 py-1.5 md:py-2 text-xs md:text-sm border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 font-semibold"
                    placeholder="Count"
                  />
                </div>
              </div>
            </div>
            
            <div className="mb-3">
              <label className="block text-xs font-bold text-gray-800 mb-1">
                💬 Message (Optional)
              </label>
              <textarea
                value={counterData.message}
                onChange={(e) => setCounterData(prev => ({ ...prev, message: e.target.value }))}
                placeholder="Explain why you're proposing these new terms..."
                rows={2}
                className="w-full px-2 md:px-3 py-1.5 md:py-2 text-xs md:text-sm border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 font-medium resize-none"
              />
            </div>
            
            <div className="flex gap-1 md:gap-3">
              <button
                onClick={handleCounter}
                disabled={loading}
                className="flex-1 px-2 md:px-4 py-2 md:py-2.5 bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white rounded-lg text-xs md:text-sm font-bold transition-all duration-200 disabled:opacity-50 shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
              >
                <Send className="w-3 h-3 md:w-4 md:h-4" />
                {loading ? 'Sending...' : '📤 Send Counter Offer'}
              </button>
              <button
                onClick={() => setShowCounterForm(false)}
                className="px-2 md:px-4 py-2 md:py-2.5 bg-gradient-to-r from-gray-400 to-slate-500 hover:from-gray-500 hover:to-slate-600 text-white rounded-lg text-xs md:text-sm font-bold transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Details Toggle */}
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="flex items-center gap-1 md:gap-2 text-xs md:text-sm font-bold mt-2 md:mt-3 hover:underline transition-colors"
        >
          {showDetails ? <ChevronUp className="w-3 h-3 md:w-4 md:h-4" /> : <ChevronDown className="w-3 h-3 md:w-4 md:h-4" />}
          {showDetails ? 'Hide Details' : 'Show Details'}
        </button>

        {/* Detailed Information */}
        {showDetails && (
          <div className="mt-4 pt-4 border-t-2 border-gray-200 space-y-4">
            {/* Offer Status & Timeline */}
            <div className="p-2 md:p-3 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
              <h4 className="text-xs md:text-sm font-bold text-blue-900 mb-2">Offer Information</h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="font-semibold text-gray-700">Status:</span>
                  <span className={`ml-1 font-bold ${
                    offer.status === 'accepted' ? 'text-green-600' :
                    offer.status === 'rejected' ? 'text-red-600' :
                    offer.status === 'countered' ? 'text-orange-600' :
                    'text-blue-600'
                  }`}>
                    {offer.status.charAt(0).toUpperCase() + offer.status.slice(1)}
                  </span>
                </div>
                <div>
                  <span className="font-semibold text-gray-700">Type:</span>
                  <span className="ml-1 text-gray-900 font-bold">
                    {offer.type === 'brand_to_creator' ? 'Brand to Creator' : 'Creator to Brand'}
                  </span>
                </div>
                <div>
                  <span className="font-semibold text-gray-700">From:</span>
                  <span className="ml-1 text-gray-900 font-bold">{offer.senderId.fullName}</span>
                </div>
                <div>
                  <span className="font-semibold text-gray-700">To:</span>
                  <span className="ml-1 text-gray-900 font-bold">{offer.recipientId.fullName}</span>
                </div>
                <div>
                  <span className="font-semibold text-gray-700">Created:</span>
                  <span className="ml-1 text-gray-900 font-bold">
                    {new Date(offer.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <div>
                  <span className="font-semibold text-gray-700">Valid Until:</span>
                  <span className="ml-1 text-gray-900 font-bold">
                    {new Date(offer.validUntil).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Original Offer Terms */}
            <div className="p-2 md:p-3 bg-gradient-to-br from-gray-50 to-slate-50 rounded-lg border border-gray-200">
              <h4 className="text-xs md:text-sm font-bold text-gray-900 mb-2">Original Offer Terms</h4>
              <div className="grid grid-cols-2 gap-2 md:gap-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs md:text-sm font-semibold text-gray-700">Price:</span>
                  <span className="text-sm md:text-base font-bold text-gray-900">{offer.currency} {offer.price.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs md:text-sm font-semibold text-gray-700">Delivery:</span>
                  <span className="text-sm md:text-base font-bold text-gray-900">{offer.deliveryTime} days</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs md:text-sm font-semibold text-gray-700">Revisions:</span>
                  <span className="text-sm md:text-base font-bold text-gray-900">{offer.revisions}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs md:text-sm font-semibold text-gray-700">Service:</span>
                  <span className="text-xs md:text-sm font-bold text-gray-900">{offer.service}</span>
                </div>
              </div>
            </div>

            {/* Counter Offer Display - Show in details when counter offer exists */}
            {offer.counterOffer && (
              <div className="p-2 md:p-4 bg-gradient-to-br from-orange-50 to-amber-50 rounded-lg border-2 border-orange-200 shadow-md">
                <div className="flex items-center gap-2 mb-2 md:mb-3">
                  <div className="w-6 h-6 md:w-8 md:h-8 bg-orange-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-xs md:text-sm">🔄</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-orange-800 text-xs md:text-sm">Counter Offer Terms</h4>
                    <p className="text-orange-700 text-xs hidden md:block">New terms proposed by {offer.recipientId.fullName}</p>
                  </div>
                </div>
                
                <div className="bg-white/80 backdrop-blur-sm p-2 md:p-3 rounded-lg border border-orange-200 mb-2 md:mb-3 shadow-sm">
                  <div className="grid grid-cols-2 gap-2 md:gap-4 mb-2 md:mb-3">
                    <div className="flex justify-between items-center">
                      <span className="text-xs md:text-sm font-semibold text-gray-700">Counter Price:</span>
                      <span className="text-sm md:text-lg font-bold text-orange-600">{offer.currency} {offer.counterOffer.price.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs md:text-sm font-semibold text-gray-700">Counter Delivery:</span>
                      <span className="text-sm md:text-lg font-bold text-orange-600">{offer.counterOffer.deliveryTime} days</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs md:text-sm font-semibold text-gray-700">Counter Revisions:</span>
                      <span className="text-sm md:text-lg font-bold text-orange-600">{offer.counterOffer.revisions}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs md:text-sm font-semibold text-gray-700">Counter Status:</span>
                      <span className="text-sm md:text-lg font-bold text-orange-600">
                        {offer.status === 'accepted' ? 'Accepted ✓' : 'Countered'}
                      </span>
                    </div>
                  </div>
                  
                  {offer.counterOffer.terms && (
                    <div className="mb-2">
                      <span className="text-xs md:text-sm font-semibold text-orange-800 block mb-1">Counter Terms:</span>
                      <p className="text-xs md:text-sm text-orange-700 leading-relaxed">{offer.counterOffer.terms}</p>
                    </div>
                  )}

                  {offer.counterOffer.message && (
                    <div className="mt-2 md:mt-3 p-2 md:p-3 bg-orange-50 rounded-lg border border-orange-200">
                      <span className="text-xs md:text-sm font-semibold text-orange-800 block mb-1">Counter Offer Message:</span>
                      <p className="text-xs md:text-sm text-orange-700 leading-relaxed">{offer.counterOffer.message}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Final Agreed Terms - Show when accepted and there was a counter offer */}
            {offer.status === 'accepted' && offer.counterOffer && (
              <div className="p-2 md:p-3 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border-2 border-green-300">
                <h4 className="text-xs md:text-sm font-bold text-green-900 mb-2 flex items-center gap-1">
                  <CheckCircle className="w-4 h-4" />
                  Final Agreed Terms (Counter Offer Accepted)
                </h4>
                <div className="grid grid-cols-2 gap-2 bg-white/60 p-2 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="text-xs md:text-sm font-semibold text-gray-700">Final Price:</span>
                    <span className="text-sm md:text-base font-bold text-green-700">
                      {offer.currency} {offer.counterOffer.price.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs md:text-sm font-semibold text-gray-700">Final Delivery:</span>
                    <span className="text-sm md:text-base font-bold text-green-700">
                      {offer.counterOffer.deliveryTime} days
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs md:text-sm font-semibold text-gray-700">Final Revisions:</span>
                    <span className="text-sm md:text-base font-bold text-green-700">
                      {offer.counterOffer.revisions}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs md:text-sm font-semibold text-gray-700">Agreement:</span>
                    <span className="text-sm md:text-base font-bold text-green-700">
                      Counter Offer Accepted
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Accepted Status - Show when accepted without counter offer */}
            {offer.status === 'accepted' && !offer.counterOffer && (
              <div className="p-2 md:p-3 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border-2 border-green-300">
                <h4 className="text-xs md:text-sm font-bold text-green-900 mb-2 flex items-center gap-1">
                  <CheckCircle className="w-4 h-4" />
                  Offer Accepted - Original Terms Agreed
                </h4>
                <div className="bg-white/60 p-2 rounded-lg">
                  <p className="text-xs md:text-sm text-green-700 font-semibold">
                    The original offer terms were accepted without any counter offer.
                  </p>
                </div>
              </div>
            )}

            <div>
              <span className="text-sm font-bold text-gray-800 block mb-2">Description:</span>
              <p className="text-sm font-semibold leading-relaxed text-gray-900">{offer.description}</p>
            </div>
            
            {offer.deliverables.length > 0 && (
              <div>
                <span className="text-sm font-bold text-gray-800 block mb-2">Deliverables:</span>
                <ul className="space-y-2">
                  {offer.deliverables.map((deliverable, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                      <span className="text-sm font-semibold text-gray-900">{deliverable}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
            {offer.terms && (
              <div>
                <span className="text-sm font-bold text-gray-800 block mb-2">Original Terms & Conditions:</span>
                <p className="text-sm font-semibold leading-relaxed text-gray-900">{offer.terms}</p>
              </div>
            )}

          </div>
        )}

        {/* Timestamp */}
        <div className="text-xs font-bold text-gray-700 mt-2 md:mt-3 text-right">
          {new Date(offer.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  );
} 