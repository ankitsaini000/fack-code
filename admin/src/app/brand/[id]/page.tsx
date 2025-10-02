"use client";
import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { 
  User, ShoppingBag, MessageSquare, FileCheck, Gift, Briefcase, 
  CheckCircle, XCircle, Clock, CreditCard, Smartphone, Mail, IdCard, FileText, DollarSign, Search
} from 'lucide-react';

interface Brand {
  _id: string;
  name: string;
  username?: string;
  email?: string;
  contactInfo?: { email?: string };
  profileImage?: string;
  status?: string;
  createdAt?: string;
  userId?: string;
  [key: string]: any;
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
  actualReceiver?: {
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
  category: string[];
  platform: string;
  deadline: string;
  promotionType: string;
  deliverables: string[];
  tags: string[];
  requirements: string;
  status: 'active' | 'closed' | 'draft';
  brandId?: {
    fullName?: string;
    username?: string;
    avatar?: string;
    email?: string;
    _id?: string;
  };
  createdAt: string;
  updatedAt: string;
}

interface WorkSubmission {
  _id: string;
  order: {
    _id: string;
    orderID?: string;
    service?: string;
    description?: string;
    amount?: number;
    status?: string;
    paymentStatus?: string;
    platform?: string;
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
  files?: Array<{ url: string; name: string; fileType?: string }>;
  createdAt: string;
  description?: string;
}

interface OfferMessage {
  _id: string;
  conversationId: string;
  senderId: {
    _id: string;
    fullName: string;
    username?: string;
    avatar?: string;
    role?: string;
    email?: string;
  };
  recipientId: {
    _id: string;
    fullName: string;
    username?: string;
    avatar?: string;
    role?: string;
    email?: string;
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

interface Payment {
  _id: string;
  user: {
    _id: string;
    fullName: string;
    username?: string;
    avatar?: string;
    email?: string;
    role?: string;
  };
  order: {
    _id: string;
    orderID?: string;
    service?: string;
    amount?: number;
    status?: string;
    description?: string;
    client?: {
      _id: string;
      fullName: string;
      username?: string;
      avatar?: string;
      email?: string;
    };
    creator?: {
      _id: string;
      fullName: string;
      username?: string;
      avatar?: string;
      email?: string;
    };
  };
  transactionId: string;
  amount: number;
  paymentMethod: 'card' | 'paypal' | 'upi' | 'bankTransfer' | 'platform';
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  paymentDate?: string;
  paymentDetails?: {
    cardLast4?: string;
    cardBrand?: string;
    paypalEmail?: string;
    upiId?: string;
  };
  refundAmount?: number;
  refundReason?: string;
  createdAt: string;
  updatedAt: string;
}

export default function BrandDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;
  const [activeTab, setActiveTab] = useState('details');
  const [brand, setBrand] = useState<Brand | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<any>(null);
  const [deactivateLoading, setDeactivateLoading] = useState(false);
  const [deactivateError, setDeactivateError] = useState<string | null>(null);
  const [reactivateLoading, setReactivateLoading] = useState(false);
  const [reactivateError, setReactivateError] = useState<string | null>(null);
  
  // Tab-specific data states
  const [orders, setOrders] = useState<Order[]>([]);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [conversationMessages, setConversationMessages] = useState<Message[]>([]);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [promotions, setPromotions] = useState<Promotion[]>([]);
  const [workSubmissions, setWorkSubmissions] = useState<WorkSubmission[]>([]);
  const [offerMessages, setOfferMessages] = useState<OfferMessage[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  
  // Verification states
  const [verifyingDocument, setVerifyingDocument] = useState<string | null>(null);
  const [verifyingAll, setVerifyingAll] = useState(false);
  const [rejectingDocument, setRejectingDocument] = useState<string | null>(null);
  const [rejectingAll, setRejectingAll] = useState(false);
  const [rejectionReason, setRejectionReason] = useState<string>('');
  
  // Promotion states
  const [stoppingPromotion, setStoppingPromotion] = useState<string | null>(null);
  
  // Work submission modal states
  const [selectedWorkSubmission, setSelectedWorkSubmission] = useState<WorkSubmission | null>(null);
  const [showWorkSubmissionModal, setShowWorkSubmissionModal] = useState(false);
  
  // Offer modal states
  const [selectedOffer, setSelectedOffer] = useState<OfferMessage | null>(null);
  const [showOfferModal, setShowOfferModal] = useState(false);
  
  // Tab-specific loading states
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const [documentsLoading, setDocumentsLoading] = useState(false);
  const [promotionsLoading, setPromotionsLoading] = useState(false);
  const [workSubmissionsLoading, setWorkSubmissionsLoading] = useState(false);
  const [offerMessagesLoading, setOfferMessagesLoading] = useState(false);
  const [paymentsLoading, setPaymentsLoading] = useState(false);
  
  // Modal states
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [isDocumentModalOpen, setIsDocumentModalOpen] = useState(false);

  // Search states
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredOrders, setFilteredOrders] = useState<Order[]>([]);
  const [filteredConversations, setFilteredConversations] = useState<Conversation[]>([]);
  const [filteredDocuments, setFilteredDocuments] = useState<Document[]>([]);
  const [filteredPromotions, setFilteredPromotions] = useState<Promotion[]>([]);
  const [filteredWorkSubmissions, setFilteredWorkSubmissions] = useState<WorkSubmission[]>([]);
  const [filteredOfferMessages, setFilteredOfferMessages] = useState<OfferMessage[]>([]);
  const [filteredPayments, setFilteredPayments] = useState<Payment[]>([]);

  // Define tabs
  const tabs = [
    { id: 'details', label: 'Creator Details', icon: User },
    { id: 'orders', label: 'Orders', icon: ShoppingBag },
    { id: 'messages', label: 'Messages', icon: MessageSquare },
    { id: 'documents', label: 'Documents', icon: FileCheck },
    { id: 'promotions', label: 'Promotions', icon: Gift },
    { id: 'work', label: 'Work Submissions Approved', icon: Briefcase },
    { id: 'offers', label: 'Offer Messages', icon: MessageSquare },
    { id: 'payments', label: 'Payments', icon: DollarSign },
  ];

  useEffect(() => {
    async function fetchBrand() {
      setLoading(true);
      setError(null);
      try {
        // Get all brand profiles and find the one we need
        const res = await fetch(`http://localhost:5001/api/brand-profiles/all`);
        if (!res.ok) {
          console.error('Brand profiles API response:', res.status, res.statusText);
          throw new Error(`Failed to fetch brands: ${res.status} ${res.statusText}`);
        }
        const data = await res.json();
        console.log('Brand profiles data:', data);
        const found = (data.data || []).find((b: Brand) => b._id === id);
        console.log('Found brand:', found);
        setBrand(found || null);
      } catch (err: any) {
        console.error('Error fetching brand profile:', err);
        setError(err.message || "Unknown error");
      } finally {
        setLoading(false);
      }
    }
    async function fetchUser() {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;
        const res = await fetch(`http://localhost:5001/api/users/profile`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!res.ok) return;
        const data = await res.json();
        setUser(data);
      } catch {}
    }
    if (id) fetchBrand();
    fetchUser();
  }, [id]);

