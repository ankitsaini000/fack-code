import React, { useState, useEffect } from 'react';
import { X, DollarSign, Clock, Calendar, MessageSquare, Send, Zap, Info, UserCircle, CheckCircle, AlertCircle } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'react-toastify';
import { createOffer } from '@/services/api';
import 'react-toastify/dist/ReactToastify.css';

interface MakeOfferModalProps {
  conversationId: string;
  otherParticipant: {
    _id: string;
    fullName: string;
    avatar?: string;
    role?: string;
  };
  onClose: () => void;
  onOfferSent?: (offer: any) => void;
}

interface OfferData {
  type: 'brand_to_creator' | 'creator_to_brand';
  service: string;
  description: string;
  price: number;
  currency: string; // Always ₹
  deliveryTime: number; // in days
  revisions: number;
  deliverables: string[];
  terms: string;
  validUntil: string; // ISO date string
}

const serviceTypes = [
  'Social Media Post',
  'Video Content',
  'Product Review',
  'Event Appearance',
  'Sponsored Content',
  'Custom Content',
  'Consultation',
  'Other'
];


export default function MakeOfferModal({
  conversationId,
  otherParticipant,
  onClose,
  onOfferSent
}: MakeOfferModalProps) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [offerData, setOfferData] = useState<OfferData>({
    type: user?.role === 'brand' ? 'brand_to_creator' : 'creator_to_brand',
    service: '',
    description: '',
    price: 0,
    currency: '₹',
    deliveryTime: 7,
    revisions: 2,
    deliverables: [],
    terms: '',
    validUntil: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] // 7 days from now
  });

  const [newDeliverable, setNewDeliverable] = useState('');

  const isBrand = user?.role === 'brand';
  const isCreator = user?.role === 'creator';

  // If creator tries to send an offer, show restriction message
  if (isCreator) {
    return (
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-2 md:p-4">
        <div className="bg-white rounded-xl md:rounded-2xl shadow-2xl w-full max-w-sm md:max-w-lg p-6 animate-fadeIn">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-orange-400 to-red-500 flex items-center justify-center shadow-lg">
                <AlertCircle className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-gray-900">Cannot Send Offer</h2>
                <p className="text-xs md:text-sm text-gray-500">Creators cannot initiate offers</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Close"
            >
              <X className="w-6 h-6 text-gray-500" />
            </button>
          </div>

          {/* Main Message */}
          <div className="bg-gradient-to-br from-orange-50 to-red-50 border-2 border-orange-300 rounded-xl p-5 mb-5 shadow-sm">
            <div className="flex items-start gap-3">
              <Info className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-orange-900 mb-2 text-base md:text-lg">Only Brands Can Send Initial Offers</h3>
                <p className="text-gray-800 text-sm md:text-base leading-relaxed">
                  As a <strong className="text-orange-700">Creator</strong>, you cannot send initial offers. However, you have the ability to send <strong className="text-orange-700">counter offers</strong> when you receive an offer from a brand.
                </p>
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-300 rounded-xl p-5 mb-5 shadow-sm">
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
              <h3 className="font-bold text-blue-900 text-base md:text-lg">How to Send a Counter Offer:</h3>
            </div>
            <ol className="list-decimal list-inside space-y-2 text-xs md:text-sm text-blue-800 ml-9">
              <li className="pl-2">Wait for a brand to send you an offer in this chat</li>
              <li className="pl-2">Review the offer details carefully (price, delivery time, terms)</li>
              <li className="pl-2">Click the <strong>"Counter"</strong> button on the received offer</li>
              <li className="pl-2">Adjust the price, delivery time, revisions, or terms as needed</li>
              <li className="pl-2">Add a message explaining your counter offer</li>
              <li className="pl-2">Click <strong>"Send Counter"</strong> to send your proposal to the brand</li>
            </ol>
          </div>

          {/* Additional Info */}
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-5">
            <p className="text-xs md:text-sm text-purple-800">
              <strong>💡 Tip:</strong> Counter offers allow you to negotiate better terms. The brand can then accept or reject your counter offer.
            </p>
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="w-full px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-lg hover:from-purple-600 hover:to-indigo-700 transition-all font-semibold shadow-md hover:shadow-lg transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Got it, thanks!
          </button>
        </div>
      </div>
    );
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setOfferData(prev => ({
      ...prev,
      [name]: name === 'price' || name === 'deliveryTime' || name === 'revisions' ? Number(value) : value
    }));
  };

  const handleAddDeliverable = () => {
    if (newDeliverable.trim() && !offerData.deliverables.includes(newDeliverable.trim())) {
      setOfferData(prev => ({
        ...prev,
        deliverables: [...prev.deliverables, newDeliverable.trim()]
      }));
      setNewDeliverable('');
    }
  };

  const handleRemoveDeliverable = (index: number) => {
    setOfferData(prev => ({
      ...prev,
      deliverables: prev.deliverables.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('Authentication token not found. Please log in.');
        setLoading(false);
        return;
      }

      const requestBody = {
        conversationId,
        recipientId: otherParticipant._id,
        ...offerData
      };

      const result = await createOffer(requestBody);
      setSuccess('Offer sent successfully!');
      toast.success('Offer sent successfully!');
      
      if (onOfferSent) {
        onOfferSent(result.data);
      }
      
      onClose();
    } catch (err: any) {
      console.error('Error sending offer:', err);
      const errorMessage = err.message || 'Failed to send offer';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-2 md:p-4">
      <div className="bg-white rounded-xl md:rounded-2xl shadow-2xl w-full max-w-sm md:max-w-2xl max-h-[95vh] md:max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-3 md:p-6 border-b border-gray-200">
          <div className="flex items-center gap-2 md:gap-3">
            <div className="w-8 h-8 md:w-12 md:h-12 rounded-full bg-gradient-to-r from-green-400 to-blue-500 flex items-center justify-center">
              <DollarSign className="w-4 h-4 md:w-6 md:h-6 text-white" />
            </div>
            <div>
              <h2 className="text-lg md:text-2xl font-bold text-gray-900">Make an Offer</h2>
              <p className="text-xs md:text-base text-gray-600 hidden md:block">Negotiate with {otherParticipant.fullName}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 md:p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            <X className="w-4 h-4 md:w-6 md:h-6 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-3 md:p-6 space-y-4 md:space-y-6">
          {/* Service Type */}
          <div>
            <label className="block text-xs md:text-sm font-medium text-gray-700 mb-1 md:mb-2">
              Service Type *
            </label>
            <select
              name="service"
              value={offerData.service}
              onChange={handleInputChange}
              required
              className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base"
            >
              <option value="">Select a service type</option>
              {serviceTypes.map((service) => (
                <option key={service} value={service}>{service}</option>
              ))}
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs md:text-sm font-medium text-gray-700 mb-1 md:mb-2">
              Project Description *
            </label>
            <textarea
              name="description"
              value={offerData.description}
              onChange={handleInputChange}
              required
              rows={3}
              placeholder="Describe the project requirements..."
              className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base"
            />
          </div>

          {/* Price */}
          <div>
            <label className="block text-xs md:text-sm font-medium text-gray-700 mb-1 md:mb-2">
              Price (₹) *
            </label>
            <div className="relative">
              <input
                type="number"
                name="price"
                value={offerData.price}
                onChange={handleInputChange}
                required
                min="0"
                step="0.01"
                className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base"
              />
              <span className="absolute right-2 md:right-3 top-1/2 -translate-y-1/2 text-gray-500 text-xs md:text-sm">
                ₹
              </span>
            </div>
          </div>

          {/* Delivery Time and Revisions */}
          <div className="grid grid-cols-2 gap-2 md:gap-4">
            <div>
              <label className="block text-xs md:text-sm font-medium text-gray-700 mb-1 md:mb-2">
                Delivery (days) *
              </label>
              <input
                type="number"
                name="deliveryTime"
                value={offerData.deliveryTime}
                onChange={handleInputChange}
                required
                min="1"
                className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base"
              />
            </div>
            <div>
              <label className="block text-xs md:text-sm font-medium text-gray-700 mb-1 md:mb-2">
                Revisions
              </label>
              <input
                type="number"
                name="revisions"
                value={offerData.revisions}
                onChange={handleInputChange}
                min="0"
                className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base"
              />
            </div>
          </div>

          {/* Deliverables */}
          <div>
            <label className="block text-xs md:text-sm font-medium text-gray-700 mb-1 md:mb-2">
              Deliverables
            </label>
            <div className="space-y-1 md:space-y-2">
              {offerData.deliverables.map((deliverable, index) => (
                <div key={index} className="flex items-center gap-2 p-1.5 md:p-2 bg-gray-50 rounded-lg">
                  <CheckCircle className="w-3 h-3 md:w-4 md:h-4 text-green-500" />
                  <span className="flex-1 text-xs md:text-sm">{deliverable}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveDeliverable(index)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <X className="w-3 h-3 md:w-4 md:h-4" />
                  </button>
                </div>
              ))}
              <div className="flex gap-1 md:gap-2">
                <input
                  type="text"
                  value={newDeliverable}
                  onChange={(e) => setNewDeliverable(e.target.value)}
                  placeholder="Add deliverable..."
                  className="flex-1 px-2 md:px-3 py-1.5 md:py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-xs md:text-sm"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddDeliverable())}
                />
                <button
                  type="button"
                  onClick={handleAddDeliverable}
                  className="px-2 md:px-4 py-1.5 md:py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-xs md:text-sm"
                >
                  Add
                </button>
              </div>
            </div>
          </div>

          {/* Terms and Conditions */}
          <div>
            <label className="block text-xs md:text-sm font-medium text-gray-700 mb-1 md:mb-2">
              Terms & Conditions
            </label>
            <textarea
              name="terms"
              value={offerData.terms}
              onChange={handleInputChange}
              rows={2}
              placeholder="Additional terms..."
              className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base"
            />
          </div>

          {/* Offer Valid Until */}
          <div>
            <label className="block text-xs md:text-sm font-medium text-gray-700 mb-1 md:mb-2">
              Valid Until *
            </label>
            <input
              type="date"
              name="validUntil"
              value={offerData.validUntil}
              onChange={handleInputChange}
              required
              min={new Date().toISOString().split('T')[0]}
              className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base"
            />
          </div>

          {/* Error/Success Messages */}
          {error && (
            <div className="flex items-center gap-2 p-2 md:p-3 bg-red-50 border border-red-200 rounded-lg">
              <AlertCircle className="w-4 h-4 md:w-5 md:h-5 text-red-500" />
              <span className="text-red-700 text-xs md:text-sm">{error}</span>
            </div>
          )}

          {success && (
            <div className="flex items-center gap-2 p-2 md:p-3 bg-green-50 border border-green-200 rounded-lg">
              <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-green-500" />
              <span className="text-green-700 text-xs md:text-sm">{success}</span>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-end gap-2 md:gap-4 pt-4 md:pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 md:px-6 py-2 md:py-3 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors text-sm md:text-base"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 md:px-8 py-2 md:py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all font-semibold flex items-center gap-1 md:gap-2 text-sm md:text-base"
              disabled={loading}
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 md:h-5 md:w-5 border-2 border-white border-t-transparent"></div>
                  <span className="hidden md:inline">Sending...</span>
                  <span className="md:hidden">Send...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 md:w-5 md:h-5" />
                  <span className="hidden md:inline">Send Offer</span>
                  <span className="md:hidden">Send</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
} 