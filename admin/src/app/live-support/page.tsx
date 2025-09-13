"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import DashboardLayout from '../../components/DashboardLayout';
import DashboardHeader from '../../components/DashboardHeader';
import { 
  FaHeadset, 
  FaPlus, 
  FaFilter, 
  FaSearch, 
  FaClock, 
  FaExclamationTriangle,
  FaCheckCircle,
  FaTimesCircle,
  FaEye,
  FaReply,
  FaTrash,
  FaUser,
  FaEnvelope,
  FaTag,
  FaFlag,
  FaSpinner,
  FaBell,
  FaChartLine,
  FaComments,
  FaUserCheck,
  FaExclamationCircle,
  FaInfoCircle,
  FaEdit,
  FaPaperPlane,
  FaThumbsUp,
  FaThumbsDown,
  FaRocket,
  FaHeart,
  FaStar,
  FaMagic,
  FaCrown
} from 'react-icons/fa';

interface FilterState {
  status: string;
  priority: string;
  category: string;
  search: string;
}

// Mock data for demonstration
const mockStats = {
  total: 12,
  unread: 3,
  pending: 5,
  urgent: 2,
  status: [
    { _id: 'pending', count: 5 },
    { _id: 'in_progress', count: 3 },
    { _id: 'resolved', count: 4 }
  ],
  priority: [
    { _id: 'urgent', count: 2 },
    { _id: 'high', count: 3 },
    { _id: 'medium', count: 5 },
    { _id: 'low', count: 2 }
  ],
  category: [
    { _id: 'technical', count: 4 },
    { _id: 'billing', count: 2 },
    { _id: 'general', count: 6 }
  ]
};

const mockMessages = [
  {
    _id: '1',
    userName: 'John Doe',
    userEmail: 'john@example.com',
    userRole: 'creator',
    message: 'I need help with my account verification process. It seems to be stuck.',
    status: 'pending',
    priority: 'high',
    category: 'account',
    createdAt: new Date().toISOString(),
    isRead: false
  },
  {
    _id: '2',
    userName: 'Jane Smith',
    userEmail: 'jane@example.com',
    userRole: 'brand',
    message: 'How do I create a new campaign? I cannot find the option in my dashboard.',
    status: 'in_progress',
    priority: 'medium',
    category: 'technical',
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    isRead: true
  },
  {
    _id: '3',
    userName: 'Mike Johnson',
    userEmail: 'mike@example.com',
    userRole: 'creator',
    message: 'URGENT: My payment is not showing up in my account. Please help immediately!',
    status: 'pending',
    priority: 'urgent',
    category: 'billing',
    createdAt: new Date(Date.now() - 1800000).toISOString(),
    isRead: false
  }
];

