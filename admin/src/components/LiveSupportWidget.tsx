"use client";

import { useState } from 'react';
import { liveSupportApi, CreateSupportMessageData } from '../services/liveSupportApi';
import { 
  FaHeadset, 
  FaTimes, 
  FaCheckCircle, 
  FaSpinner, 
  FaPaperPlane, 
  FaUser, 
  FaEnvelope, 
  FaTag, 
  FaFlag,
  FaComments,
  FaHeart,
  FaSmile,
  FaBell,
  FaRocket,
  FaMagic,
  FaCrown,
  FaStar,
  FaGem,
  FaFire,
  FaBolt,
  FaKey
} from 'react-icons/fa';

interface LiveSupportWidgetProps {
  user?: {
    id?: string;
    name: string;
    email: string;
    role: 'client' | 'creator' | 'admin' | 'brand';
  };
  onClose?: () => void;
}

export default function LiveSupportWidget({ user, onClose }: LiveSupportWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState<CreateSupportMessageData>({
    userName: user?.name || '',
    userEmail: user?.email || '',
    userRole: user?.role || 'client',
    message: '',
    category: 'general',
    priority: 'medium'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.message.trim()) return;

    setIsSubmitting(true);
    try {
      await liveSupportApi.createSupportMessage({
        ...formData,
        userId: user?.id
      });
      setIsSubmitted(true);
    } catch (error) {
      console.error('Error submitting support message:', error);
      alert('Failed to submit support message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  if (isSubmitted) {
    return (
      <div className="fixed bottom-6 right-6 w-96 bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/20 z-50 overflow-hidden">
        <div className="bg-gradient-to-r from-emerald-500 via-green-600 to-teal-600 p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-white font-bold text-xl flex items-center">
              <FaCheckCircle className="w-6 h-6 mr-3 animate-pulse" />
              Message Sent!
            </h3>
            <button
              onClick={() => {
                setIsSubmitted(false);
                setFormData(prev => ({ ...prev, message: '' }));
                setIsOpen(false);
              }}
              className="text-white hover:text-gray-200 transition-colors p-2 rounded-xl hover:bg-white/20"
            >
              <FaTimes className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div className="p-8 text-center bg-gradient-to-br from-slate-900 to-slate-800">
          <div className="w-20 h-20 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-emerald-500/25">
            <FaHeart className="w-10 h-10 text-white animate-pulse" />
          </div>
          <h4 className="text-2xl font-bold text-white mb-3">Thank you!</h4>
          <p className="text-white/80 mb-8 leading-relaxed text-lg">
            Your support message has been submitted successfully. Our AI-powered team will get back to you within 24 hours.
          </p>
          <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 mb-8">
            <p className="text-emerald-300 font-semibold mb-4 flex items-center justify-center">
              <FaMagic className="w-5 h-5 mr-2" />
              What happens next?
            </p>
            <ul className="text-white/80 space-y-2 text-left">
              <li className="flex items-center">
                <FaMagic className="w-4 h-4 mr-3 text-blue-400" />
                AI analyzes your message
              </li>
              <li className="flex items-center">
                <FaCrown className="w-4 h-4 mr-3 text-yellow-400" />
                Assigned to expert team member
              </li>
              <li className="flex items-center">
                <FaRocket className="w-4 h-4 mr-3 text-purple-400" />
                Fast response with solution
              </li>
            </ul>
          </div>
          <button
            onClick={() => {
              setIsSubmitted(false);
              setFormData(prev => ({ ...prev, message: '' }));
              setIsOpen(false);
            }}
            className="w-full px-8 py-4 bg-gradient-to-r from-emerald-500 to-green-600 text-white rounded-2xl hover:shadow-lg transition-all duration-300 hover:scale-105 font-semibold text-lg"
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsOpen(true)}
          className="group relative w-20 h-20 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white rounded-full shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-110 flex items-center justify-center overflow-hidden"
          title="Live Support"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <FaHeadset className="w-8 h-8 group-hover:scale-110 transition-transform duration-300 relative z-10" />
          
          {/* Animated rings */}
          <div className="absolute inset-0 rounded-full border-2 border-white/30 animate-ping"></div>
          <div className="absolute inset-0 rounded-full border-2 border-white/20 animate-ping delay-300"></div>
          
          {/* Notification badge */}
          <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-red-500 to-pink-600 rounded-full flex items-center justify-center shadow-lg">
            <FaBell className="w-4 h-4 text-white animate-bounce" />
          </div>
          
          {/* Sparkle effects */}
          <div className="absolute top-2 left-2 w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
          <div className="absolute bottom-3 right-3 w-1 h-1 bg-blue-400 rounded-full animate-pulse delay-500"></div>
        </button>
        
        {/* Tooltip */}
        <div className="absolute bottom-24 right-0 bg-slate-900/90 backdrop-blur-md text-white px-4 py-2 rounded-xl text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-white/20">
          <div className="flex items-center gap-2">
            <FaMagic className="w-4 h-4 text-yellow-400" />
            <span>Need help? We're here!</span>
          </div>
          <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-slate-900/90"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/20 z-50 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 p-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 opacity-0 hover:opacity-100 transition-opacity duration-500"></div>
        <div className="relative z-10">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-white font-bold text-xl flex items-center">
              <FaComments className="w-6 h-6 mr-3" />
              Live Support
            </h3>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:text-gray-200 transition-colors p-2 rounded-xl hover:bg-white/20"
            >
              <FaTimes className="w-5 h-5" />
            </button>
          </div>
          <p className="text-blue-100 text-sm flex items-center">
            <FaMagic className="w-4 h-4 mr-2 text-yellow-400" />
            AI-powered support team ready to help!
          </p>
        </div>
        
        {/* Animated background elements */}
        <div className="absolute top-2 right-2 w-4 h-4 bg-yellow-400 rounded-full animate-pulse"></div>
        <div className="absolute bottom-2 left-2 w-2 h-2 bg-blue-400 rounded-full animate-pulse delay-300"></div>
      </div>
      
      <form onSubmit={handleSubmit} className="p-6 bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-white mb-3 flex items-center">
              <FaUser className="w-5 h-5 mr-3 text-blue-400" />
              Name
            </label>
            <input
              type="text"
              name="userName"
              value={formData.userName}
              onChange={handleInputChange}
              required
              className="w-full p-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-white/60 transition-all duration-200"
              placeholder="Your full name"
            />
          </div>
          
          <div>
            <label className="block text-sm font-bold text-white mb-3 flex items-center">
              <FaEnvelope className="w-5 h-5 mr-3 text-green-400" />
              Email
            </label>
            <input
              type="email"
              name="userEmail"
              value={formData.userEmail}
              onChange={handleInputChange}
              required
              className="w-full p-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-white/60 transition-all duration-200"
              placeholder="your.email@example.com"
            />
          </div>
          
          <div>
            <label className="block text-sm font-bold text-white mb-3 flex items-center">
              <FaCrown className="w-5 h-5 mr-3 text-purple-400" />
              Role
            </label>
            <select
              name="userRole"
              value={formData.userRole}
              onChange={handleInputChange}
              className="w-full p-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white transition-all duration-200"
            >
              <option value="client" className="bg-slate-800 text-white">Client</option>
              <option value="creator" className="bg-slate-800 text-white">Creator</option>
              <option value="brand" className="bg-slate-800 text-white">Brand</option>
              <option value="admin" className="bg-slate-800 text-white">Admin</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-bold text-white mb-3 flex items-center">
              <FaTag className="w-5 h-5 mr-3 text-orange-400" />
              Category
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className="w-full p-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white transition-all duration-200"
            >
              <option value="general" className="bg-slate-800 text-white">General</option>
              <option value="technical" className="bg-slate-800 text-white">Technical</option>
              <option value="billing" className="bg-slate-800 text-white">Billing</option>
              <option value="account" className="bg-slate-800 text-white">Account</option>
              <option value="feature_request" className="bg-slate-800 text-white">Feature Request</option>
              <option value="bug_report" className="bg-slate-800 text-white">Bug Report</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-bold text-white mb-3 flex items-center">
              <FaFlag className="w-5 h-5 mr-3 text-red-400" />
              Priority
            </label>
            <select
              name="priority"
              value={formData.priority}
              onChange={handleInputChange}
              className="w-full p-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white transition-all duration-200"
            >
              <option value="low" className="bg-slate-800 text-white">Low</option>
              <option value="medium" className="bg-slate-800 text-white">Medium</option>
              <option value="high" className="bg-slate-800 text-white">High</option>
              <option value="urgent" className="bg-slate-800 text-white">Urgent</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-bold text-white mb-3 flex items-center">
              <FaComments className="w-5 h-5 mr-3 text-indigo-400" />
              Message
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              required
              rows={4}
              placeholder="Describe your issue or question in detail..."
              className="w-full p-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-white/60 transition-all duration-200 resize-none"
            />
            <p className="text-white/60 text-xs mt-2 flex items-center">
              <FaKey className="w-3 h-3 mr-1" />
              Minimum 10 characters required
            </p>
          </div>
        </div>
        
        <div className="flex gap-4 mt-8">
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="flex-1 px-6 py-4 border border-white/20 text-white rounded-2xl hover:bg-white/10 transition-all duration-200 font-semibold backdrop-blur-md"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting || !formData.message.trim()}
            className="flex-1 px-6 py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white rounded-2xl hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:scale-105 font-semibold flex items-center justify-center"
          >
            {isSubmitting ? (
              <>
                <FaSpinner className="w-5 h-5 mr-3 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <FaRocket className="w-5 h-5 mr-3" />
                Send Message
              </>
            )}
          </button>
        </div>
        
        <div className="mt-6 p-4 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10">
            <p className="text-white/80 text-sm flex items-center">
              <FaSmile className="w-4 h-4 mr-2 text-yellow-400" />
              <span className="font-semibold">Quick Response:</span> We typically respond within 24 hours
            </p>
            <div className="flex items-center mt-2 text-white/60 text-xs">
              <FaBolt className="w-3 h-3 mr-1" />
              <span>AI-powered support for faster resolution</span>
            </div>
        </div>
      </form>
    </div>
  );
}