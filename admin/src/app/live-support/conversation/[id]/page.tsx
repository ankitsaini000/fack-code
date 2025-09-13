"use client";

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import DashboardLayout from '../../../../components/DashboardLayout';
import DashboardHeader from '../../../../components/DashboardHeader';
import { 
  FaArrowLeft, 
  FaUser, 
  FaEnvelope, 
  FaClock, 
  FaTag, 
  FaFlag, 
  FaPaperPlane, 
  FaCheckCircle,
  FaTimesCircle,
  FaExclamationTriangle,
  FaComments,
  FaHeadset,
  FaSpinner,
  FaMagic,
  FaRocket,
  FaBell,
  FaEdit,
  FaTrash,
  FaReply,
  FaThumbsUp,
  FaThumbsDown
} from 'react-icons/fa';

interface Message {
  _id: string;
  userName: string;
  userEmail: string;
  userRole: string;
  message: string;
  status: string;
  priority: string;
  category: string;
  createdAt: string;
  isRead: boolean;
}

interface ConversationMessage {
  _id: string;
  messageId: string;
  senderId: string;
  senderName: string;
  senderType: 'user' | 'admin';
  message: string;
  timestamp: string;
  isRead: boolean;
}

// Mock data for demonstration
const mockMessage: Message = {
  _id: '1',
  userName: 'John Doe',
  userEmail: 'john@example.com',
  userRole: 'creator',
  message: 'I need help with my account verification process. It seems to be stuck and I cannot proceed with my application.',
  status: 'in_progress',
  priority: 'high',
  category: 'account',
  createdAt: '2024-01-01T10:00:00Z',
  isRead: true
};

const mockConversation: ConversationMessage[] = [
  {
    _id: '1',
    messageId: '1',
    senderId: 'user1',
    senderName: 'John Doe',
    senderType: 'user',
    message: 'I need help with my account verification process. It seems to be stuck and I cannot proceed with my application.',
    timestamp: '2024-01-01T10:00:00Z',
    isRead: true
  },
  {
    _id: '2',
    messageId: '1',
    senderId: 'admin1',
    senderName: 'Sarah Johnson',
    senderType: 'admin',
    message: 'Hi John! I can see your verification is pending. Let me check your account and help you resolve this issue. Can you please provide your account ID?',
    timestamp: '2024-01-01T10:30:00Z',
    isRead: true
  },
  {
    _id: '3',
    messageId: '1',
    senderId: 'user1',
    senderName: 'John Doe',
    senderType: 'user',
    message: 'My account ID is 12345. I uploaded all the required documents but the status still shows as pending.',
    timestamp: '2024-01-01T11:00:00Z',
    isRead: true
  },
  {
    _id: '4',
    messageId: '1',
    senderId: 'admin1',
    senderName: 'Sarah Johnson',
    senderType: 'admin',
    message: 'Thank you for the information. I can see your documents are uploaded correctly. The delay is due to our manual review process. I\'ll expedite your verification and it should be completed within 24 hours. You\'ll receive an email confirmation once it\'s done.',
    timestamp: '2024-01-01T11:30:00Z',
    isRead: true
  }
];

