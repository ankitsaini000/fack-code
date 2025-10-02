"use client";

import { useState, useEffect } from "react";
import { DashboardLayout } from "../../components/layout/DashboardLayout";
import { LayoutDashboard, Users, FileText, Settings, MessageSquare, Bell, Check, X, DollarSign, Star, Loader2, MessageCircle, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from 'next/navigation';
import api from '../../services/api';
import { useErrorHandler } from '../../hooks/useErrorHandler';
import { ErrorPopup } from '../../components/ui/ErrorPopup';
import RatingMessage from '../../components/ui/RatingMessage';
import { toast } from 'react-hot-toast';

// Import components from new locations
import DashboardMetrics from "../../components/DashboardMetrics";
import PerformanceStats from "../../components/creator-dashboard/PerformanceStats";
import OrdersList from "../../components/creator-dashboard/OrdersList";
import RevenueBreakdown from "../../components/creator-dashboard/RevenueBreakdown";
import AccountSettings from "../../components/creator-dashboard/AccountSettings";
import CancelOrderModal from '../../components/creator-dashboard/CancelOrderModal';
import SubmitWorkModal from '../../components/creator-dashboard/SubmitWorkModal';
import GeneralWorkSubmissionModal from '../../components/creator-dashboard/GeneralWorkSubmissionModal';
import SubmittedWorkList from '../../components/creator-dashboard/SubmittedWorkList';
import SubmittedWorkModal from '../../components/creator-dashboard/SubmittedWorkModal';
import QuoteRequestsList from '../../components/creator-dashboard/QuoteRequestsList';
import OrderDetailModal from '../../components/creator-dashboard/OrderDetailModal';
import CreatorReviews from '../../components/creator-dashboard/CreatorReviews';
import CreatorVerifications from '../../components/creator-dashboard/CreatorVerifications';
import ProfileCompletionButton from '../../components/creator-dashboard/ProfileCompletionButton';
import ProfileStatusDisplay from '../../components/creator-dashboard/ProfileStatusDisplay';
import CancellationNotificationBanner from '../../components/creator-dashboard/CancellationNotificationBanner';
import { Order } from '@/types/order';

// Order status type for TypeScript
type OrderStatus = 'pending' | 'in_progress' | 'delivered' | 'completed' | 'cancelled';

// CreatorMetrics interface
interface CreatorMetrics {
  followers: number;
  totalEarnings: number;
  completedProjects: number;
  responseRate: number;
  tierProgress: number;
  dashboardImpressions: number;
  monthlyGrowth: {
    followers: number;
    earnings: number;
    projects: number;
  };
  completionRate?: {
    value: number;
    change: number;
  };
  averageRating?: {
    value: number;
    change: number;
  };
  reviewsCount?: {
    value: number;
    change: number;
  };
}

// PerformanceData interface
interface PerformanceData {
  views: number[];
  likes: number[];
  messages: number[];
  earnings: number[];
  dates: string[];
}

export default function CreatorDashboardPage() {
  const [username, setUsername] = useState<string | null>(null);
  const [creatorId, setCreatorId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const searchParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  // Get initial tab from URL or default to 'overview'
  const initialTab = searchParams?.get('tab') || 'overview';
  const [activeTab, setActiveTab] = useState(initialTab);
  
  // Error handling
  const { 
    showErrorPopup, 
    errorMessage, 
    errorTitle, 
    handleError, 
    closeErrorPopup 
  } = useErrorHandler({ showPopup: true });
  
  // State for data
  const [creatorMetrics, setCreatorMetrics] = useState<CreatorMetrics | null>(null);
  
  const [performanceData, setPerformanceData] = useState<PerformanceData>({
    views: [],
    likes: [],
    messages: [],
    earnings: [],
    dates: []
  });
  
  const [bankAccounts, setBankAccounts] = useState<any[]>([
    { id: 1, type: 'bank', name: 'Primary Account', bank: 'Chase Bank', number: '****3456', isDefault: false },
  ]);
  
  const [messages, setMessages] = useState<Array<{
    id: string;
    senderName: string;
    senderImg: string | null;
    date: string;
    preview: string;
    unread: boolean;
    conversationId: string;
  }>>([]);

  const [orders, setOrders] = useState<Order[]>([]);
  
  // Rating state
  const [creatorRating, setCreatorRating] = useState<number>(0);
  const [reviewCount, setReviewCount] = useState<number>(0);
  
  const [promotionRevenueData, setPromotionRevenueData] = useState([
    { type: 'Product Launch', amount: 8550, color: '#8B5CF6', transactions: 12 },
    { type: 'Brand Awareness', amount: 6720, color: '#6366F1', transactions: 8 },
    { type: 'Product Review', amount: 12480, color: '#3B82F6', transactions: 15 },
    { type: 'Seasonal Campaign', amount: 4250, color: '#EC4899', transactions: 5 },
    { type: 'Influencer Takeover', amount: 3800, color: '#F59E0B', transactions: 3 }
  ]);
  
  const [monthlyRevenueData, setMonthlyRevenueData] = useState([
    { month: 'Jan', revenue: 2850 },
    { month: 'Feb', revenue: 3200 },
    { month: 'Mar', revenue: 4100 },
    { month: 'Apr', revenue: 3600 },
    { month: 'May', revenue: 5200 },
    { month: 'Jun', revenue: 4800 }
  ]);
  
  // For analytics display
  const completedOrdersCount = orders.filter(order => order.status === 'completed').length;

  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showOrderDetail, setShowOrderDetail] = useState(false);
  const [cancellationRequest, setCancellationRequest] = useState<any>(null);
  const [isProcessingCancelRequest, setIsProcessingCancelRequest] = useState(false);
  const [acceptingOrder, setAcceptingOrder] = useState<string | null>(null);
  const [rejectingOrder, setRejectingOrder] = useState<string | null>(null);
  const [orderMessage, setOrderMessage] = useState<{id: string, type: 'success' | 'error', message: string} | null>(null);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [cancellingOrder, setCancellingOrder] = useState<string | null>(null);
  const [cancelReason, setCancelReason] = useState('');

  // State for Submit Work Modal
  const [showSubmitWorkModal, setShowSubmitWorkModal] = useState(false);
  const [submittingOrder, setSubmittingOrder] = useState<Order | null>(null);
  const [isSubmittingWork, setIsSubmittingWork] = useState(false);
  
  // State for General Work Submission Modal
  const [showGeneralWorkModal, setShowGeneralWorkModal] = useState(false);
  const [isSubmittingGeneralWork, setIsSubmittingGeneralWork] = useState(false);
  
  // State for In-Progress Profiles
  const [inProgressProfiles, setInProgressProfiles] = useState<any[]>([]);
  const [loadingProfiles, setLoadingProfiles] = useState(false);
  const [selectedProfile, setSelectedProfile] = useState<any>(null);
  
  // State for Submitted Work
  const [submittedWork, setSubmittedWork] = useState<any[]>([]);
  const [loadingSubmittedWork, setLoadingSubmittedWork] = useState(false);
  const [showSubmittedWorkModal, setShowSubmittedWorkModal] = useState(false);
  const [selectedSubmittedWork, setSelectedSubmittedWork] = useState<any>(null);
  
  // State for mobile slider
  const [currentOrderIndex, setCurrentOrderIndex] = useState(0);
  const [currentProfileIndex, setCurrentProfileIndex] = useState(0);
  
  // Helper functions for slider navigation
  const nextOrder = () => {
    const inProgressOrders = orders.filter(order => order.status === 'in_progress');
    setCurrentOrderIndex((prev) => (prev + 1) % inProgressOrders.length);
  };
  
  const prevOrder = () => {
    const inProgressOrders = orders.filter(order => order.status === 'in_progress');
    setCurrentOrderIndex((prev) => (prev - 1 + inProgressOrders.length) % inProgressOrders.length);
  };
  
  const nextProfile = () => {
    setCurrentProfileIndex((prev) => (prev + 1) % inProgressProfiles.length);
  };
  
  const prevProfile = () => {
    setCurrentProfileIndex((prev) => (prev - 1 + inProgressProfiles.length) % inProgressProfiles.length);
  };
  
  // Reset slider indices when data changes
  useEffect(() => {
    setCurrentOrderIndex(0);
  }, [orders]);
  
  useEffect(() => {
    setCurrentProfileIndex(0);
  }, [inProgressProfiles]);

  // Update tab in URL when activeTab changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (activeTab === 'overview') {
        params.delete('tab');
      } else {
        params.set('tab', activeTab);
      }
      const newUrl = `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}`;
      window.history.replaceState({}, '', newUrl);
    }
  }, [activeTab]);

  // Fetch bank accounts from backend
  const fetchBankAccounts = async () => {
    const token = localStorage.getItem('token');
    if (!token) return;
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
    const response = await fetch(`${API_BASE_URL}/creator-bank-accounts`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (response.ok) {
      const data = await response.json();
      setBankAccounts(data.data || []);
    }
  };

  useEffect(() => {
    fetchBankAccounts();
  }, []);

  // Function to handle adding a bank account
  const handleAddBankAccount = async (accountData: any) => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('You must be logged in to add a bank account.');
      return;
    }

    const payload = {
      accountHolderName: accountData.accountHolderName,
      bankName: accountData.bankName,
      accountNumber: accountData.accountNumber,
      ifscOrSwift: accountData.ifscOrSwift,
      branch: accountData.branch,
      accountType: accountData.accountType,
      isDefault: accountData.isDefault
    };

    // Check for missing fields before sending
    const keys = Object.keys(payload) as (keyof typeof payload)[];
    for (const key of keys) {
      if (payload[key] === '' || payload[key] === undefined) {
        alert(`Please fill out the ${key} field.`);
        return;
      }
    }

    try {
      const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
      const response = await fetch(`${API_BASE_URL}/creator-bank-accounts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to add bank account');
      }

      toast.success('Bank account added successfully!');
      await fetchBankAccounts();
    } catch (error: any) {
      toast.error(error.message || 'Failed to add bank account');
    }
  };
  
  // Handle API response errors with appropriate messages
  const handleApiError = (status: number, message: string) => {
    let errorMsg = '';
    
    switch (status) {
      case 401:
        errorMsg = 'Authentication failed. Please log in again.';
        // Optionally redirect to login page
        break;
      case 403:
        errorMsg = 'You do not have permission to access this data.';
        break;
      case 404:
        errorMsg = 'Dashboard data not found. You may need to complete your profile first.';
        break;
      case 500:
        errorMsg = 'Server error. Please try again later.';
        break;
      default:
        errorMsg = message || 'An error occurred while fetching data.';
    }
    
    setError(errorMsg);
    console.error(`API Error (${status}): ${errorMsg}`);
    return errorMsg;
  };

  // Fetch in-progress profiles
  const fetchInProgressProfiles = async () => {
    try {
      setLoadingProfiles(true);
      const token = localStorage.getItem('token');
      if (!token) return;

      const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
      const response = await fetch(`${API_BASE_URL}/creators/in-progress-profiles`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        credentials: 'include'
      });

      if (response.ok) {
        const data = await response.json();
        setInProgressProfiles(data.data || []);
      }
    } catch (err: any) {
      console.error('Error fetching in-progress profiles:', err);
    } finally {
      setLoadingProfiles(false);
    }
  };

  // Fetch submitted work data
  const fetchSubmittedWork = async () => {
    try {
      setLoadingSubmittedWork(true);
      const token = localStorage.getItem('token');
      if (!token) return;

      const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
      const response = await fetch(`${API_BASE_URL}/creators/submitted-work`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        credentials: 'include'
      });

      if (response.ok) {
        const data = await response.json();
        const workData = data.data || [];
        setSubmittedWork(workData);
        // Store in localStorage for persistence
        localStorage.setItem('submittedWork', JSON.stringify(workData));
      }
    } catch (err: any) {
      console.error('Error fetching submitted work:', err);
      // Fallback to localStorage if API fails
      const storedWork = localStorage.getItem('submittedWork');
      if (storedWork) {
        try {
          setSubmittedWork(JSON.parse(storedWork));
        } catch (parseErr) {
          console.error('Error parsing stored submitted work:', parseErr);
        }
      }
    } finally {
      setLoadingSubmittedWork(false);
    }
  };

  // Add new submitted work to local storage
  const addSubmittedWork = (newWork: any) => {
    console.log('Adding new submitted work:', newWork);
    const currentWork = [...submittedWork, newWork];
    console.log('Updated submitted work array:', currentWork);
    setSubmittedWork(currentWork);
    localStorage.setItem('submittedWork', JSON.stringify(currentWork));
    console.log('Stored in localStorage:', localStorage.getItem('submittedWork'));
  };

  // Load submitted work from localStorage on component mount
  useEffect(() => {
    const storedWork = localStorage.getItem('submittedWork');
    console.log('Loading from localStorage:', storedWork);
    if (storedWork) {
      try {
        const parsedWork = JSON.parse(storedWork);
        console.log('Parsed submitted work:', parsedWork);
        setSubmittedWork(parsedWork);
      } catch (err) {
        console.error('Error loading stored submitted work:', err);
      }
    }
  }, []);

  // Function to fetch dashboard data
  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';

      // First sync metrics from creator profile to CreatorMetrics collection
      console.log('Syncing creator metrics...');
      const syncResponse = await fetch(`${API_BASE_URL}/creators/sync-metrics`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        credentials: 'include'
      });

      if (!syncResponse.ok) {
        const errorData = await syncResponse.json().catch(() => null);
        console.error('Failed to sync metrics:', errorData);
        throw new Error(errorData?.message || 'Failed to sync metrics');
      }

      const syncData = await syncResponse.json();
      console.log('Sync metrics response:', syncData);

      // Fetch orders with work submissions
      console.log('Fetching orders...');
      const ordersResponse = await fetch(`${API_BASE_URL}/orders`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        credentials: 'include'
      });

      console.log('Orders response status:', ordersResponse.status);
      const ordersData = await ordersResponse.json();
      console.log('Raw orders data:', ordersData);

      if (!ordersResponse.ok) {
        throw new Error(ordersData.message || 'Failed to fetch orders');
      }

      if (ordersData.success && ordersData.data) {
        const formattedOrders = ordersData.data.map((order: any) => ({
          _id: order._id,
          orderID: order.orderID,
          brandId: order.brandId,
          creatorId: order.creatorId,
          creatorName: order.creatorName,
          creatorUsername: order.creatorUsername,
          creatorImage: order.creatorImage,
          service: order.service,
          platform: order.platform,
          packageType: order.packageType,
          packageName: order.packageName,
          packagePrice: order.packagePrice,
          totalAmount: order.totalAmount ?? order.amount ?? 0,
          platformFee: order.platformFee,
          currency: order.currency,
          status: order.status,
          paymentStatus: order.paymentStatus,
          paymentMethod: order.paymentMethod,
          transactionId: order.transactionId,
          paymentDate: order.paymentDate,
          createdAt: order.createdAt ?? order.date ?? new Date().toISOString(),
          updatedAt: order.updatedAt,
          deliveryDate: order.deliveryDate,
          description: order.description,
          deliverables: order.deliverables,
          submittedWork: order.submittedWork,
          clientFeedback: order.clientFeedback,
          promotionType: order.promotionType,
          statusHistory: order.statusHistory,
          specialInstructions: order.specialInstructions,
          message: order.message,
          files: order.files,
        }));
        setOrders(formattedOrders);
      } else {
        console.error('Invalid orders data format:', ordersData);
        setOrders([]);
      }

      // Fetch dashboard data
      console.log('Fetching dashboard data...');
      const dashboardResponse = await fetch(`${API_BASE_URL}/creators/dashboard`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        credentials: 'include'
      });

      console.log('Dashboard response status:', dashboardResponse.status);
      const dashboardData = await dashboardResponse.json();
      console.log('Dashboard data:', dashboardData);

      if (!dashboardResponse.ok) {
        throw new Error(dashboardData.message || 'Failed to fetch dashboard data');
      }

      if (dashboardData.success && dashboardData.data) {
        const { metrics, revenueByPromotion } = dashboardData.data;

        // Update metrics
        if (metrics) {
          setCreatorMetrics(metrics);
          
          // Handle performance data from metrics
          if (metrics.performanceData) {
            const performanceData = {
              views: metrics.performanceData.views || [],
              likes: metrics.performanceData.likes || [],
              messages: metrics.performanceData.messages || [],
              earnings: metrics.performanceData.earnings || [],
              dates: metrics.performanceData.dates || []
            };
            console.log('Setting performance data:', performanceData);
            setPerformanceData(performanceData);
          }
        }
        
        if (revenueByPromotion) {
          setPromotionRevenueData(revenueByPromotion);
        }
        
        if (dashboardData.data.revenueByMonth) {
          setMonthlyRevenueData(dashboardData.data.revenueByMonth);
        }
        
        // Try to extract creatorId from dashboard response if not already set
        if (!creatorId && dashboardData.data.userId) {
          console.log('[CreatorDashboard] Setting creatorId from dashboard response:', dashboardData.data.userId);
          setCreatorId(dashboardData.data.userId);
        }
      }

      // Fetch in-progress profiles
      await fetchInProgressProfiles();

      // Fetch submitted work
      await fetchSubmittedWork();

      setError(null);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      // Use the custom error handler for resource not found errors
      handleError(error, 'Dashboard Connection Issue', 'Some dashboard resources couldn\'t be loaded. This won\'t affect your main functionality.');
      setError(error instanceof Error ? error.message : 'Failed to fetch dashboard data');
    } finally {
      setLoading(false);
    }
  };

  // Add fetchMessages function
  const fetchMessages = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
      const response = await fetch(`${API_BASE_URL}/messages/conversations`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error('Failed to fetch messages');
      }

      const data = await response.json();
      
      // Transform the conversations data into the format we need
      const formattedMessages = data.map((conversation: any) => ({
        id: conversation._id,
        senderName: conversation.otherUser.fullName,
        senderImg: conversation.otherUser.avatar || null,
        date: conversation.lastMessage?.createdAt || conversation.updatedAt,
        preview: conversation.lastMessage?.content || 'No messages yet',
        unread: conversation.unreadCount > 0,
        conversationId: conversation._id
      }));

      setMessages(formattedMessages);
    } catch (error) {
      console.error('Error fetching messages:', error);
      // Use the custom error handler for resource not found errors
      handleError(error, 'Messages Connection Issue', 'Some message data couldn\'t be loaded. This won\'t affect your main dashboard functionality.');
    }
  };

  // Function to fetch creator rating data
  const fetchRatingData = async () => {
    if (!creatorId) return;
    
    try {
      const { getCreatorReviewsDirect } = await import('../../services/api');
      const data = await getCreatorReviewsDirect(creatorId, 1);
      
      setCreatorRating(data.averageRating || 0);
      setReviewCount(data.totalReviews || 0);
    } catch (error) {
      console.error('Error fetching rating data:', error);
      // Use the custom error handler for resource not found errors
      handleError(error, 'Rating Data Connection Issue', 'Some rating data couldn\'t be loaded. This won\'t affect your main dashboard functionality.');
    }
  };

  // Function to get current user ID from backend
  const getCurrentUserId = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
      const response = await fetch(`${API_BASE_URL}/users/me`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        credentials: 'include'
      });

      if (response.ok) {
        const userData = await response.json();
        console.log('[CreatorDashboard] Current user data from backend:', userData);
        if (userData.data && userData.data._id) {
          console.log('[CreatorDashboard] Setting creatorId from backend:', userData.data._id);
          setCreatorId(userData.data._id);
          return userData.data._id;
        } else if (userData._id) {
          console.log('[CreatorDashboard] Setting creatorId from backend (direct):', userData._id);
          setCreatorId(userData._id);
          return userData._id;
        }
      }
    } catch (error) {
      console.error('[CreatorDashboard] Error getting current user ID:', error);
      // Use the custom error handler for resource not found errors
      handleError(error, 'User Data Connection Issue', 'Some user data couldn\'t be loaded. This won\'t affect your main dashboard functionality.');
    }
    return null;
  };

  // Add fetchMessages to the useEffect
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        // Get username from localStorage
        const storedUsername = localStorage.getItem('username');
        if (storedUsername) {
          setUsername(storedUsername);
        } else {
          // Try to extract username from user object
          try {
            const userData = localStorage.getItem('user');
            if (userData) {
              const user = JSON.parse(userData);
              console.log('[CreatorDashboard] ===== USER DATA DEBUG =====');
              console.log('[CreatorDashboard] Raw user data:', userData);
              console.log('[CreatorDashboard] Parsed user object:', user);
              console.log('[CreatorDashboard] User keys:', Object.keys(user));
              console.log('[CreatorDashboard] User _id:', user._id);
              console.log('[CreatorDashboard] User id:', user.id);
              console.log('[CreatorDashboard] User userId:', user.userId);
              console.log('[CreatorDashboard] ===== USER DATA DEBUG END =====');
              
              // Only use actual username, don't generate from name
              if (user.username) {
                setUsername(user.username);
                try {
                  localStorage.setItem('username', user.username);
                } catch (storageError) {
                  console.warn('Could not store username in localStorage:', storageError);
                }
              }
              
              // Extract creator ID from user data - try multiple possible fields
              const possibleIdFields = ['_id', 'id', 'userId'];
              let foundId = null;
              
              for (const field of possibleIdFields) {
                if (user[field]) {
                  foundId = user[field];
                  console.log(`[CreatorDashboard] Found ID in field '${field}':`, foundId);
                  break;
                }
              }
              
              if (foundId) {
                console.log('[CreatorDashboard] Setting creatorId:', foundId);
                setCreatorId(foundId);
              } else {
                console.log('[CreatorDashboard] No ID found in user data. Available fields:', Object.keys(user));
              }
            }
          } catch (err) {
            console.error('Error parsing user data:', err);
          }
        }
        
        // Fetch dashboard data and messages
        fetchDashboardData();
        fetchMessages();
        
        // If creatorId is still not set, try to get it from backend
        if (!creatorId) {
          console.log('[CreatorDashboard] CreatorId not found in localStorage, trying backend...');
          getCurrentUserId();
        }
      } catch (browserStorageError) {
        console.error('Error accessing localStorage:', browserStorageError);
        // Still try to fetch dashboard data even if localStorage access fails
        fetchDashboardData();
        fetchMessages();
      }
    }
  }, []);

  // Additional useEffect to handle creatorId changes
  useEffect(() => {
    if (!creatorId) {
      console.log('[CreatorDashboard] CreatorId is null, trying to get from backend...');
      getCurrentUserId();
    } else {
      console.log('[CreatorDashboard] CreatorId is set:', creatorId);
      // Fetch rating data when creatorId is available
      fetchRatingData();
    }
  }, [creatorId]);

  // Handle accepting an order
  const handleAcceptOrder = async (orderId: string) => {
    setAcceptingOrder(orderId);
    
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('Authentication required');
      }

      const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
      const response = await fetch(`${API_BASE_URL}/creators/orders/${orderId}/accept`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to accept order');
      }

      const result = await response.json();
      console.log('Order acceptance response:', result);
      
      // Update the order status in the local state
      setOrders(prevOrders => 
        prevOrders.map(order => 
          order._id === orderId 
            ? { ...order, status: 'in_progress' } 
            : order
        )
      );

      setOrderMessage({
        id: orderId,
        type: 'success',
        message: 'Order accepted successfully! It has been moved to "In Progress".'
      });

      // Close the order detail modal if open
      setShowOrderDetail(false);
      setSelectedOrder(null);

      // Refresh orders after accepting
      await fetchDashboardData();
    } catch (error: any) {
      console.error('Error accepting order:', error);
      setOrderMessage({
        id: orderId,
        type: 'error',
        message: error.message || 'Failed to accept order. Please try again.'
      });
    } finally {
      setAcceptingOrder(null);
      // Auto-dismiss the message after 5 seconds
      setTimeout(() => setOrderMessage(null), 5000);
    }
  };

  // Handle rejecting an order with reason
  const handleRejectOrder = async (orderId: string, reason: string) => {
    setCancellingOrder(orderId);
    
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('Authentication required');
      }

      const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
      const response = await fetch(`${API_BASE_URL}/orders/${orderId}/cancel`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ 
          reason: reason,
          amount: 0, // Default amount for now
          method: 'original_payment', // Default method
          notes: reason // Use reason as notes too
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error('Cancel order error:', errorData);
        
        // Handle specific error cases
        if (errorData.message && errorData.message.includes('cannot be cancelled')) {
          // Order is already cancelled, update local state
          setOrders(prevOrders => 
            prevOrders.map(order => 
              order._id === orderId 
                ? { ...order, status: 'cancelled' }
                : order
            )
          );
          setOrderMessage({
            id: Date.now().toString(),
            type: 'success',
            message: 'Order is already cancelled'
          });
          return;
        }
        
        throw new Error(errorData.message || 'Failed to reject order');
      }

      const result = await response.json();
      console.log('Order rejection response:', result);
      
      // Update the order status in the local state
      setOrders(prevOrders => 
        prevOrders.map(order => 
          order._id === orderId 
            ? { ...order, status: 'cancelled' } 
            : order
        )
      );

      setOrderMessage({
        id: orderId,
        type: 'success',
        message: 'Order cancelled successfully.'
      });

      // Close the modals
      setShowCancelModal(false);
      setShowOrderDetail(false);
      setSelectedOrder(null);

      // Refresh orders after rejecting
      await fetchDashboardData();
    } catch (error: any) {
      console.error('Error rejecting order:', error);
      setOrderMessage({
        id: orderId,
        type: 'error',
        message: error.message || 'Failed to cancel order. Please try again.'
      });
    } finally {
      setCancellingOrder(null);
      // Auto-dismiss the message after 5 seconds
      setTimeout(() => setOrderMessage(null), 5000);
    }
  };

  // Fetch cancellation request data for an order
  const fetchCancellationRequest = async (orderId: string) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;

      const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
      const response = await fetch(`${API_BASE_URL}/cancel-requests/order/${orderId}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success && data.data) {
          setCancellationRequest(data.data);
        }
      }
    } catch (error) {
      console.error('Error fetching cancellation request:', error);
    }
  };

  // Handle viewing order details
  const handleViewOrderDetails = async (order: Order) => {
    setSelectedOrder(order);
    setShowOrderDetail(true);
    
    // Fetch cancellation request data if available
    await fetchCancellationRequest(order._id);
  };

  // Handle closing order details
  const handleCloseOrderDetails = () => {
    setShowOrderDetail(false);
    setSelectedOrder(null);
    setCancellationRequest(null);
  };


  // Handle approving cancellation request
  const handleApproveCancelRequest = async (cancelRequestId: string) => {
    console.log('✅ Approving cancellation request:', cancelRequestId);
    setIsProcessingCancelRequest(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('No authentication token');
      
      const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
      const response = await fetch(`${API_BASE_URL}/cancel-requests/${cancelRequestId}/approve`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        console.log('❌ Backend error:', errorData);
        
        if (response.status === 404) {
          toast.error('This notification is from an older version. Please ask the brand to create a new cancellation request to use the approve/reject features.');
          return;
        }
        
        throw new Error(errorData.message || 'Failed to approve cancellation request');
      }
      
      // The banner will hide automatically when the notification context updates
      
      // Refresh dashboard data
      await fetchDashboardData();
      toast.success('Cancellation request approved successfully');
      
      // Refresh cancellation request data
      if (selectedOrder) {
        await fetchCancellationRequest(selectedOrder._id);
      }
    } catch (error: any) {
      console.error('Error approving cancellation request:', error);
      toast.error(error.message || 'Failed to approve cancellation request');
    } finally {
      setIsProcessingCancelRequest(false);
    }
  };

  // Handle rejecting cancellation request
  const handleRejectCancelRequest = async (cancelRequestId: string) => {
    console.log('❌ Rejecting cancellation request:', cancelRequestId);
    setIsProcessingCancelRequest(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('No authentication token');
      
      const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
      const response = await fetch(`${API_BASE_URL}/cancel-requests/${cancelRequestId}/reject`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        console.log('❌ Backend error:', errorData);
        
        if (response.status === 404) {
          toast.error('This notification is from an older version. Please ask the brand to create a new cancellation request to use the approve/reject features.');
          return;
        }
        
        throw new Error(errorData.message || 'Failed to reject cancellation request');
      }
      
      // The banner will hide automatically when the notification context updates
      
      // Refresh dashboard data
      await fetchDashboardData();
      toast.success('Cancellation request rejected successfully');
      
      // Refresh cancellation request data
      if (selectedOrder) {
        await fetchCancellationRequest(selectedOrder._id);
      }
    } catch (error: any) {
      console.error('Error rejecting cancellation request:', error);
      toast.error(error.message || 'Failed to reject cancellation request');
    } finally {
      setIsProcessingCancelRequest(false);
    }
  };

  // Load user data and fetch dashboard data on component mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        // Get username from localStorage
        const storedUsername = localStorage.getItem('username');
        if (storedUsername) {
          setUsername(storedUsername);
        } else {
          // Try to extract username from user object
          try {
            const userData = localStorage.getItem('user');
            if (userData) {
              const user = JSON.parse(userData);
              console.log('[CreatorDashboard] ===== USER DATA DEBUG =====');
              console.log('[CreatorDashboard] Raw user data:', userData);
              console.log('[CreatorDashboard] Parsed user object:', user);
              console.log('[CreatorDashboard] User keys:', Object.keys(user));
              console.log('[CreatorDashboard] User _id:', user._id);
              console.log('[CreatorDashboard] User id:', user.id);
              console.log('[CreatorDashboard] User userId:', user.userId);
              console.log('[CreatorDashboard] ===== USER DATA DEBUG END =====');
              
              // Only use actual username, don't generate from name
              if (user.username) {
                setUsername(user.username);
                try {
                  localStorage.setItem('username', user.username);
                } catch (storageError) {
                  console.warn('Could not store username in localStorage:', storageError);
                }
              }
              
              // Extract creator ID from user data - try multiple possible fields
              const possibleIdFields = ['_id', 'id', 'userId'];
              let foundId = null;
              
              for (const field of possibleIdFields) {
                if (user[field]) {
                  foundId = user[field];
                  console.log(`[CreatorDashboard] Found ID in field '${field}':`, foundId);
                  break;
                }
              }
              
              if (foundId) {
                console.log('[CreatorDashboard] Setting creatorId:', foundId);
                setCreatorId(foundId);
              } else {
                console.log('[CreatorDashboard] No ID found in user data. Available fields:', Object.keys(user));
              }
            }
          } catch (err) {
            console.error('Error parsing user data:', err);
          }
        }
        
        // Fetch dashboard data
        fetchDashboardData();
      } catch (browserStorageError) {
        console.error('Error accessing localStorage:', browserStorageError);
        // Still try to fetch dashboard data even if localStorage access fails
        fetchDashboardData();
      }
    }
  }, []);

  // Add handleMessageClick function
  const handleMessageClick = (conversationId: string) => {
    router.push(`/messages?conversation=${conversationId}`);
  };

  // Function to render tab content
  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            <DashboardMetrics />
            {creatorId && creatorRating > 0 && (
              <RatingMessage
                rating={creatorRating}
                reviewCount={reviewCount}
                title="Your Creator Rating"
                variant="creator"
                className="mb-6"
              />
            )}
            <PerformanceStats performanceData={performanceData} />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <QuoteRequestsList title="Recent Quote Requests" showAllLink={true} limit={1} />
              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-base md:text-lg lg:text-xl font-semibold text-gray-900">Recent Messages</h3>
                    <Link
                      href="/messages"
                      className="text-xs sm:text-sm text-blue-600 hover:text-blue-800"
                    >
                      View All
                    </Link>
                  </div>
                  {messages.length === 0 ? (
                    <div className="text-center py-8">
                      <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                      <p className="text-gray-500">No messages yet</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {messages.slice(0, 5).map((message) => (
                        <div
                          key={message.id}
                          onClick={() => handleMessageClick(message.conversationId)}
                          className="flex items-start space-x-4 p-4 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                        >
                          <div className="flex-shrink-0">
                            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                              {message.senderImg ? (
                                <img
                                  src={message.senderImg}
                                  alt={message.senderName}
                                  className="w-10 h-10 rounded-full object-cover"
                                />
                              ) : (
                                <span className="text-gray-500 text-lg">
                                  {message.senderName.charAt(0)}
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <p className="text-sm font-medium text-gray-900">
                                {message.senderName}
                              </p>
                              <p className="text-sm text-gray-500">
                                {new Date(message.date).toLocaleDateString()}
                              </p>
                            </div>
                            <p className="text-sm text-gray-500 truncate">{message.preview}</p>
                          </div>
                          {message.unread && (
                            <div className="flex-shrink-0">
                              <span className="inline-flex items-center justify-center w-2 h-2 rounded-full bg-blue-600"></span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
            <OrdersList 
              orders={orders} 
              title="Recent Orders" 
              showAllLink={true}
              limit={4}
              onViewDetails={handleViewOrderDetails}
              onAcceptOrder={handleAcceptOrder}
              onCancelOrder={handleRejectOrder}
              onSubmitWorkClick={handleOpenSubmitWorkModal}
              acceptingOrder={acceptingOrder}
              cancellingOrder={cancellingOrder}
              orderMessage={orderMessage}
            />
            
            {/* Work Submission Section */}
            <div className="bg-white rounded-xl shadow-sm p-3 sm:p-6 border border-gray-100">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-3 sm:mb-4 gap-3">
                <h3 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold text-gray-900">Work Submission</h3>
                {/* <button
                  onClick={() => setShowGeneralWorkModal(true)}
                  className="inline-flex items-center px-3 sm:px-4 py-1.5 sm:py-2 border border-transparent text-xs sm:text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-150"
                >
                  <FileText className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                  Submit General Work
                </button> */}
              </div>
              
              {/* Submit Work for In-Progress Orders Section */}
              {(() => {
                const inProgressOrders = orders.filter(order => order.status === 'in_progress');
                return (
                  <div className="space-y-6">
                    {inProgressOrders.length > 0 && (
                      <div>
                        <h4 className="text-sm sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-4">Submit Work for In-Progress Orders</h4>
                        <p className="text-gray-600 text-xs sm:text-sm mb-3 sm:mb-4">
                          Select an order to submit work for:
                        </p>
                        
                        {/* Desktop Grid View */}
                        <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {inProgressOrders.map((order) => (
                            <div
                              key={order._id}
                              className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-200 hover:border-blue-300 transition-all duration-200 hover:shadow-md"
                            >
                              <div className="flex items-center space-x-3 mb-3">
                                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                                  {order.brandId?.brandImage ? (
                                    <img
                                      src={order.brandId.brandImage}
                                      alt={order.brandId.brandName}
                                      className="w-12 h-12 rounded-full object-cover"
                                    />
                                  ) : (
                                    <span className="text-blue-600 font-semibold text-lg">
                                      {order.brandId?.brandName?.charAt(0) || order.service?.charAt(0) || 'O'}
                                    </span>
                                  )}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <h4 className="text-sm font-semibold text-gray-900 truncate">
                                    {order.brandId?.brandName || order.service || 'Order'}
                                  </h4>
                                  <p className="text-xs text-gray-500 truncate">
                                    Order #{order.orderID || order._id.slice(-6)}
                                  </p>
                                  {order.brandId?.brandUsername && (
                                    <p className="text-xs text-gray-400 truncate">
                                      @{order.brandId.brandUsername}
                                    </p>
                                  )}
                                </div>
                              </div>
                              <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                  <span className="text-xs font-medium text-gray-600">Status:</span>
                                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                                    In Progress
                                  </span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-xs font-medium text-gray-600">Brand:</span>
                                  <span className="text-xs text-gray-900 font-medium">
                                    {order.brandId?.brandName || 'Unknown Brand'}
                                  </span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-xs font-medium text-gray-600">Amount:</span>
                                  <span className="text-xs text-gray-900 font-medium">
                                    ₹{order.totalAmount || 0}
                                  </span>
                                </div>
                                {order.deliveryDate && (
                                  <div className="flex items-center justify-between">
                                    <span className="text-xs font-medium text-gray-600">Delivery:</span>
                                    <span className="text-xs text-gray-900">
                                      {new Date(order.deliveryDate).toLocaleDateString()}
                                    </span>
                                  </div>
                                )}
                                {order.platform && (
                                  <div className="flex items-center justify-between">
                                    <span className="text-xs font-medium text-gray-600">Platform:</span>
                                    <span className="text-xs text-gray-900 capitalize">
                                      {order.platform}
                                    </span>
                                  </div>
                                )}
                              </div>
                              <div className="mt-3 pt-3 border-t border-blue-200">
                                <button 
                                  onClick={() => {
                                    setSubmittingOrder(order);
                                    setShowSubmitWorkModal(true);
                                  }}
                                  className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium py-2 px-3 rounded-md transition-colors duration-200"
                                >
                                  Submit Work
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                        
                        {/* Mobile Slider View */}
                        <div className="md:hidden">
                          <div className="relative">
                            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-3 border border-blue-200">
                              {inProgressOrders[currentOrderIndex] && (
                                <>
                                  <div className="flex items-center space-x-2 mb-2">
                                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                      {inProgressOrders[currentOrderIndex].brandId?.brandImage ? (
                                        <img
                                          src={inProgressOrders[currentOrderIndex].brandId.brandImage}
                                          alt={inProgressOrders[currentOrderIndex].brandId.brandName}
                                          className="w-8 h-8 rounded-full object-cover"
                                        />
                                      ) : (
                                        <span className="text-blue-600 font-semibold text-sm">
                                          {inProgressOrders[currentOrderIndex].brandId?.brandName?.charAt(0) || inProgressOrders[currentOrderIndex].service?.charAt(0) || 'O'}
                                        </span>
                                      )}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <h4 className="text-xs font-semibold text-gray-900 truncate">
                                        {inProgressOrders[currentOrderIndex].brandId?.brandName || inProgressOrders[currentOrderIndex].service || 'Order'}
                                      </h4>
                                      <p className="text-xs text-gray-500 truncate">
                                        Order #{inProgressOrders[currentOrderIndex].orderID || inProgressOrders[currentOrderIndex]._id.slice(-6)}
                                      </p>
                                    </div>
                                  </div>
                                  <div className="space-y-1 mb-2">
                                    <div className="flex items-center justify-between">
                                      <span className="text-xs font-medium text-gray-600">Amount:</span>
                                      <span className="text-xs text-gray-900 font-medium">
                                        ₹{inProgressOrders[currentOrderIndex].totalAmount || 0}
                                      </span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                      <span className="text-xs font-medium text-gray-600">Status:</span>
                                      <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                                        In Progress
                                      </span>
                                    </div>
                                  </div>
                                  <button 
                                    onClick={() => {
                                      setSubmittingOrder(inProgressOrders[currentOrderIndex]);
                                      setShowSubmitWorkModal(true);
                                    }}
                                    className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium py-1.5 px-3 rounded-md transition-colors duration-200"
                                  >
                                    Submit Work
                                  </button>
                                </>
                              )}
                            </div>
                            
                            {/* Navigation Controls */}
                            {inProgressOrders.length > 1 && (
                              <div className="flex justify-between items-center mt-2">
                                <button
                                  onClick={prevOrder}
                                  className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 hover:text-gray-800 transition-colors duration-200"
                                >
                                  <ChevronLeft className="w-4 h-4" />
                                </button>
                                <div className="flex space-x-1">
                                  {inProgressOrders.map((_, index) => (
                                    <button
                                      key={index}
                                      onClick={() => setCurrentOrderIndex(index)}
                                      className={`w-2 h-2 rounded-full transition-colors duration-200 ${
                                        index === currentOrderIndex ? 'bg-blue-600' : 'bg-gray-300'
                                      }`}
                                    />
                                  ))}
                                </div>
                                <button
                                  onClick={nextOrder}
                                  className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 hover:text-gray-800 transition-colors duration-200"
                                >
                                  <ChevronRight className="w-4 h-4" />
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {/* In-Progress Profiles Section */}
                    {loadingProfiles ? (
                      <div className="text-center py-4 sm:py-8">
                        <Loader2 className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 mx-auto mb-2 sm:mb-4 animate-spin" />
                        <p className="text-gray-500 text-xs sm:text-sm">Loading profiles...</p>
                      </div>
                    ) : inProgressProfiles.length > 0 ? (
                      <div>
                        <h4 className="text-sm sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-4">Submit Work for In-Progress Profiles</h4>
                        <p className="text-gray-600 text-xs sm:text-sm mb-3 sm:mb-4">
                          Select a profile to submit work for verification:
                        </p>
                        
                        {/* Desktop Grid View */}
                        <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {inProgressProfiles.map((profile) => (
                            <div
                              key={profile._id}
                              onClick={() => {
                                setSelectedProfile(profile);
                                setShowGeneralWorkModal(true);
                              }}
                              className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-4 border border-green-200 hover:border-green-300 cursor-pointer transition-all duration-200 hover:shadow-md"
                            >
                              <div className="flex items-center space-x-3 mb-3">
                                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                                  {profile.avatar ? (
                                    <img
                                      src={profile.avatar}
                                      alt={profile.fullName}
                                      className="w-12 h-12 rounded-full object-cover"
                                    />
                                  ) : (
                                    <span className="text-green-600 font-semibold text-lg">
                                      {profile.fullName?.charAt(0) || 'U'}
                                    </span>
                                  )}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <h4 className="text-sm font-semibold text-gray-900 truncate">
                                    {profile.fullName || 'Unknown User'}
                                  </h4>
                                  <p className="text-xs text-gray-500 truncate">
                                    @{profile.username || 'unknown'}
                                  </p>
                                </div>
                              </div>
                              <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                  <span className="text-xs font-medium text-gray-600">Status:</span>
                                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                                    In Progress
                                  </span>
                                </div>
                                {profile.category && (
                                  <div className="flex items-center justify-between">
                                    <span className="text-xs font-medium text-gray-600">Category:</span>
                                    <span className="text-xs text-gray-900 capitalize">
                                      {profile.category}
                                    </span>
                                  </div>
                                )}
                                {profile.followers && (
                                  <div className="flex items-center justify-between">
                                    <span className="text-xs font-medium text-gray-600">Followers:</span>
                                    <span className="text-xs text-gray-900">
                                      {profile.followers.toLocaleString()}
                                    </span>
                                  </div>
                                )}
                              </div>
                              <div className="mt-3 pt-3 border-t border-green-200">
                                <button className="w-full bg-green-600 hover:bg-green-700 text-white text-xs font-medium py-2 px-3 rounded-md transition-colors duration-200">
                                  Submit Work
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                        
                        {/* Mobile Slider View */}
                        <div className="md:hidden">
                          <div className="relative">
                            <div 
                              onClick={() => {
                                setSelectedProfile(inProgressProfiles[currentProfileIndex]);
                                setShowGeneralWorkModal(true);
                              }}
                              className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-3 border border-green-200 cursor-pointer transition-all duration-200 hover:shadow-md"
                            >
                              {inProgressProfiles[currentProfileIndex] && (
                                <>
                                  <div className="flex items-center space-x-2 mb-2">
                                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                                      {inProgressProfiles[currentProfileIndex].avatar ? (
                                        <img
                                          src={inProgressProfiles[currentProfileIndex].avatar}
                                          alt={inProgressProfiles[currentProfileIndex].fullName}
                                          className="w-8 h-8 rounded-full object-cover"
                                        />
                                      ) : (
                                        <span className="text-green-600 font-semibold text-sm">
                                          {inProgressProfiles[currentProfileIndex].fullName?.charAt(0) || 'U'}
                                        </span>
                                      )}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <h4 className="text-xs font-semibold text-gray-900 truncate">
                                        {inProgressProfiles[currentProfileIndex].fullName || 'Unknown User'}
                                      </h4>
                                      <p className="text-xs text-gray-500 truncate">
                                        @{inProgressProfiles[currentProfileIndex].username || 'unknown'}
                                      </p>
                                    </div>
                                  </div>
                                  <div className="space-y-1 mb-2">
                                    <div className="flex items-center justify-between">
                                      <span className="text-xs font-medium text-gray-600">Status:</span>
                                      <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                                        In Progress
                                      </span>
                                    </div>
                                    {inProgressProfiles[currentProfileIndex].followers && (
                                      <div className="flex items-center justify-between">
                                        <span className="text-xs font-medium text-gray-600">Followers:</span>
                                        <span className="text-xs text-gray-900">
                                          {inProgressProfiles[currentProfileIndex].followers.toLocaleString()}
                                        </span>
                                      </div>
                                    )}
                                  </div>
                                  <button className="w-full bg-green-600 hover:bg-green-700 text-white text-xs font-medium py-1.5 px-3 rounded-md transition-colors duration-200">
                                    Submit Work
                                  </button>
                                </>
                              )}
                            </div>
                            
                            {/* Navigation Controls */}
                            {inProgressProfiles.length > 1 && (
                              <div className="flex justify-between items-center mt-2">
                                <button
                                  onClick={prevProfile}
                                  className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 hover:text-gray-800 transition-colors duration-200"
                                >
                                  <ChevronLeft className="w-4 h-4" />
                                </button>
                                <div className="flex space-x-1">
                                  {inProgressProfiles.map((_, index) => (
                                    <button
                                      key={index}
                                      onClick={() => setCurrentProfileIndex(index)}
                                      className={`w-2 h-2 rounded-full transition-colors duration-200 ${
                                        index === currentProfileIndex ? 'bg-green-600' : 'bg-gray-300'
                                      }`}
                                    />
                                  ))}
                                </div>
                                <button
                                  onClick={nextProfile}
                                  className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 hover:text-gray-800 transition-colors duration-200"
                                >
                                  <ChevronRight className="w-4 h-4" />
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ) : null}
                    
                    {/* No Work Available Message */}
                    {inProgressOrders.length === 0 && inProgressProfiles.length === 0 && (
                      <div className="text-center py-4 sm:py-8">
                        <div className="mx-auto w-12 h-12 sm:w-16 sm:h-16 bg-gray-100 rounded-full flex items-center justify-center mb-3 sm:mb-4">
                          <FileText className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400" />
                        </div>
                        <h4 className="text-sm sm:text-lg font-medium text-gray-900 mb-2">No Work to Submit</h4>
                        <p className="text-gray-500 text-xs sm:text-sm mb-3 sm:mb-4">
                          No orders or profiles are currently in progress. Submit general work or wait for new assignments.
                        </p>
                        <button
                          onClick={() => setShowGeneralWorkModal(true)}
                          className="inline-flex items-center px-4 sm:px-6 py-2 sm:py-3 border border-transparent text-xs sm:text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-150"
                        >
                          <FileText className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" />
                          Submit General Work
                        </button>
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>
            {creatorId && (
              <CreatorReviews 
                creatorId={creatorId} 
                title="Recent Reviews"
                showAllLink={true}
                limit={3}
              />
            )}
            {!creatorId && (
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Recent Reviews</h3>
                </div>
                <div className="text-center py-8">
                  <p className="text-gray-500">Debug: Creator ID not available</p>
                  <p className="text-sm text-gray-400 mt-1">creatorId: {creatorId}</p>
                  <p className="text-sm text-gray-400 mt-1">Please check if you are logged in as a creator</p>
                  <div className="mt-4 p-3 bg-gray-50 rounded text-left">
                    <p className="text-xs text-gray-600">Debug Info:</p>
                    <p className="text-xs text-gray-600">Token exists: {typeof window !== 'undefined' ? !!localStorage.getItem('token') : 'N/A'}</p>
                    <p className="text-xs text-gray-600">User exists: {typeof window !== 'undefined' ? !!localStorage.getItem('user') : 'N/A'}</p>
                    <p className="text-xs text-gray-600">Username: {username}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      case 'orders':
        console.log('Orders data passed to OrdersList:', orders.map(order => ({ _id: order._id, orderID: order.orderID, status: order.status })));
        return (
          <OrdersList
            orders={orders}
            title="All Orders"
            showAllLink={false}
            onViewDetails={handleViewOrderDetails}
            onAcceptOrder={handleAcceptOrder}
            onCancelOrder={handleRejectOrder}
            onSubmitWorkClick={handleOpenSubmitWorkModal}
            acceptingOrder={acceptingOrder}
            cancellingOrder={cancellingOrder}
            orderMessage={orderMessage}
          />
        );
      case 'work-submission':
        // Filter orders with in_progress status
        console.log('=== WORK SUBMISSION DEBUG ===');
        console.log('All orders:', orders);
        console.log('Orders length:', orders?.length || 0);
        console.log('Order statuses:', orders?.map(o => ({ id: o._id, status: o.status })) || []);
        
        const inProgressOrders = orders.filter(order => {
          const isInProgress = order.status === 'in_progress';
          console.log(`Order ${order._id}: status="${order.status}" -> in_progress=${isInProgress}`);
          return isInProgress;
        });
        
        const pendingOrders = orders.filter(order => order.status === 'pending');
        console.log('Pending orders that can be accepted:', pendingOrders);
        
        console.log('Filtered in-progress orders:', inProgressOrders);
        console.log('=== END DEBUG ===');
        
        return (
          <div className="space-y-6">
            {/* Submit New Work Section */}
            <div className="bg-white rounded-xl shadow-sm p-3 sm:p-4 md:p-6 border border-gray-100">
              <div className="flex justify-between items-center mb-3 sm:mb-4">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900">Submit New Work</h3>
              </div>
              
              {loading ? (
                <div className="text-center py-4 sm:py-6">
                  <Loader2 className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 mx-auto mb-2 sm:mb-4 animate-spin" />
                  <p className="text-gray-500 text-xs sm:text-sm">Loading orders...</p>
                </div>
              ) : (
                <div className="space-y-3 sm:space-y-4">
                  {(inProgressOrders.length > 0 || pendingOrders.length > 0) ? (
                <div className="space-y-6">
                  {/* In-Progress Orders Section */}
                  {inProgressOrders.length > 0 && (
                    <div>
                      <h4 className="text-sm sm:text-base font-semibold text-gray-900 mb-2 sm:mb-3">Submit Work for In-Progress Orders</h4>
                      <p className="text-gray-600 text-xs sm:text-sm mb-3 sm:mb-4">
                        Select an order to submit work for:
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                        {inProgressOrders.map((order) => (
                      <div
                        key={order._id}
                        className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-200 hover:border-blue-300 transition-all duration-200 hover:shadow-md"
                      >
                            <div className="flex items-center space-x-3 mb-3">
                              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                                {order.brandId?.brandImage ? (
                                  <img
                                    src={order.brandId.brandImage}
                                    alt={order.brandId.brandName}
                                    className="w-12 h-12 rounded-full object-cover"
                                  />
                                ) : (
                                  <span className="text-blue-600 font-semibold text-lg">
                                    {order.brandId?.brandName?.charAt(0) || order.service?.charAt(0) || 'O'}
                                  </span>
                                )}
                              </div>
                              <div className="flex-1 min-w-0">
                                <h4 className="text-sm font-semibold text-gray-900 truncate">
                                  {order.brandId?.brandName || order.service || 'Order'}
                                </h4>
                                <p className="text-xs text-gray-500 truncate">
                                  Order #{order.orderID || order._id.slice(-6)}
                                </p>
                                {order.brandId?.brandUsername && (
                                  <p className="text-xs text-gray-400 truncate">
                                    @{order.brandId.brandUsername}
                                  </p>
                                )}
                              </div>
                            </div>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-medium text-gray-600">Status:</span>
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                              In Progress
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-medium text-gray-600">Brand:</span>
                            <span className="text-xs text-gray-900 font-medium">
                              {order.brandId?.brandName || 'Unknown Brand'}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-medium text-gray-600">Amount:</span>
                            <span className="text-xs text-gray-900 font-medium">
                              ₹{order.totalAmount || 0}
                            </span>
                          </div>
                          {order.deliveryDate && (
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-medium text-gray-600">Delivery:</span>
                              <span className="text-xs text-gray-900">
                                {new Date(order.deliveryDate).toLocaleDateString()}
                              </span>
                            </div>
                          )}
                          {order.platform && (
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-medium text-gray-600">Platform:</span>
                              <span className="text-xs text-gray-900 capitalize">
                                {order.platform}
                              </span>
                            </div>
                          )}
                        </div>
                        <div className="mt-3 pt-3 border-t border-blue-200">
                          <button 
                            onClick={() => {
                              setSubmittingOrder(order);
                              setShowSubmitWorkModal(true);
                            }}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium py-2 px-3 rounded-md transition-colors duration-200"
                          >
                            Submit Work
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                  )}
                  
                </div>
                  ) : (
                    <div className="space-y-4">
                      {/* Show all orders for debugging */}
                      {orders && orders.length > 0 ? (
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                          <h4 className="text-sm font-semibold text-blue-800 mb-2">All Available Orders (Debug):</h4>
                          <div className="space-y-2">
                            {orders.map((order) => (
                              <div key={order._id} className="text-xs text-blue-700 bg-white p-2 rounded border">
                                <strong>ID:</strong> {order._id.slice(-6)} | 
                                <strong> Status:</strong> {order.status} | 
                                <strong> Service:</strong> {order.service || 'N/A'} |
                                <strong> OrderID:</strong> {order.orderID || 'N/A'}
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : null}
                      
                      <div className="text-center py-8">
                        <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                          <FileText className="w-8 h-8 text-gray-400" />
                        </div>
                        <h4 className="text-lg font-medium text-gray-900 mb-2">No In-Progress Orders</h4>
                        <p className="text-gray-500 text-sm mb-4">
                          No orders are currently in progress. Submit general work or wait for new assignments.
                        </p>
                        <button
                          onClick={() => setShowGeneralWorkModal(true)}
                          className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-150"
                        >
                          <FileText className="w-5 h-5 mr-2" />
                          Submit General Work
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Submitted Work History */}
            <div className="bg-white rounded-xl shadow-sm p-3 sm:p-4 md:p-6 border border-gray-100">
              <div className="mb-3 sm:mb-4">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900">Submitted Work History</h3>
              </div>
              
              <SubmittedWorkList
                submittedWork={submittedWork}
                loading={loadingSubmittedWork}
                onViewWork={(work) => {
                  setSelectedSubmittedWork(work);
                  setShowSubmittedWorkModal(true);
                }}
              />
            </div>
          </div>
        );
      case 'quote-requests':
        return <QuoteRequestsList />;
      case 'reviews':
        return (
          <div className="space-y-6">
            {creatorId ? (
              <CreatorReviews 
                creatorId={creatorId} 
                title="All Reviews"
                showAllLink={true}
                limit={10}
              />
            ) : (
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="text-center py-8">
                  <Star className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">Loading creator information...</p>
                </div>
              </div>
            )}
          </div>
        );
      case 'analytics':
        return (
          <div className="space-y-6">
            <PerformanceStats performanceData={performanceData} />
            <RevenueBreakdown 
              promotionRevenueData={promotionRevenueData}
              monthlyRevenueData={monthlyRevenueData}
              totalLastMonth={4500}
            />
            
            {/* Additional analytics content */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-base md:text-lg lg:text-xl font-semibold text-gray-900 mb-6">Key Metrics Summary</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center mb-1">
                    <Users className="w-4 h-4 text-blue-600 mr-1" />
                    <h4 className="text-sm font-medium text-gray-700">Audience Growth</h4>
                  </div>
                  <p className="text-xl font-bold text-gray-900">+{creatorMetrics?.monthlyGrowth?.followers || 0}%</p>
                  <p className="text-xs text-gray-500 mt-1">vs. last month</p>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center mb-1">
                    <span className="w-4 h-4 text-green-600 mr-1 text-lg font-bold">₹</span>
                    <h4 className="text-sm font-medium text-gray-700">Revenue Growth</h4>
                  </div>
                  <p className="text-xl font-bold text-gray-900">+{creatorMetrics?.monthlyGrowth?.earnings || 0}%</p>
                  <p className="text-xs text-gray-500 mt-1">vs. last month</p>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center mb-1">
                    <Check className="w-4 h-4 text-purple-600 mr-1" />
                    <h4 className="text-sm font-medium text-gray-700">Completion Rate</h4>
                  </div>
                  <p className="text-xl font-bold text-gray-900">{creatorMetrics?.completionRate?.value ? creatorMetrics.completionRate.value.toFixed(1) : '0.0'}%</p>
                  <p className="text-xs text-gray-500 mt-1">of projects delivered on time</p>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center mb-1">
                    <Star className="w-4 h-4 text-yellow-500 mr-1" />
                    <h4 className="text-sm font-medium text-gray-700">Average Rating</h4>
                  </div>
                  <p className="text-xl font-bold text-gray-900">{creatorMetrics?.averageRating?.value ? creatorMetrics.averageRating.value.toFixed(1) : '0.0'}</p>
                  <p className="text-xs text-gray-500 mt-1">from {creatorMetrics?.reviewsCount?.value || 0} reviews</p>
                </div>
              </div>
            </div>
          </div>
        );
      case 'verifications':
        return (
          <CreatorVerifications />
        );
      case 'settings':
        return <AccountSettings bankAccounts={bankAccounts} onAddBankAccount={handleAddBankAccount} onDeleteBankAccount={handleDeleteBankAccount} onEditBankAccount={handleEditBankAccount} />;
      default:
        return <div>Unknown tab</div>;
    }
  };

  // Navigation items
  const navItems = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'orders', label: 'Orders', icon: <FileText className="w-5 h-5" /> },
    { id: 'work-submission', label: 'Work Submission', icon: <FileText className="w-5 h-5" /> },
    { id: 'quote-requests', label: 'Quote Requests', icon: <MessageCircle className="w-5 h-5" /> },
    { id: 'reviews', label: 'Reviews', icon: <Star className="w-5 h-5" /> },
    { id: 'analytics', label: 'Analytics', icon: <Users className="w-5 h-5" /> },
    { id: 'verifications', label: 'Verifications', icon: <Check className="w-5 h-5" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-5 h-5" /> }
  ];

  // Handle submitting work for approval
  const handleSubmitWork = async (orderId: string, title: string, description: string, files: File[]) => {
    try {
      setIsSubmittingWork(true);
      const formData = new FormData();
      formData.append('title', title);
      formData.append('description', description);
      files.forEach(file => {
        formData.append('files', file);
      });

      const response = await api.put(
        `/orders/${orderId}/submit-work`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      if (response.data) {
        // Update the orders list with the new submission
        setOrders(prevOrders => 
          prevOrders.map(order => 
            order._id === orderId 
              ? { 
                  ...order, 
                  status: 'delivered',
                  submittedWork: {
                    _id: response.data.submittedWork?._id || '', // <-- add this line
                    title: title,
                    description: description,
                    files: response.data.files,
                    status: 'pending',
                    submittedAt: new Date().toISOString()
                  }
                }
              : order
          )
        );
        setSubmittingOrder(null);
        setShowSubmitWorkModal(false);

        // Show success message
        setOrderMessage({
          id: orderId,
          type: 'success',
          message: 'Work submitted successfully! Waiting for client approval.'
        });
      }
    } catch (error: any) {
      console.error('Error submitting work:', error);
      
      // Handle specific error cases
      if (error.response?.status === 400) {
        // Order status is not 'in_progress' - refresh data and show appropriate message
        setOrderMessage({
          id: orderId,
          type: 'error',
          message: 'This order has already been submitted or is not in the correct status. Refreshing data...'
        });
        
        // Refresh the orders data to get the latest status
        setTimeout(() => {
          fetchDashboardData();
        }, 1000);
      } else {
        setOrderMessage({
          id: orderId,
          type: 'error',
          message: 'Failed to submit work. Please try again.'
        });
      }
    } finally {
      setIsSubmittingWork(false);
      // Auto-dismiss the message after 5 seconds
      setTimeout(() => setOrderMessage(null), 5000);
    }
  };

  // Handle opening the submit work modal
  const handleOpenSubmitWorkModal = (order: Order) => {
    setSubmittingOrder(order);
    setShowSubmitWorkModal(true);
  };

  // Handle closing the submit work modal
  const handleCloseSubmitWorkModal = () => {
    setShowSubmitWorkModal(false);
    setSubmittingOrder(null);
  };

  // Add a function to handle work submission status updates
  const handleWorkSubmissionStatusUpdate = (orderId: string, status: 'approved' | 'rejected', rejectionReason?: string) => {
    setOrders(prevOrders => 
      prevOrders.map(order => 
        order._id === orderId 
          ? { 
              ...order, 
              status: status === 'approved' ? 'completed' : 'in_progress',
              submittedWork: order.submittedWork ? {
                ...order.submittedWork,
                status,
                rejectionReason
              } : undefined
            }
          : order
      )
    );

    // Show appropriate message
    setOrderMessage({
      id: orderId,
      type: status === 'approved' ? 'success' : 'error',
      message: status === 'approved' 
        ? 'Work approved! Payment has been processed.'
        : `Work rejected: ${rejectionReason || 'No reason provided'}`
    });

    // Auto-dismiss the message after 5 seconds
    setTimeout(() => setOrderMessage(null), 5000);
  };

  // Impression tracking: send impression when dashboard loads
  useEffect(() => {
    if (creatorId && typeof window !== 'undefined' && !sessionStorage.getItem('dashboardImpressionSent')) {
      fetch(process.env.NEXT_PUBLIC_API_URL + '/creators/dashboard-impression', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ creatorId })
      }).then(() => {
        sessionStorage.setItem('dashboardImpressionSent', 'true');
      }).catch((err) => {
        console.error('Failed to record dashboard impression:', err);
      });
    }
  }, [creatorId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  const handleDeleteBankAccount = async (id: string) => {
    const token = localStorage.getItem('token');
    if (!token) return;
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
    await fetch(`${API_BASE_URL}/creator-bank-accounts/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    await fetchBankAccounts();
  };

  const handleEditBankAccount = async (account: any) => {
    const token = localStorage.getItem('token');
    if (!token) return;
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
    await fetch(`${API_BASE_URL}/creator-bank-accounts/${account._id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(account)
    });
    await fetchBankAccounts();
  };

  return (
    <DashboardLayout>
      <div className="relative">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-24 -left-16 h-72 w-72 rounded-full bg-gradient-to-br from-fuchsia-300/30 via-purple-300/30 to-indigo-300/30 blur-3xl"></div>
          <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-gradient-to-tr from-cyan-300/30 via-teal-300/30 to-emerald-300/30 blur-3xl"></div>
        </div>
        <div className="max-w-screen-2xl mx-auto px-1.5 sm:px-4 lg:px-8 py-2 sm:py-4 md:py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3 sm:mb-6 md:mb-8 rounded-2xl border border-transparent ring-1 ring-purple-100/60 bg-gradient-to-r from-fuchsia-50 via-purple-50 to-indigo-50 p-3 sm:p-5 md:p-6 shadow-md">
          <div>
            <h1 className="text-sm sm:text-lg md:text-2xl lg:text-3xl xl:text-4xl font-bold bg-gradient-to-r from-purple-700 to-indigo-700 bg-clip-text text-transparent tracking-tight">Creator Dashboard</h1>
            <p className="text-gray-500 mt-0.5 text-xs sm:text-sm md:text-base">
              {username ? `Welcome back, ${username}` : 'Welcome to your Creator Dashboard'}
            </p>
          </div>
          <div className="mt-3 md:mt-0 flex flex-col sm:flex-row gap-2 sm:gap-3 w-full md:w-auto">
            <button
              onClick={fetchDashboardData}
              disabled={loading}
              className="inline-flex items-center justify-center w-full sm:w-auto px-3 py-1.5 sm:px-4 sm:py-2 md:px-5 md:py-2.5 border border-gray-200 shadow-sm text-xs sm:text-sm md:text-base font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 md:w-5 md:h-5 mr-2 animate-spin" />
              ) : (
                <svg className="w-4 h-4 md:w-5 md:h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              )}
              Refresh
            </button>
            <Link
              href="/messages"
              className="inline-flex items-center justify-center w-full sm:w-auto px-3 py-1.5 sm:px-4 sm:py-2 md:px-5 md:py-2.5 border border-gray-200 shadow-sm text-xs sm:text-sm md:text-base font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <MessageSquare className="w-4 h-4 md:w-5 md:h-5 mr-2" />
              Messages
            </Link>
            <Link
              href="/creator-profile-edit"
              className="inline-flex items-center justify-center w-full sm:w-auto px-3 py-1.5 sm:px-4 sm:py-2 md:px-5 md:py-2.5 border border-transparent shadow-sm text-xs sm:text-sm md:text-base font-medium rounded-lg text-white bg-gradient-to-r from-fuchsia-600 to-indigo-600 hover:from-fuchsia-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Edit Profile
            </Link>
          </div>
          </div>
        
        {/* Cancellation Request Notification Banner */}
        <CancellationNotificationBanner 
          onOrderClick={(orderIdOrOrderNumber) => {
            console.log('🎯 Order click handler called with:', orderIdOrOrderNumber);
            console.log('📋 Available orders:', orders);
            console.log('🔍 Searching for order with ID/Number:', orderIdOrOrderNumber);
            
            // First try to find by exact ID match
            let order = orders.find(o => o._id === orderIdOrOrderNumber);
            console.log('✅ Found order by ID:', order);
            
            // If not found by ID, try to find by order number
            if (!order) {
              console.log('🔍 Order not found by ID, trying to find by order number...');
              order = orders.find(o => o.orderID === orderIdOrOrderNumber);
              console.log('✅ Found order by order number:', order);
            }
            
            // If still not found, show all orders for debugging
            if (!order) {
              console.log('🔍 Order not found by ID or order number');
              console.log('📋 All available orders:');
              orders.forEach((o, index) => {
                console.log(`📦 Order ${index + 1}:`, {
                  id: o._id,
                  orderID: o.orderID,
                  status: o.status,
                  totalAmount: o.totalAmount
                });
              });
            }
            
            if (order) {
              console.log('📦 Order details:', {
                id: order._id,
                orderID: order.orderID,
                status: order.status,
                totalAmount: order.totalAmount,
                service: order.service,
                brandId: order.brandId,
                creatorId: order.creatorId,
                createdAt: order.createdAt,
                updatedAt: order.updatedAt
              });
              console.log('🚀 Setting selected order and opening modal');
              setSelectedOrder(order);
              setShowOrderDetail(true);
            } else {
              console.log('❌ Order not found in orders list:', orderIdOrOrderNumber);
              console.log('📋 Available order IDs:', orders.map(o => o._id));
              console.log('📋 Available order numbers:', orders.map(o => o.orderID));
            }
          }}
          onApproveCancelRequest={async (cancelRequestId) => {
            console.log('✅ Approving cancellation request:', cancelRequestId);
            try {
              const token = localStorage.getItem('token');
              if (!token) throw new Error('No authentication token');
              
              const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
              const response = await fetch(`${API_BASE_URL}/cancel-requests/${cancelRequestId}/approve`, {
                method: 'PUT',
                headers: {
                  'Authorization': `Bearer ${token}`,
                  'Content-Type': 'application/json'
                }
              });
              
              if (!response.ok) {
                const errorData = await response.json();
                console.log('❌ Backend error:', errorData);
                
                // If it's a 404, show a helpful message about the old notification
                if (response.status === 404) {
                  toast.error('This notification is from an older version. Please ask the brand to create a new cancellation request to use the approve/reject features.');
                  return;
                }
                
                throw new Error(errorData.message || 'Failed to approve cancellation request');
              }
              
              // Refresh dashboard data
              await fetchDashboardData();
              toast.success('Cancellation request approved successfully');
            } catch (error: any) {
              console.error('Error approving cancellation request:', error);
              toast.error(error.message || 'Failed to approve cancellation request');
              throw error;
            }
          }}
          onRejectCancelRequest={async (cancelRequestId) => {
            console.log('❌ Rejecting cancellation request:', cancelRequestId);
            try {
              const token = localStorage.getItem('token');
              if (!token) throw new Error('No authentication token');
              
              const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
              const response = await fetch(`${API_BASE_URL}/cancel-requests/${cancelRequestId}/reject`, {
                method: 'PUT',
                headers: {
                  'Authorization': `Bearer ${token}`,
                  'Content-Type': 'application/json'
                }
              });
              
              if (!response.ok) {
                const errorData = await response.json();
                console.log('❌ Backend error:', errorData);
                
                // If it's a 404, show a helpful message about the old notification
                if (response.status === 404) {
                  toast.error('This notification is from an older version. Please ask the brand to create a new cancellation request to use the approve/reject features.');
                  return;
                }
                
                throw new Error(errorData.message || 'Failed to reject cancellation request');
              }
              
              // Refresh dashboard data
              await fetchDashboardData();
              toast.success('Cancellation request rejected successfully');
            } catch (error: any) {
              console.error('Error rejecting cancellation request:', error);
              toast.error(error.message || 'Failed to reject cancellation request');
              throw error;
            }
          }}
        />
        
        {/* Error message display */}
        {error && (
          <div className="mb-4 sm:mb-6 bg-red-50 border border-red-200 text-red-800 px-2 sm:px-4 py-2 sm:py-3 rounded-md flex items-start">
            <div className="text-red-600 mr-3 flex-shrink-0 pt-0.5">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <p className="font-medium">{error}</p>
              <button 
                onClick={() => {setError(null); fetchDashboardData();}}
                className="text-sm text-red-600 hover:text-red-800 mt-1 font-medium"
              >
                Try again
              </button>
            </div>
          </div>
        )}
        
        {/* Profile Status Display */}
        <ProfileStatusDisplay />
        
        {/* Profile Completion Button */}
        <ProfileCompletionButton />
        
        {/* Navigation Tabs */}
        <div className="mb-4 sm:mb-6">
          <nav className="flex items-center gap-2 sm:gap-3 overflow-x-auto whitespace-nowrap scrollbar-hide bg-white/70 backdrop-blur-sm rounded-xl p-1.5 sm:p-2 border border-gray-100 shadow-sm">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`${activeTab === item.id
                    ? 'bg-gradient-to-r from-fuchsia-600 to-indigo-600 text-white shadow'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                } inline-flex items-center rounded-full px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm md:text-base transition-colors`}
              >
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>
        </div>
        {/* Tab Content */}
        <div className="space-y-4 sm:space-y-6 scale-[0.98] md:scale-100">
          {renderTabContent()}
        </div>
        </div>
      </div>
      {showOrderDetail && selectedOrder && (
        <OrderDetailModal
          open={showOrderDetail}
          order={selectedOrder}
          onClose={handleCloseOrderDetails}
          onAcceptOrder={handleAcceptOrder}
          onCancelOrder={handleRejectOrder}
          acceptingOrder={acceptingOrder}
          cancellingOrder={cancellingOrder}
          cancellationRequest={cancellationRequest}
          onApproveCancelRequest={handleApproveCancelRequest}
          onRejectCancelRequest={handleRejectCancelRequest}
          isProcessingCancelRequest={isProcessingCancelRequest}
        />
      )}

      {showCancelModal && selectedOrder && (
        <CancelOrderModal
          isOpen={showCancelModal}
          onClose={() => setShowCancelModal(false)}
          onCancel={(reason) => handleRejectOrder(selectedOrder._id, reason)}
          orderId={selectedOrder._id}
          isCancelling={cancellingOrder === selectedOrder._id}
        />
      )}

      {showSubmitWorkModal && submittingOrder && (
        <SubmitWorkModal
          isOpen={showSubmitWorkModal}
          onClose={handleCloseSubmitWorkModal}
          onSubmit={async (orderId, title, description, files) => {
            setIsSubmittingWork(true);
            try {
              await handleSubmitWork(orderId, title, description, files);
            } finally {
              setIsSubmittingWork(false);
            }
          }}
          orderId={submittingOrder._id}
          isSubmitting={isSubmittingWork}
          onSuccess={(data) => {
            setOrders(prevOrders => 
              prevOrders.map(order => 
                order._id === submittingOrder._id 
                  ? { ...order, status: 'delivered', submittedWork: data }
                  : order
              )
            );
            setSubmittingOrder(null);
          }}
        />
      )}

      {/* General Work Submission Modal */}
      <GeneralWorkSubmissionModal
        isOpen={showGeneralWorkModal}
        onClose={() => {
          setShowGeneralWorkModal(false);
          setSelectedProfile(null);
        }}
        isSubmitting={isSubmittingGeneralWork}
        selectedProfile={selectedProfile}
        onSuccess={(data) => {
          console.log('General work submitted:', data);
          setShowGeneralWorkModal(false);
          setSelectedProfile(null);
          // Add to local storage immediately
          addSubmittedWork(data);
          // Also refresh from API to get latest data
          fetchSubmittedWork();
        }}
      />

      {/* Submitted Work Modal */}
      <SubmittedWorkModal
        isOpen={showSubmittedWorkModal}
        onClose={() => {
          setShowSubmittedWorkModal(false);
          setSelectedSubmittedWork(null);
        }}
        work={selectedSubmittedWork}
      />

      {/* Error Popup */}
      <ErrorPopup
        isOpen={showErrorPopup}
        onClose={closeErrorPopup}
        title={errorTitle}
        message={errorMessage}
        showRetry={false}
      />
    </DashboardLayout>
  );
}