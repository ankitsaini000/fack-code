"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { 
  CheckCircle, XCircle, Clock, CreditCard, Smartphone, Mail, IdCard, FileText, User,
  ShoppingBag, MessageSquare, FileCheck, Gift, Briefcase, Settings, Eye, EyeOff
} from 'lucide-react';

interface Creator {
  _id: string;
  userId: {
    _id?: string;
    fullName?: string;
    email?: string;
    avatar?: string;
    username?: string;
    createdAt?: string;
  };
  username?: string;
  status?: string;
  createdAt?: string;
  personalInfo?: {
    firstName?: string;
    lastName?: string;
    username?: string;
    profileImage?: string;
    email?: string;
    portfolioImages?: string[];
    [key: string]: any;
  };
  professionalInfo?: {
    [key: string]: any;
  };
  socialMediaLinks?: {
    [key: string]: any;
  };
  isActive?: boolean;
  [key: string]: any;
}

interface CreatorVerification {
  overallStatus: 'pending' | 'verified' | 'rejected';
  email?: { status: string; email?: string };
  phone?: { status: string; phoneNumber?: string };
  pan?: { status: string; panNumber?: string };
  identity?: { status: string; idType?: string; idNumber?: string };
  payment?: {
    upi?: { status: string; upiId?: string };
    card?: { status: string; lastFourDigits?: string };
  };
}

interface Order {
  _id: string;
  user?: { name?: string; email?: string; _id?: string; fullName?: string };
  client?: { name?: string; email?: string; _id?: string; fullName?: string; username?: string; avatar?: string };
  brand?: { name?: string; _id?: string };
  amount?: number;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
  orderID?: string;
  service?: string;
  platform?: string;
  promotionType?: string;
  deliveryDate?: string;
  completedAt?: string;
  paymentStatus?: string;
  totalAmount?: number;
  description?: string;
  clientFeedback?: string;
  deliverables?: string[];
  statusHistory?: Array<{ status: string; date: string }>;
  // Additional fields from backend model
  date?: string;
  clientName?: string;
  clientFeedbackDate?: string;
  paymentDate?: string;
  specialInstructions?: string;
  message?: string;
  files?: string[];
  approvalStatus?: string;
  approvalDate?: string;
  submittedDeliverables?: {
    files: string[];
    description: string;
    submissionDate: string;
  };
}

interface Message {
  _id: string;
  conversation: string;
  sender: {
    _id: string;
    fullName: string;
    email: string;
    avatar?: string;
    username?: string;
  };
  receiver: {
    _id: string;
    fullName: string;
    email: string;
    avatar?: string;
    username?: string;
  };
  content?: string;
  fileUrl?: string;
  fileName?: string;
  fileType?: string;
  type: 'text' | 'image' | 'file' | 'link';
  isRead: boolean;
  readAt?: string;
  sentAt: string;
}

interface Conversation {
  _id: string;
  otherUser: {
    _id: string;
    fullName: string;
    email: string;
    avatar?: string;
    username?: string;
  };
  lastMessage?: {
    _id: string;
    content?: string;
    type: string;
    sentAt: string;
  };
  lastMessageAt: string;
  unreadCount: number;
}

interface Document {
  _id: string;
  type: string;
  status: string;
  url: string;
  uploadedAt: string;
  verifiedAt?: string;
  rejectionReason?: string;
}

interface Promotion {
  _id: string;
  title: string;
  description: string;
  budget: string;
  category: string;
  platform: string;
  deadline: string;
  promotionType: string;
  status: string;
  brandId?: {
    fullName?: string;
    username?: string;
    avatar?: string;
    _id?: string;
  };
  appliedAt?: string;
  applicationStatus?: string;
}

interface WorkSubmission {
  _id: string;
  order: {
    _id: string;
    orderID?: string;
    service?: string;
    client?: { 
      _id?: string;
      fullName?: string; 
      username?: string; 
      email?: string;
      avatar?: string;
      role?: string;
      phone?: string;
      createdAt?: string;
    };
    creator?: { 
      _id?: string;
      fullName?: string; 
      username?: string; 
      email?: string;
      avatar?: string;
      role?: string;
      phone?: string;
      createdAt?: string;
    };
  };
  approvalStatus?: string;
  approvalDate?: string;
  files?: Array<{ url: string; name: string }>;
  createdAt: string;
  description?: string;
}

interface OfferMessage {
  _id: string;
  conversationId: string;
  senderId: {
    _id: string;
    fullName?: string;
    username?: string;
    email?: string;
    avatar?: string;
    role?: string;
    phone?: string;
    createdAt?: string;
    creatorProfile?: {
      bio?: string;
      category?: string;
      location?: string;
      socialMediaLinks?: any;
      portfolioImages?: string[];
    };
    brandProfile?: {
      companyName?: string;
      industry?: string;
      description?: string;
      website?: string;
      logo?: string;
      socialMediaLinks?: any;
    };
  };
  recipientId: {
    _id: string;
    fullName?: string;
    username?: string;
    email?: string;
    avatar?: string;
    role?: string;
    phone?: string;
    createdAt?: string;
    creatorProfile?: {
      bio?: string;
      category?: string;
      location?: string;
      socialMediaLinks?: any;
      portfolioImages?: string[];
    };
    brandProfile?: {
      companyName?: string;
      industry?: string;
      description?: string;
      website?: string;
      logo?: string;
      socialMediaLinks?: any;
    };
  };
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
  createdAt: string;
  updatedAt: string;
}

