"use client";

import { useState } from 'react';
import LiveSupportWidget from '../../components/LiveSupportWidget';
import { 
  FaHeadset, 
  FaRocket, 
  FaClock, 
  FaUsers, 
  FaChartLine,
  FaHeart,
  FaStar,
  FaCheckCircle,
  FaArrowRight,
  FaMagic,
  FaCrown,
  FaGem,
  FaFire,
  FaBolt,
  FaBrain,
  FaEye,
  FaKey,
  FaZap,
  FaGlobe,
  FaInfinity
} from 'react-icons/fa';

export default function SupportDemoPage() {
  const [user, setUser] = useState({
    id: 'demo-user-123',
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'creator' as const
  });

  const features = [
    {
      icon: FaBolt,
      title: 'Lightning Fast',
      description: 'AI-powered instant responses with real-time processing',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: FaKey,
      title: 'Ultra Secure',
      description: 'Military-grade encryption with zero-knowledge privacy',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: FaBrain,
      title: 'AI-Powered',
      description: 'Advanced machine learning for intelligent support',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: FaGlobe,
      title: '24/7 Global',
      description: 'Round-the-clock support across all time zones',
      color: 'from-orange-500 to-red-500'
    }
  ];

  const stats = [
    { number: '99.9%', label: 'Uptime', icon: FaZap },
    { number: '< 2s', label: 'Response Time', icon: FaBolt },
    { number: '24/7', label: 'Availability', icon: FaClock },
    { number: '∞', label: 'Scalability', icon: FaInfinity }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-2000"></div>
        
        {/* Floating particles */}
        <div className="absolute top-20 left-20 w-2 h-2 bg-yellow-400 rounded-full animate-ping"></div>
        <div className="absolute top-40 right-32 w-1 h-1 bg-blue-400 rounded-full animate-ping delay-500"></div>
        <div className="absolute bottom-32 left-40 w-3 h-3 bg-purple-400 rounded-full animate-ping delay-1000"></div>
        <div className="absolute bottom-20 right-20 w-2 h-2 bg-pink-400 rounded-full animate-ping delay-1500"></div>
      </div>

      <div className="relative z-10">
        {/* Hero Section */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-pink-600/10"></div>
          <div className="relative px-6 py-20">
            <div className="max-w-6xl mx-auto text-center">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-full mb-8 shadow-2xl shadow-purple-500/25">
                <FaHeadset className="w-12 h-12 text-white" />
              </div>
              
              <h1 className="text-6xl font-black bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent mb-6 tracking-tight">
                Live Support Demo
              </h1>
              
              <p className="text-xl text-white/80 mb-12 leading-relaxed max-w-3xl mx-auto">
                Experience the future of customer support with our AI-powered live support system. 
                Click the support button to see the magic happen.
              </p>
              
              <div className="flex justify-center gap-6 mb-16 flex-wrap">
                <div className="px-6 py-3 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
                  <span className="text-white font-medium flex items-center">
                    <FaMagic className="w-4 h-4 mr-2 text-yellow-400" />
                    AI-Powered
                  </span>
                </div>
                <div className="px-6 py-3 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
                  <span className="text-white font-medium flex items-center">
                    <FaBolt className="w-4 h-4 mr-2 text-blue-400" />
                    Lightning Fast
                  </span>
                </div>
                <div className="px-6 py-3 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
                  <span className="text-white font-medium flex items-center">
                    <FaKey className="w-4 h-4 mr-2 text-green-400" />
                    Ultra Secure
                  </span>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mx-auto mb-4 border border-white/20">
                      <stat.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-3xl font-black text-white mb-2">{stat.number}</div>
                    <div className="text-white/60 text-sm font-medium">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="px-6 py-20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-4xl font-black text-white mb-6">Why Choose Our Support?</h2>
              <p className="text-xl text-white/70 max-w-2xl mx-auto">
                Experience the difference with our cutting-edge AI-powered support system
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
              {features.map((feature, index) => (
                <div key={index} className="group relative p-8 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 hover:bg-white/10 transition-all duration-500 hover:scale-105 overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                  <div className="relative z-10">
                    <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}>
                      <feature.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
                    <p className="text-white/70 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* User Info & Demo Section */}
        <div className="px-6 py-20">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* User Info Card */}
              <div className="bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 p-10 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-50"></div>
                <div className="relative z-10">
                  <h3 className="text-3xl font-bold text-white mb-8 flex items-center">
                    <FaUser className="w-8 h-8 mr-4 text-blue-400" />
                    Current User Info
                  </h3>
                  <div className="space-y-6">
                    <div className="flex items-center p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mr-4">
                        <FaUser className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <span className="text-white/60 text-sm font-medium">Name</span>
                        <p className="text-white font-semibold text-lg">{user.name}</p>
                      </div>
                    </div>
                    <div className="flex items-center p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
                      <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mr-4">
                        <FaEnvelope className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <span className="text-white/60 text-sm font-medium">Email</span>
                        <p className="text-white font-semibold text-lg">{user.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center mr-4">
                        <FaCrown className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <span className="text-white/60 text-sm font-medium">Role</span>
                        <p className="text-white font-semibold text-lg capitalize">{user.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Features List */}
              <div className="bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 p-10 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 opacity-50"></div>
                <div className="relative z-10">
                  <h3 className="text-3xl font-bold text-white mb-8 flex items-center">
                    <FaStar className="w-8 h-8 mr-4 text-yellow-400" />
                    Live Support Features
                  </h3>
                  <div className="space-y-4">
                    {[
                      'AI-powered instant responses',
                      'Real-time message processing',
                      'Advanced priority management',
                      'Smart category classification',
                      'Admin dashboard with analytics',
                      'Status tracking and updates',
                      'User authentication integration',
                      'Modern glassmorphism design',
                      'Mobile-responsive interface',
                      'Secure data encryption',
                      '24/7 availability',
                      'Scalable infrastructure'
                    ].map((feature, index) => (
                      <div key={index} className="flex items-center p-3 bg-white/5 backdrop-blur-md rounded-xl border border-white/10">
                        <FaCheckCircle className="w-5 h-5 text-green-400 mr-4 flex-shrink-0" />
                        <span className="text-white/90 font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="px-6 py-20">
          <div className="max-w-5xl mx-auto text-center">
            <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl p-16 text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 opacity-0 hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mx-auto mb-8">
                  <FaRocket className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-4xl font-black mb-6">Ready to Experience the Future?</h2>
                <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
                  Click the support button in the bottom right corner to send your first AI-powered message!
                </p>
                <div className="flex justify-center items-center text-blue-100">
                  <span className="mr-4 text-lg">Look for this button</span>
                  <FaArrowRight className="w-6 h-6 mr-4" />
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border-2 border-white/30">
                    <FaHeadset className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
              
              {/* Animated elements */}
              <div className="absolute top-4 right-4 w-4 h-4 bg-yellow-400 rounded-full animate-pulse"></div>
              <div className="absolute bottom-4 left-4 w-2 h-2 bg-blue-400 rounded-full animate-pulse delay-500"></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Live Support Widget */}
      <LiveSupportWidget user={user} />
    </div>
  );
}