  // Fetch data for active tab
  useEffect(() => {
    if (!brand) return;
    
    const fetchTabData = async () => {
      const token = localStorage.getItem('token');
      if (!token) return;

      try {
        switch (activeTab) {
          case 'orders':
            setOrdersLoading(true);
            // Use the admin endpoint that returns all orders, then filter for this brand
            const ordersRes = await fetch(`http://localhost:5001/api/orders`, {
              headers: { Authorization: `Bearer ${token}` }
            });
            if (ordersRes.ok) {
              const ordersData = await ordersRes.json();
              console.log('All orders data:', ordersData);
              console.log('Brand info:', { brandId: brand._id, userId: brand.userId });
              
              // Filter orders for this specific brand (check both client and user fields)
              const brandOrders = (ordersData.data || []).filter((order: Order) => {
                const matches = order.client?._id === brand.userId || 
                               order.user?._id === brand.userId ||
                               order.brand?._id === brand._id;
                if (matches) {
                  console.log('Matching order:', order);
                }
                return matches;
              });
              console.log('Filtered brand orders:', brandOrders);
              setOrders(brandOrders);
            }
            setOrdersLoading(false);
            break;

          case 'messages':
            setMessagesLoading(true);
            // Get conversations first, then get messages for each conversation
            const conversationsRes = await fetch(`http://localhost:5001/api/messages/conversations`, {
              headers: { Authorization: `Bearer ${token}` }
            });
            if (conversationsRes.ok) {
              const conversationsData = await conversationsRes.json();
              console.log('All conversations data:', conversationsData);
              console.log('Brand userId for messages:', brand.userId);
              
              // Also try to get raw conversation data for better participant info
              let rawConversationsData = null;
              try {
                const rawConvRes = await fetch(`http://localhost:5001/api/conversations`, {
                  headers: { Authorization: `Bearer ${token}` }
                });
                if (rawConvRes.ok) {
                  rawConversationsData = await rawConvRes.json();
                  console.log('Raw conversations data:', rawConversationsData);
                }
              } catch (error) {
                console.log('Could not fetch raw conversations:', error);
              }
              
              // Debug: Check the structure of the first few conversations
              const conversations = conversationsData.data || conversationsData || [];
              console.log('Sample conversation structure:', conversations[0]);
              console.log('Sample conversation otherUser:', conversations[0]?.otherUser);
              console.log('First 5 otherUser IDs:', conversations.slice(0, 5).map((conv: any) => conv.otherUser?._id));
              
              // Filter conversations involving this brand and enhance with proper receiver info
              const brandConversations = conversations.filter((conv: any) => {
                // Check multiple possible ways the brand could be involved in the conversation
                const hasBrandUser = 
                  conv.participants?.some((p: any) => p._id.toString() === brand.userId || p._id.toString() === brand._id) ||
                  conv.user1?._id === brand.userId ||
                  conv.user2?._id === brand.userId ||
                  conv.otherUser?._id === brand.userId;
                
                if (hasBrandUser) {
                  console.log('Matching conversation:', conv);
                  console.log('Conversation participants:', conv.participants);
                  console.log('Brand userId:', brand.userId);
                  console.log('Brand _id:', brand._id);
                }
                return hasBrandUser;
              }).map((conv: any) => {
                // Enhance conversation with proper receiver information
                let actualReceiver = null;
                
                // Try to find the corresponding raw conversation data
                let rawConv = null;
                if (rawConversationsData && rawConversationsData.data) {
                  rawConv = rawConversationsData.data.find((raw: any) => raw._id === conv._id);
                }
                
                console.log(`Processing conversation ${conv._id}:`, {
                  participants: conv.participants,
                  otherUser: conv.otherUser,
                  brandUserId: brand.userId,
                  brandId: brand._id,
                  rawConv: rawConv
                });
                
                // First try to use raw conversation participants if available
                if (rawConv && rawConv.participants && Array.isArray(rawConv.participants)) {
                  console.log('Using raw conversation participants:', rawConv.participants.map((p: any) => ({
                    id: p._id,
                    name: p.fullName,
                    username: p.username
                  })));
                  
                  actualReceiver = rawConv.participants.find((p: any) => {
                    const isNotBrand = p._id.toString() !== brand.userId && p._id.toString() !== brand._id;
                    console.log(`Checking raw participant ${p._id} (${p.fullName}): isNotBrand = ${isNotBrand}`);
                    return isNotBrand;
                  });
                  
                  console.log('Found actual receiver from raw participants:', actualReceiver);
                }
                
                // If we have participants array, find the one that's not the brand
                if (!actualReceiver && conv.participants && Array.isArray(conv.participants)) {
                  console.log('Looking for non-brand participant in:', conv.participants.map((p: any) => ({
                    id: p._id,
                    name: p.fullName,
                    username: p.username
                  })));
                  
                  actualReceiver = conv.participants.find((p: any) => {
                    const isNotBrand = p._id.toString() !== brand.userId && p._id.toString() !== brand._id;
                    console.log(`Checking participant ${p._id} (${p.fullName}): isNotBrand = ${isNotBrand}`);
                    return isNotBrand;
                  });
                  
                  console.log('Found actual receiver from participants:', actualReceiver);
                }
                
                // Fallback to otherUser if participants method didn't work
                if (!actualReceiver && conv.otherUser) {
                  // Only use otherUser if it's actually different from the brand
                  if (conv.otherUser._id.toString() !== brand.userId && conv.otherUser._id.toString() !== brand._id) {
                    actualReceiver = conv.otherUser;
                    console.log('Using otherUser as actual receiver:', actualReceiver);
                  } else {
                    console.log('otherUser is the same as brand, skipping');
                  }
                }
                
                // If still no receiver found, try to fetch individual conversation details
                if (!actualReceiver) {
                  console.log('No receiver found, this might be a self-conversation or data issue');
                  // For now, create a placeholder but mark it as such
                  actualReceiver = {
                    _id: 'unknown-receiver',
                    fullName: 'Unknown User',
                    username: 'unknown',
                    avatar: '/avatars/placeholder-1.svg',
                    email: 'unknown@example.com'
                  };
                  console.log('Created placeholder receiver:', actualReceiver);
                }
                
                console.log(`Enhanced conversation ${conv._id}:`, {
                  originalOtherUser: conv.otherUser,
                  actualReceiver: actualReceiver,
                  participants: conv.participants
                });
                
                return {
                  ...conv,
                  otherUser: actualReceiver, // Replace otherUser with the actual receiver
                  actualReceiver: actualReceiver // Keep reference to actual receiver
                };
              });
              
              console.log('Enhanced brand conversations:', brandConversations);
              
              // Get messages for each conversation and use them to determine actual receivers
              const allMessages: Message[] = [];
              const conversationReceivers: { [conversationId: string]: any } = {};
              
              for (const conv of brandConversations) {
                const messagesRes = await fetch(`http://localhost:5001/api/messages/conversation/${conv._id}`, {
                  headers: { Authorization: `Bearer ${token}` }
                });
                if (messagesRes.ok) {
                  const messagesData = await messagesRes.json();
                  const messages = messagesData.data || messagesData || [];
                  allMessages.push(...messages);
                  
                  // Use messages to determine the actual receiver for this conversation
                  if (messages.length > 0) {
                    // DEBUG: Check message structure
                    console.log(`DEBUG: Sample message sender for conversation ${conv._id}:`, messages[0].sender);
                    console.log(`DEBUG: Sample message receiver for conversation ${conv._id}:`, messages[0].receiver);
                    
                    // Find unique users in this conversation (excluding the brand)
                    const uniqueUsers = new Map();
                    const userMessageCounts = new Map();
                    
                    messages.forEach((msg: any) => {
                      // Handle case where sender/receiver might be just ID strings
                      let senderId = null;
                      let receiverId = null;
                      
                      if (typeof msg.sender === 'string') {
                        senderId = msg.sender;
                      } else if (msg.sender && msg.sender._id) {
                        senderId = msg.sender._id;
                      }
                      
                      if (typeof msg.receiver === 'string') {
                        receiverId = msg.receiver;
                      } else if (msg.receiver && msg.receiver._id) {
                        receiverId = msg.receiver._id;
                      }
                      
                      // Add sender if not brand
                      if (senderId && senderId !== brand.userId && senderId !== brand._id) {
                        // If sender is just an ID, we need to fetch user details
                        if (typeof msg.sender === 'string') {
                          // Store the ID for now, we'll fetch user details later
                          uniqueUsers.set(senderId, { _id: senderId, fullName: 'Loading...', username: 'loading' });
                        } else {
                          uniqueUsers.set(senderId, msg.sender);
                        }
                        userMessageCounts.set(senderId, (userMessageCounts.get(senderId) || 0) + 1);
                      }
                      // Add receiver if not brand
                      if (receiverId && receiverId !== brand.userId && receiverId !== brand._id) {
                        // If receiver is just an ID, we need to fetch user details
                        if (typeof msg.receiver === 'string') {
                          // Store the ID for now, we'll fetch user details later
                          uniqueUsers.set(receiverId, { _id: receiverId, fullName: 'Loading...', username: 'loading' });
                        } else {
                          uniqueUsers.set(receiverId, msg.receiver);
                        }
                        userMessageCounts.set(receiverId, (userMessageCounts.get(receiverId) || 0) + 1);
                      }
                    });
                    
                    // Fetch full user details for any IDs we found
                    const userIdsToFetch = Array.from(uniqueUsers.keys()).filter(id => 
                      uniqueUsers.get(id).fullName === 'Loading...'
                    );
                    
                    if (userIdsToFetch.length > 0) {
                      console.log(`Fetching user details for IDs:`, userIdsToFetch);
                      try {
                        // Fetch each user individually
                        for (const userId of userIdsToFetch) {
                          const userRes = await fetch(`http://localhost:5001/api/users/${userId}`, {
                            headers: { Authorization: `Bearer ${token}` }
                          });
                          
                          if (userRes.ok) {
                            const userData = await userRes.json();
                            const user = userData.data || userData;
                            console.log(`Fetched user details for ${userId}:`, user);
                            uniqueUsers.set(userId, user);
                          } else {
                            console.log(`Failed to fetch user ${userId}:`, userRes.status);
                          }
                        }
                      } catch (error) {
                        console.log(`Error fetching user details:`, error);
                      }
                    }
                    
                    // Get the user with the most messages (most active participant)
                    let actualReceiver = null;
                    let maxMessages = 0;
                    
                    for (const [userId, user] of uniqueUsers) {
                      const messageCount = userMessageCounts.get(userId) || 0;
                      if (messageCount > maxMessages) {
                        maxMessages = messageCount;
                        actualReceiver = user;
                      }
                    }
                    
                    // Fallback to first user if no clear winner
                    if (!actualReceiver && uniqueUsers.size > 0) {
                      actualReceiver = Array.from(uniqueUsers.values())[0];
                    }
                    
                    if (actualReceiver) {
                      console.log(`DEBUG: actualReceiver before storing:`, actualReceiver);
                      console.log(`DEBUG: actualReceiver._id:`, actualReceiver._id);
                      console.log(`DEBUG: actualReceiver.fullName:`, actualReceiver.fullName);
                      console.log(`DEBUG: actualReceiver.username:`, actualReceiver.username);
                      
                      conversationReceivers[conv._id] = actualReceiver;
                      console.log(`Found actual receiver for conversation ${conv._id}:`, {
                        receiver: actualReceiver,
                        receiverId: actualReceiver._id,
                        receiverName: actualReceiver.fullName,
                        receiverUsername: actualReceiver.username,
                        messageCount: maxMessages,
                        totalUsers: uniqueUsers.size
                      });
                    } else {
                      console.log(`No non-brand users found in conversation ${conv._id}`);
                    }
                  }
                } else {
                  console.log(`Failed to fetch messages for conversation ${conv._id}:`, messagesRes.status);
                }
              }
              
              console.log('All messages for brand:', allMessages);
              console.log('Conversation receivers:', conversationReceivers);
              setMessages(allMessages);
              
              // Update conversations with actual receiver information
              const updatedConversations = brandConversations.map((conv: any) => {
                const actualReceiver = conversationReceivers[conv._id];
                if (actualReceiver) {
                  console.log(`Updating conversation ${conv._id} with actual receiver:`, {
                    receiver: actualReceiver,
                    receiverId: actualReceiver._id,
                    receiverName: actualReceiver.fullName,
                    receiverUsername: actualReceiver.username
                  });
                  return {
                    ...conv,
                    otherUser: actualReceiver,
                    actualReceiver: actualReceiver
                  };
                }
                console.log(`No receiver found for conversation ${conv._id}, keeping original`);
                return conv;
              });
              
              console.log('Updated conversations with actual receivers:', updatedConversations);
              console.log('Sample updated conversation otherUser:', updatedConversations[0]?.otherUser);
              setConversations(updatedConversations);
            }
            setMessagesLoading(false);
            break;

          case 'documents':
            setDocumentsLoading(true);
            try {
              // Fetch brand verification documents using the existing API
              const brandVerificationRes = await fetch(`http://localhost:5001/api/brand-verification/${brand.userId}`, {
                headers: { Authorization: `Bearer ${token}` }
              });
              
              if (brandVerificationRes.ok) {
                const brandVerificationData = await brandVerificationRes.json();
                console.log('Brand verification data:', brandVerificationData);
                
                // Transform brand verification to documents
                const verificationDocs = [];
                
                // The data is in verificationRequest property
                const verification = brandVerificationData.verificationRequest || brandVerificationData.data;
                
                if (verification) {
                  
                  // PAN Document
                  if (verification.pan && verification.pan.documentUrl) {
                    verificationDocs.push({
                      _id: `${verification._id}_pan`,
                      type: 'PAN Card',
                      status: verification.pan.status || 'pending',
                      url: verification.pan.documentUrl,
                      uploadedAt: verification.createdAt,
                      verifiedAt: verification.pan.verifiedAt,
                      rejectionReason: verification.pan.rejectionReason
                    });
                  }
                  
                  // GST Document
                  if (verification.gst && verification.gst.documentUrl) {
                    verificationDocs.push({
                      _id: `${verification._id}_gst`,
                      type: 'GST Certificate',
                      status: verification.gst.status || 'pending',
                      url: verification.gst.documentUrl,
                      uploadedAt: verification.createdAt,
                      verifiedAt: verification.gst.verifiedAt,
                      rejectionReason: verification.gst.rejectionReason
                    });
                  }
                  
                  // ID Proof Document
                  if (verification.idProof && verification.idProof.documentUrl) {
                    const idTypeMap = {
                      'aadhaar': 'Aadhaar Card',
                      'passport': 'Passport',
                      'voter': 'Voter ID',
                      'driving': 'Driving License'
                    };
                    verificationDocs.push({
                      _id: `${verification._id}_id_proof`,
                      type: idTypeMap[verification.idProof.idType as keyof typeof idTypeMap] || 'ID Proof',
                      status: verification.idProof.status || 'pending',
                      url: verification.idProof.documentUrl,
                      uploadedAt: verification.createdAt,
                      verifiedAt: verification.idProof.verifiedAt,
                      rejectionReason: verification.idProof.rejectionReason
                    });
                  }
                }
                
                console.log('Brand verification documents:', verificationDocs);
                setDocuments(verificationDocs);
              } else {
                console.log('No brand verification found for this user');
            setDocuments([]);
              }
            } catch (error) {
              console.error('Error fetching brand verification documents:', error);
              setDocuments([]);
            }
            setDocumentsLoading(false);
            break;

          case 'promotions':
            setPromotionsLoading(true);
            try {
              // Get promotions for this brand using admin endpoint
              const promotionsRes = await fetch(`http://localhost:5001/api/promotions/admin/brand/${brand.userId}`, {
              headers: { Authorization: `Bearer ${token}` }
            });
              
            if (promotionsRes.ok) {
              const promotionsData = await promotionsRes.json();
                console.log('Promotions data:', promotionsData);
                setPromotions(promotionsData.data || []);
              } else {
                console.log('No promotions found for this brand');
                setPromotions([]);
              }
            } catch (error) {
              console.error('Error fetching promotions:', error);
              setPromotions([]);
            }
            setPromotionsLoading(false);
            break;

          case 'work':
            setWorkSubmissionsLoading(true);
            try {
              // Get work submissions for this brand using admin endpoint
              const workRes = await fetch(`http://localhost:5001/api/work-submissions/admin/brand/${brand.userId}`, {
              headers: { Authorization: `Bearer ${token}` }
            });
              
            if (workRes.ok) {
              const workData = await workRes.json();
                console.log('Work submissions data:', workData);
              // Filter for approved submissions
              const approvedSubmissions = (workData.data || []).filter((submission: WorkSubmission) => 
                submission.approvalStatus === 'approved'
              );
              setWorkSubmissions(approvedSubmissions);
              } else {
                console.log('No work submissions found for this brand');
                setWorkSubmissions([]);
              }
            } catch (error) {
              console.error('Error fetching work submissions:', error);
              setWorkSubmissions([]);
            }
            setWorkSubmissionsLoading(false);
            break;

          case 'offers':
            setOfferMessagesLoading(true);
            try {
              // Get offers for this brand using admin endpoint
              const offersRes = await fetch(`http://localhost:5001/api/offers/admin/brand/${brand.userId}`, {
              headers: { Authorization: `Bearer ${token}` }
            });
              
            if (offersRes.ok) {
              const offersData = await offersRes.json();
                console.log('Offers data:', offersData);
                setOfferMessages(offersData.data || []);
              } else {
                console.log('No offers found for this brand');
                setOfferMessages([]);
              }
            } catch (error) {
              console.error('Error fetching offers:', error);
              setOfferMessages([]);
            }
            setOfferMessagesLoading(false);
            break;

          case 'payments':
            setPaymentsLoading(true);
            try {
              // Get payments for this brand using admin endpoint
              const paymentsRes = await fetch(`http://localhost:5001/api/payments/admin/brand/${brand.userId}`, {
                headers: { Authorization: `Bearer ${token}` }
              });
              
              if (paymentsRes.ok) {
                const paymentsData = await paymentsRes.json();
                console.log('Payments data:', paymentsData);
                setPayments(paymentsData.data || []);
              } else {
                console.log('No payments found for this brand');
                setPayments([]);
              }
            } catch (error) {
              console.error('Error fetching payments:', error);
              setPayments([]);
            }
            setPaymentsLoading(false);
            break;
        }
      } catch (error) {
        console.error(`Error fetching ${activeTab} data:`, error);
      }
    };

    fetchTabData();
  }, [activeTab, brand]);

  // Initialize filtered data when original data changes
  useEffect(() => {
    setFilteredOrders(orders);
    setFilteredConversations(conversations);
    setFilteredDocuments(documents);
    setFilteredPromotions(promotions);
    setFilteredWorkSubmissions(workSubmissions);
    setFilteredOfferMessages(offerMessages);
    setFilteredPayments(payments);
  }, [orders, conversations, documents, promotions, workSubmissions, offerMessages, payments]);