export default function LiveSupportPage() {
  const router = useRouter();
  const [messages, setMessages] = useState(mockMessages);
  const [stats, setStats] = useState(mockStats);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedMessage, setSelectedMessage] = useState<any>(null);
  const [filters, setFilters] = useState<FilterState>({
    status: '',
    priority: '',
    category: '',
    search: ''
  });
  const [adminResponse, setAdminResponse] = useState('');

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
    return new Date(dateString).toLocaleString();
  };

  const getTimeAgo = (dateString: string) => {
    const now = new Date();
    const messageDate = new Date(dateString);
    const diffInMinutes = Math.floor((now.getTime() - messageDate.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  const handleOpenConversation = (messageId: string) => {
    router.push(`/live-support/conversation/${messageId}`);
  };

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-1000"></div>
          <div className="absolute top-40 left-1/2 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-2000"></div>
        </div>

        <div className="relative z-10">
          <DashboardHeader />
          
          {/* Header Section */}
          <div className="px-6 py-8">
            <div className="flex items-center justify-between mb-8">
              <div className="relative">
                <h1 className="text-5xl font-black bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent mb-4 tracking-tight">
                  Live Support Center
                </h1>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
                    <FaMagic className="w-4 h-4 text-yellow-400 animate-pulse" />
                    <span className="text-white/90 text-sm font-medium">AI-Powered Support</span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
                    <FaRocket className="w-4 h-4 text-blue-400" />
                    <span className="text-white/90 text-sm font-medium">Real-time</span>
                  </div>
                </div>
                <p className="text-white/70 mt-4 text-lg max-w-2xl">Manage and respond to customer support messages with our advanced AI-powered system</p>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={() => setLoading(!loading)}
                  className="group relative px-6 py-3 bg-white/10 backdrop-blur-md text-white rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 disabled:opacity-50"
                >
                  <div className="flex items-center gap-3">
                    <FaSpinner className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                    <span className="font-medium">Refresh</span>
                  </div>
                </button>
                <button className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white rounded-2xl shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 hover:scale-105 overflow-hidden">
                  <div className="flex items-center gap-3 relative z-10">
                    <FaPlus className="w-5 h-5" />
                    <span className="font-semibold">New Message</span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute -top-2 -right-2 w-4 h-4 bg-yellow-400 rounded-full animate-ping"></div>
                </button>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="group relative p-6 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 hover:bg-white/10 transition-all duration-300 hover:scale-105 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25">
                      <FaComments className="w-7 h-7 text-white" />
                    </div>
                    <div className="text-right">
                      <p className="text-white/60 text-sm font-medium">Total</p>
                      <p className="text-3xl font-black text-white">{stats.total}</p>
                    </div>
                  </div>
                  <div className="flex items-center text-blue-300 text-sm">
                    <FaChartLine className="w-4 h-4 mr-2" />
                    <span>All time messages</span>
                  </div>
                </div>
              </div>
              
              <div className="group relative p-6 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 hover:bg-white/10 transition-all duration-300 hover:scale-105 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg shadow-yellow-500/25">
                      <FaClock className="w-7 h-7 text-white" />
                    </div>
                    <div className="text-right">
                      <p className="text-white/60 text-sm font-medium">Pending</p>
                      <p className="text-3xl font-black text-yellow-400">{stats.pending}</p>
                    </div>
                  </div>
                  <div className="flex items-center text-yellow-300 text-sm">
                    <FaExclamationTriangle className="w-4 h-4 mr-2" />
                    <span>Needs attention</span>
                  </div>
                </div>
              </div>
              
              <div className="group relative p-6 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 hover:bg-white/10 transition-all duration-300 hover:scale-105 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg shadow-red-500/25">
                      <FaExclamationTriangle className="w-7 h-7 text-white" />
                    </div>
                    <div className="text-right">
                      <p className="text-white/60 text-sm font-medium">Urgent</p>
                      <p className="text-3xl font-black text-red-400">{stats.urgent}</p>
                    </div>
                  </div>
                  <div className="flex items-center text-red-300 text-sm">
                    <FaBell className="w-4 h-4 mr-2" />
                    <span>High priority</span>
                  </div>
                </div>
              </div>
              
              <div className="group relative p-6 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 hover:bg-white/10 transition-all duration-300 hover:scale-105 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-green-500/25">
                      <FaUserCheck className="w-7 h-7 text-white" />
                    </div>
                    <div className="text-right">
                      <p className="text-white/60 text-sm font-medium">Unread</p>
                      <p className="text-3xl font-black text-green-400">{stats.unread}</p>
                    </div>
                  </div>
                  <div className="flex items-center text-green-300 text-sm">
                    <FaEye className="w-4 h-4 mr-2" />
                    <span>New messages</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Messages List */}
              <div className="lg:col-span-2">
                <div className="bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 overflow-hidden">
                  <div className="p-8 border-b border-white/10 bg-gradient-to-r from-white/5 to-white/10">
                    <div className="flex justify-between items-center mb-8">
                      <div>
                        <h2 className="text-2xl font-bold text-white mb-2">Support Messages</h2>
                        <p className="text-white/60">Manage and respond to customer inquiries</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="px-4 py-2 bg-white/10 rounded-full border border-white/20">
                          <span className="text-white/80 text-sm font-medium">Total: {messages.length}</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Filters */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div className="relative">
                        <select
                          value={filters.status}
                          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                          className="w-full p-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-white/60"
                        >
                          <option value="" className="bg-slate-800 text-white">All Status</option>
                          <option value="pending" className="bg-slate-800 text-white">Pending</option>
                          <option value="in_progress" className="bg-slate-800 text-white">In Progress</option>
                          <option value="resolved" className="bg-slate-800 text-white">Resolved</option>
                          <option value="closed" className="bg-slate-800 text-white">Closed</option>
                        </select>
                      </div>
                      
                      <div className="relative">
                        <select
                          value={filters.priority}
                          onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
                          className="w-full p-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-white/60"
                        >
                          <option value="" className="bg-slate-800 text-white">All Priority</option>
                          <option value="urgent" className="bg-slate-800 text-white">Urgent</option>
                          <option value="high" className="bg-slate-800 text-white">High</option>
                          <option value="medium" className="bg-slate-800 text-white">Medium</option>
                          <option value="low" className="bg-slate-800 text-white">Low</option>
                        </select>
                      </div>
                      
                      <div className="relative">
                        <select
                          value={filters.category}
                          onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                          className="w-full p-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-white/60"
                        >
                          <option value="" className="bg-slate-800 text-white">All Categories</option>
                          <option value="technical" className="bg-slate-800 text-white">Technical</option>
                          <option value="billing" className="bg-slate-800 text-white">Billing</option>
                          <option value="account" className="bg-slate-800 text-white">Account</option>
                          <option value="general" className="bg-slate-800 text-white">General</option>
                          <option value="feature_request" className="bg-slate-800 text-white">Feature Request</option>
                          <option value="bug_report" className="bg-slate-800 text-white">Bug Report</option>
                        </select>
                      </div>
                      
                      <div className="relative">
                        <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60 w-5 h-5" />
                        <input
                          type="text"
                          placeholder="Search messages..."
                          value={filters.search}
                          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                          className="w-full pl-12 pr-4 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-white/60"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="divide-y divide-white/10">
                    {messages.map((message) => (
                      <div
                        key={message._id}
                        className={`group p-6 hover:bg-white/5 transition-all duration-300 ${
                          selectedMessage?._id === message._id ? 'bg-white/10 border-l-4 border-blue-500' : ''
                        } ${!message.isRead ? 'bg-gradient-to-r from-yellow-500/5 to-orange-500/5' : ''}`}
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-4">
                              <span className={`px-4 py-2 rounded-full text-xs font-bold ${getStatusColor(message.status)}`}>
                                {message.status.replace('_', ' ')}
                              </span>
                              <span className={`px-4 py-2 rounded-full text-xs font-bold ${getPriorityColor(message.priority)}`}>
                                {message.priority}
                              </span>
                              <span className="px-4 py-2 rounded-full text-xs font-bold from-slate-500 to-gray-600 text-white shadow-slate-500/25">
                                {message.category.replace('_', ' ')}
                              </span>
                              {!message.isRead && (
                                <div className="flex items-center gap-2">
                                  <span className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></span>
                                  <span className="text-blue-400 text-xs font-medium">NEW</span>
                                </div>
                              )}
                            </div>
                            
                            <h3 className="font-bold text-white mb-3 text-lg group-hover:text-blue-200 transition-colors">
                              {message.userName} 
                              <span className="ml-3 text-sm font-normal text-white/60">({message.userRole})</span>
                            </h3>
                            <p className="text-white/80 mb-4 line-clamp-2 leading-relaxed group-hover:text-white transition-colors">
                              {message.message}
                            </p>
                            <div className="flex items-center text-sm text-white/60">
                              <FaEnvelope className="w-4 h-4 mr-2" />
                              {message.userEmail}
                              <span className="mx-4">•</span>
                              <FaClock className="w-4 h-4 mr-2" />
                              {getTimeAgo(message.createdAt)}
                            </div>
                          </div>
                          
                          <div className="flex gap-2 ml-6">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedMessage(message);
                              }}
                              className="p-3 text-white/60 hover:text-blue-400 transition-all duration-200 rounded-xl hover:bg-white/10"
                              title="View Details"
                            >
                              <FaEye className="w-5 h-5" />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleOpenConversation(message._id);
                              }}
                              className="p-3 text-white/60 hover:text-green-400 transition-all duration-200 rounded-xl hover:bg-white/10"
                              title="Open Conversation"
                            >
                              <FaComments className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Message Details */}
              <div className="lg:col-span-1">
                {selectedMessage ? (
                  <div className="bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 overflow-hidden">
                    <div className="p-8 border-b border-white/10 bg-gradient-to-r from-white/5 to-white/10">
                      <div className="flex justify-between items-start mb-6">
                        <h3 className="text-2xl font-bold text-white">Message Details</h3>
                        <div className="flex gap-2">
                          <button 
                            onClick={() => handleOpenConversation(selectedMessage._id)}
                            className="p-3 text-white/60 hover:text-blue-400 transition-all duration-200 rounded-xl hover:bg-white/10" 
                            title="Start Conversation"
                          >
                            <FaComments className="w-5 h-5" />
                          </button>
                          <button className="p-3 text-white/60 hover:text-green-400 transition-all duration-200 rounded-xl hover:bg-white/10" title="Mark as Read">
                            <FaCheckCircle className="w-5 h-5" />
                          </button>
                          <button className="p-3 text-white/60 hover:text-red-400 transition-all duration-200 rounded-xl hover:bg-white/10" title="Delete Message">
                            <FaTrash className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center">
                            <FaUser className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <span className="text-white font-semibold text-lg">{selectedMessage.userName}</span>
                            <span className="ml-3 px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                              {selectedMessage.userRole}
                            </span>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center">
                            <FaEnvelope className="w-6 h-6 text-white" />
                          </div>
                          <span className="text-white/80">{selectedMessage.userEmail}</span>
                        </div>
                        
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center">
                            <FaClock className="w-6 h-6 text-white" />
                          </div>
                          <span className="text-white/80">{formatDate(selectedMessage.createdAt)}</span>
                        </div>
                        
                        <div className="flex gap-3 flex-wrap">
                          <span className={`px-4 py-2 rounded-full text-xs font-bold ${getStatusColor(selectedMessage.status)}`}>
                            {selectedMessage.status.replace('_', ' ')}
                          </span>
                          <span className={`px-4 py-2 rounded-full text-xs font-bold ${getPriorityColor(selectedMessage.priority)}`}>
                            {selectedMessage.priority}
                          </span>
                          <span className="px-4 py-2 rounded-full text-xs font-bold from-slate-500 to-gray-600 text-white shadow-slate-500/25">
                            {selectedMessage.category.replace('_', ' ')}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-8">
                      <h4 className="font-bold text-white mb-4 text-lg flex items-center">
                        <FaComments className="w-5 h-5 mr-3 text-blue-400" />
                        Message
                      </h4>
                      <div className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 mb-8">
                        <p className="text-white/90 whitespace-pre-wrap leading-relaxed">{selectedMessage.message}</p>
                      </div>
                      
                      <div className="space-y-6">
                        <div>
                          <label className="block text-sm font-bold text-white mb-4">Update Status</label>
                          <select className="w-full p-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white">
                            <option value="pending" className="bg-slate-800 text-white">Pending</option>
                            <option value="in_progress" className="bg-slate-800 text-white">In Progress</option>
                            <option value="resolved" className="bg-slate-800 text-white">Resolved</option>
                            <option value="closed" className="bg-slate-800 text-white">Closed</option>
                          </select>
                        </div>
                        
                        <div>
                          <label className="block text-sm font-bold text-white mb-4">Admin Response</label>
                          <textarea
                            value={adminResponse}
                            onChange={(e) => setAdminResponse(e.target.value)}
                            placeholder="Type your response here..."
                            rows={4}
                            className="w-full p-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-white/60 resize-none"
                          />
                          <div className="flex gap-4 mt-4">
                            <button 
                              onClick={() => handleOpenConversation(selectedMessage._id)}
                              className="flex items-center px-8 py-4 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 text-white rounded-2xl hover:shadow-lg transition-all duration-300 hover:scale-105 font-semibold"
                            >
                              <FaComments className="w-5 h-5 mr-3" />
                              Start Conversation
                            </button>
                            <button className="flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white rounded-2xl hover:shadow-lg transition-all duration-300 hover:scale-105 font-semibold">
                              <FaPaperPlane className="w-5 h-5 mr-3" />
                              Send Response
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 p-16 text-center">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-gray-500 to-gray-600 rounded-full mb-6">
                      <FaHeadset className="w-10 h-10 text-white" />
                    </div>
                    <p className="text-white/80 text-xl font-medium mb-2">Select a message to view details</p>
                    <p className="text-white/60 text-sm">Click on any message from the list to see full details and respond</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}