export default function CreatorDetailPage() {
  const params = useParams();
  const username = params?.username as string;
  const [activeTab, setActiveTab] = useState('details');
  const [creator, setCreator] = useState<Creator | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [localCreator, setLocalCreator] = useState(creator);
  const [verification, setVerification] = useState<CreatorVerification | null>(null);
  const [verificationLoading, setVerificationLoading] = useState(false);
  
  // Tab-specific data states
  const [orders, setOrders] = useState<Order[]>([]);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [promotions, setPromotions] = useState<Promotion[]>([]);
  const [workSubmissions, setWorkSubmissions] = useState<WorkSubmission[]>([]);
  const [offerMessages, setOfferMessages] = useState<OfferMessage[]>([]);
  
  // Tab-specific loading states
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const [documentsLoading, setDocumentsLoading] = useState(false);
  const [promotionsLoading, setPromotionsLoading] = useState(false);
  const [workSubmissionsLoading, setWorkSubmissionsLoading] = useState(false);
  const [offerMessagesLoading, setOfferMessagesLoading] = useState(false);
  
  // Modal states
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [showInvoice, setShowInvoice] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [isDocumentModalOpen, setIsDocumentModalOpen] = useState(false);

  // Fetch creator data
  useEffect(() => {
    async function fetchCreator() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`http://localhost:5001/api/creators/creators/${username}`);
        if (!res.ok) throw new Error("Not found");
        const data = await res.json();
        setCreator(data.data || null);
        setLocalCreator(data.data || null);
        
        // Fetch verification status if userId is available
        const userId = data.data?.userId?._id;
        if (userId) {
          setVerificationLoading(true);
          const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
          const vRes = await fetch(`http://localhost:5001/api/creator-verification/admin/${userId}`, {
            headers: token ? { Authorization: `Bearer ${token}` } : {},
          });
          if (vRes.ok) {
            const vData = await vRes.json();
            setVerification(vData.verification || null);
          } else {
            setVerification(null);
          }
          setVerificationLoading(false);
        }
      } catch (err) {
        setError("Failed to fetch creator");
      } finally {
        setLoading(false);
      }
    }
    if (username) fetchCreator();
  }, [username]);

  // Fetch orders for creator
  const fetchOrders = async () => {
    if (!creator?.userId?._id) return;
    setOrdersLoading(true);
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      const res = await fetch(`http://localhost:5001/api/orders?populate=client,user`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (res.ok) {
        const data = await res.json();
        const allOrders = Array.isArray(data) ? data : data.data || [];
        // Filter orders where creator matches the current creator
        const creatorOrders = allOrders.filter((order: any) => 
          order.creator === creator.userId._id || 
          order.creator?._id === creator.userId._id ||
          order.creator?.toString() === creator.userId._id
        );
        console.log('Fetched orders for creator:', creatorOrders);
        setOrders(creatorOrders);
      } else {
        console.error('Failed to fetch orders:', res.status, res.statusText);
      }
    } catch (err) {
      console.error('Failed to fetch orders:', err);
    } finally {
      setOrdersLoading(false);
    }
  };

  // Fetch conversations and messages for creator
  const fetchMessages = async () => {
    if (!creator?.userId?._id) {
      console.log('No creator userId found:', creator);
      return;
    }
    
    setMessagesLoading(true);
    console.log('Fetching messages for creator:', creator.userId._id);
    
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      console.log('Token available:', !!token);
      console.log('Token value:', token ? token.substring(0, 20) + '...' : 'null');
      
      // Also check if user is logged in
      const user = typeof window !== 'undefined' ? localStorage.getItem('user') : null;
      console.log('User data:', user ? JSON.parse(user) : 'null');
      
      // Try multiple approaches to get messages
      let allMessages: Message[] = [];
      let allConversations: any[] = [];
      
      // Approach 1: Try to fetch all messages directly (for admin)
      try {
        console.log('Trying to fetch all messages directly...');
        const messagesRes = await fetch(`http://localhost:5001/api/messages`, {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });
        
        console.log('Direct messages response status:', messagesRes.status);
        
        // If authentication fails, try without token to see if there are any messages
        if (messagesRes.status === 401) {
          console.log('Authentication failed, trying without token...');
          const messagesResNoAuth = await fetch(`http://localhost:5001/api/messages`);
          console.log('No-auth messages response status:', messagesResNoAuth.status);
        }
        
        if (messagesRes.ok) {
          const messagesData = await messagesRes.json();
          const directMessages = Array.isArray(messagesData) ? messagesData : messagesData.data || [];
          console.log('Direct messages found:', directMessages.length);
          
          // Log a few sample messages to understand the structure
          if (directMessages.length > 0) {
            console.log('Sample messages:', directMessages.slice(0, 3).map((msg: any) => ({
              id: msg._id,
              sender: msg.sender?._id || msg.sender,
              receiver: msg.receiver?._id || msg.receiver,
              content: msg.content?.substring(0, 50) + '...'
            })));
          }
          
          // Filter messages where creator is sender or receiver
          const creatorMessages = directMessages.filter((message: any) => {
            const isSender = message.sender?._id === creator.userId._id || message.sender?.toString() === creator.userId._id;
            const isReceiver = message.receiver?._id === creator.userId._id || message.receiver?.toString() === creator.userId._id;
            
            if (isSender || isReceiver) {
              console.log('Found creator message:', {
                id: message._id,
                sender: message.sender?._id || message.sender,
                receiver: message.receiver?._id || message.receiver,
                content: message.content?.substring(0, 50) + '...'
              });
            }
            
            return isSender || isReceiver;
          });
          
          console.log('Creator messages from direct fetch:', creatorMessages.length);
          allMessages.push(...creatorMessages);
        } else {
          const errorText = await messagesRes.text();
          console.log('Direct messages fetch failed:', errorText);
        }
      } catch (err) {
        console.log('Direct messages fetch error:', err);
      }
      
      // Approach 2: Try to fetch conversations
      try {
        console.log('Trying to fetch conversations...');
        const conversationsRes = await fetch(`http://localhost:5001/api/messages/conversations`, {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });
        
        console.log('Conversations response status:', conversationsRes.status);
        
        if (conversationsRes.ok) {
          const conversationsData = await conversationsRes.json();
          allConversations = Array.isArray(conversationsData) ? conversationsData : conversationsData.data || [];
          console.log('All conversations:', allConversations.length);
          
          // For admin view, we need to check all conversations to find ones involving the creator
          // Since participants is undefined, we'll fetch messages from all conversations and filter
          console.log('Fetching messages from all conversations to find creator involvement...');
          
          const creatorConversations: any[] = [];
          
          // Fetch messages from all conversations to determine which ones involve the creator
          for (const conversation of allConversations) {
            try {
              console.log('Fetching messages for conversation:', conversation._id);
              const messagesRes = await fetch(`http://localhost:5001/api/messages/conversation/${conversation._id}`, {
                headers: token ? { Authorization: `Bearer ${token}` } : {},
              });
              
              console.log('Messages response status for conversation', conversation._id, ':', messagesRes.status);
              
              if (messagesRes.ok) {
                const messagesData = await messagesRes.json();
                const conversationMessages = Array.isArray(messagesData) ? messagesData : messagesData.data || [];
                console.log('Messages found for conversation', conversation._id, ':', conversationMessages.length);
                
                // Check if any messages in this conversation involve the creator
                const hasCreatorMessages = conversationMessages.some((msg: any) => {
                  const isSender = msg.sender?._id === creator.userId._id || msg.sender?.toString() === creator.userId._id;
                  const isReceiver = msg.receiver?._id === creator.userId._id || msg.receiver?.toString() === creator.userId._id;
                  return isSender || isReceiver;
                });
                
                if (hasCreatorMessages) {
                  console.log('Creator is involved in conversation', conversation._id);
                  creatorConversations.push(conversation);
                  allMessages.push(...conversationMessages);
                } else {
                  console.log('Creator is NOT involved in conversation', conversation._id);
                }
              } else {
                const errorText = await messagesRes.text();
                console.error('Failed to fetch messages for conversation', conversation._id, ':', errorText);
              }
            } catch (err) {
              console.error(`Failed to fetch messages for conversation ${conversation._id}:`, err);
            }
          }
          
          console.log('Creator conversations found:', creatorConversations.length);
          setConversations(creatorConversations);
        } else {
          const errorText = await conversationsRes.text();
          console.log('Conversations fetch failed:', errorText);
        }
      } catch (err) {
        console.log('Conversations fetch error:', err);
      }
      
      // Remove duplicates and sort messages
      const uniqueMessages = allMessages.filter((message, index, self) => 
        index === self.findIndex(m => m._id === message._id)
      );
      
      console.log('Total unique messages found:', uniqueMessages.length);
      
      // Sort messages by sentAt date (newest first)
      uniqueMessages.sort((a, b) => new Date(b.sentAt).getTime() - new Date(a.sentAt).getTime());
      setMessages(uniqueMessages);
      
      // If we found messages but no conversations, create a virtual conversation
      if (uniqueMessages.length > 0 && allConversations.length === 0) {
        console.log('Creating virtual conversation from messages...');
        
        // Group messages by conversation ID
        const messageGroups = uniqueMessages.reduce((groups: any, message: any) => {
          const convId = message.conversation;
          if (!groups[convId]) {
            groups[convId] = [];
          }
          groups[convId].push(message);
          return groups;
        }, {});
        
        // Create virtual conversations
        const virtualConversations = Object.keys(messageGroups).map(convId => {
          const messages = messageGroups[convId];
          const latestMessage = messages[0]; // Already sorted by newest first
          
          // Determine the other user (not the creator)
          const otherUser = latestMessage.sender?._id === creator.userId._id ? 
            latestMessage.receiver : latestMessage.sender;
          
          return {
            _id: convId,
            otherUser: otherUser,
            lastMessage: {
              _id: latestMessage._id,
              content: latestMessage.content,
              type: latestMessage.type,
              sentAt: latestMessage.sentAt
            },
            lastMessageAt: latestMessage.sentAt,
            unreadCount: 0
          };
        });
        
        console.log('Created virtual conversations:', virtualConversations.length);
        setConversations(virtualConversations);
      }
      
    } catch (err) {
      console.error('Failed to fetch messages:', err);
    } finally {
      setMessagesLoading(false);
    }
  };

  // Fetch documents for creator
  const fetchDocuments = async () => {
    if (!creator?.userId?._id) return;
    setDocumentsLoading(true);
    try {
        const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
        const url = `http://localhost:5001/api/admin/verification-documents?creatorId=${creator.userId._id}`;
        console.log('Fetching documents from:', url);
        
        const res = await fetch(url, {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });
      
      if (res.ok) {
        const allDocuments = await res.json();
        console.log('All verification documents:', allDocuments);
        
        // Since we're now filtering by creatorId in the backend, 
        // all returned documents should be for this creator
        const creatorDocuments = allDocuments.filter((doc: any) => doc.ownerType === 'creator');
        
        console.log('Creator documents found:', creatorDocuments.length);
        console.log('Creator documents:', creatorDocuments);
        
        // Transform the data to match our Document interface
        const transformedDocuments = creatorDocuments.map((doc: any) => ({
          _id: doc._id,
          type: doc.documentName,
          status: doc.status,
          url: doc.documentUrl,
          uploadedAt: new Date().toISOString(), // We don't have upload date from API
          verifiedAt: doc.status === 'verified' ? new Date().toISOString() : undefined,
          rejectionReason: doc.status === 'rejected' ? 'Document was rejected' : undefined
        }));
        
        console.log('Transformed documents:', transformedDocuments);
        setDocuments(transformedDocuments);
      } else {
        console.error('Failed to fetch documents:', res.status, res.statusText);
        // Fallback to empty array if API fails
        setDocuments([]);
      }
    } catch (err) {
      console.error('Failed to fetch documents:', err);
      // Fallback to empty array if API fails
      setDocuments([]);
    } finally {
      setDocumentsLoading(false);
    }
  };

  // Fetch applied promotions for creator
  const fetchPromotions = async () => {
    if (!creator?.userId?._id) return;
    setPromotionsLoading(true);
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      const res = await fetch(`http://localhost:5001/api/promotions`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (res.ok) {
        const data = await res.json();
        const allPromotions = Array.isArray(data) ? data : data.data || [];
        // For now, we'll show all promotions as mock data
        // In a real implementation, you would filter by creator applications
        const mockPromotions = allPromotions.slice(0, 3).map((promo: any, index: number) => ({
          ...promo,
          appliedAt: new Date(Date.now() - (index + 1) * 86400000).toISOString(),
          applicationStatus: index === 0 ? 'applied' : index === 1 ? 'pending' : 'active'
        }));
        setPromotions(mockPromotions);
      }
    } catch (err) {
      console.error('Failed to fetch promotions:', err);
    } finally {
      setPromotionsLoading(false);
    }
  };

  // Fetch work submissions for creator
  const fetchWorkSubmissions = async () => {
    if (!creator?.userId?._id) return;
    setWorkSubmissionsLoading(true);
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      const res = await fetch(`http://localhost:5001/api/work-submissions/admin/all`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (res.ok) {
        const data = await res.json();
        const allSubmissions = Array.isArray(data) ? data : data.data || [];
        // Filter work submissions where creator matches the current creator
        const creatorSubmissions = allSubmissions.filter((submission: any) => 
          submission.order?.creator === creator.userId._id || 
          submission.order?.creator?._id === creator.userId._id ||
          submission.order?.creator?.toString() === creator.userId._id
        );
        setWorkSubmissions(creatorSubmissions);
      }
    } catch (err) {
      console.error('Failed to fetch work submissions:', err);
    } finally {
      setWorkSubmissionsLoading(false);
    }
  };

  const fetchOfferMessages = async () => {
    if (!creator?.userId?._id) return;
    setOfferMessagesLoading(true);
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      const res = await fetch(`http://localhost:5001/api/offers/admin/creator/${creator.userId._id}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (res.ok) {
        const data = await res.json();
        const offers = Array.isArray(data) ? data : data.data || [];
        console.log('Fetched offer messages for creator:', offers);
        setOfferMessages(offers);
      } else {
        console.error('Failed to fetch offer messages:', res.status, res.statusText);
        const errorData = await res.json();
        console.error('Error details:', errorData);
      }
    } catch (err) {
      console.error('Failed to fetch offer messages:', err);
    } finally {
      setOfferMessagesLoading(false);
    }
  };

  // Load tab data when tab changes
  useEffect(() => {
    if (!creator?.userId?._id) return;
    
    switch (activeTab) {
      case 'orders':
        fetchOrders();
        break;
      case 'messages':
        fetchMessages();
        break;
      case 'documents':
        fetchDocuments();
        break;
      case 'promotions':
        fetchPromotions();
        break;
      case 'work':
        fetchWorkSubmissions();
        break;
      case 'offers':
        fetchOfferMessages();
        break;
    }
  }, [activeTab, creator?.userId?._id]);

  // Handle creator activation/deactivation
  async function handleActivation(action: 'deactivate' | 'reactivate') {
    setActionLoading(true);
    setActionError(null);
    try {
      const res = await fetch(`http://localhost:5001/api/creators/admin/${username}/${action}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Action failed');
      setLocalCreator(data.data.creator || data.data);
    } catch (err: any) {
      setActionError(err.message || 'Action failed');
    } finally {
      setActionLoading(false);
    }
  }

  // Handle order details modal
  const handleViewOrderDetails = (order: Order) => {
    setSelectedOrder(order);
    setIsOrderModalOpen(true);
  };

  const closeOrderModal = () => {
    setSelectedOrder(null);
    setIsOrderModalOpen(false);
    setShowInvoice(false);
  };

  // Handle document details modal
  const handleViewDocumentDetails = (document: Document) => {
    setSelectedDocument(document);
    setIsDocumentModalOpen(true);
  };

  const closeDocumentModal = () => {
    setSelectedDocument(null);
    setIsDocumentModalOpen(false);
  };

  // Convert USD to INR (approximate rate: 1 USD = 83 INR)
  const convertToINR = (usdAmount: number): number => {
    return Math.round(usdAmount * 83);
  };

  const formatCurrency = (amount: number, currency: 'USD' | 'INR' = 'INR'): string => {
    if (currency === 'INR') {
      return `₹${amount.toLocaleString('en-IN')}`;
    }
    return `$${amount.toFixed(2)}`;
  };

  const handleViewInvoice = () => {
    setShowInvoice(true);
  };

  if (loading) return <div style={{ padding: 40, textAlign: "center" }}>Loading...</div>;
  if (error) return <div style={{ padding: 40, color: "#e00", textAlign: "center" }}>{error}</div>;
  if (!creator) return <div style={{ padding: 40, textAlign: "center" }}>Creator not found.</div>;

  // Extract main fields
  const avatar = creator.userId?.avatar || creator.personalInfo?.profileImage || "/avatars/placeholder-1.svg";
  const name = creator.userId?.fullName || `${creator.personalInfo?.firstName || "-"} ${creator.personalInfo?.lastName || ""}`.trim();
  const displayUsername = creator.userId?.username || creator.personalInfo?.username || creator.username || "-";
  const email = creator.userId?.email || creator.personalInfo?.email || "-";
  const status = creator.status || "-";
  const dateJoined = new Date(creator.userId?.createdAt || creator.createdAt || Date.now()).toLocaleDateString();
  const userId = creator.userId?._id || "-";

  // Tab configuration
  const tabs = [
    { id: 'details', label: 'Creator Details', icon: User },
    { id: 'orders', label: 'Orders', icon: ShoppingBag },
    { id: 'messages', label: 'Messages', icon: MessageSquare },
    { id: 'documents', label: 'Documents', icon: FileCheck },
    { id: 'promotions', label: 'Applied Promotions', icon: Gift },
    { id: 'work', label: 'Work Submissions', icon: Briefcase },
    { id: 'offers', label: 'Offer Messages', icon: MessageSquare },
  ];

  // Helper functions
  function renderValue(value: any): React.ReactNode {
    if (value === null || value === undefined) return <span style={{ color: '#888' }}>-</span>;
    if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
      return String(value);
    }
    if (Array.isArray(value)) {
      if (value.length === 0) return <span style={{ color: '#888' }}>[]</span>;
      return (
        <ul style={{ margin: 0, paddingLeft: 20 }}>
          {value.map((item, idx) => (
            <li key={idx}>{renderValue(item)}</li>
          ))}
        </ul>
      );
    }
    if (typeof value === 'object') {
      return (
        <table style={{ width: '100%', background: '#f3f4f6', borderRadius: 6, margin: '8px 0' }}>
          <tbody>
            {Object.entries(value).map(([k, v]) => (
              <tr key={k}>
                <td style={{ fontWeight: 600, padding: '6px 12px', color: '#2563eb', width: 140 }}>{k}</td>
                <td style={{ padding: '6px 12px' }}>{renderValue(v)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      );
    }
    return <span>{String(value)}</span>;
  }

  function getStatusBadge(status: string, type: 'order' | 'message' | 'document' | 'promotion' | 'work' | 'offer' = 'order') {
    const statusConfig: Record<string, Record<string, { bg: string; color: string }>> = {
      order: {
        completed: { bg: '#d1fae5', color: '#059669' },
        pending: { bg: '#fef3c7', color: '#b45309' },
        cancelled: { bg: '#fee2e2', color: '#b91c1c' },
        processing: { bg: '#e0e7ff', color: '#6366f1' }
      },
      message: {
        read: { bg: '#d1fae5', color: '#059669' },
        unread: { bg: '#fee2e2', color: '#b91c1c' },
        sent: { bg: '#e0e7ff', color: '#6366f1' }
      },
      document: {
        verified: { bg: '#d1fae5', color: '#059669' },
        pending: { bg: '#fef3c7', color: '#b45309' },
        rejected: { bg: '#fee2e2', color: '#b91c1c' },
        blocked: { bg: '#fef3c7', color: '#b45309' },
        processing: { bg: '#e0e7ff', color: '#6366f1' }
      },
      promotion: {
        active: { bg: '#d1fae5', color: '#059669' },
        pending: { bg: '#fef3c7', color: '#b45309' },
        expired: { bg: '#fee2e2', color: '#b91c1c' },
        applied: { bg: '#e0e7ff', color: '#6366f1' }
      },
      work: {
        approved: { bg: '#d1fae5', color: '#059669' },
        pending: { bg: '#fef3c7', color: '#b45309' },
        rejected: { bg: '#fee2e2', color: '#b91c1c' },
        submitted: { bg: '#e0e7ff', color: '#6366f1' }
      },
      offer: {
        accepted: { bg: '#d1fae5', color: '#059669' },
        pending: { bg: '#fef3c7', color: '#b45309' },
        rejected: { bg: '#fee2e2', color: '#b91c1c' },
        expired: { bg: '#f3f4f6', color: '#6b7280' },
        countered: { bg: '#e0e7ff', color: '#6366f1' }
      }
    };

    const config = statusConfig[type]?.[status.toLowerCase()] || statusConfig[type]?.pending || { bg: '#fef3c7', color: '#b45309' };
    return (
      <span style={{
        display: 'inline-block',
        padding: '4px 12px',
        borderRadius: 8,
        background: config.bg,
        color: config.color,
        fontWeight: 600,
        fontSize: 12
      }}>
        {status.toUpperCase()}
      </span>
    );
  }

  return (
    <div style={{ maxWidth: 1200, margin: "20px auto", background: "#fff", borderRadius: 16, boxShadow: "0 4px 20px rgba(0,0,0,0.1)", overflow: "hidden" }}>
      {/* Header Section */}
      <div style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '32px', color: 'white' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '20px' }}>
          <img 
            src={avatar} 
            alt="avatar" 
            style={{ 
              width: 80, 
              height: 80, 
              borderRadius: "50%", 
              objectFit: "cover", 
              boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
              border: '3px solid rgba(255,255,255,0.3)'
            }} 
          />
          <div>
            <h1 style={{ fontSize: 32, fontWeight: 700, margin: 0, marginBottom: 8 }}>{name}</h1>
            <p style={{ fontSize: 18, margin: 0, opacity: 0.9 }}>@{displayUsername}</p>
            <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
              <span style={{
                display: 'inline-block',
                padding: '6px 16px',
                borderRadius: 20,
                background: localCreator?.isActive === false ? 'rgba(239, 68, 68, 0.2)' : 'rgba(16, 185, 129, 0.2)',
                color: localCreator?.isActive === false ? '#fca5a5' : '#6ee7b7',
                fontWeight: 600,
                fontSize: 14,
                border: `1px solid ${localCreator?.isActive === false ? 'rgba(239, 68, 68, 0.3)' : 'rgba(16, 185, 129, 0.3)'}`
              }}>
                {localCreator?.isActive === false ? 'Deactivated' : 'Active'}
              </span>
              <span style={{
                display: 'inline-block',
                padding: '6px 16px',
                borderRadius: 20,
                background: 'rgba(255, 255, 255, 0.2)',
                color: 'white',
                fontWeight: 600,
                fontSize: 14,
                border: '1px solid rgba(255, 255, 255, 0.3)'
              }}>
                {status}
              </span>
            </div>
          </div>
        </div>
        
        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <button
            disabled={actionLoading || localCreator?.isActive === false}
            style={{ 
              background: actionLoading || localCreator?.isActive === false ? 'rgba(239, 68, 68, 0.3)' : '#ef4444', 
              color: '#fff', 
              border: 'none', 
              borderRadius: 8, 
              padding: '10px 20px', 
              fontWeight: 600, 
              fontSize: 14, 
              cursor: actionLoading || localCreator?.isActive === false ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s',
              boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
            }}
            onClick={() => handleActivation('deactivate')}
          >
            {actionLoading ? 'Processing...' : 'Deactivate'}
          </button>
          <button
            disabled={actionLoading || localCreator?.isActive !== false}
            style={{ 
              background: actionLoading || localCreator?.isActive !== false ? 'rgba(16, 185, 129, 0.3)' : '#10b981', 
              color: '#fff', 
              border: 'none', 
              borderRadius: 8, 
              padding: '10px 20px', 
              fontWeight: 600, 
              fontSize: 14, 
              cursor: actionLoading || localCreator?.isActive !== false ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s',
              boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
            }}
            onClick={() => handleActivation('reactivate')}
          >
            {actionLoading ? 'Processing...' : 'Activate'}
          </button>
          {actionError && <span style={{ color: '#fca5a5', marginLeft: 16, fontSize: 14 }}>{actionError}</span>}
        </div>
      </div>

      {/* Tab Navigation */}
      <div style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
        <div style={{ display: 'flex', overflowX: 'auto', scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '16px 24px',
                  background: activeTab === tab.id ? '#fff' : 'transparent',
                  border: 'none',
                  borderBottom: activeTab === tab.id ? '3px solid #3b82f6' : '3px solid transparent',
                  color: activeTab === tab.id ? '#1e40af' : '#64748b',
                  fontWeight: activeTab === tab.id ? 600 : 500,
                  fontSize: 14,
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  whiteSpace: 'nowrap',
                  minWidth: 'fit-content',
                  flexShrink: 0
                }}
              >
                <Icon size={18} />
                <span className="tab-label">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
        <style jsx>{`
          div::-webkit-scrollbar {
            display: none;
          }
          @media (max-width: 768px) {
            .tab-label {
              display: none;
            }
          }
        `}</style>
      </div>

      {/* Tab Content */}
      <div style={{ padding: '32px' }}>
        {activeTab === 'details' && (
          <CreatorDetailsTab 
            creator={creator} 
            verification={verification} 
            verificationLoading={verificationLoading}
            renderValue={renderValue}
          />
        )}
        
        {activeTab === 'orders' && (
          <OrdersTab 
            orders={orders} 
            loading={ordersLoading}
            getStatusBadge={getStatusBadge}
            onViewDetails={handleViewOrderDetails}
          />
        )}
        
        {activeTab === 'messages' && (
          <MessagesTab 
            conversations={conversations}
            messages={messages} 
            loading={messagesLoading}
            getStatusBadge={getStatusBadge}
          />
        )}
        
        {activeTab === 'documents' && (
          <DocumentsTab 
            documents={documents} 
            loading={documentsLoading}
            getStatusBadge={getStatusBadge}
            onViewDetails={handleViewDocumentDetails}
          />
        )}
        
        {activeTab === 'promotions' && (
          <PromotionsTab 
            promotions={promotions} 
            loading={promotionsLoading}
            getStatusBadge={getStatusBadge}
          />
        )}
        
        {activeTab === 'work' && (
          <WorkSubmissionsTab 
            workSubmissions={workSubmissions} 
            loading={workSubmissionsLoading}
            getStatusBadge={getStatusBadge}
          />
        )}
        
        {activeTab === 'offers' && (
          <OfferMessagesTab 
            offerMessages={offerMessages} 
            loading={offerMessagesLoading}
            getStatusBadge={getStatusBadge}
          />
        )}
      </div>
      
      {/* Order Details Modal */}
      {isOrderModalOpen && selectedOrder && (
        <OrderDetailsModal 
          order={selectedOrder} 
          onClose={closeOrderModal}
          getStatusBadge={getStatusBadge}
        />
      )}
      
      {/* Document Details Modal */}
      {isDocumentModalOpen && selectedDocument && (
        <DocumentDetailsModal 
          document={selectedDocument} 
          onClose={closeDocumentModal}
          getStatusBadge={getStatusBadge}
          onDocumentUpdated={fetchDocuments}
        />
      )}
    </div>
  );
}