  async function handleDeactivate() {
    if (!brand) return;
    setDeactivateLoading(true);
    setDeactivateError(null);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:5001/api/brand-profiles/${brand._id}/deactivate`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Failed to deactivate brand');
      router.push('/brand');
    } catch (err: any) {
      setDeactivateError(err.message || 'Failed to deactivate brand');
    } finally {
      setDeactivateLoading(false);
    }
  }

  async function handleReactivate() {
    if (!brand) return;
    setReactivateLoading(true);
    setReactivateError(null);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:5001/api/brand-profiles/${brand._id}/reactivate`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Failed to reactivate brand');
      router.push('/brand');
    } catch (err: any) {
      setReactivateError(err.message || 'Failed to reactivate brand');
    } finally {
      setReactivateLoading(false);
    }
  }

  // Conversation functions
  const fetchConversationMessages = async (conversationId: string, token: string) => {
    try {
      console.log(`Fetching messages for conversation: ${conversationId}`);
      console.log(`Brand data available:`, brand);
      
      const messagesRes = await fetch(`http://localhost:5001/api/messages/conversation/${conversationId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      console.log(`Messages response status: ${messagesRes.status}`);
      if (messagesRes.ok) {
        const messagesData = await messagesRes.json();
        console.log(`Messages data for ${conversationId}:`, messagesData);
        const messages = messagesData.data || messagesData || [];
        console.log(`Messages array length: ${messages.length}`);
        
        // Debug: Log the first message structure
        if (messages.length > 0) {
          console.log(`First message structure:`, messages[0]);
          console.log(`First message sender:`, messages[0].sender);
          console.log(`First message receiver:`, messages[0].receiver);
        }
        
        // Get conversation details once - we need the raw conversation data with participants
        const convRes = await fetch(`http://localhost:5001/api/messages/conversations`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        let currentConv = null;
        let rawConversation = null;
        if (convRes.ok) {
          const convData = await convRes.json();
          const conversations = convData.data || convData || [];
          currentConv = conversations.find((conv: any) => conv._id === conversationId);
          console.log(`Current conversation:`, currentConv);
          
          // We need to get the raw conversation data to see all participants
          // Let's try to get it from the backend directly
          try {
            const rawConvRes = await fetch(`http://localhost:5001/api/conversations/${conversationId}`, {
              headers: { Authorization: `Bearer ${token}` }
            });
            if (rawConvRes.ok) {
              rawConversation = await rawConvRes.json();
              console.log(`Raw conversation data:`, rawConversation);
            }
          } catch (error) {
            console.log(`Could not fetch raw conversation data:`, error);
          }
        }
        
        // Enhance messages with receiver information
              let actualOtherUser = null;
              
        // Determine the actual other user once for all messages
        if (rawConversation && rawConversation.participants && brand) {
                console.log(`Raw conversation participants:`, rawConversation.participants);
                // Find the participant that is NOT the brand user
          const brandUserId = brand.userId;
          const brandId = brand._id;
                actualOtherUser = rawConversation.participants.find((p: any) => 
            p._id.toString() !== brandUserId && p._id.toString() !== brandId
                );
                console.log(`Actual other user from participants:`, actualOtherUser);
              } else if (currentConv && currentConv.otherUser) {
                // Fall back to otherUser from formatted conversation
                actualOtherUser = currentConv.otherUser;
                console.log(`Using otherUser from formatted conversation:`, actualOtherUser);
              }
              
        // If we still don't have actualOtherUser, try to determine it from the messages themselves
        if (!actualOtherUser && messages.length > 0 && brand) {
          console.log(`No actualOtherUser found, determining from messages...`);
          const uniqueUsers = new Map();
          
          messages.forEach((msg: any) => {
            // Handle both string IDs and user objects
            let senderId = null;
            let receiverId = null;
            
            if (typeof msg.sender === 'string') {
              senderId = msg.sender;
            } else if (msg.sender && msg.sender._id) {
              senderId = msg.sender._id;
            }
            
            if (typeof msg.receiver === 'string') {
              receiverId = msg.receiver;
            } else if (msg.receiver && msg.receiver._id) {
              receiverId = msg.receiver._id;
            }
            
            console.log(`Message analysis - Sender: ${senderId}, Receiver: ${receiverId}, Brand: ${brand.userId}`);
            
            // Add non-brand users
            if (senderId && senderId !== brand.userId && senderId !== brand._id) {
              if (typeof msg.sender === 'object' && msg.sender._id) {
                uniqueUsers.set(senderId, msg.sender);
                console.log(`Added sender to uniqueUsers:`, msg.sender);
              } else {
                uniqueUsers.set(senderId, { _id: senderId, fullName: 'Unknown User', username: 'unknown' });
                console.log(`Added sender ID to uniqueUsers:`, senderId);
              }
            }
            
            if (receiverId && receiverId !== brand.userId && receiverId !== brand._id) {
              if (typeof msg.receiver === 'object' && msg.receiver._id) {
                uniqueUsers.set(receiverId, msg.receiver);
                console.log(`Added receiver to uniqueUsers:`, msg.receiver);
              } else {
                uniqueUsers.set(receiverId, { _id: receiverId, fullName: 'Unknown User', username: 'unknown' });
                console.log(`Added receiver ID to uniqueUsers:`, receiverId);
              }
            }
          });
          
          console.log(`All unique users found:`, Array.from(uniqueUsers.entries()));
          
          // Get the first non-brand user as actualOtherUser
          if (uniqueUsers.size > 0) {
            actualOtherUser = Array.from(uniqueUsers.values())[0];
            console.log(`Determined actualOtherUser from messages:`, actualOtherUser);
          } else {
            console.log(`No non-brand users found in messages`);
          }
        }
        
        // Final fallback: use the conversation's otherUser if we still don't have actualOtherUser
        if (!actualOtherUser && currentConv && currentConv.otherUser && brand) {
          // Only use otherUser if it's actually different from the brand
          if (currentConv.otherUser._id !== brand.userId && currentConv.otherUser._id !== brand._id) {
            actualOtherUser = currentConv.otherUser;
            console.log(`Using conversation otherUser as final fallback:`, actualOtherUser);
          }
        }
        
        console.log(`Final actualOtherUser:`, actualOtherUser);
        
        const enhancedMessages = messages.map((message: Message) => {
          // Handle case where sender might be a string ID
          let senderId = null;
          if (typeof message.sender === 'string') {
            senderId = message.sender;
          } else if (message.sender && message.sender._id) {
            senderId = message.sender._id;
          }
          
          console.log(`Processing message from sender: ${senderId} (${message.sender?.fullName || 'string ID'})`);
          console.log(`Brand userId: ${brand?.userId}`);
          
          // Always determine the correct receiver based on the sender
          let correctReceiver = null;
          
          if (actualOtherUser && brand) {
            const isBrandSender = senderId === brand?.userId || senderId === brand?._id;
            const isOtherUserSender = senderId === actualOtherUser._id;
            
            console.log(`Sender ID: ${senderId}`);
                console.log(`Brand ID: ${brand?.userId}`);
                console.log(`Actual Other User ID: ${actualOtherUser._id}`);
                console.log(`Is brand sender: ${isBrandSender}`);
                console.log(`Is other user sender: ${isOtherUserSender}`);
                
                if (isBrandSender) {
                  // Message from brand user, receiver is the actual other user
                  console.log(`Message from brand user, setting receiver to actual other user:`, actualOtherUser);
              correctReceiver = actualOtherUser;
                } else if (isOtherUserSender) {
                  // Message from other user, receiver is the brand user
                  console.log(`Message from other user, setting receiver to brand user`);
              correctReceiver = {
                    _id: brand?.userId || '',
                    fullName: brand?.name || 'Brand',
                    email: brand?.email || 'brand@example.com',
                    username: brand?.username || 'brand',
                    avatar: brand?.profileImage
                  } as Message['receiver'];
                } else {
              // Fallback: determine receiver based on sender ID comparison
              console.log(`Unknown sender, determining receiver based on sender ID`);
              if (senderId === brand?.userId || senderId === brand?._id) {
                // If sender is brand user, receiver should be other user
                correctReceiver = actualOtherUser;
              } else {
                // If sender is not brand user, receiver should be brand user
                correctReceiver = {
                  _id: brand?.userId || '',
                  fullName: brand?.name || 'Brand',
                  email: brand?.email || 'brand@example.com',
                  username: brand?.username || 'brand',
                  avatar: brand?.profileImage
                } as Message['receiver'];
              }
                }
              } else {
            // If no actualOtherUser found, we need to create a placeholder
            console.log(`No actualOtherUser found, creating placeholder receiver`);
            if (senderId === brand?.userId || senderId === brand?._id) {
              // If sender is brand, receiver should be a placeholder other user
              correctReceiver = {
                _id: 'unknown-receiver',
                fullName: 'Other User',
                email: 'other@example.com',
                username: 'otheruser',
                avatar: '/avatars/placeholder-1.svg'
              } as Message['receiver'];
            } else {
              // If sender is not brand, receiver should be brand
              correctReceiver = {
                  _id: brand?.userId || '',
                  fullName: brand?.name || 'Brand',
                  email: brand?.email || 'brand@example.com',
                  username: brand?.username || 'brand',
                  avatar: brand?.profileImage
                } as Message['receiver'];
              }
          }
          
          // Set the correct receiver
          if (correctReceiver) {
            message.receiver = correctReceiver;
          }
          
          // Final validation: ensure sender and receiver are different
          if (senderId === message.receiver?._id) {
            console.warn(`WARNING: Sender and receiver are still the same! Sender: ${senderId}, Receiver: ${message.receiver?._id}`);
            console.warn(`This indicates a data issue - both users in conversation have the same ID`);
            
            // Try to fix by using a placeholder receiver
            if (actualOtherUser && senderId === brand?.userId) {
              message.receiver = actualOtherUser;
              console.log(`Fixed: Set receiver to other user: ${actualOtherUser.fullName} (${actualOtherUser._id})`);
            } else if (actualOtherUser && senderId === actualOtherUser._id) {
              message.receiver = {
                _id: brand?.userId || '',
                fullName: brand?.name || 'Brand',
                email: brand?.email || 'brand@example.com',
                username: brand?.username || 'brand',
                avatar: brand?.profileImage
              } as Message['receiver'];
              console.log(`Fixed: Set receiver to brand: ${brand?.name} (${brand?.userId})`);
            } else {
              // Last resort: create a placeholder receiver
              message.receiver = {
                _id: 'unknown-receiver',
                fullName: 'Unknown Receiver',
                email: 'unknown@example.com',
                username: 'unknown',
                avatar: '/avatars/placeholder-1.svg'
              } as Message['receiver'];
              console.log(`Last resort: Set receiver to placeholder`);
            }
          }
          
          console.log(`Final message - Sender: ${message.sender?.fullName} (${message.sender?._id}), Receiver: ${message.receiver?.fullName} (${message.receiver?._id})`);
          return message;
        });
        
        console.log(`Enhanced messages for conversation ${conversationId}:`, enhancedMessages);
        setConversationMessages(enhancedMessages);
      } else {
        console.error(`Failed to fetch messages for conversation ${conversationId}:`, messagesRes.status);
        setConversationMessages([]);
      }
    } catch (error) {
      console.error('Error fetching conversation messages:', error);
      setConversationMessages([]);
    }
  };

  const handleConversationSelect = async (conversation: Conversation) => {
    setSelectedConversation(conversation);
    const token = localStorage.getItem('token');
    if (token) {
      await fetchConversationMessages(conversation._id, token);
    }
  };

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
        <table style={{ width: '100%', fontSize: 15, background: '#f8fafc', borderRadius: 6, margin: '8px 0' }}>
          <tbody>
            {Object.entries(value).map(([k, v]) => (
              <tr key={k}>
                <td style={{ fontWeight: 600, color: '#2563eb', padding: '6px 12px', width: 120 }}>{k}</td>
                <td style={{ padding: '6px 12px' }}>{renderValue(v)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      );
    }
    return <span>{String(value)}</span>;
  }

  function getStatusColor(status: string) {
    switch (status?.toLowerCase()) {
      case 'completed':
      case 'approved':
      case 'verified':
      case 'active':
        return { bg: '#d1fae5', color: '#059669' };
      case 'pending':
      case 'in_progress':
        return { bg: '#fef3c7', color: '#d97706' };
      case 'rejected':
      case 'cancelled':
      case 'inactive':
        return { bg: '#fee2e2', color: '#b91c1c' };
      default:
        return { bg: '#f3f4f6', color: '#6b7280' };
    }
  }

  // Search functionality
  const filterData = (data: any[], query: string, searchFields: string[]) => {
    if (!query.trim()) return data;
    const lowercaseQuery = query.toLowerCase();
    return data.filter(item => 
      searchFields.some(field => {
        const value = field.split('.').reduce((obj, key) => obj?.[key], item);
        return value && String(value).toLowerCase().includes(lowercaseQuery);
      })
    );
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    
    // Filter orders
    setFilteredOrders(filterData(orders, query, [
      'orderID', '_id', 'client.fullName', 'client.name', 'service', 'status'
    ]));
    
    // Filter conversations
    setFilteredConversations(filterData(conversations, query, [
      'otherUser.fullName', 'otherUser.email', 'actualReceiver.fullName', 'actualReceiver.email'
    ]));
    
    // Filter documents
    setFilteredDocuments(filterData(documents, query, [
      'type', 'status', 'fileName'
    ]));
    
    // Filter promotions
    setFilteredPromotions(filterData(promotions, query, [
      'title', 'description', 'status'
    ]));
    
    // Filter work submissions
    setFilteredWorkSubmissions(filterData(workSubmissions, query, [
      'title', 'description', 'status'
    ]));
    
    // Filter offer messages
    setFilteredOfferMessages(filterData(offerMessages, query, [
      'title', 'description', 'status'
    ]));
    
    // Filter payments
    setFilteredPayments(filterData(payments, query, [
      'orderID', 'status', 'paymentMethod'
    ]));
  };

  // Verify individual document
  const verifyDocument = async (documentId: string, documentType: string) => {
    if (!brand) return;
    
    setVerifyingDocument(documentId);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5001/api/brand-verification/admin/${brand.userId}/verify`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          documentType: documentType,
          status: 'verified'
        })
      });

      if (response.ok) {
        // Update local state
        setDocuments(prev => prev.map(doc => 
          doc._id === documentId 
            ? { ...doc, status: 'verified', verifiedAt: new Date().toISOString() }
            : doc
        ));
        console.log(`${documentType} verified successfully`);
      } else {
        console.error('Failed to verify document');
      }
    } catch (error) {
      console.error('Error verifying document:', error);
    }
    setVerifyingDocument(null);
  };

  // Verify all documents (KYC completion)
  const verifyAllDocuments = async () => {
    if (!brand) return;
    
    setVerifyingAll(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5001/api/brand-verification/admin/${brand.userId}/verify-all`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        // Update all documents to verified
        setDocuments(prev => prev.map(doc => ({
          ...doc,
          status: 'verified',
          verifiedAt: new Date().toISOString()
        })));
        console.log('All documents verified successfully');
      } else {
        console.error('Failed to verify all documents');
      }
    } catch (error) {
      console.error('Error verifying all documents:', error);
    }
    setVerifyingAll(false);
  };