export default function ConversationPage() {
  const params = useParams();
  const router = useRouter();
  const messageId = params.id as string;
  
  const [message, setMessage] = useState<Message>(mockMessage);
  const [conversation, setConversation] = useState<ConversationMessage[]>(mockConversation);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(message.status);
  const [priority, setPriority] = useState(message.priority);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'status-pending';
      case 'in_progress': return 'status-in_progress';
      case 'resolved': return 'status-resolved';
      case 'closed': return 'status-closed';
      default: return 'status-pending';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'priority-urgent';
      case 'high': return 'priority-high';
      case 'medium': return 'priority-medium';
      case 'low': return 'priority-low';
      default: return 'priority-medium';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toISOString().replace('T', ' ').substring(0, 19);
  };

  const getTimeAgo = (dateString: string) => {
    if (!isClient) return 'Loading...';
    
    const now = new Date();
    const messageDate = new Date(dateString);
    const diffInMinutes = Math.floor((now.getTime() - messageDate.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return;

    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const adminMessage: ConversationMessage = {
        _id: Date.now().toString(),
        messageId: messageId,
        senderId: 'admin1',
        senderName: 'Sarah Johnson',
        senderType: 'admin',
        message: newMessage,
        timestamp: new Date().toISOString(),
        isRead: true
      };

      setConversation(prev => [...prev, adminMessage]);
      setNewMessage('');
      setLoading(false);
    }, 1000);
  };

  const handleStatusChange = async (newStatus: string) => {
    setStatus(newStatus);
    // Here you would update the status via API
  };

  const handlePriorityChange = async (newPriority: string) => {
    setPriority(newPriority);
    // Here you would update the priority via API
  };

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse delay-1000"></div>
          <div className="absolute top-40 left-1/2 w-80 h-80 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse delay-2000"></div>
        </div>

        <div className="relative z-10">
          <DashboardHeader />
          
          <div className="px-6 py-8">
            {/* Header Section */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => router.back()}
                  className="p-3 text-gray-600 hover:text-blue-600 transition-all duration-200 rounded-xl hover:bg-white/50"
                >
                  <FaArrowLeft className="w-5 h-5" />
                </button>
                <div>
                  <h1 className="text-2xl font-bold text-gray-800 mb-2 tracking-tight">
                    Support Conversation
                  </h1>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-md rounded-full border border-gray-200">
                      <FaMagic className="w-4 h-4 text-blue-500 animate-pulse" />
                      <span className="text-gray-700 text-sm font-medium">AI-Powered Support</span>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-md rounded-full border border-gray-200">
                      <FaRocket className="w-4 h-4 text-purple-500" />
                      <span className="text-gray-700 text-sm font-medium">Real-time Chat</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-4">
                <button
                  onClick={() => handleStatusChange('resolved')}
                  className="group relative px-6 py-3 bg-white/80 backdrop-blur-md text-gray-700 rounded-2xl border border-gray-200 hover:bg-green-50 hover:border-green-200 transition-all duration-300 hover:scale-105"
                >
                  <div className="flex items-center gap-3">
                    <FaCheckCircle className="w-4 h-4 text-green-500" />
                    <span className="font-medium">Mark Resolved</span>
                  </div>
                </button>
                <button
                  onClick={() => handleStatusChange('closed')}
                  className="group relative px-6 py-3 bg-white/80 backdrop-blur-md text-gray-700 rounded-2xl border border-gray-200 hover:bg-red-50 hover:border-red-200 transition-all duration-300 hover:scale-105"
                >
                  <div className="flex items-center gap-3">
                    <FaTimesCircle className="w-4 h-4 text-red-500" />
                    <span className="font-medium">Close Ticket</span>
                  </div>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* User Info Sidebar */}
              <div className="lg:col-span-1">
                <div className="bg-white/95 backdrop-blur-md rounded-3xl border border-gray-200 overflow-hidden sticky top-8">
                  <div className="p-8 border-b border-gray-200 bg-gradient-to-r from-white/90 to-white/95">
                    <h3 className="text-xl font-bold text-gray-800 mb-6">User Information</h3>
                    
                    <div className="space-y-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center">
                          <FaUser className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <span className="text-gray-800 font-semibold text-base">{message.userName}</span>
                          <span className="ml-3 px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                            {message.userRole}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center">
                          <FaEnvelope className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-gray-700">{message.userEmail}</span>
                      </div>
                      
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center">
                          <FaClock className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-gray-700">{formatDate(message.createdAt)}</span>
                      </div>
                      
                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-bold text-gray-700 mb-2">Status</label>
                          <select
                            value={status}
                            onChange={(e) => handleStatusChange(e.target.value)}
                            className="w-full p-3 bg-white/80 backdrop-blur-md border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-700"
                          >
                            <option value="pending" className="bg-white text-gray-700">Pending</option>
                            <option value="in_progress" className="bg-white text-gray-700">In Progress</option>
                            <option value="resolved" className="bg-white text-gray-700">Resolved</option>
                            <option value="closed" className="bg-white text-gray-700">Closed</option>
                          </select>
                        </div>
                        
                        <div>
                          <label className="block text-xs font-bold text-gray-700 mb-2">Priority</label>
                          <select
                            value={priority}
                            onChange={(e) => handlePriorityChange(e.target.value)}
                            className="w-full p-3 bg-white/80 backdrop-blur-md border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-700"
                          >
                            <option value="urgent" className="bg-white text-gray-700">Urgent</option>
                            <option value="high" className="bg-white text-gray-700">High</option>
                            <option value="medium" className="bg-white text-gray-700">Medium</option>
                            <option value="low" className="bg-white text-gray-700">Low</option>
                          </select>
                        </div>
                        
                        <div className="flex gap-3 flex-wrap">
                          <span className={`px-4 py-2 rounded-full text-xs font-bold ${getStatusColor(status)}`}>
                            {status.replace('_', ' ')}
                          </span>
                          <span className={`px-4 py-2 rounded-full text-xs font-bold ${getPriorityColor(priority)}`}>
                            {priority}
                          </span>
                          <span className="px-4 py-2 rounded-full text-xs font-bold from-slate-500 to-gray-600 text-white shadow-slate-500/25">
                            {message.category.replace('_', ' ')}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-8">
                    <h4 className="font-bold text-gray-800 mb-4 text-base flex items-center">
                      <FaComments className="w-4 h-4 mr-3 text-blue-500" />
                      Original Message
                    </h4>
                    <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-gray-200">
                      <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">{message.message}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Conversation Area */}
              <div className="lg:col-span-3">
                <div className="bg-white/95 backdrop-blur-md rounded-3xl border border-gray-200 overflow-hidden">
                  <div className="p-8 border-b border-gray-200 bg-gradient-to-r from-white/90 to-white/95">
                    <div className="flex justify-between items-center">
                      <div>
                        <h2 className="text-xl font-bold text-gray-800 mb-2">Conversation with {message.userName}</h2>
                        <p className="text-gray-600">Support ticket #{messageId}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="px-4 py-2 bg-white/80 rounded-full border border-gray-200">
                          <span className="text-gray-700 text-sm font-medium">{conversation.length} messages</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Messages */}
                  <div className="p-6 space-y-4 max-h-96 overflow-y-auto">
                    {conversation.map((msg) => (
                      <div
                        key={msg._id}
                        className={`flex ${msg.senderType === 'admin' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-2xl p-4 rounded-2xl ${
                            msg.senderType === 'admin'
                              ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                              : 'bg-white/80 backdrop-blur-md border border-gray-200 text-gray-800'
                          }`}
                        >
                          <div className="flex items-center gap-2 mb-2">
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                              msg.senderType === 'admin' 
                                ? 'bg-white/20' 
                                : 'bg-gradient-to-br from-blue-500 to-purple-600'
                            }`}>
                              {msg.senderType === 'admin' ? (
                                <FaHeadset className="w-3 h-3 text-white" />
                              ) : (
                                <FaUser className="w-3 h-3 text-white" />
                              )}
                            </div>
                            <div>
                              <span className={`text-sm font-semibold ${
                                msg.senderType === 'admin' ? 'text-white' : 'text-gray-800'
                              }`}>
                                {msg.senderName}
                              </span>
                              <span className={`ml-2 text-xs ${
                                msg.senderType === 'admin' ? 'text-white/70' : 'text-gray-500'
                              }`}>
                                {getTimeAgo(msg.timestamp)}
                              </span>
                            </div>
                          </div>
                          <p className={`text-sm leading-relaxed ${
                            msg.senderType === 'admin' ? 'text-white' : 'text-gray-700'
                          }`}>
                            {msg.message}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Message Input */}
                  <div className="p-6 border-t border-gray-200 bg-gradient-to-r from-white/90 to-white/95">
                    <div className="flex gap-4">
                      <div className="flex-1">
                        <textarea
                          value={newMessage}
                          onChange={(e) => setNewMessage(e.target.value)}
                          placeholder="Type your response here..."
                          rows={2}
                          className="w-full p-3 bg-white/80 backdrop-blur-md border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-700 placeholder-gray-500 resize-none text-sm"
                        />
                      </div>
                      <button
                        onClick={handleSendMessage}
                        disabled={loading || !newMessage.trim()}
                        className="flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white rounded-2xl hover:shadow-lg transition-all duration-300 hover:scale-105 font-semibold disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                      >
                        {loading ? (
                          <FaSpinner className="w-4 h-4 mr-2 animate-spin" />
                        ) : (
                          <FaPaperPlane className="w-4 h-4 mr-2" />
                        )}
                        Send
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