// Tab Components
function CreatorDetailsTab({ creator, verification, verificationLoading, renderValue }: {
  creator: Creator;
  verification: CreatorVerification | null;
  verificationLoading: boolean;
  renderValue: (value: any) => React.ReactNode;
}) {
  const avatar = creator.userId?.avatar || creator.personalInfo?.profileImage || "/avatars/placeholder-1.svg";
  const name = creator.userId?.fullName || `${creator.personalInfo?.firstName || "-"} ${creator.personalInfo?.lastName || ""}`.trim();
  const displayUsername = creator.userId?.username || creator.personalInfo?.username || creator.username || "-";
  const email = creator.userId?.email || creator.personalInfo?.email || "-";
  const status = creator.status || "-";
  const dateJoined = new Date(creator.userId?.createdAt || creator.createdAt || Date.now()).toLocaleDateString();
  const userId = creator.userId?._id || "-";

  return (
    <div>
      {/* Verification Status */}
      <div style={{ marginBottom: 32, padding: 24, background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}>
        <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8, color: '#1e293b' }}>
          <CheckCircle style={{ color: '#3b82f6', width: 22, height: 22 }} /> Verification Status
        </h3>
        {verificationLoading ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#64748b' }}>
            <Clock size={16} />
            Loading verification...
          </div>
        ) : verification ? (
          <div>
            <div style={{ marginBottom: 16 }}>
              <span style={{
                display: 'inline-block',
                padding: '6px 16px',
                borderRadius: 8,
                background: verification.overallStatus === 'verified' ? '#d1fae5' : verification.overallStatus === 'rejected' ? '#fee2e2' : '#fef3c7',
                color: verification.overallStatus === 'verified' ? '#059669' : verification.overallStatus === 'rejected' ? '#b91c1c' : '#b45309',
                fontWeight: 700,
                fontSize: 16
              }}>
                {verification.overallStatus.toUpperCase()}
              </span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
              {/* Email */}
              <div style={{ padding: 16, background: '#fff', borderRadius: 8, border: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <Mail style={{ width: 18, height: 18, color: '#3b82f6' }} />
                  <b style={{ color: '#1e293b' }}>Email Verification</b>
                </div>
                <p style={{ margin: '4px 0', color: '#64748b' }}>{verification.email?.email || '-'}</p>
                <span style={{
                  padding: '4px 12px',
                  borderRadius: 6,
                  background: verification.email?.status === 'verified' ? '#d1fae5' : verification.email?.status === 'rejected' ? '#fee2e2' : '#fef3c7',
                  color: verification.email?.status === 'verified' ? '#059669' : verification.email?.status === 'rejected' ? '#b91c1c' : '#b45309',
                  fontWeight: 600,
                  fontSize: 12
                }}>
                  {(verification.email?.status || 'pending').toUpperCase()}
                </span>
              </div>
              
              {/* Phone */}
              <div style={{ padding: 16, background: '#fff', borderRadius: 8, border: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <Smartphone style={{ width: 18, height: 18, color: '#3b82f6' }} />
                  <b style={{ color: '#1e293b' }}>Phone Verification</b>
                </div>
                <p style={{ margin: '4px 0', color: '#64748b' }}>{verification.phone?.phoneNumber || '-'}</p>
                <span style={{
                  padding: '4px 12px',
                  borderRadius: 6,
                  background: verification.phone?.status === 'verified' ? '#d1fae5' : verification.phone?.status === 'rejected' ? '#fee2e2' : '#fef3c7',
                  color: verification.phone?.status === 'verified' ? '#059669' : verification.phone?.status === 'rejected' ? '#b91c1c' : '#b45309',
                  fontWeight: 600,
                  fontSize: 12
                }}>
                  {(verification.phone?.status || 'pending').toUpperCase()}
                </span>
              </div>
              
              {/* PAN */}
              <div style={{ padding: 16, background: '#fff', borderRadius: 8, border: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <FileText style={{ width: 18, height: 18, color: '#3b82f6' }} />
                  <b style={{ color: '#1e293b' }}>PAN Verification</b>
                </div>
                <p style={{ margin: '4px 0', color: '#64748b' }}>{verification.pan?.panNumber || '-'}</p>
                <span style={{
                  padding: '4px 12px',
                  borderRadius: 6,
                  background: verification.pan?.status === 'verified' ? '#d1fae5' : verification.pan?.status === 'rejected' ? '#fee2e2' : '#fef3c7',
                  color: verification.pan?.status === 'verified' ? '#059669' : verification.pan?.status === 'rejected' ? '#b91c1c' : '#b45309',
                  fontWeight: 600,
                  fontSize: 12
                }}>
                  {(verification.pan?.status || 'pending').toUpperCase()}
                </span>
              </div>
              
              {/* Identity */}
              <div style={{ padding: 16, background: '#fff', borderRadius: 8, border: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <IdCard style={{ width: 18, height: 18, color: '#3b82f6' }} />
                  <b style={{ color: '#1e293b' }}>Identity Verification</b>
                </div>
                <p style={{ margin: '4px 0', color: '#64748b' }}>
                  {verification.identity?.idType ? `${verification.identity.idType}: ` : ''}{verification.identity?.idNumber || '-'}
                </p>
                <span style={{
                  padding: '4px 12px',
                  borderRadius: 6,
                  background: verification.identity?.status === 'verified' ? '#d1fae5' : verification.identity?.status === 'rejected' ? '#fee2e2' : '#fef3c7',
                  color: verification.identity?.status === 'verified' ? '#059669' : verification.identity?.status === 'rejected' ? '#b91c1c' : '#b45309',
                  fontWeight: 600,
                  fontSize: 12
                }}>
                  {(verification.identity?.status || 'pending').toUpperCase()}
                </span>
              </div>
            </div>
          </div>
        ) : (
          <span style={{ color: '#64748b' }}>No verification record found.</span>
        )}
      </div>

      {/* Basic Info */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24, marginBottom: 32 }}>
        <div style={{ padding: 24, background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}>
          <h4 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16, color: '#1e293b' }}>Basic Information</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ marginBottom: 12 }}>
              <span style={{ fontWeight: 600, color: '#64748b', fontSize: 14 }}>Full Name</span>
              <p style={{ margin: '4px 0', color: '#1e293b', fontSize: 16 }}>{name}</p>
            </div>
            <div style={{ marginBottom: 12 }}>
              <span style={{ fontWeight: 600, color: '#64748b', fontSize: 14 }}>Username</span>
              <p style={{ margin: '4px 0', color: '#1e293b', fontSize: 16 }}>@{displayUsername}</p>
            </div>
            <div style={{ marginBottom: 12 }}>
              <span style={{ fontWeight: 600, color: '#64748b', fontSize: 14 }}>Email</span>
              <p style={{ margin: '4px 0', color: '#1e293b', fontSize: 16 }}>{email}</p>
            </div>
            <div style={{ marginBottom: 12 }}>
              <span style={{ fontWeight: 600, color: '#64748b', fontSize: 14 }}>Status</span>
              <p style={{ margin: '4px 0', color: '#1e293b', fontSize: 16 }}>{status}</p>
            </div>
          </div>
        </div>

        <div style={{ padding: 24, background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}>
          <h4 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16, color: '#1e293b' }}>Account Details</h4>
          <div>
            <div style={{ marginBottom: 12 }}>
              <span style={{ fontWeight: 600, color: '#64748b', fontSize: 14 }}>Date Joined</span>
              <p style={{ margin: '4px 0', color: '#1e293b', fontSize: 16 }}>{dateJoined}</p>
            </div>
            <div style={{ marginBottom: 12 }}>
              <span style={{ fontWeight: 600, color: '#64748b', fontSize: 14 }}>User ID</span>
              <p style={{ margin: '4px 0', color: '#1e293b', fontSize: 16, fontFamily: 'monospace' }}>{userId}</p>
            </div>
            <div style={{ marginBottom: 12 }}>
              <span style={{ fontWeight: 600, color: '#64748b', fontSize: 14 }}>Creator ID</span>
              <p style={{ margin: '4px 0', color: '#1e293b', fontSize: 16, fontFamily: 'monospace' }}>{creator._id}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Complete Creator Data - Enhanced UI */}
      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #e2e8f0', overflow: 'hidden', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
        <div style={{ 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
          padding: '24px', 
          color: '#fff'
        }}>
          <h4 style={{ fontSize: 20, fontWeight: 700, margin: 0, display: 'flex', alignItems: 'center', gap: 12 }}>
            <User style={{ width: 24, height: 24 }} />
            Complete Creator Profile
        </h4>
          <p style={{ margin: '8px 0 0', opacity: 0.9, fontSize: 14 }}>
            Comprehensive view of all creator information and data
          </p>
        </div>
        
        <div style={{ padding: '32px' }}>
          {/* Profile Header */}
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '24px', 
            marginBottom: '32px',
            padding: '24px',
            background: '#f8fafc',
            borderRadius: 12,
            border: '1px solid #e2e8f0'
          }}>
            <div style={{ 
              width: '80px', 
              height: '80px', 
              borderRadius: '50%', 
              background: '#e2e8f0', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              fontWeight: 700, 
              fontSize: '32px', 
              color: '#64748b',
              overflow: 'hidden',
              border: '4px solid #fff',
              boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
              position: 'relative'
            }}>
              {creator.personalInfo?.profileImage ? (
                <img 
                  src={creator.personalInfo.profileImage} 
                  alt="Creator Profile" 
                  style={{ 
                    width: '80px', 
                    height: '80px', 
                    borderRadius: '50%', 
                    objectFit: 'cover',
                    transition: 'transform 0.2s ease'
                  }}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    if (e.currentTarget.parentElement) {
                      e.currentTarget.parentElement.innerHTML = (name || '?').charAt(0).toUpperCase();
                    }
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.05)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                />
              ) : (
                (name || '?').charAt(0).toUpperCase()
              )}
            </div>
            <div style={{ flex: 1 }}>
              <h3 style={{ fontSize: 24, fontWeight: 700, margin: '0 0 8px', color: '#1e293b' }}>
                {name || 'Unknown Creator'}
              </h3>
              <p style={{ fontSize: 16, color: '#64748b', margin: '0 0 4px' }}>
                @{displayUsername}
              </p>
              <p style={{ fontSize: 14, color: '#64748b', margin: 0 }}>
                {email}
              </p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ 
                padding: '8px 16px', 
                background: status === 'active' ? '#d1fae5' : '#fef3c7', 
                color: status === 'active' ? '#059669' : '#b45309',
                borderRadius: 20,
                fontWeight: 600,
                fontSize: 14,
                textTransform: 'uppercase'
              }}>
                {status}
              </div>
            </div>
          </div>

          {/* Organized Data Sections */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px' }}>
            
            {/* Personal Information */}
            {creator.personalInfo && (
              <div style={{ 
                background: '#f8fafc', 
                borderRadius: 12, 
                border: '1px solid #e2e8f0',
                overflow: 'hidden'
              }}>
                <div style={{ 
                  background: '#3b82f6', 
                  padding: '16px 20px',
                  color: '#fff'
                }}>
                  <h5 style={{ fontSize: 16, fontWeight: 600, margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <User style={{ width: 18, height: 18 }} />
                    Personal Information
                  </h5>
                </div>
                <div style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {Object.entries(creator.personalInfo).map(([key, value]) => (
                      <div key={key} style={{ 
                        background: '#fff',
                        borderRadius: '8px',
                        padding: '16px',
                        border: '1px solid #e2e8f0',
                        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                      }}>
                        <h6 style={{ 
                          fontWeight: 600, 
                          color: '#1e293b', 
                          fontSize: 16,
                          margin: '0 0 8px',
                          textTransform: 'capitalize',
                          letterSpacing: '0.025em'
                        }}>
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </h6>
                        <div style={{ 
                          color: '#64748b', 
                          fontSize: 14,
                          lineHeight: 1.5
                        }}>
                          {(() => {
                            if (typeof value === 'object') {
                              return (
                                <div style={{ 
                                  background: '#f8fafc', 
                                  padding: '12px', 
                                  borderRadius: '6px',
                                  fontFamily: 'monospace',
                                  fontSize: '12px',
                                  overflow: 'auto'
                                }}>
                                  {JSON.stringify(value, null, 2)}
                                </div>
                              );
                            }
                            const stringValue = String(value || 'Not provided');
                            
                            // Check if the value is an image URL
                            if (stringValue.match(/\.(jpg|jpeg|png|gif|webp|svg)(\?.*)?$/i) || 
                                stringValue.includes('cloudinary.com') || 
                                stringValue.includes('amazonaws.com') ||
                                stringValue.includes('googleapis.com') ||
                                stringValue.startsWith('http') && (stringValue.includes('image') || stringValue.includes('photo'))) {
                              return (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                  <img 
                                    src={stringValue} 
                                    alt={key}
                                    style={{ 
                                      maxWidth: '200px', 
                                      maxHeight: '120px', 
                                      borderRadius: '8px',
                                      objectFit: 'cover',
                                      border: '1px solid #e2e8f0',
                                      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                                    }}
                                    onError={(e) => {
                                      e.currentTarget.style.display = 'none';
                                      const nextSibling = e.currentTarget.nextSibling as HTMLElement;
                                      if (nextSibling && nextSibling.style) {
                                        nextSibling.style.display = 'block';
                                      }
                                    }}
                                  />
                                  <div style={{ 
                                    fontSize: '12px', 
                                    color: '#64748b',
                                    wordBreak: 'break-all',
                                    background: '#f8fafc',
                                    padding: '8px',
                                    borderRadius: '4px',
                                    fontFamily: 'monospace',
                                    display: 'none'
                                  }}>
                                    {stringValue}
                                  </div>
                                </div>
                              );
                            }
                            
                            return stringValue;
                          })()}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Professional Information */}
            {(creator as any).professionalInfo && (
              <div style={{ 
                background: '#f8fafc', 
                borderRadius: 12, 
                border: '1px solid #e2e8f0',
                overflow: 'hidden'
              }}>
                <div style={{ 
                  background: '#10b981', 
                  padding: '16px 20px',
                  color: '#fff'
                }}>
                  <h5 style={{ fontSize: 16, fontWeight: 600, margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Briefcase style={{ width: 18, height: 18 }} />
                    Professional Information
                  </h5>
                </div>
                <div style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {Object.entries((creator as any).professionalInfo).map(([key, value]) => (
                      <div key={key} style={{ 
                        background: '#fff',
                        borderRadius: '8px',
                        padding: '16px',
                        border: '1px solid #e2e8f0',
                        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                      }}>
                        <h6 style={{ 
                          fontWeight: 600, 
                          color: '#1e293b', 
                          fontSize: 16,
                          margin: '0 0 8px',
                          textTransform: 'capitalize',
                          letterSpacing: '0.025em'
                        }}>
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </h6>
                        <div style={{ 
                          color: '#64748b', 
                          fontSize: 14,
                          lineHeight: 1.5
                        }}>
                          {(() => {
                            if (typeof value === 'object') {
                              return (
                                <div style={{ 
                                  background: '#f8fafc', 
                                  padding: '12px', 
                                  borderRadius: '6px',
                                  fontFamily: 'monospace',
                                  fontSize: '12px',
                                  overflow: 'auto'
                                }}>
                                  {JSON.stringify(value, null, 2)}
                                </div>
                              );
                            }
                            const stringValue = String(value || 'Not provided');
                            
                            // Check if the value is an image URL
                            if (stringValue.match(/\.(jpg|jpeg|png|gif|webp|svg)(\?.*)?$/i) || 
                                stringValue.includes('cloudinary.com') || 
                                stringValue.includes('amazonaws.com') ||
                                stringValue.includes('googleapis.com') ||
                                stringValue.startsWith('http') && (stringValue.includes('image') || stringValue.includes('photo'))) {
                              return (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                  <img 
                                    src={stringValue} 
                                    alt={key}
                                    style={{ 
                                      maxWidth: '200px', 
                                      maxHeight: '120px', 
                                      borderRadius: '8px',
                                      objectFit: 'cover',
                                      border: '1px solid #e2e8f0',
                                      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                                    }}
                                    onError={(e) => {
                                      e.currentTarget.style.display = 'none';
                                      const nextSibling = e.currentTarget.nextSibling as HTMLElement;
                                      if (nextSibling && nextSibling.style) {
                                        nextSibling.style.display = 'block';
                                      }
                                    }}
                                  />
                                  <div style={{ 
                                    fontSize: '12px', 
                                    color: '#64748b',
                                    wordBreak: 'break-all',
                                    background: '#f8fafc',
                                    padding: '8px',
                                    borderRadius: '4px',
                                    fontFamily: 'monospace',
                                    display: 'none'
                                  }}>
                                    {stringValue}
                                  </div>
                                </div>
                              );
                            }
                            
                            return stringValue;
                          })()}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Social Media & Links */}
            {(creator as any).socialMediaLinks && (
              <div style={{ 
                background: '#f8fafc', 
                borderRadius: 12, 
                border: '1px solid #e2e8f0',
                overflow: 'hidden'
              }}>
                <div style={{ 
                  background: '#8b5cf6', 
                  padding: '16px 20px',
                  color: '#fff'
                }}>
                  <h5 style={{ fontSize: 16, fontWeight: 600, margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <MessageSquare style={{ width: 18, height: 18 }} />
                    Social Media & Links
                  </h5>
                </div>
                <div style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {Object.entries((creator as any).socialMediaLinks).map(([key, value]) => (
                      <div key={key} style={{ 
                        background: '#fff',
                        borderRadius: '8px',
                        padding: '16px',
                        border: '1px solid #e2e8f0',
                        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                      }}>
                        <h6 style={{ 
                          fontWeight: 600, 
                          color: '#1e293b', 
                          fontSize: 16,
                          margin: '0 0 8px',
                          textTransform: 'capitalize',
                          letterSpacing: '0.025em'
                        }}>
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </h6>
                        <div style={{ 
                          color: '#64748b', 
                          fontSize: 14,
                          lineHeight: 1.5
                        }}>
                          {(() => {
                            if (typeof value === 'object') {
                              return (
                                <div style={{ 
                                  background: '#f8fafc', 
                                  padding: '12px', 
                                  borderRadius: '6px',
                                  fontFamily: 'monospace',
                                  fontSize: '12px',
                                  overflow: 'auto'
                                }}>
                                  {JSON.stringify(value, null, 2)}
                                </div>
                              );
                            }
                            const stringValue = String(value || 'Not provided');
                            
                            // Check if the value is an image URL
                            if (stringValue.match(/\.(jpg|jpeg|png|gif|webp|svg)(\?.*)?$/i) || 
                                stringValue.includes('cloudinary.com') || 
                                stringValue.includes('amazonaws.com') ||
                                stringValue.includes('googleapis.com') ||
                                stringValue.startsWith('http') && (stringValue.includes('image') || stringValue.includes('photo'))) {
                              return (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                  <img 
                                    src={stringValue} 
                                    alt={key}
                                    style={{ 
                                      maxWidth: '200px', 
                                      maxHeight: '120px', 
                                      borderRadius: '8px',
                                      objectFit: 'cover',
                                      border: '1px solid #e2e8f0',
                                      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                                    }}
                                    onError={(e) => {
                                      e.currentTarget.style.display = 'none';
                                      const nextSibling = e.currentTarget.nextSibling as HTMLElement;
                                      if (nextSibling && nextSibling.style) {
                                        nextSibling.style.display = 'block';
                                      }
                                    }}
                                  />
                                  <div style={{ 
                                    fontSize: '12px', 
                                    color: '#64748b',
                                    wordBreak: 'break-all',
                                    background: '#f8fafc',
                                    padding: '8px',
                                    borderRadius: '4px',
                                    fontFamily: 'monospace',
                                    display: 'none'
                                  }}>
                                    {stringValue}
                                  </div>
                                </div>
                              );
                            }
                            
                            return stringValue;
                          })()}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Portfolio Images Gallery */}
            {(creator.personalInfo as any)?.portfolioImages && Array.isArray((creator.personalInfo as any).portfolioImages) && (creator.personalInfo as any).portfolioImages.length > 0 && (
              <div style={{ 
                background: '#f8fafc', 
                borderRadius: 12, 
                border: '1px solid #e2e8f0',
                overflow: 'hidden',
                gridColumn: '1 / -1'
              }}>
                <div style={{ 
                  background: '#ec4899', 
                  padding: '16px 20px',
                  color: '#fff'
                }}>
                  <h5 style={{ fontSize: 16, fontWeight: 600, margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <FileText style={{ width: 18, height: 18 }} />
                    Portfolio Images ({(creator.personalInfo as any).portfolioImages.length})
                  </h5>
                </div>
                <div style={{ padding: '20px' }}>
                  <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', 
                    gap: '16px' 
                  }}>
                    {(creator.personalInfo as any).portfolioImages.map((imageUrl: string, index: number) => (
                      <div key={index} style={{ 
                        position: 'relative',
                        borderRadius: '8px',
                        overflow: 'hidden',
                        border: '1px solid #e2e8f0',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                        transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'scale(1.02)';
                        e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.15)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'scale(1)';
                        e.currentTarget.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
                      }}>
                        <img 
                          src={imageUrl} 
                          alt={`Portfolio ${index + 1}`}
                          style={{ 
                            width: '100%', 
                            height: '120px', 
                            objectFit: 'cover',
                            display: 'block'
                          }}
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            const parentElement = e.currentTarget.parentElement;
                            if (parentElement) {
                              parentElement.innerHTML = `
                              <div style="
                                width: 100%; 
                                height: 120px; 
                                display: flex; 
                                align-items: center; 
                                justify-content: center; 
                                background: #f3f4f6; 
                                color: #9ca3af;
                                font-size: 12px;
                                text-align: center;
                                padding: 8px;
                              ">
                                Image ${index + 1}<br/>Failed to load
                              </div>
                            `;
                            }
                          }}
                        />
                        <div style={{
                          position: 'absolute',
                          bottom: 0,
                          left: 0,
                          right: 0,
                          background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
                          color: '#fff',
                          padding: '8px',
                          fontSize: '12px',
                          fontWeight: 500
                        }}>
                          Portfolio {index + 1}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Additional Data */}
            {Object.entries(creator).filter(([key]) => 
              !['personalInfo', 'professionalInfo', 'socialMediaLinks', 'userId', '_id', 'createdAt', 'updatedAt'].includes(key)
            ).length > 0 && (
              <div style={{ 
                background: '#f8fafc', 
                borderRadius: 12, 
                border: '1px solid #e2e8f0',
                overflow: 'hidden'
              }}>
                <div style={{ 
                  background: '#f59e0b', 
                  padding: '16px 20px',
                  color: '#fff'
                }}>
                  <h5 style={{ fontSize: 16, fontWeight: 600, margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <FileText style={{ width: 18, height: 18 }} />
                    Additional Information
                  </h5>
                </div>
                <div style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {Object.entries(creator).filter(([key]) => 
                      !['personalInfo', 'professionalInfo', 'socialMediaLinks', 'userId', '_id', 'createdAt', 'updatedAt'].includes(key)
                    ).map(([key, value]) => (
                      <div key={key} style={{ 
                        background: '#fff',
                        borderRadius: '8px',
                        padding: '16px',
                        border: '1px solid #e2e8f0',
                        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                      }}>
                        <h6 style={{ 
                          fontWeight: 600, 
                          color: '#1e293b', 
                          fontSize: 16,
                          margin: '0 0 8px',
                          textTransform: 'capitalize',
                          letterSpacing: '0.025em'
                        }}>
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </h6>
                        <div style={{ 
                          color: '#64748b', 
                          fontSize: 14,
                          lineHeight: 1.5
                        }}>
                          {(() => {
                            if (typeof value === 'object') {
                              return (
                                <div style={{ 
                                  background: '#f8fafc', 
                                  padding: '12px', 
                                  borderRadius: '6px',
                                  fontFamily: 'monospace',
                                  fontSize: '12px',
                                  overflow: 'auto'
                                }}>
                                  {JSON.stringify(value, null, 2)}
                                </div>
                              );
                            }
                            const stringValue = String(value || 'Not provided');
                            
                            // Check if the value is an image URL
                            if (stringValue.match(/\.(jpg|jpeg|png|gif|webp|svg)(\?.*)?$/i) || 
                                stringValue.includes('cloudinary.com') || 
                                stringValue.includes('amazonaws.com') ||
                                stringValue.includes('googleapis.com') ||
                                stringValue.startsWith('http') && (stringValue.includes('image') || stringValue.includes('photo'))) {
                              return (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                  <img 
                                    src={stringValue} 
                                    alt={key}
                                    style={{ 
                                      maxWidth: '200px', 
                                      maxHeight: '120px', 
                                      borderRadius: '8px',
                                      objectFit: 'cover',
                                      border: '1px solid #e2e8f0',
                                      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                                    }}
                                    onError={(e) => {
                                      e.currentTarget.style.display = 'none';
                                      const nextSibling = e.currentTarget.nextSibling as HTMLElement;
                                      if (nextSibling && nextSibling.style) {
                                        nextSibling.style.display = 'block';
                                      }
                                    }}
                                  />
                                  <div style={{ 
                                    fontSize: '12px', 
                                    color: '#64748b',
                                    wordBreak: 'break-all',
                                    background: '#f8fafc',
                                    padding: '8px',
                                    borderRadius: '4px',
                                    fontFamily: 'monospace',
                                    display: 'none'
                                  }}>
                                    {stringValue}
                                  </div>
                                </div>
                              );
                            }
                            
                            return stringValue;
                          })()}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function OrdersTab({ orders, loading, getStatusBadge, onViewDetails }: {
  orders: Order[];
  loading: boolean;
  getStatusBadge: (status: string, type: 'order') => React.ReactNode;
  onViewDetails: (order: Order) => void;
}) {
  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>
        <Clock size={24} style={{ marginBottom: '12px' }} />
        <p>Loading orders...</p>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>
        <ShoppingBag size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
        <h3 style={{ margin: '0 0 8px', color: '#1e293b' }}>No Orders Found</h3>
        <p>This creator hasn't received any orders yet.</p>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h3 style={{ fontSize: 20, fontWeight: 600, margin: 0, color: '#1e293b' }}>Orders ({orders.length})</h3>
      </div>
      
      <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e2e8f0', overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '800px' }}>
            <thead>
              <tr style={{ background: '#f8fafc' }}>
                <th style={{ padding: '16px', textAlign: 'left', fontWeight: 600, color: '#1e293b', borderBottom: '1px solid #e2e8f0' }}>Order ID</th>
                <th style={{ padding: '16px', textAlign: 'left', fontWeight: 600, color: '#1e293b', borderBottom: '1px solid #e2e8f0' }}>Client</th>
                <th style={{ padding: '16px', textAlign: 'left', fontWeight: 600, color: '#1e293b', borderBottom: '1px solid #e2e8f0' }}>Service</th>
                <th style={{ padding: '16px', textAlign: 'left', fontWeight: 600, color: '#1e293b', borderBottom: '1px solid #e2e8f0' }}>Amount</th>
                <th style={{ padding: '16px', textAlign: 'left', fontWeight: 600, color: '#1e293b', borderBottom: '1px solid #e2e8f0' }}>Status</th>
                <th style={{ padding: '16px', textAlign: 'left', fontWeight: 600, color: '#1e293b', borderBottom: '1px solid #e2e8f0' }}>Created</th>
                <th style={{ padding: '16px', textAlign: 'left', fontWeight: 600, color: '#1e293b', borderBottom: '1px solid #e2e8f0' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '16px', fontFamily: 'monospace', fontSize: '14px', color: '#64748b' }}>
                    {order.orderID || order._id.slice(-8)}
                  </td>
                  <td style={{ padding: '16px' }}>
                    <div>
                      <div style={{ fontWeight: 600, color: '#1e293b' }}>
                        {order.user?.fullName || order.user?.name || '-'}
                      </div>
                      <div style={{ fontSize: '14px', color: '#64748b' }}>
                        {order.user?.email || '-'}
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '16px', color: '#1e293b' }}>{order.service || '-'}</td>
                  <td style={{ padding: '16px', color: '#1e293b', fontWeight: 600 }}>
                    {order.amount ? `₹${order.amount.toFixed(2)}` : '-'}
                  </td>
                  <td style={{ padding: '16px' }}>
                    {getStatusBadge(order.status || 'pending', 'order')}
                  </td>
                  <td style={{ padding: '16px', color: '#64748b', fontSize: '14px' }}>
                    {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : '-'}
                  </td>
                  <td style={{ padding: '16px' }}>
                    <button
                      onClick={() => onViewDetails(order)}
                      style={{
                        background: '#3b82f6',
                        color: '#fff',
                        border: 'none',
                        borderRadius: 6,
                        padding: '6px 12px',
                        fontWeight: 600,
                        fontSize: 12,
                        cursor: 'pointer',
                        transition: 'background 0.2s'
                      }}
                      onMouseOver={(e) => e.currentTarget.style.background = '#2563eb'}
                      onMouseOut={(e) => e.currentTarget.style.background = '#3b82f6'}
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function MessagesTab({ conversations, messages, loading, getStatusBadge }: {
  conversations: Conversation[];
  messages: Message[];
  loading: boolean;
  getStatusBadge: (status: string, type: 'message') => React.ReactNode;
}) {
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [conversationMessages, setConversationMessages] = useState<Message[]>([]);

  // Filter messages for selected conversation
  useEffect(() => {
    if (selectedConversation) {
      const filteredMessages = messages.filter(msg => msg.conversation === selectedConversation);
      setConversationMessages(filteredMessages);
    } else {
      setConversationMessages(messages);
    }
  }, [selectedConversation, messages]);

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>
        <Clock size={24} style={{ marginBottom: '12px' }} />
        <p>Loading messages...</p>
      </div>
    );
  }

  if (conversations.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>
        <MessageSquare size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
        <h3 style={{ margin: '0 0 8px', color: '#1e293b' }}>No Conversations Found</h3>
        <p>This creator hasn't participated in any conversations yet.</p>
      </div>
    );
  }

  const renderMessageContent = (message: Message) => {
    switch (message.type) {
      case 'image':
        return (
          <div style={{ marginBottom: '8px' }}>
            {message.content && (
              <p style={{ margin: '0 0 8px', color: '#1e293b', lineHeight: 1.6 }}>
                {message.content}
              </p>
            )}
            {message.fileUrl && (
              <img 
                src={message.fileUrl} 
                alt={message.fileName || 'Image'} 
                style={{ 
                  maxWidth: '100%', 
                  maxHeight: '300px', 
                  borderRadius: '8px',
                  objectFit: 'cover'
                }} 
              />
            )}
          </div>
        );
      case 'file':
        return (
          <div style={{ marginBottom: '8px' }}>
            {message.content && (
              <p style={{ margin: '0 0 8px', color: '#1e293b', lineHeight: 1.6 }}>
                {message.content}
              </p>
            )}
            {message.fileUrl && (
              <a 
                href={message.fileUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: '#3b82f6',
                  color: '#fff',
                  padding: '8px 16px',
                  borderRadius: '6px',
                  textDecoration: 'none',
                  fontWeight: 600,
                  fontSize: '14px',
                  transition: 'background 0.2s'
                }}
              >
                📎 {message.fileName || 'Download File'}
              </a>
            )}
          </div>
        );
      case 'link':
        return (
          <div style={{ marginBottom: '8px' }}>
            {message.content && (
              <p style={{ margin: '0 0 8px', color: '#1e293b', lineHeight: 1.6 }}>
                {message.content}
              </p>
            )}
            {message.fileUrl && (
              <a 
                href={message.fileUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                style={{
                  color: '#3b82f6',
                  textDecoration: 'underline'
                }}
              >
                🔗 {message.fileUrl}
              </a>
            )}
          </div>
        );
      default:
        return (
          <p style={{ margin: 0, color: '#1e293b', lineHeight: 1.6 }}>
            {message.content || 'No content'}
          </p>
        );
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h3 style={{ fontSize: 20, fontWeight: 600, margin: 0, color: '#1e293b' }}>
          Conversations ({conversations.length}) - Messages ({conversationMessages.length})
        </h3>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '24px', height: '600px' }}>
        {/* Conversations List */}
        <div style={{ 
          background: '#f8fafc', 
          borderRadius: '12px', 
          border: '1px solid #e2e8f0',
          overflow: 'hidden'
        }}>
          <div style={{ 
            padding: '16px', 
            borderBottom: '1px solid #e2e8f0',
            background: '#fff'
          }}>
            <h4 style={{ margin: 0, fontSize: '16px', fontWeight: 600, color: '#1e293b' }}>
              Conversations
            </h4>
          </div>
          <div style={{ overflowY: 'auto', height: 'calc(100% - 60px)' }}>
            {conversations.map((conversation) => (
              <div 
                key={conversation._id}
                onClick={() => setSelectedConversation(selectedConversation === conversation._id ? null : conversation._id)}
                style={{ 
                  padding: '16px',
                  borderBottom: '1px solid #e2e8f0',
                  cursor: 'pointer',
                  background: selectedConversation === conversation._id ? '#e0e7ff' : 'transparent',
                  transition: 'background 0.2s'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                  <img 
                    src={conversation.otherUser.avatar || '/avatars/placeholder-1.svg'} 
                    alt="user" 
                    style={{ 
                      width: 32, 
                      height: 32, 
                      borderRadius: '50%', 
                      objectFit: 'cover' 
                    }} 
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, color: '#1e293b', fontSize: '14px' }}>
                      {conversation.otherUser.fullName}
                    </div>
                    <div style={{ fontSize: '12px', color: '#64748b' }}>
                      @{conversation.otherUser.username || conversation.otherUser.email}
                    </div>
                  </div>
                  {conversation.unreadCount > 0 && (
                    <span style={{
                      background: '#ef4444',
                      color: '#fff',
                      borderRadius: '50%',
                      width: '20px',
                      height: '20px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '12px',
                      fontWeight: 600
                    }}>
                      {conversation.unreadCount}
                    </span>
                  )}
                </div>
                {conversation.lastMessage && (
                  <div style={{ fontSize: '12px', color: '#64748b', marginTop: '4px' }}>
                    <div style={{ 
                      overflow: 'hidden', 
                      textOverflow: 'ellipsis', 
                      whiteSpace: 'nowrap',
                      marginBottom: '4px'
                    }}>
                      {conversation.lastMessage.type === 'text' ? conversation.lastMessage.content : 
                       conversation.lastMessage.type === 'image' ? '📷 Image' :
                       conversation.lastMessage.type === 'file' ? '📎 File' :
                       conversation.lastMessage.type === 'link' ? '🔗 Link' : 'Message'}
                    </div>
                    <div>
                      {new Date(conversation.lastMessageAt).toLocaleDateString()}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Messages List */}
        <div style={{ 
          background: '#f8fafc', 
          borderRadius: '12px', 
          border: '1px solid #e2e8f0',
          overflow: 'hidden'
        }}>
          <div style={{ 
            padding: '16px', 
            borderBottom: '1px solid #e2e8f0',
            background: '#fff'
          }}>
            <h4 style={{ margin: 0, fontSize: '16px', fontWeight: 600, color: '#1e293b' }}>
              {selectedConversation ? 'Messages' : 'All Messages'}
            </h4>
          </div>
          <div style={{ overflowY: 'auto', height: 'calc(100% - 60px)', padding: '16px' }}>
            {conversationMessages.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>
                <MessageSquare size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
                <h3 style={{ margin: '0 0 8px', color: '#1e293b' }}>No Messages Found</h3>
                <p>No messages in this conversation yet.</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {conversationMessages.map((message) => (
                  <div key={message._id} style={{ 
                    background: '#fff', 
                    borderRadius: 12, 
                    border: '1px solid #e2e8f0', 
                    padding: '20px',
                    transition: 'all 0.2s'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <img 
                          src={message.sender.avatar || '/avatars/placeholder-1.svg'} 
                          alt="sender" 
                          style={{ 
                            width: 40, 
                            height: 40, 
                            borderRadius: '50%', 
                            objectFit: 'cover' 
                          }} 
                        />
                        <div>
                          <div style={{ fontWeight: 600, color: '#1e293b' }}>
                            {message.sender.fullName}
                          </div>
                          <div style={{ fontSize: '14px', color: '#64748b' }}>
                            {message.sender.email}
                          </div>
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {getStatusBadge(message.isRead ? 'read' : 'unread', 'message')}
                        <span style={{ fontSize: '12px', color: '#64748b' }}>
                          {new Date(message.sentAt).toLocaleString()}
                        </span>
                      </div>
                    </div>
                    <div style={{ 
                      background: '#f8fafc', 
                      padding: '16px', 
                      borderRadius: 8, 
                      border: '1px solid #e2e8f0',
                      marginBottom: '12px'
                    }}>
                      {renderMessageContent(message)}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '12px', color: '#64748b' }}>
                        Type: {message.type}
                      </span>
                      {message.readAt && (
                        <span style={{ fontSize: '12px', color: '#059669' }}>
                          Read at: {new Date(message.readAt).toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function DocumentsTab({ documents, loading, getStatusBadge, onViewDetails }: {
  documents: Document[];
  loading: boolean;
  getStatusBadge: (status: string, type: 'document') => React.ReactNode;
  onViewDetails: (document: Document) => void;
}) {
  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>
        <Clock size={24} style={{ marginBottom: '12px' }} />
        <p>Loading documents...</p>
      </div>
    );
  }

  if (documents.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>
        <FileCheck size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
        <h3 style={{ margin: '0 0 8px', color: '#1e293b' }}>No Documents Found</h3>
        <p>This creator hasn't uploaded any documents yet.</p>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h3 style={{ fontSize: 20, fontWeight: 600, margin: 0, color: '#1e293b' }}>Documents ({documents.length})</h3>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        {documents.map((doc) => (
          <div key={doc._id} style={{ 
            background: '#fff', 
            borderRadius: 12, 
            border: '1px solid #e2e8f0', 
            padding: '20px',
            transition: 'all 0.2s'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <FileText size={24} style={{ color: '#3b82f6' }} />
                <div>
                  <div style={{ fontWeight: 600, color: '#1e293b', textTransform: 'capitalize' }}>
                    {doc.type}
                  </div>
                  <div style={{ fontSize: '12px', color: '#64748b' }}>
                    Uploaded: {new Date(doc.uploadedAt).toLocaleDateString()}
                  </div>
                </div>
              </div>
              {getStatusBadge(doc.status, 'document')}
            </div>
            
            <div style={{ marginBottom: '16px' }}>
              <button
                onClick={() => onViewDetails(doc)}
                style={{
                  background: '#3b82f6',
                  color: '#fff',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: 6,
                  fontWeight: 600,
                  fontSize: '14px',
                  cursor: 'pointer',
                  transition: 'background 0.2s'
                }}
                onMouseOver={(e) => e.currentTarget.style.background = '#2563eb'}
                onMouseOut={(e) => e.currentTarget.style.background = '#3b82f6'}
              >
                View Document Details
              </button>
            </div>
            
            {doc.verifiedAt && (
              <div style={{ fontSize: '12px', color: '#059669', marginBottom: '8px' }}>
                ✓ Verified: {new Date(doc.verifiedAt).toLocaleString()}
              </div>
            )}
            
            {doc.rejectionReason && (
              <div style={{ 
                background: '#fef2f2', 
                border: '1px solid #fecaca', 
                borderRadius: 6, 
                padding: '12px',
                fontSize: '14px',
                color: '#b91c1c'
              }}>
                <strong>Rejection Reason:</strong> {doc.rejectionReason}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function PromotionsTab({ promotions, loading, getStatusBadge }: {
  promotions: Promotion[];
  loading: boolean;
  getStatusBadge: (status: string, type: 'promotion') => React.ReactNode;
}) {
  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>
        <Clock size={24} style={{ marginBottom: '12px' }} />
        <p>Loading promotions...</p>
      </div>
    );
  }

  if (promotions.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>
        <Gift size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
        <h3 style={{ margin: '0 0 8px', color: '#1e293b' }}>No Applied Promotions</h3>
        <p>This creator hasn't applied to any promotions yet.</p>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h3 style={{ fontSize: 20, fontWeight: 600, margin: 0, color: '#1e293b' }}>Applied Promotions ({promotions.length})</h3>
      </div>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {promotions.map((promotion) => (
          <div key={promotion._id} style={{ 
            background: '#fff', 
            borderRadius: 12, 
            border: '1px solid #e2e8f0', 
            padding: '24px',
            transition: 'all 0.2s'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div>
                <h4 style={{ fontSize: 18, fontWeight: 600, margin: '0 0 8px', color: '#1e293b' }}>
                  {promotion.title}
                </h4>
                <p style={{ margin: '0 0 12px', color: '#64748b', lineHeight: 1.6 }}>
                  {promotion.description}
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {getStatusBadge(promotion.applicationStatus || promotion.status, 'promotion')}
              </div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '16px' }}>
              <div>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Budget</span>
                <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '16px', fontWeight: 600 }}>{promotion.budget}</p>
              </div>
              <div>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Category</span>
                <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '16px' }}>{promotion.category}</p>
              </div>
              <div>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Platform</span>
                <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '16px' }}>{promotion.platform}</p>
              </div>
              <div>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Deadline</span>
                <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '16px' }}>
                  {new Date(promotion.deadline).toLocaleDateString()}
                </p>
              </div>
            </div>
            
            {promotion.brandId && (
              <div style={{ 
                background: '#f8fafc', 
                padding: '16px', 
                borderRadius: 8, 
                border: '1px solid #e2e8f0',
                marginBottom: '16px'
              }}>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Brand</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '8px' }}>
                  {promotion.brandId.avatar && (
                    <img 
                      src={promotion.brandId.avatar} 
                      alt="brand" 
                      style={{ 
                        width: 32, 
                        height: 32, 
                        borderRadius: '50%', 
                        objectFit: 'cover' 
                      }} 
                    />
                  )}
                  <div>
                    <div style={{ fontWeight: 600, color: '#1e293b' }}>
                      {promotion.brandId.fullName}
                    </div>
                    <div style={{ fontSize: '14px', color: '#64748b' }}>
                      @{promotion.brandId.username}
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {promotion.appliedAt && (
              <div style={{ fontSize: '12px', color: '#64748b' }}>
                Applied: {new Date(promotion.appliedAt).toLocaleString()}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function WorkSubmissionsTab({ workSubmissions, loading, getStatusBadge }: {
  workSubmissions: WorkSubmission[];
  loading: boolean;
  getStatusBadge: (status: string, type: 'work') => React.ReactNode;
}) {
  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>
        <Clock size={24} style={{ marginBottom: '12px' }} />
        <p>Loading work submissions...</p>
      </div>
    );
  }

  if (workSubmissions.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>
        <Briefcase size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
        <h3 style={{ margin: '0 0 8px', color: '#1e293b' }}>No Work Submissions</h3>
        <p>This creator hasn't submitted any work yet.</p>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h3 style={{ fontSize: 20, fontWeight: 600, margin: 0, color: '#1e293b' }}>Work Submissions ({workSubmissions.length})</h3>
      </div>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {workSubmissions.map((submission) => (
          <div key={submission._id} style={{ 
            background: '#fff', 
            borderRadius: 12, 
            border: '1px solid #e2e8f0', 
            padding: '24px',
            transition: 'all 0.2s'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div>
                <h4 style={{ fontSize: 18, fontWeight: 600, margin: '0 0 8px', color: '#1e293b' }}>
                  Order: {submission.order.orderID || submission.order._id.slice(-8)}
                </h4>
                <p style={{ margin: '0 0 12px', color: '#64748b' }}>
                  Service: {submission.order.service || 'N/A'}
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {getStatusBadge(submission.approvalStatus || 'submitted', 'work')}
              </div>
            </div>
            
            {/* Client Information (Receiver) */}
            <div style={{ 
              background: '#f0f9ff', 
              padding: '16px', 
              borderRadius: 8, 
              border: '1px solid #bae6fd',
              marginBottom: '16px'
            }}>
              <h5 style={{ fontSize: '14px', fontWeight: 600, margin: '0 0 12px', color: '#1e293b' }}>
                Client (Receiver)
              </h5>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  borderRadius: '50%', 
                  background: '#e2e8f0', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  fontWeight: 700, 
                  fontSize: '16px', 
                  color: '#64748b',
                  overflow: 'hidden'
                }}>
                  {submission.order.client?.avatar ? (
                    <img 
                      src={submission.order.client.avatar} 
                      alt="Client Avatar" 
                      style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} 
                    />
                  ) : (
                    (submission.order.client?.fullName || submission.order.client?.username || '?').charAt(0).toUpperCase()
                  )}
                </div>
              <div>
                  <div style={{ fontWeight: 600, fontSize: '16px', color: '#1e293b' }}>
                    {submission.order.client?.fullName || submission.order.client?.username || 'Unknown Client'}
                  </div>
                  <div style={{ fontSize: '14px', color: '#64748b' }}>
                    {submission.order.client?.email || 'No email'}
                  </div>
                  {submission.order.client?.username && (
                    <div style={{ fontSize: '14px', color: '#3b82f6' }}>
                      @{submission.order.client.username}
                    </div>
                  )}
                </div>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '12px' }}>
                <div>
                  <span style={{ fontWeight: 600, color: '#64748b', fontSize: '12px' }}>Role</span>
                  <p style={{ margin: '2px 0', color: '#1e293b', fontSize: '14px', textTransform: 'capitalize' }}>
                    {submission.order.client?.role || 'Client'}
                </p>
              </div>
                {submission.order.client?.phone && (
              <div>
                    <span style={{ fontWeight: 600, color: '#64748b', fontSize: '12px' }}>Phone</span>
                    <p style={{ margin: '2px 0', color: '#1e293b', fontSize: '14px' }}>
                      {submission.order.client.phone}
                </p>
              </div>
                )}
                {submission.order.client?.createdAt && (
                  <div>
                    <span style={{ fontWeight: 600, color: '#64748b', fontSize: '12px' }}>Member Since</span>
                    <p style={{ margin: '2px 0', color: '#1e293b', fontSize: '14px' }}>
                      {new Date(submission.order.client.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                )}
                <div>
                  <span style={{ fontWeight: 600, color: '#64748b', fontSize: '12px' }}>User ID</span>
                  <p style={{ margin: '2px 0', color: '#1e293b', fontSize: '14px', fontFamily: 'monospace' }}>
                    {submission.order.client?._id?.slice(-8) || 'N/A'}
                  </p>
                </div>
              </div>
            </div>

            {/* Creator Information (Sender) */}
            <div style={{ 
              background: '#f8fafc', 
              padding: '16px', 
              borderRadius: 8, 
              border: '1px solid #e2e8f0',
              marginBottom: '16px'
            }}>
              <h5 style={{ fontSize: '14px', fontWeight: 600, margin: '0 0 12px', color: '#1e293b' }}>
                Creator (Sender)
              </h5>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  borderRadius: '50%', 
                  background: '#e2e8f0', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  fontWeight: 700, 
                  fontSize: '16px', 
                  color: '#64748b',
                  overflow: 'hidden'
                }}>
                  {submission.order.creator?.avatar ? (
                    <img 
                      src={submission.order.creator.avatar} 
                      alt="Creator Avatar" 
                      style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} 
                    />
                  ) : (
                    (submission.order.creator?.fullName || submission.order.creator?.username || '?').charAt(0).toUpperCase()
                  )}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '16px', color: '#1e293b' }}>
                    {submission.order.creator?.fullName || submission.order.creator?.username || 'Unknown Creator'}
                  </div>
                  <div style={{ fontSize: '14px', color: '#64748b' }}>
                    {submission.order.creator?.email || 'No email'}
                  </div>
                  {submission.order.creator?.username && (
                    <div style={{ fontSize: '14px', color: '#3b82f6' }}>
                      @{submission.order.creator.username}
                    </div>
                  )}
                </div>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '12px' }}>
                <div>
                  <span style={{ fontWeight: 600, color: '#64748b', fontSize: '12px' }}>Role</span>
                  <p style={{ margin: '2px 0', color: '#1e293b', fontSize: '14px', textTransform: 'capitalize' }}>
                    {submission.order.creator?.role || 'Creator'}
                  </p>
                </div>
                {submission.order.creator?.phone && (
                  <div>
                    <span style={{ fontWeight: 600, color: '#64748b', fontSize: '12px' }}>Phone</span>
                    <p style={{ margin: '2px 0', color: '#1e293b', fontSize: '14px' }}>
                      {submission.order.creator.phone}
                    </p>
                  </div>
                )}
                {submission.order.creator?.createdAt && (
                  <div>
                    <span style={{ fontWeight: 600, color: '#64748b', fontSize: '12px' }}>Member Since</span>
                    <p style={{ margin: '2px 0', color: '#1e293b', fontSize: '14px' }}>
                      {new Date(submission.order.creator.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                )}
                <div>
                  <span style={{ fontWeight: 600, color: '#64748b', fontSize: '12px' }}>User ID</span>
                  <p style={{ margin: '2px 0', color: '#1e293b', fontSize: '14px', fontFamily: 'monospace' }}>
                    {submission.order.creator?._id?.slice(-8) || 'N/A'}
                  </p>
                </div>
              </div>
            </div>

            {/* Submission Timeline */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '16px' }}>
              <div>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Submitted</span>
                <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '16px' }}>
                  {new Date(submission.createdAt).toLocaleDateString()}
                </p>
              </div>
              {submission.approvalDate && (
                <div>
                  <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Approved</span>
                  <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '16px' }}>
                    {new Date(submission.approvalDate).toLocaleDateString()}
                  </p>
                </div>
              )}
              <div>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Status</span>
                <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '16px', textTransform: 'capitalize' }}>
                  {submission.approvalStatus || 'submitted'}
                </p>
              </div>
            </div>
            
            {submission.description && (
              <div style={{ 
                background: '#f8fafc', 
                padding: '16px', 
                borderRadius: 8, 
                border: '1px solid #e2e8f0',
                marginBottom: '16px'
              }}>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Description</span>
                <p style={{ margin: '8px 0 0', color: '#1e293b', lineHeight: 1.6 }}>
                  {submission.description}
                </p>
              </div>
            )}
            
            {submission.files && submission.files.length > 0 && (
              <div>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px', marginBottom: '8px', display: 'block' }}>Files</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {submission.files.map((file, index) => (
                    <a 
                      key={index}
                      href={file.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-block',
                        background: '#3b82f6',
                        color: '#fff',
                        padding: '6px 12px',
                        borderRadius: 6,
                        textDecoration: 'none',
                        fontWeight: 600,
                        fontSize: '12px',
                        transition: 'background 0.2s'
                      }}
                    >
                      {file.name || `File ${index + 1}`}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function OfferMessagesTab({ offerMessages, loading, getStatusBadge }: {
  offerMessages: OfferMessage[];
  loading: boolean;
  getStatusBadge: (status: string, type: 'offer') => React.ReactNode;
}) {
  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>
        <Clock size={24} style={{ marginBottom: '12px' }} />
        <p>Loading offer messages...</p>
      </div>
    );
  }

  if (offerMessages.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>
        <MessageSquare size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
        <h3 style={{ margin: '0 0 8px', color: '#1e293b' }}>No Offer Messages</h3>
        <p>This creator hasn't sent or received any offer messages yet.</p>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h3 style={{ fontSize: 20, fontWeight: 600, margin: 0, color: '#1e293b' }}>Offer Messages ({offerMessages.length})</h3>
      </div>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {offerMessages.map((offer) => (
          <div key={offer._id} style={{ 
            background: '#fff', 
            borderRadius: 12, 
            border: '1px solid #e2e8f0', 
            padding: '24px',
            transition: 'all 0.2s'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div>
                <h4 style={{ fontSize: 18, fontWeight: 600, margin: '0 0 8px', color: '#1e293b' }}>
                  {offer.service}
                </h4>
                <p style={{ margin: '0 0 12px', color: '#64748b' }}>
                  {offer.type === 'brand_to_creator' ? 'Brand → Creator' : 'Creator → Brand'}
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {getStatusBadge(offer.status, 'offer')}
              </div>
            </div>
            
            {/* Sender Information */}
            <div style={{ 
              background: '#f8fafc', 
              padding: '16px', 
              borderRadius: 8, 
              border: '1px solid #e2e8f0',
              marginBottom: '16px'
            }}>
              <h5 style={{ fontSize: '14px', fontWeight: 600, margin: '0 0 12px', color: '#1e293b' }}>
                {offer.type === 'brand_to_creator' ? 'Brand (Sender)' : 'Creator (Sender)'}
              </h5>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  borderRadius: '50%', 
                  background: '#e2e8f0', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  fontWeight: 700, 
                  fontSize: '16px', 
                  color: '#64748b',
                  overflow: 'hidden'
                }}>
                  {offer.senderId?.avatar ? (
                    <img 
                      src={offer.senderId.avatar} 
                      alt="Sender Avatar" 
                      style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} 
                    />
                  ) : (
                    (offer.senderId?.fullName || offer.senderId?.username || '?').charAt(0).toUpperCase()
                  )}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '16px', color: '#1e293b' }}>
                    {offer.senderId?.fullName || offer.senderId?.username || 'Unknown'}
                  </div>
                  <div style={{ fontSize: '14px', color: '#64748b' }}>
                    {offer.senderId?.email || 'No email'}
                  </div>
                  {offer.senderId?.username && (
                    <div style={{ fontSize: '14px', color: '#3b82f6' }}>
                      @{offer.senderId.username}
                    </div>
                  )}
                </div>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '12px' }}>
                <div>
                  <span style={{ fontWeight: 600, color: '#64748b', fontSize: '12px' }}>Role</span>
                  <p style={{ margin: '2px 0', color: '#1e293b', fontSize: '14px', textTransform: 'capitalize' }}>
                    {offer.senderId?.role || 'N/A'}
                  </p>
                </div>
                {offer.senderId?.creatorProfile?.category && (
                  <div>
                    <span style={{ fontWeight: 600, color: '#64748b', fontSize: '12px' }}>Category</span>
                    <p style={{ margin: '2px 0', color: '#1e293b', fontSize: '14px' }}>
                      {offer.senderId.creatorProfile.category}
                    </p>
                  </div>
                )}
                {offer.senderId?.brandProfile?.companyName && (
                  <div>
                    <span style={{ fontWeight: 600, color: '#64748b', fontSize: '12px' }}>Company</span>
                    <p style={{ margin: '2px 0', color: '#1e293b', fontSize: '14px' }}>
                      {offer.senderId.brandProfile.companyName}
                    </p>
                  </div>
                )}
                {offer.senderId?.brandProfile?.industry && (
                  <div>
                    <span style={{ fontWeight: 600, color: '#64748b', fontSize: '12px' }}>Industry</span>
                    <p style={{ margin: '2px 0', color: '#1e293b', fontSize: '14px' }}>
                      {offer.senderId.brandProfile.industry}
                    </p>
                  </div>
                )}
                {offer.senderId?.creatorProfile?.location && (
                  <div>
                    <span style={{ fontWeight: 600, color: '#64748b', fontSize: '12px' }}>Location</span>
                    <p style={{ margin: '2px 0', color: '#1e293b', fontSize: '14px' }}>
                      {offer.senderId.creatorProfile.location}
                    </p>
                  </div>
                )}
                {offer.senderId?.phone && (
                  <div>
                    <span style={{ fontWeight: 600, color: '#64748b', fontSize: '12px' }}>Phone</span>
                    <p style={{ margin: '2px 0', color: '#1e293b', fontSize: '14px' }}>
                      {offer.senderId.phone}
                    </p>
                  </div>
                )}
              </div>
              
              {(offer.senderId?.creatorProfile?.bio || offer.senderId?.brandProfile?.description) && (
                <div style={{ marginTop: '12px' }}>
                  <span style={{ fontWeight: 600, color: '#64748b', fontSize: '12px' }}>Bio/Description</span>
                  <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '14px', lineHeight: 1.5 }}>
                    {offer.senderId?.creatorProfile?.bio || offer.senderId?.brandProfile?.description}
                  </p>
                </div>
              )}
            </div>

            {/* Recipient Information */}
            <div style={{ 
              background: '#f0f9ff', 
              padding: '16px', 
              borderRadius: 8, 
              border: '1px solid #bae6fd',
              marginBottom: '16px'
            }}>
              <h5 style={{ fontSize: '14px', fontWeight: 600, margin: '0 0 12px', color: '#1e293b' }}>
                {offer.type === 'brand_to_creator' ? 'Creator (Recipient)' : 'Brand (Recipient)'}
              </h5>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  borderRadius: '50%', 
                  background: '#e2e8f0', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  fontWeight: 700, 
                  fontSize: '16px', 
                  color: '#64748b',
                  overflow: 'hidden'
                }}>
                  {offer.recipientId?.avatar ? (
                    <img 
                      src={offer.recipientId.avatar} 
                      alt="Recipient Avatar" 
                      style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} 
                    />
                  ) : (
                    (offer.recipientId?.fullName || offer.recipientId?.username || '?').charAt(0).toUpperCase()
                  )}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '16px', color: '#1e293b' }}>
                    {offer.recipientId?.fullName || offer.recipientId?.username || 'Unknown'}
                  </div>
                  <div style={{ fontSize: '14px', color: '#64748b' }}>
                    {offer.recipientId?.email || 'No email'}
                  </div>
                  {offer.recipientId?.username && (
                    <div style={{ fontSize: '14px', color: '#3b82f6' }}>
                      @{offer.recipientId.username}
                    </div>
                  )}
                </div>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '12px' }}>
                <div>
                  <span style={{ fontWeight: 600, color: '#64748b', fontSize: '12px' }}>Role</span>
                  <p style={{ margin: '2px 0', color: '#1e293b', fontSize: '14px', textTransform: 'capitalize' }}>
                    {offer.recipientId?.role || 'N/A'}
                  </p>
                </div>
                {offer.recipientId?.creatorProfile?.category && (
                  <div>
                    <span style={{ fontWeight: 600, color: '#64748b', fontSize: '12px' }}>Category</span>
                    <p style={{ margin: '2px 0', color: '#1e293b', fontSize: '14px' }}>
                      {offer.recipientId.creatorProfile.category}
                    </p>
                  </div>
                )}
                {offer.recipientId?.brandProfile?.companyName && (
                  <div>
                    <span style={{ fontWeight: 600, color: '#64748b', fontSize: '12px' }}>Company</span>
                    <p style={{ margin: '2px 0', color: '#1e293b', fontSize: '14px' }}>
                      {offer.recipientId.brandProfile.companyName}
                    </p>
                  </div>
                )}
                {offer.recipientId?.brandProfile?.industry && (
                  <div>
                    <span style={{ fontWeight: 600, color: '#64748b', fontSize: '12px' }}>Industry</span>
                    <p style={{ margin: '2px 0', color: '#1e293b', fontSize: '14px' }}>
                      {offer.recipientId.brandProfile.industry}
                    </p>
                  </div>
                )}
                {offer.recipientId?.creatorProfile?.location && (
                  <div>
                    <span style={{ fontWeight: 600, color: '#64748b', fontSize: '12px' }}>Location</span>
                    <p style={{ margin: '2px 0', color: '#1e293b', fontSize: '14px' }}>
                      {offer.recipientId.creatorProfile.location}
                    </p>
                  </div>
                )}
                {offer.recipientId?.phone && (
                  <div>
                    <span style={{ fontWeight: 600, color: '#64748b', fontSize: '12px' }}>Phone</span>
                    <p style={{ margin: '2px 0', color: '#1e293b', fontSize: '14px' }}>
                      {offer.recipientId.phone}
                    </p>
                  </div>
                )}
              </div>
              
              {(offer.recipientId?.creatorProfile?.bio || offer.recipientId?.brandProfile?.description) && (
                <div style={{ marginTop: '12px' }}>
                  <span style={{ fontWeight: 600, color: '#64748b', fontSize: '12px' }}>Bio/Description</span>
                  <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '14px', lineHeight: 1.5 }}>
                    {offer.recipientId?.creatorProfile?.bio || offer.recipientId?.brandProfile?.description}
                  </p>
                </div>
              )}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '16px' }}>
              <div>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Price</span>
                <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '16px', fontWeight: 600 }}>
                  {offer.currency}{offer.price.toFixed(2)}
                </p>
              </div>
              <div>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Delivery Time</span>
                <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '16px' }}>
                  {offer.deliveryTime} days
                </p>
              </div>
              <div>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Revisions</span>
                <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '16px' }}>
                  {offer.revisions}
                </p>
              </div>
              <div>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Valid Until</span>
                <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '16px' }}>
                  {new Date(offer.validUntil).toLocaleDateString()}
                </p>
              </div>
              <div>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Created</span>
                <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '16px' }}>
                  {new Date(offer.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
            
            {offer.description && (
              <div style={{ 
                background: '#f8fafc', 
                padding: '16px', 
                borderRadius: 8, 
                border: '1px solid #e2e8f0',
                marginBottom: '16px'
              }}>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Description</span>
                <p style={{ margin: '8px 0 0', color: '#1e293b', lineHeight: 1.6 }}>
                  {offer.description}
                </p>
              </div>
            )}
            
            {offer.deliverables && offer.deliverables.length > 0 && (
              <div style={{ marginBottom: '16px' }}>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px', marginBottom: '8px', display: 'block' }}>Deliverables</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {offer.deliverables.map((deliverable, index) => (
                    <span 
                      key={index}
                      style={{
                        background: '#e0e7ff',
                        color: '#3730a3',
                        padding: '4px 8px',
                        borderRadius: 4,
                        fontSize: '12px',
                        fontWeight: 500
                      }}
                    >
                      {deliverable}
                    </span>
                  ))}
                </div>
              </div>
            )}
            
            {offer.terms && (
              <div style={{ 
                background: '#f8fafc', 
                padding: '16px', 
                borderRadius: 8, 
                border: '1px solid #e2e8f0',
                marginBottom: '16px'
              }}>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Terms & Conditions</span>
                <p style={{ margin: '8px 0 0', color: '#1e293b', lineHeight: 1.6 }}>
                  {offer.terms}
                </p>
              </div>
            )}
            
            {offer.counterOffer && (
              <div style={{ 
                background: '#fef3c7', 
                padding: '16px', 
                borderRadius: 8, 
                border: '1px solid #f59e0b',
                marginBottom: '16px'
              }}>
                <span style={{ fontWeight: 600, color: '#92400e', fontSize: '14px' }}>Counter Offer</span>
                <div style={{ marginTop: '8px' }}>
                  <p style={{ margin: '4px 0', color: '#92400e', fontSize: '14px' }}>
                    <strong>Price:</strong> {offer.currency}{offer.counterOffer.price.toFixed(2)}
                  </p>
                  <p style={{ margin: '4px 0', color: '#92400e', fontSize: '14px' }}>
                    <strong>Delivery Time:</strong> {offer.counterOffer.deliveryTime} days
                  </p>
                  <p style={{ margin: '4px 0', color: '#92400e', fontSize: '14px' }}>
                    <strong>Revisions:</strong> {offer.counterOffer.revisions}
                  </p>
                  {offer.counterOffer.message && (
                    <p style={{ margin: '8px 0 0', color: '#92400e', fontSize: '14px', lineHeight: 1.6 }}>
                      <strong>Message:</strong> {offer.counterOffer.message}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function badgeBg(status?: string) {
  if (status === 'verified') return '#d1fae5';
  if (status === 'rejected') return '#fee2e2';
  if (status === 'processing') return '#e0e7ff';
  return '#fef3c7'; // pending or default
}

function badgeColor(status?: string) {
  if (status === 'verified') return '#059669';
  if (status === 'rejected') return '#b91c1c';
  if (status === 'processing') return '#6366f1';
  return '#b45309'; // pending or default
}

// Order Details Modal Component
function OrderDetailsModal({ order, onClose, getStatusBadge }: {
  order: Order;
  onClose: () => void;
  getStatusBadge: (status: string, type: 'order') => React.ReactNode;
}) {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '20px'
    }}>
      <div style={{
        background: '#fff',
        borderRadius: '16px',
        maxWidth: '800px',
        width: '100%',
        maxHeight: '90vh',
        overflow: 'auto',
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
      }}>
        {/* Modal Header */}
        <div style={{
          padding: '24px',
          borderBottom: '1px solid #e2e8f0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h2 style={{
            fontSize: '24px',
            fontWeight: 700,
            margin: 0,
            color: '#1e293b'
          }}>
            Order Details
          </h2>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '24px',
              cursor: 'pointer',
              color: '#64748b',
              padding: '4px',
              borderRadius: '4px',
              transition: 'background 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.background = '#f1f5f9'}
            onMouseOut={(e) => e.currentTarget.style.background = 'none'}
          >
            ×
          </button>
        </div>

        {/* Modal Content */}
        <div style={{ padding: '24px' }}>
          {/* Order Overview */}
          <div style={{
            background: '#f8fafc',
            borderRadius: '12px',
            padding: '20px',
            marginBottom: '24px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: 600, margin: '0 0 8px', color: '#1e293b' }}>
                  {order.orderID || order._id}
                </h3>
                <p style={{ margin: 0, color: '#64748b', fontSize: '14px' }}>
                  Created: {order.createdAt ? new Date(order.createdAt).toLocaleString() : 'N/A'}
                </p>
              </div>
              <div>
                {getStatusBadge(order.status || 'pending', 'order')}
              </div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
              <div>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Amount</span>
                <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '18px', fontWeight: 600 }}>
                  {order.amount ? `₹${order.amount.toFixed(2)}` : 'N/A'}
                </p>
              </div>
              <div>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Service</span>
                <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '16px' }}>
                  {order.service || 'N/A'}
                </p>
              </div>
              <div>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Platform</span>
                <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '16px' }}>
                  {order.platform || 'N/A'}
                </p>
              </div>
              <div>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Payment Status</span>
                <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '16px' }}>
                  {order.paymentStatus || 'N/A'}
                </p>
              </div>
            </div>
          </div>

          {/* Client Information */}
          <div style={{
            background: '#fff',
            border: '1px solid #e2e8f0',
            borderRadius: '12px',
            padding: '20px',
            marginBottom: '24px'
          }}>
            <h4 style={{ fontSize: '16px', fontWeight: 600, margin: '0 0 16px', color: '#1e293b' }}>
              Client Information
            </h4>
            
            {/* Client Avatar and Basic Info */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px', padding: '16px', background: '#f8fafc', borderRadius: '8px' }}>
              <div style={{ 
                width: '48px', 
                height: '48px', 
                borderRadius: '50%', 
                background: '#e2e8f0', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                fontWeight: 700, 
                fontSize: '18px', 
                color: '#64748b',
                overflow: 'hidden'
              }}>
                {order.client?.avatar ? (
                  <img 
                    src={order.client.avatar} 
                    alt="Client Avatar" 
                    style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }} 
                  />
                ) : (
                  (order.client?.fullName || order.client?.name || order.user?.fullName || order.user?.name || '?').charAt(0).toUpperCase()
                )}
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '16px', color: '#1e293b' }}>
                  {order.client?.fullName || order.client?.name || order.user?.fullName || order.user?.name || 'Unknown Client'}
                </div>
                <div style={{ fontSize: '14px', color: '#64748b' }}>
                  {order.client?.email || order.user?.email || 'No email'}
                </div>
                {order.client?.username && (
                  <div style={{ fontSize: '14px', color: '#3b82f6' }}>
                    @{order.client.username}
                  </div>
                )}
              </div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
              <div>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Name</span>
                <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '16px' }}>
                  {order.client?.fullName || order.client?.name || order.user?.fullName || order.user?.name || 'N/A'}
                </p>
              </div>
              <div>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Email</span>
                <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '16px' }}>
                  {order.client?.email || order.user?.email || 'N/A'}
                </p>
              </div>
              <div>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Username</span>
                <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '16px' }}>
                  {order.client?.username ? `@${order.client.username}` : 'N/A'}
                </p>
              </div>
              <div>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>User ID</span>
                <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '16px', fontFamily: 'monospace' }}>
                  {order.client?._id || order.user?._id || 'N/A'}
                </p>
              </div>
            </div>
          </div>

          {/* Order Details */}
          <div style={{
            background: '#fff',
            border: '1px solid #e2e8f0',
            borderRadius: '12px',
            padding: '20px',
            marginBottom: '24px'
          }}>
            <h4 style={{ fontSize: '16px', fontWeight: 600, margin: '0 0 16px', color: '#1e293b' }}>
              Order Information
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
              <div>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Service</span>
                <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '16px', textTransform: 'capitalize' }}>
                  {order.service || 'N/A'}
                </p>
              </div>
              <div>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Platform</span>
                <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '16px' }}>
                  {order.platform || 'N/A'}
                </p>
              </div>
              <div>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Promotion Type</span>
                <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '16px' }}>
                  {order.promotionType || 'N/A'}
                </p>
              </div>
              <div>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Order Date</span>
                <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '16px' }}>
                  {order.date ? new Date(order.date).toLocaleDateString() : order.createdAt ? new Date(order.createdAt).toLocaleDateString() : 'N/A'}
                </p>
              </div>
              <div>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Delivery Date</span>
                <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '16px' }}>
                  {order.deliveryDate ? new Date(order.deliveryDate).toLocaleDateString() : 'Not Set'}
                </p>
              </div>
              <div>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Completed At</span>
                <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '16px' }}>
                  {order.completedAt ? new Date(order.completedAt).toLocaleDateString() : 'Not Completed'}
                </p>
              </div>
              <div>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Amount</span>
                <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '16px', fontWeight: 600 }}>
                  {order.amount ? `₹${order.amount.toFixed(2)}` : 'N/A'}
                </p>
              </div>
              <div>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Total Amount</span>
                <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '16px', fontWeight: 600 }}>
                  {order.totalAmount ? `₹${order.totalAmount.toFixed(2)}` : order.amount ? `₹${order.amount.toFixed(2)}` : 'N/A'}
                </p>
              </div>
              <div>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Payment Status</span>
                <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '16px', textTransform: 'capitalize' }}>
                  {order.paymentStatus || 'N/A'}
                </p>
            </div>
              <div>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Payment Date</span>
                <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '16px' }}>
                  {order.paymentDate ? new Date(order.paymentDate).toLocaleDateString() : 'Not Paid'}
                </p>
              </div>
            </div>
            
            {/* Additional Order Details */}
            {(order.description || order.specialInstructions || order.message) && (
              <div style={{ marginTop: '20px', paddingTop: '20px', borderTop: '1px solid #e2e8f0' }}>
                <h5 style={{ fontSize: '14px', fontWeight: 600, margin: '0 0 12px', color: '#1e293b' }}>
                  Additional Details
                </h5>
                {order.description && (
                  <div style={{ marginBottom: '12px' }}>
                    <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Description:</span>
                    <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '14px' }}>
                      {order.description}
                    </p>
                  </div>
                )}
                {order.specialInstructions && (
                  <div style={{ marginBottom: '12px' }}>
                    <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Special Instructions:</span>
                    <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '14px' }}>
                      {order.specialInstructions}
                    </p>
                  </div>
                )}
                {order.message && (
                  <div style={{ marginBottom: '12px' }}>
                    <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Message:</span>
                    <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '14px' }}>
                      {order.message}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Description */}
          {order.description && (
            <div style={{
              background: '#fff',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              padding: '20px',
              marginBottom: '24px'
            }}>
              <h4 style={{ fontSize: '16px', fontWeight: 600, margin: '0 0 12px', color: '#1e293b' }}>
                Description
              </h4>
              <p style={{ margin: 0, color: '#1e293b', lineHeight: 1.6 }}>
                {order.description}
              </p>
            </div>
          )}

          {/* Client Feedback */}
          {order.clientFeedback && (
            <div style={{
              background: '#f0f9ff',
              border: '1px solid #bae6fd',
              borderRadius: '12px',
              padding: '20px',
              marginBottom: '24px'
            }}>
              <h4 style={{ fontSize: '16px', fontWeight: 600, margin: '0 0 12px', color: '#1e293b' }}>
                Client Feedback
              </h4>
              <p style={{ margin: 0, color: '#1e293b', lineHeight: 1.6 }}>
                {order.clientFeedback}
              </p>
            </div>
          )}

          {/* Deliverables */}
          {order.deliverables && order.deliverables.length > 0 && (
            <div style={{
              background: '#fff',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              padding: '20px',
              marginBottom: '24px'
            }}>
              <h4 style={{ fontSize: '16px', fontWeight: 600, margin: '0 0 12px', color: '#1e293b' }}>
                Deliverables
              </h4>
              <ul style={{ margin: 0, paddingLeft: '20px' }}>
                {order.deliverables.map((deliverable, index) => (
                  <li key={index} style={{ color: '#1e293b', marginBottom: '4px' }}>
                    {deliverable}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Status History */}
          {order.statusHistory && order.statusHistory.length > 0 && (
            <div style={{
              background: '#fff',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              padding: '20px',
              marginBottom: '24px'
            }}>
              <h4 style={{ fontSize: '16px', fontWeight: 600, margin: '0 0 16px', color: '#1e293b' }}>
                Status History
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {order.statusHistory.map((status, index) => (
                  <div key={index} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '8px 12px',
                    background: '#f8fafc',
                    borderRadius: '6px'
                  }}>
                    <span style={{ fontWeight: 600, color: '#1e293b' }}>
                      {status.status}
                    </span>
                    <span style={{ color: '#64748b', fontSize: '14px' }}>
                      {new Date(status.date).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div style={{
          padding: '20px 24px',
          borderTop: '1px solid #e2e8f0',
          display: 'flex',
          justifyContent: 'flex-end',
          gap: '12px'
        }}>
          <button
            onClick={onClose}
            style={{
              background: '#f1f5f9',
              color: '#64748b',
              border: 'none',
              borderRadius: '8px',
              padding: '10px 20px',
              fontWeight: 600,
              fontSize: '14px',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.background = '#e2e8f0'}
            onMouseOut={(e) => e.currentTarget.style.background = '#f1f5f9'}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

// Document Details Modal Component
function DocumentDetailsModal({ document, onClose, getStatusBadge, onDocumentUpdated }: {
  document: Document;
  onClose: () => void;
  getStatusBadge: (status: string, type: 'document') => React.ReactNode;
  onDocumentUpdated?: () => void;
}) {
  const [isVerifying, setIsVerifying] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  const [showRejectionForm, setShowRejectionForm] = useState(false);
  const [documentStatus, setDocumentStatus] = useState(document.status);

  const handleVerify = async () => {
    setIsVerifying(true);
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      const response = await fetch(`http://localhost:5001/api/admin/verification-documents/${document._id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify({ status: 'verified' })
      });

      if (response.ok) {
        setDocumentStatus('verified');
        console.log('Document verified successfully:', document._id);
        // Refresh documents list
        if (onDocumentUpdated) {
          onDocumentUpdated();
        }
      } else {
        const errorData = await response.json();
        console.error('Failed to verify document:', errorData);
        alert('Failed to verify document. Please try again.');
      }
    } catch (error) {
      console.error('Failed to verify document:', error);
      alert('Failed to verify document. Please try again.');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleReject = async () => {
    if (!rejectionReason.trim()) {
      alert('Please provide a rejection reason');
      return;
    }
    
    setIsVerifying(true);
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      const response = await fetch(`http://localhost:5001/api/admin/verification-documents/${document._id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify({ 
          status: 'rejected',
          rejectionReason: rejectionReason 
        })
      });

      if (response.ok) {
        setDocumentStatus('rejected');
        console.log('Document rejected successfully:', document._id, 'Reason:', rejectionReason);
        setShowRejectionForm(false);
        setRejectionReason('');
        // Refresh documents list
        if (onDocumentUpdated) {
          onDocumentUpdated();
        }
      } else {
        const errorData = await response.json();
        console.error('Failed to reject document:', errorData);
        alert('Failed to reject document. Please try again.');
      }
    } catch (error) {
      console.error('Failed to reject document:', error);
      alert('Failed to reject document. Please try again.');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleUnblock = async () => {
    setIsVerifying(true);
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      const response = await fetch(`http://localhost:5001/api/admin/verification-documents/${document._id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify({ status: 'pending' })
      });

      if (response.ok) {
        setDocumentStatus('pending');
        console.log('Document unblocked successfully:', document._id);
        // Refresh documents list
        if (onDocumentUpdated) {
          onDocumentUpdated();
        }
      } else {
        const errorData = await response.json();
        console.error('Failed to unblock document:', errorData);
        alert('Failed to unblock document. Please try again.');
      }
    } catch (error) {
      console.error('Failed to unblock document:', error);
      alert('Failed to unblock document. Please try again.');
    } finally {
      setIsVerifying(false);
    }
  };
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '20px'
    }}>
      <div style={{
        background: '#fff',
        borderRadius: '16px',
        maxWidth: '800px',
        width: '100%',
        maxHeight: '90vh',
        overflow: 'auto',
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
      }}>
        {/* Modal Header */}
        <div style={{
          padding: '24px',
          borderBottom: '1px solid #e2e8f0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h2 style={{
            fontSize: '24px',
            fontWeight: 700,
            margin: 0,
            color: '#1e293b',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <FileText size={28} style={{ color: '#3b82f6' }} />
            Document Details
          </h2>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '24px',
              cursor: 'pointer',
              color: '#64748b',
              padding: '4px',
              borderRadius: '4px',
              transition: 'background 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.background = '#f1f5f9'}
            onMouseOut={(e) => e.currentTarget.style.background = 'none'}
          >
            ×
          </button>
        </div>

        {/* Modal Content */}
        <div style={{ padding: '24px' }}>
          {/* Document Overview */}
          <div style={{
            background: '#f8fafc',
            borderRadius: '12px',
            padding: '20px',
            marginBottom: '24px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div>
                <h3 style={{ fontSize: '20px', fontWeight: 600, margin: '0 0 8px', color: '#1e293b', textTransform: 'capitalize' }}>
                  {document.type}
                </h3>
                <p style={{ margin: 0, color: '#64748b', fontSize: '14px' }}>
                  Document ID: {document._id}
                </p>
              </div>
              <div>
                {getStatusBadge(documentStatus, 'document')}
              </div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
              <div>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Document Type</span>
                <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '16px', textTransform: 'capitalize' }}>
                  {document.type}
                </p>
              </div>
              <div>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Status</span>
                <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '16px', textTransform: 'capitalize' }}>
                  {documentStatus}
                </p>
              </div>
              <div>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Uploaded</span>
                <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '16px' }}>
                  {new Date(document.uploadedAt).toLocaleString()}
                </p>
              </div>
              {document.verifiedAt && (
                <div>
                  <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Verified</span>
                  <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '16px' }}>
                    {new Date(document.verifiedAt).toLocaleString()}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Document Preview/Viewer */}
          <div style={{
            background: '#fff',
            border: '1px solid #e2e8f0',
            borderRadius: '12px',
            padding: '20px',
            marginBottom: '24px'
          }}>
            <h4 style={{ fontSize: '16px', fontWeight: 600, margin: '0 0 16px', color: '#1e293b' }}>
              Document Preview
            </h4>
            
            {/* Document URL/Link */}
            <div style={{ marginBottom: '16px' }}>
              <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px', display: 'block', marginBottom: '8px' }}>
                Document URL
              </span>
              <div style={{
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                padding: '12px',
                fontFamily: 'monospace',
                fontSize: '14px',
                color: '#1e293b',
                wordBreak: 'break-all'
              }}>
                {document.url}
              </div>
            </div>

            {/* Document Actions */}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a 
                href={document.url} 
                target="_blank" 
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: '#3b82f6',
                  color: '#fff',
                  padding: '10px 20px',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  fontWeight: 600,
                  fontSize: '14px',
                  transition: 'background 0.2s'
                }}
                onMouseOver={(e) => e.currentTarget.style.background = '#2563eb'}
                onMouseOut={(e) => e.currentTarget.style.background = '#3b82f6'}
              >
                <FileText size={16} />
                Open Document
              </a>
              
              <button
                onClick={() => {
                  navigator.clipboard.writeText(document.url);
                  // You could add a toast notification here
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: '#f1f5f9',
                  color: '#64748b',
                  border: '1px solid #e2e8f0',
                  padding: '10px 20px',
                  borderRadius: '8px',
                  fontWeight: 600,
                  fontSize: '14px',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.background = '#e2e8f0';
                  e.currentTarget.style.color = '#1e293b';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.background = '#f1f5f9';
                  e.currentTarget.style.color = '#64748b';
                }}
              >
                📋 Copy URL
              </button>
            </div>
          </div>

          {/* Admin Actions - Verify/Reject */}
          {(documentStatus === 'pending' || documentStatus === 'processing' || documentStatus === 'under_review') && (
            <div style={{
              background: '#fff',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              padding: '20px',
              marginBottom: '24px'
            }}>
              <h4 style={{ fontSize: '16px', fontWeight: 600, margin: '0 0 16px', color: '#1e293b' }}>
                Admin Actions
              </h4>
              
              {!showRejectionForm ? (
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <button
                    onClick={handleVerify}
                    disabled={isVerifying}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      background: isVerifying ? '#9ca3af' : '#10b981',
                      color: '#fff',
                      border: 'none',
                      padding: '10px 20px',
                      borderRadius: '8px',
                      fontWeight: 600,
                      fontSize: '14px',
                      cursor: isVerifying ? 'not-allowed' : 'pointer',
                      transition: 'background 0.2s'
                    }}
                    onMouseOver={(e) => {
                      if (!isVerifying) e.currentTarget.style.background = '#059669';
                    }}
                    onMouseOut={(e) => {
                      if (!isVerifying) e.currentTarget.style.background = '#10b981';
                    }}
                  >
                    {isVerifying ? '⏳ Verifying...' : '✅ Verify Document'}
                  </button>
                  
                  <button
                    onClick={() => setShowRejectionForm(true)}
                    disabled={isVerifying}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      background: isVerifying ? '#9ca3af' : '#ef4444',
                      color: '#fff',
                      border: 'none',
                      padding: '10px 20px',
                      borderRadius: '8px',
                      fontWeight: 600,
                      fontSize: '14px',
                      cursor: isVerifying ? 'not-allowed' : 'pointer',
                      transition: 'background 0.2s'
                    }}
                    onMouseOver={(e) => {
                      if (!isVerifying) e.currentTarget.style.background = '#dc2626';
                    }}
                    onMouseOut={(e) => {
                      if (!isVerifying) e.currentTarget.style.background = '#ef4444';
                    }}
                  >
                    ❌ Reject Document
                  </button>
                </div>
              ) : (
                <div style={{
                  background: '#fef2f2',
                  border: '1px solid #fecaca',
                  borderRadius: '8px',
                  padding: '16px'
                }}>
                  <h5 style={{ fontSize: '14px', fontWeight: 600, margin: '0 0 12px', color: '#b91c1c' }}>
                    Rejection Reason
                  </h5>
                  <textarea
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                    placeholder="Please provide a reason for rejecting this document..."
                    style={{
                      width: '100%',
                      minHeight: '80px',
                      padding: '12px',
                      border: '1px solid #fecaca',
                      borderRadius: '6px',
                      fontSize: '14px',
                      fontFamily: 'inherit',
                      resize: 'vertical',
                      marginBottom: '12px'
                    }}
                  />
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      onClick={handleReject}
                      disabled={isVerifying || !rejectionReason.trim()}
                      style={{
                        background: isVerifying || !rejectionReason.trim() ? '#9ca3af' : '#ef4444',
                        color: '#fff',
                        border: 'none',
                        padding: '8px 16px',
                        borderRadius: '6px',
                        fontWeight: 600,
                        fontSize: '14px',
                        cursor: isVerifying || !rejectionReason.trim() ? 'not-allowed' : 'pointer',
                        transition: 'background 0.2s'
                      }}
                    >
                      {isVerifying ? '⏳ Rejecting...' : 'Confirm Rejection'}
                    </button>
                    <button
                      onClick={() => {
                        setShowRejectionForm(false);
                        setRejectionReason('');
                      }}
                      disabled={isVerifying}
                      style={{
                        background: '#f1f5f9',
                        color: '#64748b',
                        border: '1px solid #e2e8f0',
                        padding: '8px 16px',
                        borderRadius: '6px',
                        fontWeight: 600,
                        fontSize: '14px',
                        cursor: isVerifying ? 'not-allowed' : 'pointer',
                        transition: 'all 0.2s'
                      }}
                      onMouseOver={(e) => {
                        if (!isVerifying) {
                          e.currentTarget.style.background = '#e2e8f0';
                          e.currentTarget.style.color = '#1e293b';
                        }
                      }}
                      onMouseOut={(e) => {
                        if (!isVerifying) {
                          e.currentTarget.style.background = '#f1f5f9';
                          e.currentTarget.style.color = '#64748b';
                        }
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Unblock Action for Blocked Documents */}
          {documentStatus === 'blocked' && (
            <div style={{
              background: '#fff',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              padding: '20px',
              marginBottom: '24px'
            }}>
              <h4 style={{ fontSize: '16px', fontWeight: 600, margin: '0 0 16px', color: '#1e293b' }}>
                Document Blocked
              </h4>
              <p style={{ fontSize: '14px', color: '#64748b', margin: '0 0 16px' }}>
                This document has been blocked. You can unblock it to allow further processing.
              </p>
              
              <button
                onClick={handleUnblock}
                disabled={isVerifying}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: isVerifying ? '#9ca3af' : '#22c55e',
                  color: '#fff',
                  border: 'none',
                  padding: '10px 20px',
                  borderRadius: '8px',
                  fontWeight: 600,
                  fontSize: '14px',
                  cursor: isVerifying ? 'not-allowed' : 'pointer',
                  transition: 'background 0.2s'
                }}
                onMouseOver={(e) => {
                  if (!isVerifying) e.currentTarget.style.background = '#16a34a';
                }}
                onMouseOut={(e) => {
                  if (!isVerifying) e.currentTarget.style.background = '#22c55e';
                }}
              >
                {isVerifying ? '⏳ Unblocking...' : '🔓 Unblock Document'}
              </button>
            </div>
          )}

          {/* Change Status Actions for Processed Documents */}
          {(documentStatus === 'verified' || documentStatus === 'rejected') && (
            <div style={{
              background: '#fff',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              padding: '20px',
              marginBottom: '24px'
            }}>
              <h4 style={{ fontSize: '16px', fontWeight: 600, margin: '0 0 16px', color: '#1e293b' }}>
                Change Status
              </h4>
              
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                {documentStatus === 'verified' && (
                  <button
                    onClick={() => {
                      if (confirm('Are you sure you want to reject this verified document?')) {
                        setShowRejectionForm(true);
                      }
                    }}
                    disabled={isVerifying}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      background: isVerifying ? '#9ca3af' : '#ef4444',
                      color: '#fff',
                      border: 'none',
                      padding: '10px 20px',
                      borderRadius: '8px',
                      fontWeight: 600,
                      fontSize: '14px',
                      cursor: isVerifying ? 'not-allowed' : 'pointer',
                      transition: 'background 0.2s'
                    }}
                    onMouseOver={(e) => {
                      if (!isVerifying) e.currentTarget.style.background = '#dc2626';
                    }}
                    onMouseOut={(e) => {
                      if (!isVerifying) e.currentTarget.style.background = '#ef4444';
                    }}
                  >
                    ❌ Reject Document
                  </button>
                )}
                
                {documentStatus === 'rejected' && (
                  <button
                    onClick={handleVerify}
                    disabled={isVerifying}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      background: isVerifying ? '#9ca3af' : '#10b981',
                      color: '#fff',
                      border: 'none',
                      padding: '10px 20px',
                      borderRadius: '8px',
                      fontWeight: 600,
                      fontSize: '14px',
                      cursor: isVerifying ? 'not-allowed' : 'pointer',
                      transition: 'background 0.2s'
                    }}
                    onMouseOver={(e) => {
                      if (!isVerifying) e.currentTarget.style.background = '#059669';
                    }}
                    onMouseOut={(e) => {
                      if (!isVerifying) e.currentTarget.style.background = '#10b981';
                    }}
                  >
                    {isVerifying ? '⏳ Verifying...' : '✅ Verify Document'}
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Verification Details */}
          {documentStatus === 'verified' && (
            <div style={{
              background: '#f0f9ff',
              border: '1px solid #bae6fd',
              borderRadius: '12px',
              padding: '20px',
              marginBottom: '24px'
            }}>
              <h4 style={{ fontSize: '16px', fontWeight: 600, margin: '0 0 12px', color: '#1e293b' }}>
                Verification Details
              </h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                <div>
                  <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Verification Status</span>
                  <p style={{ margin: '4px 0', color: '#059669', fontSize: '16px', fontWeight: 600 }}>
                    ✓ Verified
                  </p>
                </div>
                <div>
                  <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Verified At</span>
                  <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '16px' }}>
                    {document.verifiedAt ? new Date(document.verifiedAt).toLocaleString() : new Date().toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Rejection Details */}
          {documentStatus === 'rejected' && (
            <div style={{
              background: '#fef2f2',
              border: '1px solid #fecaca',
              borderRadius: '12px',
              padding: '20px',
              marginBottom: '24px'
            }}>
              <h4 style={{ fontSize: '16px', fontWeight: 600, margin: '0 0 12px', color: '#1e293b' }}>
                Rejection Details
              </h4>
              <div>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Rejection Reason</span>
                <p style={{ margin: '8px 0 0', color: '#b91c1c', lineHeight: 1.6 }}>
                  {document.rejectionReason || rejectionReason || 'Document was rejected by admin'}
                </p>
              </div>
            </div>
          )}

          {/* Document Metadata */}
          <div style={{
            background: '#fff',
            border: '1px solid #e2e8f0',
            borderRadius: '12px',
            padding: '20px'
          }}>
            <h4 style={{ fontSize: '16px', fontWeight: 600, margin: '0 0 16px', color: '#1e293b' }}>
              Document Information
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
              <div>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Document ID</span>
                <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '16px', fontFamily: 'monospace' }}>
                  {document._id}
                </p>
              </div>
              <div>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Upload Date</span>
                <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '16px' }}>
                  {new Date(document.uploadedAt).toLocaleDateString()}
                </p>
              </div>
              <div>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Upload Time</span>
                <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '16px' }}>
                  {new Date(document.uploadedAt).toLocaleTimeString()}
                </p>
              </div>
              <div>
                <span style={{ fontWeight: 600, color: '#64748b', fontSize: '14px' }}>Days Since Upload</span>
                <p style={{ margin: '4px 0', color: '#1e293b', fontSize: '16px' }}>
                  {Math.floor((Date.now() - new Date(document.uploadedAt).getTime()) / (1000 * 60 * 60 * 24))} days
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div style={{
          padding: '20px 24px',
          borderTop: '1px solid #e2e8f0',
          display: 'flex',
          justifyContent: 'flex-end',
          gap: '12px'
        }}>
          <button
            onClick={onClose}
            style={{
              background: '#f1f5f9',
              color: '#64748b',
              border: 'none',
              borderRadius: '8px',
              padding: '10px 20px',
              fontWeight: 600,
              fontSize: '14px',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.background = '#e2e8f0'}
            onMouseOut={(e) => e.currentTarget.style.background = '#f1f5f9'}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
} 