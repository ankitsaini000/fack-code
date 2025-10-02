"use client";

import { useState, useEffect } from 'react';
import { X, AlertTriangle, FileText, Clock } from 'lucide-react';

interface CancelOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: any;
  onCancelOrder: (orderId: string, refundData: any) => Promise<void>;
}

export default function CancelOrderModal({ isOpen, onClose, order, onCancelOrder }: CancelOrderModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [refundReason, setRefundReason] = useState('');
  const [refundAmount, setRefundAmount] = useState('');
  const [refundMethod, setRefundMethod] = useState('');
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // Auto-fill refund amount when modal opens
  useEffect(() => {
    if (isOpen && order) {
      const orderAmount = order.totalAmount || order.amount;
      if (orderAmount) {
        setRefundAmount(orderAmount.toString());
      }
    }
  }, [isOpen, order]);

  if (!isOpen || !order) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    // Validation
    const newErrors: { [key: string]: string } = {};
    if (!refundReason.trim()) newErrors.refundReason = 'Refund reason is required';
    if (!refundAmount.trim()) newErrors.refundAmount = 'Refund amount is required';
    if (!refundMethod.trim()) newErrors.refundMethod = 'Refund method is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const refundData = {
        reason: refundReason,
        amount: parseFloat(refundAmount),
        method: refundMethod,
        notes: additionalNotes,
        orderId: order._id || order.id
      };

      await onCancelOrder(order._id || order.id, refundData);
      onClose();
      
      // Reset form
      setRefundReason('');
      setRefundAmount('');
      setRefundMethod('');
      setAdditionalNotes('');
    } catch (error) {
      console.error('Error cancelling order:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      onClose();
      // Reset form
      setRefundReason('');
      setRefundAmount('');
      setRefundMethod('');
      setAdditionalNotes('');
      setErrors({});
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-2">
      <div className="bg-white rounded-xl p-4 max-w-md w-full mx-2 shadow-lg relative max-h-[90vh] overflow-y-auto">
        <button 
          className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 disabled:opacity-50 z-10" 
          onClick={handleClose}
          disabled={isSubmitting}
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center mb-3">
          <div className="p-1.5 bg-orange-100 rounded-lg mr-2">
            <AlertTriangle className="w-5 h-5 text-orange-600" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-gray-900">Request Order Cancellation</h3>
            <p className="text-xs text-gray-500">Order #{order._id?.substring(0, 8) || order.id?.substring(0, 8)}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          {/* Order Details */}
          <div className="bg-gray-50 rounded-lg p-3">
            <h4 className="font-medium text-gray-900 mb-1.5 text-sm">Order Details</h4>
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-600">Creator:</span>
                <span className="font-medium">{order.creatorName || order.creatorId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Service:</span>
                <span className="font-medium">{order.packageName || order.service}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Amount:</span>
                <span className="font-medium">₹{order.totalAmount || order.amount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Status:</span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                  order.status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {order.status?.replace('_', ' ').toUpperCase()}
                </span>
              </div>
            </div>
          </div>

          {/* Refund Reason */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Reason for Cancellation *
            </label>
            <select
              value={refundReason}
              onChange={(e) => setRefundReason(e.target.value)}
              className={`w-full px-2 py-1.5 text-sm border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 ${
                errors.refundReason ? 'border-red-300' : 'border-gray-300'
              }`}
              disabled={isSubmitting}
            >
              <option value="">Select a reason</option>
              <option value="change_of_mind">Change of mind</option>
              <option value="found_alternative">Found alternative service</option>
              <option value="budget_constraints">Budget constraints</option>
              <option value="timeline_issues">Timeline issues</option>
              <option value="quality_concerns">Quality concerns</option>
              <option value="communication_issues">Communication issues</option>
              <option value="other">Other</option>
            </select>
            {errors.refundReason && (
              <p className="text-red-500 text-xs mt-1">{errors.refundReason}</p>
            )}
          </div>

          {/* Refund Amount */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Refund Amount (₹) * <span className="text-gray-500">(Auto-filled)</span>
            </label>
            <div className="relative">
              <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm font-medium">₹</span>
              <input
                type="number"
                value={refundAmount}
                onChange={(e) => setRefundAmount(e.target.value)}
                placeholder="0.00"
                min="0"
                max={order.totalAmount || order.amount}
                step="0.01"
                className={`w-full pl-6 pr-2 py-1.5 text-sm border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 bg-gray-50 ${
                  errors.refundAmount ? 'border-red-300' : 'border-gray-300'
                }`}
                disabled={isSubmitting}
                readOnly
              />
            </div>
            {errors.refundAmount && (
              <p className="text-red-500 text-xs mt-1">{errors.refundAmount}</p>
            )}
            <p className="text-xs text-gray-500 mt-0.5">
              Max: ₹{order.totalAmount || order.amount}
            </p>
          </div>

          {/* Refund Method */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Refund Method *
            </label>
            <select
              value={refundMethod}
              onChange={(e) => setRefundMethod(e.target.value)}
              className={`w-full px-2 py-1.5 text-sm border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 ${
                errors.refundMethod ? 'border-red-300' : 'border-gray-300'
              }`}
              disabled={isSubmitting}
            >
              <option value="">Select refund method</option>
              <option value="original_payment">Original payment method</option>
              <option value="bank_transfer">Bank transfer</option>
              <option value="upi">UPI</option>
              <option value="wallet">Digital wallet</option>
            </select>
            {errors.refundMethod && (
              <p className="text-red-500 text-xs mt-1">{errors.refundMethod}</p>
            )}
          </div>

          {/* Additional Notes */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Additional Notes (Optional)
            </label>
            <textarea
              value={additionalNotes}
              onChange={(e) => setAdditionalNotes(e.target.value)}
              placeholder="Any additional information about the cancellation..."
              rows={2}
              className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              disabled={isSubmitting}
            />
          </div>

          {/* Warning Message */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-2">
            <div className="flex items-start">
              <AlertTriangle className="w-3 h-3 text-blue-600 mt-0.5 mr-1.5 flex-shrink-0" />
              <div className="text-xs text-blue-800">
                <p className="font-medium">Important:</p>
                <p>This will submit a cancellation request to admin for review. The order will only be cancelled if admin approves your request.</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-2 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 px-3 py-1.5 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-3 py-1.5 text-sm bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors disabled:opacity-50 flex items-center justify-center"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Clock className="w-3 h-3 mr-1 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <AlertTriangle className="w-3 h-3 mr-1" />
                  Submit Request
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
