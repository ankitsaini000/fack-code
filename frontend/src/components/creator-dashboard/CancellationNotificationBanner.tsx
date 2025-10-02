"use client";

import React, { useState, useEffect } from 'react';
import { X, AlertTriangle, Clock, Check, XCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import { useNotifications } from '../../context/NotificationContext';

interface CancellationNotificationBannerProps {
  onDismiss?: () => void;
  onOrderClick?: (orderId: string) => void;
  onApproveCancelRequest?: (cancelRequestId: string) => void;
  onRejectCancelRequest?: (cancelRequestId: string) => void;
}

export const CancellationNotificationBanner: React.FC<CancellationNotificationBannerProps> = ({ onDismiss, onOrderClick, onApproveCancelRequest, onRejectCancelRequest }) => {
  const { notifications } = useNotifications();
  const router = useRouter();
  const [showBanner, setShowBanner] = useState(false);
  const [latestCancelRequest, setLatestCancelRequest] = useState<any>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCheckingStatus, setIsCheckingStatus] = useState(false);

  // Function to check actual status from database
  const checkPendingCancelRequests = async () => {
    try {
      setIsCheckingStatus(true);
      
      // Get user ID from localStorage
      const userData = localStorage.getItem('user');
      if (!userData) {
        console.log('❌ No user data found in localStorage');
        setShowBanner(false);
        return;
      }
      
      const user = JSON.parse(userData);
      const userId = user._id || user.id;
      
      if (!userId) {
        console.log('❌ No user ID found in user data');
        setShowBanner(false);
        return;
      }
      
      console.log('🔍 Checking pending cancellation requests for user:', userId);
      
      // Call the backend endpoint to check actual status
      const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
      const token = localStorage.getItem('token');
      
      const response = await fetch(`${API_BASE_URL}/cancel-requests/user/${userId}/pending`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        console.log('📊 Pending cancellation requests from database:', data);
        
        if (data.success && data.data && data.data.length > 0) {
          // There are pending requests, show the banner
          const latestRequest = data.data[0]; // Get the most recent one
          setLatestCancelRequest(latestRequest);
          setShowBanner(true);
          console.log('✅ Found pending requests, showing banner');
        } else {
          // No pending requests, hide the banner
          setShowBanner(false);
          setLatestCancelRequest(null);
          console.log('✅ No pending requests, hiding banner');
        }
      } else {
        console.log('❌ Error checking pending requests:', response.status);
        setShowBanner(false);
      }
    } catch (error) {
      console.error('❌ Error checking pending cancellation requests:', error);
      setShowBanner(false);
    } finally {
      setIsCheckingStatus(false);
    }
  };

  useEffect(() => {
    // Check actual status from database instead of relying on notifications
    checkPendingCancelRequests();
  }, []);

  // Also check when notifications change (in case a new one is added)
  useEffect(() => {
    const cancelRequestNotifications = notifications.filter(
      notification => (notification.type as string) === 'cancel_request' && !notification.isRead
    );

    if (cancelRequestNotifications.length > 0) {
      // If there are new notifications, recheck the database status
      checkPendingCancelRequests();
    }
  }, [notifications]);

  const handleDismiss = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent triggering the banner click
    setShowBanner(false);
    if (onDismiss) {
      onDismiss();
    }
  };

  const handleBannerClick = () => {
    console.log('🔔 Banner clicked!');
    console.log('📋 Latest Cancel Request:', latestCancelRequest);
    console.log('📄 Full Cancel Request:', JSON.stringify(latestCancelRequest, null, 2));
    
    // Get order information from the cancel request data
    const orderId = latestCancelRequest?.order?._id;
    const orderNumber = latestCancelRequest?.order?.orderID;
    const amount = latestCancelRequest?.amount;
    const reason = latestCancelRequest?.reason;
    const brandName = latestCancelRequest?.user?.fullName || latestCancelRequest?.user?.username || 'Brand';
    
    console.log('🆔 Order ID from cancel request:', orderId);
    console.log('📝 Order Number from cancel request:', orderNumber);
    console.log('💰 Amount from cancel request:', amount);
    console.log('📋 Reason from cancel request:', reason);
    console.log('🏢 Brand Name from cancel request:', brandName);
    
    if (onOrderClick) {
      if (orderId) {
        console.log('🎯 Calling onOrderClick with order ID:', orderId);
        onOrderClick(orderId);
        toast.success('Opening order details...');
      } else if (orderNumber) {
        console.log('🎯 Using order number for navigation:', orderNumber);
        onOrderClick(orderNumber);
        toast.success('Opening order details...');
      } else {
        console.log('❌ No order ID or order number available');
        toast.error('Order information not available');
      }
    } else {
      console.log('🚀 No onOrderClick handler provided');
      toast.success('Cancel request clicked - check console for details');
    }
  };

  const handleApproveCancelRequest = async (e: React.MouseEvent) => {
    e.stopPropagation();
    
    console.log('🔍 Checking for cancel request ID...');
    console.log('📋 Latest cancel request:', latestCancelRequest);
    console.log('🆔 Cancel request ID:', latestCancelRequest?._id);
    
    const cancelRequestId = latestCancelRequest?._id;
    
    if (!cancelRequestId) {
      console.log('❌ No cancel request ID found');
      toast.error('Cancel request ID not found');
      return;
    }
    
    setIsProcessing(true);
    try {
      if (onApproveCancelRequest) {
        await onApproveCancelRequest(cancelRequestId);
        toast.success('Cancellation request approved');
        // Recheck the database status after approval
        setTimeout(() => {
          checkPendingCancelRequests();
        }, 1000);
      }
    } catch (error) {
      toast.error('Failed to approve cancellation request');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRejectCancelRequest = async (e: React.MouseEvent) => {
    e.stopPropagation();
    
    console.log('🔍 Checking for cancel request ID...');
    console.log('📋 Latest cancel request:', latestCancelRequest);
    console.log('🆔 Cancel request ID:', latestCancelRequest?._id);
    
    const cancelRequestId = latestCancelRequest?._id;
    
    if (!cancelRequestId) {
      console.log('❌ No cancel request ID found');
      toast.error('Cancel request ID not found');
      return;
    }
    
    setIsProcessing(true);
    try {
      if (onRejectCancelRequest) {
        await onRejectCancelRequest(cancelRequestId);
        toast.success('Cancellation request rejected');
        // Recheck the database status after rejection
        setTimeout(() => {
          checkPendingCancelRequests();
        }, 1000);
      }
    } catch (error) {
      toast.error('Failed to reject cancellation request');
    } finally {
      setIsProcessing(false);
    }
  };

  if (isCheckingStatus) {
    return (
      <div className="bg-gray-50 border-l-4 border-gray-400 p-4 mb-4 rounded-r-lg shadow-sm">
        <div className="flex items-center">
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-600 mr-3"></div>
          <p className="text-sm text-gray-600">Checking for pending cancellation requests...</p>
        </div>
      </div>
    );
  }

  if (!showBanner || !latestCancelRequest) {
    return null;
  }

  return (
    <div 
      className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4 rounded-r-lg shadow-sm cursor-pointer hover:bg-yellow-100 transition-colors"
      onClick={handleBannerClick}
    >
      <div className="flex items-start">
        <div className="flex-shrink-0">
          <AlertTriangle className="h-5 w-5 text-yellow-400" />
        </div>
        <div className="ml-3 flex-1">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Clock className="h-4 w-4 text-yellow-600 mr-2" />
              <h3 className="text-sm font-medium text-yellow-800">
                Order Cancellation Request
              </h3>
            </div>
            <button
              onClick={handleDismiss}
              className="ml-4 flex-shrink-0 text-yellow-400 hover:text-yellow-600"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-2">
            <p className="text-sm text-yellow-700">
              A cancellation request has been submitted for your order #{latestCancelRequest?.order?.orderID}. 
              Amount: ₹{latestCancelRequest?.amount}. 
              Reason: {latestCancelRequest?.reason}
            </p>
            <div className="text-xs text-yellow-600 mt-1 space-y-1">
              <p>Order: {latestCancelRequest?.order?.orderID}</p>
              <p>Amount: ₹{latestCancelRequest?.amount}</p>
              <p>Reason: {latestCancelRequest?.reason}</p>
              <p>Brand: {latestCancelRequest?.user?.fullName || latestCancelRequest?.user?.username || 'Brand'}</p>
            </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                    Action Required
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleApproveCancelRequest}
                      disabled={isProcessing}
                      className="inline-flex items-center px-3 py-1.5 bg-green-600 text-white text-xs font-medium rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      {isProcessing ? (
                        <div className="w-3 h-3 border border-white border-t-transparent rounded-full animate-spin mr-1" />
                      ) : (
                        <Check className="w-3 h-3 mr-1" />
                      )}
                      Approve
                    </button>
                    <button
                      onClick={handleRejectCancelRequest}
                      disabled={isProcessing}
                      className="inline-flex items-center px-3 py-1.5 bg-red-600 text-white text-xs font-medium rounded-md hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      {isProcessing ? (
                        <div className="w-3 h-3 border border-white border-t-transparent rounded-full animate-spin mr-1" />
                      ) : (
                        <XCircle className="w-3 h-3 mr-1" />
                      )}
                      Reject
                    </button>
                    <span className="text-xs text-yellow-600 font-medium">
                      Click to view order →
                    </span>
                  </div>
                </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CancellationNotificationBanner;