  // Reject individual document
  const rejectDocument = async (documentId: string, documentType: string, reason: string) => {
    if (!brand) return;
    
    setRejectingDocument(documentId);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5001/api/brand-verification/admin/${brand.userId}/verify`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          documentType: documentType,
          status: 'rejected',
          rejectionReason: reason
        })
      });

      if (response.ok) {
        // Update local state
        setDocuments(prev => prev.map(doc => 
          doc._id === documentId 
            ? { ...doc, status: 'rejected', rejectionReason: reason }
            : doc
        ));
        console.log(`${documentType} rejected successfully`);
        setRejectionReason('');
      } else {
        console.error('Failed to reject document');
      }
    } catch (error) {
      console.error('Error rejecting document:', error);
    }
    setRejectingDocument(null);
  };

  // Reject all documents
  const rejectAllDocuments = async (reason: string) => {
    if (!brand) return;
    
    setRejectingAll(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5001/api/brand-verification/admin/${brand.userId}/reject-all`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          rejectionReason: reason
        })
      });

      if (response.ok) {
        // Update all documents to rejected
        setDocuments(prev => prev.map(doc => ({
          ...doc,
          status: 'rejected',
          rejectionReason: reason
        })));
        console.log('All documents rejected successfully');
        setRejectionReason('');
      } else {
        console.error('Failed to reject all documents');
      }
    } catch (error) {
      console.error('Error rejecting all documents:', error);
    }
    setRejectingAll(false);
  };

  // Stop promotion
  const stopPromotion = async (promotionId: string) => {
    setStoppingPromotion(promotionId);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5001/api/promotions/admin/${promotionId}/stop`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        // Update local state
        setPromotions(prev => prev.map(promotion => 
          promotion._id === promotionId 
            ? { ...promotion, status: 'closed' }
            : promotion
        ));
        console.log('Promotion stopped successfully');
      } else {
        console.error('Failed to stop promotion');
      }
    } catch (error) {
      console.error('Error stopping promotion:', error);
    }
    setStoppingPromotion(null);
  };

  // Open work submission details
  const openWorkSubmissionDetails = (submission: WorkSubmission) => {
    setSelectedWorkSubmission(submission);
    setShowWorkSubmissionModal(true);
  };

  // Close work submission modal
  const closeWorkSubmissionModal = () => {
    setSelectedWorkSubmission(null);
    setShowWorkSubmissionModal(false);
  };

  // Open offer details
  const openOfferDetails = (offer: OfferMessage) => {
    setSelectedOffer(offer);
    setShowOfferModal(true);
  };

  // Close offer modal
  const closeOfferModal = () => {
    setSelectedOffer(null);
    setShowOfferModal(false);
  };

  if (loading) return <div style={{ padding: 40 }}>Loading brand...</div>;
  if (error) return <div style={{ padding: 40, color: "#e00" }}>Error: {error}</div>;
  if (!brand) return <div style={{ padding: 40 }}>Brand not found.</div>;

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc' }}>
      <style>{`
        @media (max-width: 700px) {
          .brand-detail-grid {
            display: block !important;
          }
          .brand-detail-grid > div {
            margin-bottom: 16px !important;
          }
        }
        @media (max-width: 500px) {
          .brand-detail-avatar {
            width: 60px !important;
            height: 60px !important;
          }
          .brand-detail-title {
            font-size: 22px !important;
          }
        }
        .brand-detail-table-wrap { overflow-x: auto; width: 100%; }
        .brand-detail-table { min-width: 340px; }
        div::-webkit-scrollbar {
          display: none;
        }
        @media (max-width: 768px) {
          .tab-label {
            display: none;
          }
        }
      `}</style>

      {/* Header */}
      <div className="brand-header" style={{ background: '#fff', borderBottom: '1px solid #e2e8f0', padding: '24px 32px' }}>
      <button onClick={() => router.back()} className="mobile-text-base" style={{ marginBottom: 24, background: '#f3f4f6', border: 'none', borderRadius: 8, padding: '8px 18px', fontWeight: 600, fontSize: 16, cursor: 'pointer', color: '#2563eb' }}>← Back</button>
      
      {/* Search Bar */}
      <div className="search-container" style={{ marginBottom: 24, display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ position: 'relative', flex: 1, maxWidth: 400 }}>
          <Search size={20} className="icon-medium" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
          <input
            type="text"
            placeholder={`Search ${activeTab}...`}
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            className="search-input"
            style={{
              width: '100%',
              padding: '12px 12px 12px 44px',
              border: '1px solid #d1d5db',
              borderRadius: 8,
              fontSize: 16,
              outline: 'none',
              transition: 'border-color 0.2s',
              background: '#fff'
            }}
            onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
            onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
          />
        </div>
        {searchQuery && (
          <button
            onClick={() => handleSearch('')}
            style={{
              background: '#f3f4f6',
              border: 'none',
              borderRadius: 8,
              padding: '8px 12px',
              cursor: 'pointer',
              color: '#6b7280',
              fontSize: 14,
              fontWeight: 500
            }}
          >
            Clear
          </button>
        )}
      </div>
        <div className="mobile-flex-col" style={{ display: "flex", alignItems: "center", gap: 32, flexWrap: 'wrap' }}>
        <img className="brand-detail-avatar" src={brand.profileImage || "/avatars/placeholder-1.svg"} alt={brand.name} style={{ width: 90, height: 90, borderRadius: "50%", objectFit: "cover", background: "#f3f4f6" }} />
        <div>
            <div className="brand-detail-title mobile-text-xl" style={{ fontWeight: 700, fontSize: 32, marginBottom: 8 }}>{brand.name}</div>
            <div className="mobile-text-base" style={{ color: "#666", fontSize: 20, marginBottom: 8 }}>{brand.username}</div>
            <div className="mobile-flex-col" style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
              <span className="status-badge" style={{
                background: brand.status === 'inactive' ? '#fee2e2' : '#d1fae5',
                color: brand.status === 'inactive' ? '#b91c1c' : '#059669',
                padding: '4px 14px',
                borderRadius: 8,
                fontWeight: 600,
                fontSize: 15
              }}>
                {brand.status || 'published'}
              </span>
              <span className="mobile-text-sm" style={{ color: '#666', fontSize: 14 }}>
                Joined {brand.createdAt ? new Date(brand.createdAt).toLocaleDateString() : '-'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
        <div className="tab-navigation" style={{ display: 'flex', overflowX: 'auto', scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="tab-button"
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
      </div>

      {/* Tab Content */}
      <div style={{ padding: '32px' }}>
        {activeTab === 'details' && (
          <div style={{ background: '#fff', borderRadius: 12, boxShadow: '0 2px 12px #e5e7eb', padding: 32 }}>
            <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 24, color: '#1e40af' }}>Brand Details</h2>
        <div className="brand-detail-grid" style={{ display: 'grid', gridTemplateColumns: '180px 1fr 180px 1fr', rowGap: 18, columnGap: 24, fontSize: 18 }}>
          <div style={{ fontWeight: 600, color: '#2563eb' }}>Email</div>
          <div>{brand.contactInfo?.email || brand.email || '-'}</div>
          <div style={{ fontWeight: 600, color: '#2563eb' }}>Status</div>
          <div>
            <span style={{
              background: brand.status === 'inactive' ? '#fee2e2' : '#d1fae5',
              color: brand.status === 'inactive' ? '#b91c1c' : '#059669',
              padding: '4px 14px',
              borderRadius: 8,
              fontWeight: 600,
              fontSize: 15
            }}>
              {brand.status || 'published'}
            </span>
          </div>
          <div style={{ fontWeight: 600, color: '#2563eb' }}>Date Joined</div>
          <div>{brand.createdAt ? new Date(brand.createdAt).toLocaleDateString() : '-'}</div>
          <div style={{ fontWeight: 600, color: '#2563eb' }}>User ID</div>
          <div style={{ fontFamily: 'monospace', fontSize: 15 }}>{brand.userId || '-'}</div>
          <div style={{ fontWeight: 600, color: '#2563eb' }}>Brand ID</div>
          <div style={{ fontFamily: 'monospace', fontSize: 15 }}>{brand._id}</div>
        </div>
        {user?.role === 'admin' && (
          <div style={{ marginTop: 32, display: 'flex', gap: 16 }}>
            <button
              onClick={handleDeactivate}
              disabled={deactivateLoading || brand.status === 'inactive'}
              style={{ background: '#b91c1c', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 28px', fontWeight: 700, fontSize: 16, cursor: deactivateLoading || brand.status === 'inactive' ? 'not-allowed' : 'pointer', boxShadow: '0 2px 8px #b91c1c22' }}
            >
              {deactivateLoading ? 'Deactivating...' : 'Deactivate Brand'}
            </button>
            {brand.status === 'inactive' && (
              <button
                onClick={handleReactivate}
                disabled={reactivateLoading}
                style={{ background: '#059669', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 28px', fontWeight: 700, fontSize: 16, cursor: reactivateLoading ? 'not-allowed' : 'pointer', boxShadow: '0 2px 8px #05966922' }}
              >
                {reactivateLoading ? 'Reactivating...' : 'Reactivate Brand'}
              </button>
            )}
            {deactivateError && <div style={{ color: '#e00', marginTop: 10 }}>{deactivateError}</div>}
            {reactivateError && <div style={{ color: '#e00', marginTop: 10 }}>{reactivateError}</div>}
          </div>
        )}
            <div style={{ marginTop: 32, background: '#f9fafb', borderRadius: 12, padding: 24, fontSize: 17 }}>
        <div style={{ fontWeight: 700, fontSize: 22, marginBottom: 16, color: '#2563eb' }}>All Brand Data</div>
        <div className="brand-detail-table-wrap">
          <table className="brand-detail-table" style={{ width: '100%', fontSize: 16, borderCollapse: 'collapse', background: '#fff', borderRadius: 8, overflow: 'hidden', boxShadow: '0 1px 4px #e5e7eb' }}>
            <thead>
              <tr style={{ background: '#f3f4f6', color: '#222', fontWeight: 600 }}>
                <th style={{ padding: '10px 16px', textAlign: 'left', borderBottom: '1px solid #e5e7eb' }}>Field</th>
                <th style={{ padding: '10px 16px', textAlign: 'left', borderBottom: '1px solid #e5e7eb' }}>Value</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(brand).map(([key, value], idx) => (
                <tr key={key} style={{ background: idx % 2 === 0 ? '#fff' : '#f9fafb' }}>
                  <td style={{ fontWeight: 600, color: '#2563eb', padding: '8px 12px', width: 180, borderBottom: '1px solid #f1f5f9' }}>{key}</td>
                  <td style={{ padding: '8px 12px', borderBottom: '1px solid #f1f5f9' }}>{renderValue(value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="tab-content" style={{ background: '#fff', borderRadius: 12, boxShadow: '0 2px 12px #e5e7eb', padding: 32 }}>
            <h2 className="mobile-text-lg" style={{ fontSize: 24, fontWeight: 700, marginBottom: 24, color: '#1e40af' }}>Orders</h2>
            {ordersLoading ? (
              <div style={{ textAlign: 'center', padding: 40 }}>Loading orders...</div>
            ) : filteredOrders.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 40, color: '#666' }}>
                {searchQuery ? 'No orders match your search' : 'No orders found'}
              </div>
            ) : (
              <div className="responsive-table" style={{ overflowX: 'auto' }}>
                <table className="orders-table" style={{ width: '100%', borderCollapse: 'collapse', minWidth: 800 }}>
                  <thead>
                    <tr style={{ background: '#f9fafb', textAlign: 'left', fontWeight: 700, fontSize: 16 }}>
                      <th style={{ padding: '16px 12px' }}>Order ID</th>
                      <th style={{ padding: '16px 12px' }}>Client</th>
                      <th style={{ padding: '16px 12px' }}>Service</th>
                      <th style={{ padding: '16px 12px' }}>Amount</th>
                      <th style={{ padding: '16px 12px' }}>Status</th>
                      <th style={{ padding: '16px 12px' }}>Date</th>
                      <th style={{ padding: '16px 12px' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.map(order => {
                      const statusColors = getStatusColor(order.status || '');
                      return (
                        <tr key={order._id} style={{ borderBottom: '1px solid #f1f5f9', fontSize: 15 }}>
                          <td style={{ padding: '12px', fontFamily: 'monospace', fontSize: 13 }}>{order.orderID || order._id}</td>
                          <td style={{ padding: '12px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                              <img src={order.client?.avatar || '/avatars/placeholder-1.svg'} alt={order.client?.fullName} style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover' }} />
                              <div>
                                <div style={{ fontWeight: 600 }}>{order.client?.fullName || order.client?.name}</div>
                                <div style={{ fontSize: 13, color: '#666' }}>{order.client?.username}</div>
                              </div>
                            </div>
                          </td>
                          <td style={{ padding: '12px' }}>{order.service || '-'}</td>
                          <td style={{ padding: '12px', fontWeight: 600 }}>₹{order.amount || order.totalAmount || 0}</td>
                          <td style={{ padding: '12px' }}>
                            <span style={{
                              background: statusColors.bg,
                              color: statusColors.color,
                              padding: '4px 12px',
                              borderRadius: 6,
                              fontWeight: 600,
                              fontSize: 13
                            }}>
                              {order.status || 'pending'}
                            </span>
                          </td>
                          <td style={{ padding: '12px' }}>{order.createdAt ? new Date(order.createdAt).toLocaleDateString() : '-'}</td>
                          <td style={{ padding: '12px' }}>
                            <button 
                              onClick={() => {
                                setSelectedOrder(order);
                                setIsOrderModalOpen(true);
                              }}
                              style={{ background: '#2563eb', color: '#fff', border: 'none', borderRadius: 6, padding: '6px 12px', fontWeight: 600, fontSize: 13, cursor: 'pointer' }}
                            >
                              View
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === 'messages' && (
          <div style={{ background: '#fff', borderRadius: 12, boxShadow: '0 2px 12px #e5e7eb', padding: 32 }}>
            <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 24, color: '#1e40af' }}>
              Conversations ({filteredConversations.length}) - Messages ({conversationMessages.length})
            </h2>
            {messagesLoading ? (
              <div style={{ textAlign: 'center', padding: 40 }}>Loading conversations...</div>
            ) : filteredConversations.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 40, color: '#666' }}>
                {searchQuery ? 'No conversations match your search' : 'No conversations found'}
              </div>
            ) : (
              <div style={{ display: 'flex', height: '600px', border: '1px solid #e2e8f0', borderRadius: 8, overflow: 'hidden' }}>
                {/* Conversations List */}
                <div style={{ width: '300px', borderRight: '1px solid #e2e8f0', background: '#f8fafc', overflowY: 'auto' }}>
                  <div style={{ padding: 16, borderBottom: '1px solid #e2e8f0', background: '#fff' }}>
                    <h3 style={{ fontSize: 16, fontWeight: 600, margin: 0 }}>Conversations</h3>
                  </div>
                  <div style={{ padding: 8 }}>
                    {filteredConversations.map(conversation => {
                      console.log(`Rendering conversation ${conversation._id}:`, {
                        otherUser: conversation.otherUser,
                        actualReceiver: (conversation as any).actualReceiver,
                        displayName: conversation.otherUser?.fullName || (conversation as any).actualReceiver?.fullName,
                        displayUsername: conversation.otherUser?.username || (conversation as any).actualReceiver?.username
                      });
                      return (
                      <div
                        key={conversation._id}
                        onClick={() => handleConversationSelect(conversation)}
                        style={{
                          padding: 12,
                          borderRadius: 8,
                          cursor: 'pointer',
                          marginBottom: 4,
                          background: selectedConversation?._id === conversation._id ? '#e0e7ff' : 'transparent',
                          border: selectedConversation?._id === conversation._id ? '1px solid #3b82f6' : '1px solid transparent',
                          transition: 'all 0.2s'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <img 
                            src={conversation.otherUser?.avatar || (conversation as any).actualReceiver?.avatar || '/avatars/placeholder-1.svg'} 
                            alt={conversation.otherUser?.fullName || (conversation as any).actualReceiver?.fullName || 'User'} 
                            style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover' }} 
                          />
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ fontWeight: 600, fontSize: 14, color: '#1f2937' }}>
                              {conversation.otherUser?.fullName || (conversation as any).actualReceiver?.fullName || 'Unknown User'}
                              {(conversation.otherUser?._id || (conversation as any).actualReceiver?._id) === 'unknown-receiver' && (
                                <span style={{ fontSize: 10, color: '#ef4444', marginLeft: 8 }}>⚠️</span>
                              )}
                            </div>
                            <div style={{ fontSize: 12, color: '#6b7280', marginTop: 2 }}>
                              @{conversation.otherUser?.username || (conversation as any).actualReceiver?.username || 'unknown'}
                            </div>
                            {/* Show receiver ID for debugging */}
                            <div style={{ fontSize: 10, color: '#999', marginTop: 2 }}>
                              ID: {conversation.otherUser?._id || (conversation as any).actualReceiver?._id || 'N/A'}
                            </div>
                            {conversation.lastMessage && (
                              <div style={{ fontSize: 12, color: '#9ca3af', marginTop: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                {conversation.lastMessage.type === 'file' ? 'File' : 'Text'} • {new Date(conversation.lastMessageAt).toLocaleDateString()}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      );
                    })}
                  </div>
                </div>

                {/* Messages Area */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                  {selectedConversation ? (
                    <>
                      {/* Message Header with Receiver Info */}
                      <div style={{ padding: 16, borderBottom: '1px solid #e2e8f0', background: '#fff' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <img 
                              src={selectedConversation.otherUser?.avatar || (selectedConversation as any).actualReceiver?.avatar || '/avatars/placeholder-1.svg'} 
                              alt={selectedConversation.otherUser?.fullName || (selectedConversation as any).actualReceiver?.fullName || 'User'} 
                              style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover' }} 
                            />
                            <div>
                              <div style={{ fontWeight: 600, fontSize: 14 }}>
                                {selectedConversation.otherUser?.fullName || (selectedConversation as any).actualReceiver?.fullName || 'Unknown User'}
                              </div>
                              <div style={{ fontSize: 12, color: '#666' }}>
                                @{selectedConversation.otherUser?.username || (selectedConversation as any).actualReceiver?.username || 'unknown'}
                              </div>
                              <div style={{ fontSize: 10, color: '#999' }}>
                                ID: {selectedConversation.otherUser?._id || (selectedConversation as any).actualReceiver?._id || 'N/A'}
                              </div>
                            </div>
                          </div>
                          
                          <div style={{ fontSize: 16, color: '#6b7280' }}>↔</div>
                          
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <img 
                              src={brand?.profileImage || '/avatars/placeholder-1.svg'} 
                              alt={brand?.name || 'Brand'} 
                              style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover' }} 
                            />
                            <div>
                              <div style={{ fontWeight: 600, fontSize: 14 }}>{brand?.name || 'Brand'}</div>
                              <div style={{ fontSize: 12, color: '#666' }}>@{brand?.username || 'brand'}</div>
                              <div style={{ fontSize: 10, color: '#999' }}>ID: {brand?.userId || 'N/A'}</div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Messages List */}
                      <div style={{ flex: 1, padding: 16, overflowY: 'auto', background: '#fff' }}>
                        {conversationMessages.length === 0 ? (
                          <div style={{ textAlign: 'center', padding: 40, color: '#666' }}>No messages in this conversation</div>
                        ) : (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                            {conversationMessages.map(message => (
                              <div key={message._id} style={{ border: '1px solid #e2e8f0', borderRadius: 8, padding: 16, background: '#fff', marginBottom: 12 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                                  <img 
                                    src={message.sender?.avatar || '/avatars/placeholder-1.svg'} 
                                    alt={message.sender?.fullName || 'User'} 
                                    style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover' }} 
                                  />
                                  <div style={{ flex: 1 }}>
                                    <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 2 }}>
                                      {message.sender?.fullName || 'Unknown User'}
                                    </div>
                                    <div style={{ fontSize: 14, color: '#666', marginBottom: 4 }}>
                                      @{message.sender?.username || 'unknown'}
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                      <span style={{ 
                                        fontSize: 10, 
                                        padding: '2px 6px', 
                                        borderRadius: 4, 
                                        background: message.isRead ? '#10b981' : '#ef4444', 
                                        color: 'white' 
                                      }}>
                                        {message.isRead ? 'READ' : 'UNREAD'}
                                      </span>
                                      <span style={{ fontSize: 13, color: '#666' }}>
                                        {new Date(message.sentAt).toLocaleString()}
                                      </span>
                                    </div>
                                    {/* Debug info */}
                                    <div style={{ fontSize: 10, color: '#999', marginTop: 4 }}>
                                      Sender ID: {message.sender?._id || 'N/A'}
                                    </div>
                                  </div>
                                </div>
                                
                                {/* Receiver Info */}
                                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8, padding: 8, background: '#f8fafc', borderRadius: 6 }}>
                                  <div style={{ fontSize: 12, color: '#666', fontWeight: 600 }}>To:</div>
                                  <img 
                                    src={message.receiver?.avatar || '/avatars/placeholder-1.svg'} 
                                    alt={message.receiver?.fullName || 'User'} 
                                    style={{ width: 24, height: 24, borderRadius: '50%', objectFit: 'cover' }} 
                                  />
                                  <div>
                                    <div style={{ fontSize: 14, fontWeight: 600 }}>
                                      {message.receiver?.fullName || 'Unknown User'}
                                    </div>
                                    <div style={{ fontSize: 12, color: '#666' }}>
                                      @{message.receiver?.username || 'unknown'}
                                    </div>
                                  </div>
                                  {/* Debug info */}
                                  <div style={{ fontSize: 10, color: '#999', marginLeft: 'auto' }}>
                                    ID: {message.receiver?._id || 'N/A'}
                                  </div>
                                </div>
                                
                                <div style={{ fontSize: 15, lineHeight: 1.5, marginBottom: 8 }}>
                                  {message.content}
                                </div>
                                <div style={{ fontSize: 12, color: '#666', marginBottom: 8 }}>
                                  Type: {message.type || 'text'}
                                </div>
                                {message.fileUrl && (
                                  <div>
                                    <a href={message.fileUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb', textDecoration: 'none', fontSize: 14 }}>
                                      📎 {message.fileName || 'Attachment'}
                                    </a>
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </>
                  ) : (
                    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#666' }}>
                      Select a conversation to view messages
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'documents' && (
          <div style={{ background: '#fff', borderRadius: 12, boxShadow: '0 2px 12px #e5e7eb', padding: 32 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h2 style={{ fontSize: 24, fontWeight: 700, color: '#1e40af' }}>Documents</h2>
              {documents.length > 0 && (
                <div style={{ display: 'flex', gap: 12 }}>
                  <button
                    onClick={() => {
                      const reason = prompt('Enter rejection reason:');
                      if (reason && reason.trim()) {
                        rejectAllDocuments(reason.trim());
                      }
                    }}
                    disabled={rejectingAll}
                    style={{
                      background: rejectingAll ? '#9ca3af' : '#dc2626',
                      color: '#fff',
                      border: 'none',
                      borderRadius: 8,
                      padding: '12px 24px',
                      fontWeight: 600,
                      fontSize: 14,
                      cursor: rejectingAll ? 'not-allowed' : 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8
                    }}
                  >
                    <XCircle size={16} />
                    {rejectingAll ? 'Rejecting...' : 'Reject All'}
                  </button>
                  <button
                    onClick={verifyAllDocuments}
                    disabled={verifyingAll}
                    style={{
                      background: verifyingAll ? '#9ca3af' : '#059669',
                      color: '#fff',
                      border: 'none',
                      borderRadius: 8,
                      padding: '12px 24px',
                      fontWeight: 600,
                      fontSize: 14,
                      cursor: verifyingAll ? 'not-allowed' : 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8
                    }}
                  >
                    <CheckCircle size={16} />
                    {verifyingAll ? 'Accepting...' : 'Accept All'}
                  </button>
                </div>
              )}
            </div>
            {documentsLoading ? (
              <div style={{ textAlign: 'center', padding: 40 }}>Loading documents...</div>
            ) : filteredDocuments.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 40, color: '#666' }}>
                {searchQuery ? (
                  <div style={{ fontSize: 18, marginBottom: 16, color: '#374151' }}>No documents match your search</div>
                ) : (
                  <>
                    <div style={{ fontSize: 18, marginBottom: 16, color: '#374151' }}>No verification documents found</div>
                    <div style={{ fontSize: 14, color: '#6b7280', maxWidth: 400, margin: '0 auto' }}>
                      This brand has not uploaded any verification documents yet. Documents include PAN card, GST certificate, and ID proof.
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
                {filteredDocuments.map(document => {
                  const statusColors = getStatusColor(document.status);
                  return (
                    <div key={document._id} style={{ border: '1px solid #e2e8f0', borderRadius: 8, padding: 16, background: '#fff' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                        <div style={{ fontWeight: 600, fontSize: 16, textTransform: 'capitalize' }}>{document.type}</div>
                        <span style={{
                          background: statusColors.bg,
                          color: statusColors.color,
                          padding: '4px 12px',
                          borderRadius: 6,
                          fontWeight: 600,
                          fontSize: 13
                        }}>
                          {document.status}
                        </span>
                      </div>
                      <div style={{ fontSize: 14, color: '#666', marginBottom: 12 }}>
                        Uploaded: {new Date(document.uploadedAt).toLocaleDateString()}
                      </div>
                      {document.verifiedAt && (
                        <div style={{ fontSize: 14, color: '#666', marginBottom: 12 }}>
                          Verified: {new Date(document.verifiedAt).toLocaleDateString()}
                        </div>
                      )}
                      {document.rejectionReason && (
                        <div style={{ fontSize: 14, color: '#b91c1c', marginBottom: 12 }}>
                          Reason: {document.rejectionReason}
                        </div>
                      )}
                      <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                      <button 
                        onClick={() => {
                          setSelectedDocument(document);
                          setIsDocumentModalOpen(true);
                        }}
                          style={{ 
                            background: '#2563eb', 
                            color: '#fff', 
                            border: 'none', 
                            borderRadius: 6, 
                            padding: '8px 16px', 
                            fontWeight: 600, 
                            fontSize: 14, 
                            cursor: 'pointer', 
                            flex: 1 
                          }}
                      >
                        View Document
                      </button>
                        {document.status !== 'verified' && document.status !== 'rejected' && (
                          <>
                            <button 
                              onClick={() => verifyDocument(document._id, document.type)}
                              disabled={verifyingDocument === document._id}
                              style={{ 
                                background: verifyingDocument === document._id ? '#9ca3af' : '#059669', 
                                color: '#fff', 
                                border: 'none', 
                                borderRadius: 6, 
                                padding: '8px 16px', 
                                fontWeight: 600, 
                                fontSize: 14, 
                                cursor: verifyingDocument === document._id ? 'not-allowed' : 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 4
                              }}
                            >
                              <CheckCircle size={14} />
                              {verifyingDocument === document._id ? 'Accepting...' : 'Accept'}
                            </button>
                            <button 
                              onClick={() => {
                                const reason = prompt('Enter rejection reason:');
                                if (reason && reason.trim()) {
                                  rejectDocument(document._id, document.type, reason.trim());
                                }
                              }}
                              disabled={rejectingDocument === document._id}
                              style={{ 
                                background: rejectingDocument === document._id ? '#9ca3af' : '#dc2626', 
                                color: '#fff', 
                                border: 'none', 
                                borderRadius: 6, 
                                padding: '8px 16px', 
                                fontWeight: 600, 
                                fontSize: 14, 
                                cursor: rejectingDocument === document._id ? 'not-allowed' : 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 4
                              }}
                            >
                              <XCircle size={14} />
                              {rejectingDocument === document._id ? 'Rejecting...' : 'Reject'}
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === 'promotions' && (
          <div style={{ background: '#fff', borderRadius: 12, boxShadow: '0 2px 12px #e5e7eb', padding: 32 }}>
            <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 24, color: '#1e40af' }}>Promotions</h2>
            {promotionsLoading ? (
              <div style={{ textAlign: 'center', padding: 40 }}>Loading promotions...</div>
            ) : filteredPromotions.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 40, color: '#666' }}>
                {searchQuery ? 'No promotions match your search' : 'No promotions found'}
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: 20 }}>
                {filteredPromotions.map(promotion => {
                  const statusColors = getStatusColor(promotion.status);
                  return (
                    <div key={promotion._id} style={{ border: '1px solid #e2e8f0', borderRadius: 12, padding: 20, background: '#fff' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                        <h3 style={{ fontSize: 18, fontWeight: 700, margin: 0, color: '#1e40af' }}>{promotion.title}</h3>
                        <span style={{
                          background: statusColors.bg,
                          color: statusColors.color,
                          padding: '4px 12px',
                          borderRadius: 6,
                          fontWeight: 600,
                          fontSize: 13
                        }}>
                          {promotion.status}
                        </span>
                      </div>
                      <p style={{ fontSize: 15, color: '#666', marginBottom: 16, lineHeight: 1.5 }}>{promotion.description}</p>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, fontSize: 14, marginBottom: 16 }}>
                        <div>
                          <div style={{ fontWeight: 600, color: '#2563eb' }}>Budget</div>
                          <div>₹{promotion.budget}</div>
                        </div>
                        <div>
                          <div style={{ fontWeight: 600, color: '#2563eb' }}>Platform</div>
                          <div>{promotion.platform}</div>
                        </div>
                        <div>
                          <div style={{ fontWeight: 600, color: '#2563eb' }}>Category</div>
                          <div>{Array.isArray(promotion.category) ? promotion.category.join(', ') : promotion.category}</div>
                        </div>
                        <div>
                          <div style={{ fontWeight: 600, color: '#2563eb' }}>Deadline</div>
                          <div>{new Date(promotion.deadline).toLocaleDateString()}</div>
                        </div>
                        <div>
                          <div style={{ fontWeight: 600, color: '#2563eb' }}>Type</div>
                          <div>{promotion.promotionType}</div>
                      </div>
                        <div>
                          <div style={{ fontWeight: 600, color: '#2563eb' }}>Created</div>
                          <div>{new Date(promotion.createdAt).toLocaleDateString()}</div>
                        </div>
                      </div>
                      {promotion.deliverables && promotion.deliverables.length > 0 && (
                        <div style={{ marginBottom: 12 }}>
                          <div style={{ fontWeight: 600, color: '#2563eb', fontSize: 14, marginBottom: 8 }}>Deliverables</div>
                          <div style={{ fontSize: 14, color: '#666' }}>
                            {promotion.deliverables.map((deliverable, index) => (
                              <span key={index} style={{ 
                                background: '#f0f9ff', 
                                color: '#0369a1', 
                                padding: '2px 8px', 
                                borderRadius: 4, 
                                fontSize: 12, 
                                marginRight: 8, 
                                marginBottom: 4, 
                                display: 'inline-block' 
                              }}>
                                {deliverable}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      {promotion.tags && promotion.tags.length > 0 && (
                        <div>
                          <div style={{ fontWeight: 600, color: '#2563eb', fontSize: 14, marginBottom: 8 }}>Tags</div>
                          <div style={{ fontSize: 14, color: '#666' }}>
                            {promotion.tags.map((tag, index) => (
                              <span key={index} style={{ 
                                background: '#fef3c7', 
                                color: '#d97706', 
                                padding: '2px 8px', 
                                borderRadius: 4, 
                                fontSize: 12, 
                                marginRight: 8, 
                                marginBottom: 4, 
                                display: 'inline-block' 
                              }}>
                                #{tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      {promotion.status === 'active' && (
                        <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid #e2e8f0' }}>
                          <button
                            onClick={() => {
                              if (confirm('Are you sure you want to stop this promotion? This action cannot be undone.')) {
                                stopPromotion(promotion._id);
                              }
                            }}
                            disabled={stoppingPromotion === promotion._id}
                            style={{
                              background: stoppingPromotion === promotion._id ? '#9ca3af' : '#dc2626',
                              color: '#fff',
                              border: 'none',
                              borderRadius: 6,
                              padding: '8px 16px',
                              fontWeight: 600,
                              fontSize: 14,
                              cursor: stoppingPromotion === promotion._id ? 'not-allowed' : 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              gap: 6,
                              margin: '0 auto'
                            }}
                          >
                            <XCircle size={14} />
                            {stoppingPromotion === promotion._id ? 'Stopping...' : 'Stop Promotion'}
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === 'work' && (
          <div style={{ background: '#fff', borderRadius: 12, boxShadow: '0 2px 12px #e5e7eb', padding: 32 }}>
            <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 24, color: '#1e40af' }}>Work Submissions Approved</h2>
            {workSubmissionsLoading ? (
              <div style={{ textAlign: 'center', padding: 40 }}>Loading work submissions...</div>
            ) : filteredWorkSubmissions.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 40, color: '#666' }}>
                {searchQuery ? 'No work submissions match your search' : 'No approved work submissions found'}
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                {filteredWorkSubmissions.map(submission => (
                  <div 
                    key={submission._id} 
                    onClick={() => openWorkSubmissionDetails(submission)}
                    style={{ 
                      border: '1px solid #e2e8f0', 
                      borderRadius: 12, 
                      padding: 20, 
                      background: '#fff',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
                      e.currentTarget.style.borderColor = '#3b82f6';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = 'none';
                      e.currentTarget.style.borderColor = '#e2e8f0';
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                      <div>
                        <h3 style={{ fontSize: 18, fontWeight: 700, margin: 0, color: '#1e40af' }}>
                          Order #{submission.order.orderID || submission.order._id}
                        </h3>
                        <div style={{ fontSize: 14, color: '#666', marginTop: 4 }}>
                          Service: {submission.order.service || 'N/A'}
                        </div>
                      </div>
                      <span style={{
                        background: '#d1fae5',
                        color: '#059669',
                        padding: '4px 12px',
                        borderRadius: 6,
                        fontWeight: 600,
                        fontSize: 13
                      }}>
                        Approved
                      </span>
                    </div>
                    
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                      <img src={submission.order.creator?.avatar || '/avatars/placeholder-1.svg'} alt={submission.order.creator?.fullName} style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover' }} />
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 16 }}>{submission.order.creator?.fullName}</div>
                        <div style={{ fontSize: 14, color: '#666' }}>@{submission.order.creator?.username}</div>
                      </div>
                    </div>

                    {submission.description && (
                      <div style={{ marginBottom: 16 }}>
                        <div style={{ fontWeight: 600, color: '#2563eb', marginBottom: 8 }}>Description:</div>
                        <p style={{ fontSize: 15, color: '#666', lineHeight: 1.5 }}>{submission.description}</p>
                      </div>
                    )}

                    {submission.files && submission.files.length > 0 && (
                      <div style={{ marginBottom: 16 }}>
                        <div style={{ fontWeight: 600, color: '#2563eb', marginBottom: 8 }}>Files:</div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                          {submission.files.map((file, idx) => (
                            <a key={idx} href={file.url} target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb', textDecoration: 'none', fontSize: 14, background: '#f3f4f6', padding: '4px 8px', borderRadius: 4 }}>
                              📎 {file.name}
                            </a>
                          ))}
                        </div>
                      </div>
                    )}

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 14, color: '#666' }}>
                      <div>Submitted: {new Date(submission.createdAt).toLocaleDateString()}</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      {submission.approvalDate && (
                        <div>Approved: {new Date(submission.approvalDate).toLocaleDateString()}</div>
                      )}
                        <button
                          style={{
                            background: '#3b82f6',
                            color: '#fff',
                            border: 'none',
                            borderRadius: 6,
                            padding: '6px 12px',
                            fontSize: 12,
                            fontWeight: 600,
                            cursor: 'pointer'
                          }}
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'offers' && (
          <div style={{ background: '#fff', borderRadius: 12, boxShadow: '0 2px 12px #e5e7eb', padding: 32 }}>
            <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 24, color: '#1e40af' }}>Offer Messages</h2>
            {offerMessagesLoading ? (
              <div style={{ textAlign: 'center', padding: 40 }}>Loading offer messages...</div>
            ) : filteredOfferMessages.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 40, color: '#666' }}>
                {searchQuery ? 'No offer messages match your search' : 'No offer messages found'}
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                {filteredOfferMessages.map(offer => {
                  const statusColors = getStatusColor(offer.status);
                  // Determine if this is a sent or received offer
                  const isSentByBrand = offer.senderId._id === brand.userId;
                  const otherUser = isSentByBrand ? offer.recipientId : offer.senderId;
                  
                  return (
                    <div 
                      key={offer._id} 
                      onClick={() => openOfferDetails(offer)}
                      style={{ 
                        border: '1px solid #e2e8f0', 
                        borderRadius: 12, 
                        padding: 20, 
                        background: '#fff',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
                        e.currentTarget.style.borderColor = '#3b82f6';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.boxShadow = 'none';
                        e.currentTarget.style.borderColor = '#e2e8f0';
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <img src={otherUser.avatar || '/avatars/placeholder-1.svg'} alt={otherUser.fullName} style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover' }} />
                          <div>
                            <div style={{ fontWeight: 600, fontSize: 16 }}>{otherUser.fullName}</div>
                            <div style={{ fontSize: 14, color: '#666' }}>@{otherUser.username}</div>
                            <div style={{ fontSize: 12, color: '#999' }}>
                              {isSentByBrand ? 'Sent to' : 'Received from'} {otherUser.role || 'User'}
                            </div>
                          </div>
                        </div>
                        <span style={{
                          background: statusColors.bg,
                          color: statusColors.color,
                          padding: '4px 12px',
                          borderRadius: 6,
                          fontWeight: 600,
                          fontSize: 13
                        }}>
                          {offer.status}
                        </span>
                      </div>
                      
                      <div style={{ marginBottom: 16 }}>
                        <p style={{ fontSize: 15, lineHeight: 1.5, margin: 0 }}>{offer.description}</p>
                      </div>

                      {offer.price && (
                        <div style={{ marginBottom: 16 }}>
                          <div style={{ fontWeight: 600, color: '#2563eb', fontSize: 16 }}>
                            Price: {offer.currency}{offer.price}
                          </div>
                        </div>
                      )}

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 14, color: '#666' }}>
                        <div>Sent: {new Date(offer.createdAt).toLocaleDateString()}</div>
                        <div>Updated: {new Date(offer.updatedAt).toLocaleDateString()}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === 'payments' && (
          <div style={{ background: '#fff', borderRadius: 12, boxShadow: '0 2px 12px #e5e7eb', padding: 32 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h2 style={{ fontSize: 24, fontWeight: 700, color: '#1e40af' }}>Payments</h2>
              {payments.length > 0 && (
                <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 14, color: '#666', marginBottom: 4 }}>Total Spent</div>
                    <div style={{ fontSize: 28, fontWeight: 700, color: '#059669' }}>
                      ₹{payments.reduce((total, payment) => total + payment.amount, 0).toLocaleString()}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 14, color: '#666', marginBottom: 4 }}>Total Payments</div>
                    <div style={{ fontSize: 20, fontWeight: 600, color: '#1e40af' }}>
                      {payments.length}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 14, color: '#666', marginBottom: 4 }}>Completed</div>
                    <div style={{ fontSize: 20, fontWeight: 600, color: '#059669' }}>
                      {payments.filter(p => p.status === 'completed').length}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 14, color: '#666', marginBottom: 4 }}>Pending</div>
                    <div style={{ fontSize: 20, fontWeight: 600, color: '#d97706' }}>
                      {payments.filter(p => p.status === 'pending').length}
                    </div>
                  </div>
                </div>
              )}
            </div>
            {paymentsLoading ? (
              <div style={{ textAlign: 'center', padding: 40 }}>Loading payments...</div>
            ) : filteredPayments.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 40, color: '#666' }}>
                {searchQuery ? 'No payments match your search' : 'No payments found'}
              </div>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 1000 }}>
                  <thead>
                    <tr style={{ background: '#f9fafb', textAlign: 'left', fontWeight: 700, fontSize: 16 }}>
                      <th style={{ padding: '16px 12px' }}>Transaction ID</th>
                      <th style={{ padding: '16px 12px' }}>Order ID</th>
                      <th style={{ padding: '16px 12px' }}>Service</th>
                      <th style={{ padding: '16px 12px' }}>Amount</th>
                      <th style={{ padding: '16px 12px' }}>Status</th>
                      <th style={{ padding: '16px 12px' }}>Method</th>
                      <th style={{ padding: '16px 12px' }}>Payment Date</th>
                      <th style={{ padding: '16px 12px' }}>Creator</th>
                      <th style={{ padding: '16px 12px' }}>Client</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredPayments.map(payment => {
                      const statusColors = getStatusColor(payment.status);
                      return (
                        <tr key={payment._id} style={{ borderBottom: '1px solid #f1f5f9', fontSize: 15 }}>
                          <td style={{ padding: '12px', fontFamily: 'monospace', fontSize: 13 }}>
                            {payment.transactionId}
                          </td>
                          <td style={{ padding: '12px', fontFamily: 'monospace', fontSize: 13 }}>
                            {payment.order.orderID || payment.order._id}
                          </td>
                          <td style={{ padding: '12px' }}>
                            {payment.order.service || 'N/A'}
                          </td>
                          <td style={{ padding: '12px', fontWeight: 600, color: '#059669' }}>
                            ₹{payment.amount}
                          </td>
                          <td style={{ padding: '12px' }}>
                            <span style={{
                              background: statusColors.bg,
                              color: statusColors.color,
                              padding: '4px 12px',
                              borderRadius: 6,
                              fontWeight: 600,
                              fontSize: 13
                            }}>
                              {payment.status}
                            </span>
                          </td>
                          <td style={{ padding: '12px', textTransform: 'capitalize' }}>
                            {payment.paymentMethod.replace(/([A-Z])/g, ' $1').trim()}
                          </td>
                          <td style={{ padding: '12px' }}>
                            {payment.paymentDate ? new Date(payment.paymentDate).toLocaleDateString() : new Date(payment.createdAt).toLocaleDateString()}
                          </td>
                          <td style={{ padding: '12px' }}>
                            {payment.order.creator && (
                              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                <img 
                                  src={payment.order.creator.avatar || '/avatars/placeholder-1.svg'} 
                                  alt={payment.order.creator.fullName} 
                                  style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover' }} 
                                />
                                <div>
                                  <div style={{ fontWeight: 600, fontSize: 14 }}>{payment.order.creator.fullName}</div>
                                  <div style={{ fontSize: 12, color: '#666' }}>@{payment.order.creator.username}</div>
                                </div>
                              </div>
                            )}
                          </td>
                          <td style={{ padding: '12px' }}>
                            {payment.order.client && (
                              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                <img 
                                  src={payment.order.client.avatar || '/avatars/placeholder-1.svg'} 
                                  alt={payment.order.client.fullName} 
                                  style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover' }} 
                                />
                                <div>
                                  <div style={{ fontWeight: 600, fontSize: 14 }}>{payment.order.client.fullName}</div>
                                  <div style={{ fontSize: 12, color: '#666' }}>@{payment.order.client.username}</div>
                                </div>
                              </div>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
            
            {/* Payment Summary */}
            {payments.length > 0 && (
              <div style={{ marginTop: 24, background: '#f8fafc', padding: 20, borderRadius: 8 }}>
                <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 16, color: '#1e40af' }}>Payment Summary</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
                  <div style={{ background: '#fff', padding: 16, borderRadius: 6, border: '1px solid #e2e8f0' }}>
                    <div style={{ fontSize: 14, color: '#666', marginBottom: 8 }}>Total Amount Spent</div>
                    <div style={{ fontSize: 24, fontWeight: 700, color: '#059669' }}>
                      ₹{payments.reduce((total, payment) => total + payment.amount, 0).toLocaleString()}
                    </div>
                  </div>
                  
                  <div style={{ background: '#fff', padding: 16, borderRadius: 6, border: '1px solid #e2e8f0' }}>
                    <div style={{ fontSize: 14, color: '#666', marginBottom: 8 }}>Completed Payments</div>
                    <div style={{ fontSize: 24, fontWeight: 700, color: '#059669' }}>
                      {payments.filter(p => p.status === 'completed').length}
                    </div>
                    <div style={{ fontSize: 12, color: '#666', marginTop: 4 }}>
                      ₹{payments.filter(p => p.status === 'completed').reduce((total, payment) => total + payment.amount, 0).toLocaleString()}
                    </div>
                  </div>
                  
                  <div style={{ background: '#fff', padding: 16, borderRadius: 6, border: '1px solid #e2e8f0' }}>
                    <div style={{ fontSize: 14, color: '#666', marginBottom: 8 }}>Pending Payments</div>
                    <div style={{ fontSize: 24, fontWeight: 700, color: '#d97706' }}>
                      {payments.filter(p => p.status === 'pending').length}
                    </div>
                    <div style={{ fontSize: 12, color: '#666', marginTop: 4 }}>
                      ₹{payments.filter(p => p.status === 'pending').reduce((total, payment) => total + payment.amount, 0).toLocaleString()}
                    </div>
                  </div>
                  
                  <div style={{ background: '#fff', padding: 16, borderRadius: 6, border: '1px solid #e2e8f0' }}>
                    <div style={{ fontSize: 14, color: '#666', marginBottom: 8 }}>Failed Payments</div>
                    <div style={{ fontSize: 24, fontWeight: 700, color: '#dc2626' }}>
                      {payments.filter(p => p.status === 'failed').length}
                    </div>
                    <div style={{ fontSize: 12, color: '#666', marginTop: 4 }}>
                      ₹{payments.filter(p => p.status === 'failed').reduce((total, payment) => total + payment.amount, 0).toLocaleString()}
                    </div>
                  </div>
                  
                  <div style={{ background: '#fff', padding: 16, borderRadius: 6, border: '1px solid #e2e8f0' }}>
                    <div style={{ fontSize: 14, color: '#666', marginBottom: 8 }}>Refunded Payments</div>
                    <div style={{ fontSize: 24, fontWeight: 700, color: '#7c3aed' }}>
                      {payments.filter(p => p.status === 'refunded').length}
                    </div>
                    <div style={{ fontSize: 12, color: '#666', marginTop: 4 }}>
                      ₹{payments.filter(p => p.status === 'refunded').reduce((total, payment) => total + payment.amount, 0).toLocaleString()}
                    </div>
                  </div>
                  
                  <div style={{ background: '#fff', padding: 16, borderRadius: 6, border: '1px solid #e2e8f0' }}>
                    <div style={{ fontSize: 14, color: '#666', marginBottom: 8 }}>Average Payment</div>
                    <div style={{ fontSize: 24, fontWeight: 700, color: '#1e40af' }}>
                      ₹{Math.round(payments.reduce((total, payment) => total + payment.amount, 0) / payments.length).toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Order Modal */}
      {isOrderModalOpen && selectedOrder && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: '#fff', borderRadius: 12, padding: 32, maxWidth: 600, width: '90%', maxHeight: '80vh', overflow: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h3 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>Order Details</h3>
              <button onClick={() => setIsOrderModalOpen(false)} style={{ background: 'none', border: 'none', fontSize: 24, cursor: 'pointer' }}>×</button>
            </div>
            <div style={{ display: 'grid', gap: 16 }}>
              <div><strong>Order ID:</strong> {selectedOrder.orderID || selectedOrder._id}</div>
              <div><strong>Client:</strong> {selectedOrder.client?.fullName || selectedOrder.client?.name}</div>
              <div><strong>Service:</strong> {selectedOrder.service || 'N/A'}</div>
              <div><strong>Amount:</strong> ₹{selectedOrder.amount || selectedOrder.totalAmount || 0}</div>
              <div><strong>Status:</strong> {selectedOrder.status}</div>
              <div><strong>Created:</strong> {selectedOrder.createdAt ? new Date(selectedOrder.createdAt).toLocaleString() : 'N/A'}</div>
              {selectedOrder.description && <div><strong>Description:</strong> {selectedOrder.description}</div>}
            </div>
          </div>
        </div>
      )}

      {/* Document Modal */}
      {isDocumentModalOpen && selectedDocument && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: '#fff', borderRadius: 12, padding: 32, maxWidth: 600, width: '90%', maxHeight: '80vh', overflow: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h3 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>Document Details</h3>
              <button onClick={() => setIsDocumentModalOpen(false)} style={{ background: 'none', border: 'none', fontSize: 24, cursor: 'pointer' }}>×</button>
            </div>
            <div style={{ display: 'grid', gap: 16 }}>
              <div><strong>Type:</strong> {selectedDocument.type}</div>
              <div><strong>Status:</strong> {selectedDocument.status}</div>
              <div><strong>Uploaded:</strong> {new Date(selectedDocument.uploadedAt).toLocaleString()}</div>
              {selectedDocument.verifiedAt && <div><strong>Verified:</strong> {new Date(selectedDocument.verifiedAt).toLocaleString()}</div>}
              {selectedDocument.rejectionReason && <div><strong>Rejection Reason:</strong> {selectedDocument.rejectionReason}</div>}
              <div style={{ marginTop: 16 }}>
                <a href={selectedDocument.url} target="_blank" rel="noopener noreferrer" style={{ background: '#2563eb', color: '#fff', padding: '12px 24px', borderRadius: 8, textDecoration: 'none', display: 'inline-block' }}>
                  View Document
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Work Submission Modal */}
      {showWorkSubmissionModal && selectedWorkSubmission && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: '#fff', borderRadius: 12, padding: 32, maxWidth: 800, width: '90%', maxHeight: '80vh', overflow: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h3 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>Work Submission Details</h3>
              <button onClick={closeWorkSubmissionModal} style={{ background: 'none', border: 'none', fontSize: 24, cursor: 'pointer' }}>×</button>
            </div>
            
            <div style={{ display: 'grid', gap: 20 }}>
              {/* Order Information */}
              <div style={{ background: '#f8fafc', padding: 20, borderRadius: 8 }}>
                <h4 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 12px 0', color: '#1e40af' }}>Order Information</h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, fontSize: 14 }}>
                  <div><strong>Order ID:</strong> {selectedWorkSubmission.order.orderID || selectedWorkSubmission.order._id}</div>
                  <div><strong>Service:</strong> {selectedWorkSubmission.order.service || 'N/A'}</div>
                  <div><strong>Amount:</strong> ₹{selectedWorkSubmission.order.amount || 0}</div>
                  <div><strong>Status:</strong> {selectedWorkSubmission.order.status}</div>
                  <div><strong>Payment Status:</strong> {selectedWorkSubmission.order.paymentStatus || 'N/A'}</div>
                  <div><strong>Platform:</strong> {selectedWorkSubmission.order.platform || 'N/A'}</div>
                  {selectedWorkSubmission.order.description && (
                    <div style={{ gridColumn: '1 / -1' }}>
                      <strong>Description:</strong> {selectedWorkSubmission.order.description}
                    </div>
                  )}
                </div>
              </div>

              {/* Creator Information */}
              <div style={{ background: '#f8fafc', padding: 20, borderRadius: 8 }}>
                <h4 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 12px 0', color: '#1e40af' }}>Creator Information</h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <img 
                    src={selectedWorkSubmission.order.creator?.avatar || '/avatars/placeholder-1.svg'} 
                    alt={selectedWorkSubmission.order.creator?.fullName} 
                    style={{ width: 50, height: 50, borderRadius: '50%', objectFit: 'cover' }} 
                  />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 16 }}>{selectedWorkSubmission.order.creator?.fullName}</div>
                    <div style={{ fontSize: 14, color: '#666' }}>@{selectedWorkSubmission.order.creator?.username}</div>
                    <div style={{ fontSize: 14, color: '#666' }}>{selectedWorkSubmission.order.creator?.email}</div>
                  </div>
                </div>
              </div>

              {/* Client Information */}
              <div style={{ background: '#f8fafc', padding: 20, borderRadius: 8 }}>
                <h4 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 12px 0', color: '#1e40af' }}>Client Information</h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <img 
                    src={selectedWorkSubmission.order.client?.avatar || '/avatars/placeholder-1.svg'} 
                    alt={selectedWorkSubmission.order.client?.fullName} 
                    style={{ width: 50, height: 50, borderRadius: '50%', objectFit: 'cover' }} 
                  />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 16 }}>{selectedWorkSubmission.order.client?.fullName}</div>
                    <div style={{ fontSize: 14, color: '#666' }}>@{selectedWorkSubmission.order.client?.username}</div>
                    <div style={{ fontSize: 14, color: '#666' }}>{selectedWorkSubmission.order.client?.email}</div>
                  </div>
                </div>
              </div>

              {/* Submission Details */}
              <div style={{ background: '#f8fafc', padding: 20, borderRadius: 8 }}>
                <h4 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 12px 0', color: '#1e40af' }}>Submission Details</h4>
                <div style={{ display: 'grid', gap: 12, fontSize: 14 }}>
                  <div><strong>Submission ID:</strong> {selectedWorkSubmission._id}</div>
                  <div><strong>Status:</strong> 
                    <span style={{
                      background: '#d1fae5',
                      color: '#059669',
                      padding: '2px 8px',
                      borderRadius: 4,
                      marginLeft: 8,
                      fontSize: 12,
                      fontWeight: 600
                    }}>
                      {selectedWorkSubmission.approvalStatus}
                    </span>
                  </div>
                  <div><strong>Submitted:</strong> {new Date(selectedWorkSubmission.createdAt).toLocaleString()}</div>
                  {selectedWorkSubmission.approvalDate && (
                    <div><strong>Approved:</strong> {new Date(selectedWorkSubmission.approvalDate).toLocaleString()}</div>
                  )}
                  {selectedWorkSubmission.description && (
                    <div>
                      <strong>Description:</strong>
                      <p style={{ margin: '8px 0 0 0', padding: 12, background: '#fff', borderRadius: 6, border: '1px solid #e2e8f0' }}>
                        {selectedWorkSubmission.description}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Files */}
              {selectedWorkSubmission.files && selectedWorkSubmission.files.length > 0 && (
                <div style={{ background: '#f8fafc', padding: 20, borderRadius: 8 }}>
                  <h4 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 12px 0', color: '#1e40af' }}>Submitted Files</h4>
                  <div style={{ display: 'grid', gap: 8 }}>
                    {selectedWorkSubmission.files.map((file, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 12, background: '#fff', borderRadius: 6, border: '1px solid #e2e8f0' }}>
                        <div style={{ fontSize: 20 }}>📎</div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 600, fontSize: 14 }}>{file.name}</div>
                          <div style={{ fontSize: 12, color: '#666' }}>{file.fileType || 'Unknown type'}</div>
                        </div>
                        <a 
                          href={file.url} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          style={{ 
                            background: '#3b82f6', 
                            color: '#fff', 
                            padding: '6px 12px', 
                            borderRadius: 4, 
                            textDecoration: 'none', 
                            fontSize: 12,
                            fontWeight: 600
                          }}
                        >
                          View
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Offer Details Modal */}
      {showOfferModal && selectedOffer && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: '#fff', borderRadius: 12, padding: 32, maxWidth: 800, width: '90%', maxHeight: '90vh', overflow: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h3 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>Offer Details</h3>
              <button onClick={closeOfferModal} style={{ background: 'none', border: 'none', fontSize: 24, cursor: 'pointer' }}>×</button>
            </div>
            
            <div style={{ display: 'grid', gap: 20 }}>
              {/* Basic Offer Information */}
              <div style={{ background: '#f8fafc', padding: 20, borderRadius: 8 }}>
                <h4 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 12px 0', color: '#1e40af' }}>Basic Information</h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, fontSize: 14 }}>
                  <div><strong>Offer ID:</strong> {selectedOffer._id}</div>
                  <div><strong>Conversation ID:</strong> {selectedOffer.conversationId}</div>
                  <div><strong>Type:</strong> 
                    <span style={{
                      background: selectedOffer.type === 'brand_to_creator' ? '#dbeafe' : '#fef3c7',
                      color: selectedOffer.type === 'brand_to_creator' ? '#1e40af' : '#d97706',
                      padding: '2px 8px',
                      borderRadius: 4,
                      marginLeft: 8,
                      fontSize: 12,
                      fontWeight: 600,
                      textTransform: 'capitalize'
                    }}>
                      {selectedOffer.type.replace('_', ' ')}
                    </span>
                  </div>
                  <div><strong>Status:</strong> 
                    <span style={{
                      background: getStatusColor(selectedOffer.status).bg,
                      color: getStatusColor(selectedOffer.status).color,
                      padding: '2px 8px',
                      borderRadius: 4,
                      marginLeft: 8,
                      fontSize: 12,
                      fontWeight: 600
                    }}>
                      {selectedOffer.status}
                    </span>
                  </div>
                  <div><strong>Created:</strong> {new Date(selectedOffer.createdAt).toLocaleString()}</div>
                  <div><strong>Updated:</strong> {new Date(selectedOffer.updatedAt).toLocaleString()}</div>
                  <div><strong>Valid Until:</strong> {new Date(selectedOffer.validUntil).toLocaleString()}</div>
                </div>
              </div>

              {/* Service & Pricing Information */}
              <div style={{ background: '#f8fafc', padding: 20, borderRadius: 8 }}>
                <h4 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 12px 0', color: '#1e40af' }}>Service & Pricing</h4>
                <div style={{ display: 'grid', gap: 12, fontSize: 14 }}>
                  <div><strong>Service:</strong> {selectedOffer.service}</div>
                  <div><strong>Price:</strong> 
                    <span style={{ fontWeight: 600, color: '#059669', fontSize: 16, marginLeft: 8 }}>
                      {selectedOffer.currency}{selectedOffer.price}
                    </span>
                  </div>
                  <div><strong>Delivery Time:</strong> {selectedOffer.deliveryTime} days</div>
                  <div><strong>Revisions:</strong> {selectedOffer.revisions}</div>
                </div>
              </div>

              {/* Description */}
              <div style={{ background: '#f8fafc', padding: 20, borderRadius: 8 }}>
                <h4 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 12px 0', color: '#1e40af' }}>Description</h4>
                <div style={{ 
                  background: '#fff', 
                  padding: 16, 
                  borderRadius: 6, 
                  border: '1px solid #e2e8f0',
                  fontSize: 15,
                  lineHeight: 1.6
                }}>
                  {selectedOffer.description}
                </div>
              </div>

              {/* Deliverables */}
              {selectedOffer.deliverables && selectedOffer.deliverables.length > 0 && (
                <div style={{ background: '#f8fafc', padding: 20, borderRadius: 8 }}>
                  <h4 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 12px 0', color: '#1e40af' }}>Deliverables</h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {selectedOffer.deliverables.map((deliverable, index) => (
                      <span key={index} style={{ 
                        background: '#dbeafe', 
                        color: '#1e40af', 
                        padding: '6px 12px', 
                        borderRadius: 6, 
                        fontSize: 14, 
                        fontWeight: 500
                      }}>
                        {deliverable}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Terms & Conditions */}
              {selectedOffer.terms && (
                <div style={{ background: '#f8fafc', padding: 20, borderRadius: 8 }}>
                  <h4 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 12px 0', color: '#1e40af' }}>Terms & Conditions</h4>
                  <div style={{ 
                    background: '#fff', 
                    padding: 16, 
                    borderRadius: 6, 
                    border: '1px solid #e2e8f0',
                    fontSize: 15,
                    lineHeight: 1.6
                  }}>
                    {selectedOffer.terms}
                  </div>
                </div>
              )}

              {/* Counter Offer */}
              {selectedOffer.counterOffer && (
                <div style={{ background: '#fef3c7', padding: 20, borderRadius: 8, border: '1px solid #f59e0b' }}>
                  <h4 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 12px 0', color: '#d97706' }}>Counter Offer</h4>
                  <div style={{ display: 'grid', gap: 12, fontSize: 14 }}>
                    <div><strong>Counter Price:</strong> 
                      <span style={{ fontWeight: 600, color: '#d97706', fontSize: 16, marginLeft: 8 }}>
                        {selectedOffer.currency}{selectedOffer.counterOffer.price}
                      </span>
                    </div>
                    <div><strong>Counter Delivery Time:</strong> {selectedOffer.counterOffer.deliveryTime} days</div>
                    <div><strong>Counter Revisions:</strong> {selectedOffer.counterOffer.revisions}</div>
                    {selectedOffer.counterOffer.terms && (
                      <div><strong>Counter Terms:</strong> {selectedOffer.counterOffer.terms}</div>
                    )}
                    {selectedOffer.counterOffer.message && (
                      <div>
                        <strong>Counter Message:</strong>
                        <div style={{ 
                          background: '#fff', 
                          padding: 12, 
                          borderRadius: 6, 
                          border: '1px solid #e2e8f0',
                          marginTop: 8,
                          fontSize: 14,
                          lineHeight: 1.5
                        }}>
                          {selectedOffer.counterOffer.message}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Sender Information */}
              <div style={{ background: '#f8fafc', padding: 20, borderRadius: 8 }}>
                <h4 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 12px 0', color: '#1e40af' }}>Sender Information</h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <img 
                    src={selectedOffer.senderId.avatar || '/avatars/placeholder-1.svg'} 
                    alt={selectedOffer.senderId.fullName} 
                    style={{ width: 50, height: 50, borderRadius: '50%', objectFit: 'cover' }} 
                  />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 16 }}>{selectedOffer.senderId.fullName}</div>
                    <div style={{ fontSize: 14, color: '#666' }}>@{selectedOffer.senderId.username}</div>
                    <div style={{ fontSize: 14, color: '#666' }}>{selectedOffer.senderId.email}</div>
                    <div style={{ fontSize: 12, color: '#999', textTransform: 'capitalize' }}>
                      Role: {selectedOffer.senderId.role || 'User'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Recipient Information */}
              <div style={{ background: '#f8fafc', padding: 20, borderRadius: 8 }}>
                <h4 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 12px 0', color: '#1e40af' }}>Recipient Information</h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <img 
                    src={selectedOffer.recipientId.avatar || '/avatars/placeholder-1.svg'} 
                    alt={selectedOffer.recipientId.fullName} 
                    style={{ width: 50, height: 50, borderRadius: '50%', objectFit: 'cover' }} 
                  />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 16 }}>{selectedOffer.recipientId.fullName}</div>
                    <div style={{ fontSize: 14, color: '#666' }}>@{selectedOffer.recipientId.username}</div>
                    <div style={{ fontSize: 14, color: '#666' }}>{selectedOffer.recipientId.email}</div>
                    <div style={{ fontSize: 12, color: '#999', textTransform: 'capitalize' }}>
                      Role: {selectedOffer.recipientId.role || 'User'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Direction Indicator */}
              <div style={{ background: '#f8fafc', padding: 20, borderRadius: 8 }}>
                <h4 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 12px 0', color: '#1e40af' }}>Offer Flow</h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <img 
                      src={selectedOffer.senderId.avatar || '/avatars/placeholder-1.svg'} 
                      alt={selectedOffer.senderId.fullName} 
                      style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover' }} 
                    />
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{selectedOffer.senderId.fullName}</div>
                      <div style={{ fontSize: 12, color: '#666' }}>Sender ({selectedOffer.senderId.role})</div>
                    </div>
                  </div>
                  
                  <div style={{ fontSize: 20, color: '#6b7280' }}>→</div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <img 
                      src={selectedOffer.recipientId.avatar || '/avatars/placeholder-1.svg'} 
                      alt={selectedOffer.recipientId.fullName} 
                      style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover' }} 
                    />
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{selectedOffer.recipientId.fullName}</div>
                      <div style={{ fontSize: 12, color: '#666' }}>Recipient ({selectedOffer.recipientId.role})</div>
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