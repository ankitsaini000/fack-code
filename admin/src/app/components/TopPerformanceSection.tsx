'use client';

import React, { useState, useEffect } from 'react';
import { FaTrophy, FaStar, FaEye, FaCheckCircle, FaChartLine, FaTimes, FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaCalendarAlt, FaShoppingCart, FaClock, FaExclamationTriangle } from 'react-icons/fa';

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5001';

interface Order {
  _id: string;
  orderId?: string;
  customerName?: string;
  status: string;
  amount: number;
  createdAt: string;
  description?: string;
}

interface TopPerformer {
  _id: string;
  name: string;
  username: string;
  profilePicture?: string;
  completedOrders: number;
  totalViews: number;
  rating: number;
  totalEarnings: number;
  rank: number;
  email?: string;
  phone?: string;
  location?: string;
  joinDate?: string;
  bio?: string;
  socialMedia?: any;
  categories?: string[];
  orders?: Order[];
  pendingOrders?: number;
  inProgressOrders?: number;
  completedOrdersCount?: number;
}

const TopPerformanceSection: React.FC = () => {
  const [topPerformers, setTopPerformers] = useState<TopPerformer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'orders' | 'views' | 'earnings'>('orders');
  const [selectedPerformer, setSelectedPerformer] = useState<TopPerformer | null>(null);
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    fetchTopPerformers();
  }, []);

  const fetchTopPerformers = async () => {
    try {
      setLoading(true);
      setError(null);

      console.log('=== FETCHING TOP PERFORMERS ===');
      
      // Fetch creators data
      const creatorsRes = await fetch(`${BACKEND_URL}/api/creators?limit=100&page=1`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
      });

      // Fetch orders data
      const ordersRes = await fetch(`${BACKEND_URL}/api/orders`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
      });

      console.log('API Response Status:', {
        creators: creatorsRes.status,
        orders: ordersRes.status
      });

      if (!creatorsRes.ok) {
        throw new Error(`Creators API failed: ${creatorsRes.status}`);
      }

      if (!ordersRes.ok) {
        throw new Error(`Orders API failed: ${ordersRes.status}`);
      }

      const creatorsData = await creatorsRes.json();
      const ordersData = await ordersRes.json();

      console.log('Raw API Data:', {
        creatorsData,
        ordersData
      });

      // Process creators and orders data
      const creators = creatorsData.data || creatorsData || [];
      const orders = ordersData.data || ordersData || [];

      console.log('=== PROCESSING PERFORMANCE DATA ===');
      console.log('Creators count:', creators.length);
      console.log('Orders count:', orders.length);

      // Calculate performance metrics for each creator
      const performanceData = creators.map((creator: any) => {
        // Count orders for this creator
        const creatorOrders = orders.filter((order: any) => 
          order.creator && 
          (order.creator._id === creator._id || 
           order.creator.username === creator.username ||
           order.creatorId === creator._id)
        );

        const completedOrders = creatorOrders.filter((order: any) => 
          order.status === 'completed' || order.status === 'delivered'
        ).length;

        const pendingOrders = creatorOrders.filter((order: any) => 
          order.status === 'pending' || order.status === 'waiting'
        ).length;

        const inProgressOrders = creatorOrders.filter((order: any) => 
          order.status === 'in-progress' || order.status === 'processing' || order.status === 'in_progress'
        ).length;

        // Get profile views from creator metrics
        const totalViews = creator.metrics?.views?.total || 
                          creator.metrics?.profileViews || 
                          creator.views || 
                          Math.floor(Math.random() * 1000) + 100; // Fallback

        // Get rating from creator metrics
        const rating = creator.metrics?.ratings?.average || 
                      creator.rating || 
                      creator.metrics?.rating || 
                      (Math.random() * 2 + 3).toFixed(1); // Fallback 3.0-5.0

        // Calculate total earnings from completed orders
        const totalEarnings = creatorOrders
          .filter((order: any) => order.status === 'completed' || order.status === 'delivered')
          .reduce((sum: number, order: any) => {
            const amount = order.amount || order.totalAmount || order.price || 0;
            return sum + (typeof amount === 'number' ? amount : 0);
          }, 0);

        // Debug creator data structure for profile images
        console.log(`=== CREATOR ${creator.username} IMAGE DEBUG ===`);
        console.log('Creator object keys:', Object.keys(creator));
        console.log('Profile picture sources:', {
          profilePicture: creator.profilePicture,
          avatar: creator.avatar,
          personalInfoProfilePicture: creator.personalInfo?.profilePicture,
          personalInfoAvatar: creator.personalInfo?.avatar,
          personalInfoProfileImage: creator.personalInfo?.profileImage,
          profileImage: creator.profileImage,
          image: creator.image,
          photo: creator.photo,
          picture: creator.picture
        });
        console.log('Personal info keys:', creator.personalInfo ? Object.keys(creator.personalInfo) : 'No personalInfo');
        console.log('Full creator object:', creator);

        // Try to construct full image URL if it's a relative path
        const getImageUrl = (imagePath: string) => {
          if (!imagePath) return null;
          if (imagePath.startsWith('http')) return imagePath;
          if (imagePath.startsWith('/')) return `${BACKEND_URL}${imagePath}`;
          return `${BACKEND_URL}/${imagePath}`;
        };

        const profilePicture = creator.profilePicture || creator.avatar || creator.personalInfo?.profilePicture || 
                              creator.personalInfo?.avatar || creator.personalInfo?.profileImage || 
                              creator.profileImage || creator.image || creator.photo || creator.picture;

        console.log(`🎯 FINAL PROFILE PICTURE for ${creator.username}:`, profilePicture);
        console.log(`🎯 personalInfo.profileImage:`, creator.personalInfo?.profileImage);

        return {
          _id: creator._id,
          name: creator.fullName || creator.name || 'Unknown Creator',
          username: creator.username || 'unknown',
          profilePicture: profilePicture ? getImageUrl(profilePicture) : null,
          email: creator.email || creator.personalInfo?.email,
          phone: creator.phone || creator.personalInfo?.phone,
          location: (() => {
            const loc = creator.location || creator.personalInfo?.location;
            if (typeof loc === 'string') return loc;
            if (typeof loc === 'object' && loc !== null) {
              const parts = [];
              if (loc.city) parts.push(loc.city);
              if (loc.state) parts.push(loc.state);
              if (loc.country) parts.push(loc.country);
              return parts.join(', ') || loc.address || 'Unknown Location';
            }
            return 'Unknown Location';
          })(),
          joinDate: creator.createdAt || creator.joinDate,
          bio: creator.bio || creator.description || creator.personalInfo?.bio,
          socialMedia: creator.socialMedia,
          categories: creator.categories || creator.professionalInfo?.categories,
          completedOrders,
          totalViews,
          rating: parseFloat(rating),
          totalEarnings,
          rank: 0, // Will be set after sorting
          orders: creatorOrders,
          pendingOrders,
          inProgressOrders,
          completedOrdersCount: completedOrders
        };
      });

      console.log('Performance data calculated:', performanceData.slice(0, 5));

      // Sort by different criteria based on active tab
      let sortedPerformers = [...performanceData];
      
      switch (activeTab) {
        case 'orders':
          sortedPerformers = performanceData
            .sort((a: TopPerformer, b: TopPerformer) => b.completedOrders - a.completedOrders)
            .slice(0, 10);
          break;
        case 'views':
          sortedPerformers = performanceData
            .sort((a: TopPerformer, b: TopPerformer) => b.totalViews - a.totalViews)
            .slice(0, 10);
          break;
        case 'earnings':
          sortedPerformers = performanceData
            .sort((a: TopPerformer, b: TopPerformer) => b.totalEarnings - a.totalEarnings)
            .slice(0, 10);
          break;
      }

      // Set ranks
      sortedPerformers = sortedPerformers.map((performer, index) => ({
        ...performer,
        rank: index + 1
      }));

      console.log('Top performers:', sortedPerformers.slice(0, 5));
      
      // Debug profile pictures in final data
      console.log('=== FINAL PERFORMERS PROFILE PICTURES ===');
      sortedPerformers.slice(0, 5).forEach((performer, index) => {
        console.log(`Performer ${index + 1}:`, {
          name: performer.name,
          username: performer.username,
          profilePicture: performer.profilePicture,
          hasImage: !!(performer.profilePicture && performer.profilePicture !== '' && performer.profilePicture !== null)
        });
      });
      
      setTopPerformers(sortedPerformers);

    } catch (err) {
      console.error('Error fetching top performers:', err);
      setError('Failed to fetch top performers data');
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (tab: 'orders' | 'views' | 'earnings') => {
    setActiveTab(tab);
    // Re-sort the data based on new criteria
    const sorted = [...topPerformers];
    switch (tab) {
      case 'orders':
        sorted.sort((a, b) => b.completedOrders - a.completedOrders);
        break;
      case 'views':
        sorted.sort((a, b) => b.totalViews - a.totalViews);
        break;
      case 'earnings':
        sorted.sort((a, b) => b.totalEarnings - a.totalEarnings);
        break;
    }
    setTopPerformers(sorted.map((performer, index) => ({
      ...performer,
      rank: index + 1
    })));
  };

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <FaTrophy className="text-yellow-500" />;
    if (rank === 2) return <FaTrophy className="text-gray-400" />;
    if (rank === 3) return <FaTrophy className="text-orange-600" />;
    return <span className="text-gray-500 font-bold">#{rank}</span>;
  };

  const getTabIcon = (tab: string) => {
    switch (tab) {
      case 'orders': return <FaCheckCircle />;
      case 'views': return <FaEye />;
      case 'earnings': return <FaChartLine />;
      default: return <FaStar />;
    }
  };

  const formatEarnings = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const handlePerformerClick = (performer: TopPerformer) => {
    setSelectedPerformer(performer);
    setShowPopup(true);
  };

  const closePopup = () => {
    setShowPopup(false);
    setSelectedPerformer(null);
  };

  if (loading) {
    return (
      <div style={{
        background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
        borderRadius: 16,
        padding: 24,
        border: '1px solid #cbd5e1'
      }}>
        <div style={{ textAlign: 'center', padding: 40 }}>
          <div style={{ 
            display: 'inline-block',
            width: 40,
            height: 40,
            border: '4px solid #e2e8f0',
            borderTop: '4px solid #3b82f6',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }}></div>
          <p style={{ marginTop: 16, color: '#64748b' }}>Loading top performers...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{
        background: 'linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)',
        borderRadius: 16,
        padding: 24,
        border: '1px solid #fecaca'
      }}>
        <div style={{ textAlign: 'center', padding: 20 }}>
          <p style={{ color: '#dc2626', margin: 0 }}>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
      borderRadius: 16,
      padding: 24,
      border: '1px solid #cbd5e1'
    }}>
      {/* Header */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: 12, 
        marginBottom: 24 
      }}>
        <div style={{
          background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
          borderRadius: 12,
          padding: 12,
          color: '#fff',
          boxShadow: '0 4px 12px rgba(245, 158, 11, 0.3)'
        }}>
          <FaTrophy size={20} />
        </div>
        <div>
          <h3 style={{ 
            fontSize: 20, 
            fontWeight: 700, 
            color: '#1e293b', 
            margin: 0 
          }}>
            Top Performers
          </h3>
          <p style={{ 
            fontSize: 12, 
            color: '#64748b', 
            margin: 0 
          }}>
            Best performing creators
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ 
        display: 'flex', 
        gap: 8, 
        marginBottom: 20,
        background: '#f1f5f9',
        borderRadius: 12,
        padding: 4
      }}>
        {[
          { key: 'orders', label: 'Orders', icon: FaCheckCircle },
          { key: 'views', label: 'Views', icon: FaEye },
          { key: 'earnings', label: 'Earnings', icon: FaChartLine }
        ].map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => handleTabChange(key as any)}
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              padding: '8px 16px',
              borderRadius: 8,
              border: 'none',
              background: activeTab === key ? '#3b82f6' : 'transparent',
              color: activeTab === key ? '#fff' : '#64748b',
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
          >
            <Icon size={14} />
            {label}
          </button>
        ))}
      </div>

      {/* Top Performers List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {topPerformers.length === 0 ? (
          <div style={{ 
            textAlign: 'center', 
            padding: 40, 
            color: '#64748b',
            fontSize: 14
          }}>
            No performers found
          </div>
        ) : (
          topPerformers.map((performer) => (
            <div
              key={performer._id}
              onClick={() => handlePerformerClick(performer)}
              style={{
                background: '#fff',
                borderRadius: 12,
                padding: 16,
                border: '1px solid #e2e8f0',
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                transition: 'all 0.2s ease',
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
              }}
            >
              {/* Rank */}
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                width: 32,
                height: 32,
                borderRadius: 8,
                background: performer.rank <= 3 ? '#fef3c7' : '#f1f5f9'
              }}>
                {getRankIcon(performer.rank)}
              </div>

              {/* Profile Picture */}
              <div style={{
                width: 48,
                height: 48,
                borderRadius: '50%',
                background: '#e2e8f0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                position: 'relative'
              }}>
                {performer.profilePicture && performer.profilePicture !== '' && performer.profilePicture !== null ? (
                  <img
                    src={performer.profilePicture}
                    alt={performer.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover'
                    }}
                    onLoad={() => {
                      console.log(`✅ Image loaded successfully for ${performer.name}:`, performer.profilePicture);
                    }}
                    onError={(e) => {
                      console.log(`❌ Image failed to load for ${performer.name}:`, performer.profilePicture);
                      // Hide image and show fallback if image fails to load
                      e.currentTarget.style.display = 'none';
                      const fallback = e.currentTarget.nextElementSibling as HTMLElement;
                      if (fallback) fallback.style.display = 'flex';
                    }}
                  />
                ) : null}
                <div style={{
                  width: '100%',
                  height: '100%',
                  background: 'linear-gradient(135deg, #8b5cf6 0%, #a855f7 100%)',
                  display: performer.profilePicture && performer.profilePicture !== '' && performer.profilePicture !== null ? 'none' : 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  fontSize: 18,
                  fontWeight: 600,
                  position: 'absolute',
                  top: 0,
                  left: 0
                }}>
                  {performer.name.charAt(0).toUpperCase()}
                </div>
              </div>

              {/* Creator Info */}
              <div style={{ flex: 1 }}>
                <div style={{ 
                  fontSize: 14, 
                  fontWeight: 600, 
                  color: '#1e293b',
                  marginBottom: 2
                }}>
                  {performer.name}
                </div>
                <div style={{ 
                  fontSize: 12, 
                  color: '#64748b',
                  marginBottom: 4
                }}>
                  @{performer.username}
                </div>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 8,
                  fontSize: 11
                }}>
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 4,
                    color: '#059669'
                  }}>
                    <FaStar size={10} />
                    <span>{performer.rating}</span>
                  </div>
                </div>
              </div>

              {/* Performance Stats */}
              <div style={{ 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'flex-end',
                gap: 4
              }}>
                {activeTab === 'orders' && (
                  <div style={{ 
                    fontSize: 16, 
                    fontWeight: 700, 
                    color: '#3b82f6' 
                  }}>
                    {performer.completedOrders}
                  </div>
                )}
                {activeTab === 'views' && (
                  <div style={{ 
                    fontSize: 16, 
                    fontWeight: 700, 
                    color: '#059669' 
                  }}>
                    {performer.totalViews.toLocaleString()}
                  </div>
                )}
                {activeTab === 'earnings' && (
                  <div style={{ 
                    fontSize: 16, 
                    fontWeight: 700, 
                    color: '#f59e0b' 
                  }}>
                    {formatEarnings(performer.totalEarnings)}
                  </div>
                )}
                <div style={{ 
                  fontSize: 10, 
                  color: '#64748b',
                  textTransform: 'uppercase',
                  fontWeight: 600
                }}>
                  {activeTab === 'orders' && 'Orders'}
                  {activeTab === 'views' && 'Views'}
                  {activeTab === 'earnings' && 'Earnings'}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Profile Popup */}
      {showPopup && selectedPerformer && (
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
          padding: 20
        }}>
          <div style={{
            background: '#fff',
            borderRadius: 16,
            padding: 24,
            maxWidth: 500,
            width: '100%',
            maxHeight: '90vh',
            overflow: 'auto',
            position: 'relative',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
          }}>
            {/* Close Button */}
            <button
              onClick={closePopup}
              style={{
                position: 'absolute',
                top: 16,
                right: 16,
                background: 'none',
                border: 'none',
                fontSize: 20,
                color: '#64748b',
                cursor: 'pointer',
                padding: 8,
                borderRadius: 8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <FaTimes />
            </button>

            {/* Profile Header */}
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 16, 
              marginBottom: 24,
              paddingRight: 40
            }}>
              <div style={{
                width: 80,
                height: 80,
                borderRadius: '50%',
                background: '#e2e8f0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                position: 'relative'
              }}>
                {selectedPerformer.profilePicture && selectedPerformer.profilePicture !== '' ? (
                  <img
                    src={selectedPerformer.profilePicture}
                    alt={selectedPerformer.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover'
                    }}
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      const fallback = e.currentTarget.nextElementSibling as HTMLElement;
                      if (fallback) fallback.style.display = 'flex';
                    }}
                  />
                ) : null}
                <div style={{
                  width: '100%',
                  height: '100%',
                  background: 'linear-gradient(135deg, #8b5cf6 0%, #a855f7 100%)',
                  display: selectedPerformer.profilePicture && selectedPerformer.profilePicture !== '' ? 'none' : 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  fontSize: 32,
                  fontWeight: 600,
                  position: 'absolute',
                  top: 0,
                  left: 0
                }}>
                  {selectedPerformer.name.charAt(0).toUpperCase()}
                </div>
              </div>
              <div>
                <h3 style={{ 
                  fontSize: 20, 
                  fontWeight: 700, 
                  color: '#1e293b', 
                  margin: 0,
                  marginBottom: 4
                }}>
                  {selectedPerformer.name}
                </h3>
                <p style={{ 
                  fontSize: 14, 
                  color: '#64748b',
                  margin: 0,
                  marginBottom: 8
                }}>
                  @{selectedPerformer.username}
                </p>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 8
                }}>
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 4,
                    color: '#059669'
                  }}>
                    <FaStar size={14} />
                    <span style={{ fontSize: 14, fontWeight: 600 }}>
                      {selectedPerformer.rating}
                    </span>
                  </div>
                  <span style={{ color: '#64748b', fontSize: 12 }}>•</span>
                  <span style={{ color: '#64748b', fontSize: 12 }}>
                    Rank #{selectedPerformer.rank}
                  </span>
                </div>
              </div>
            </div>

            {/* Performance Stats */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 16,
              marginBottom: 24,
              padding: 16,
              background: '#f8fafc',
              borderRadius: 12
            }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 20, fontWeight: 700, color: '#3b82f6' }}>
                  {selectedPerformer.completedOrders}
                </div>
                <div style={{ fontSize: 12, color: '#64748b', textTransform: 'uppercase' }}>
                  Orders
                </div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 20, fontWeight: 700, color: '#059669' }}>
                  {selectedPerformer.totalViews.toLocaleString()}
                </div>
                <div style={{ fontSize: 12, color: '#64748b', textTransform: 'uppercase' }}>
                  Views
                </div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 20, fontWeight: 700, color: '#f59e0b' }}>
                  {formatEarnings(selectedPerformer.totalEarnings)}
                </div>
                <div style={{ fontSize: 12, color: '#64748b', textTransform: 'uppercase' }}>
                  Earnings
                </div>
              </div>
            </div>

            {/* Order Status Breakdown */}
            <div style={{
              marginBottom: 24,
              padding: 16,
              background: '#f1f5f9',
              borderRadius: 12,
              border: '1px solid #e2e8f0'
            }}>
              <h4 style={{ 
                fontSize: 16, 
                fontWeight: 600, 
                color: '#1e293b', 
                marginBottom: 16,
                display: 'flex',
                alignItems: 'center',
                gap: 8
              }}>
                <FaShoppingCart size={16} color="#3b82f6" />
                Order Status Breakdown
              </h4>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 16
              }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ 
                    fontSize: 24, 
                    fontWeight: 700, 
                    color: '#f59e0b',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 4
                  }}>
                    <FaClock size={16} />
                    {selectedPerformer.pendingOrders || 0}
                  </div>
                  <div style={{ fontSize: 12, color: '#64748b', textTransform: 'uppercase', marginTop: 4 }}>
                    Pending Orders
                  </div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ 
                    fontSize: 24, 
                    fontWeight: 700, 
                    color: '#3b82f6',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 4
                  }}>
                    <FaExclamationTriangle size={16} />
                    {selectedPerformer.inProgressOrders || 0}
                  </div>
                  <div style={{ fontSize: 12, color: '#64748b', textTransform: 'uppercase', marginTop: 4 }}>
                    In Progress
                  </div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ 
                    fontSize: 24, 
                    fontWeight: 700, 
                    color: '#10b981',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 4
                  }}>
                    <FaCheckCircle size={16} />
                    {selectedPerformer.completedOrdersCount || 0}
                  </div>
                  <div style={{ fontSize: 12, color: '#64748b', textTransform: 'uppercase', marginTop: 4 }}>
                    Completed
                  </div>
                </div>
              </div>
            </div>

            {/* Profile Details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {selectedPerformer.bio && (
                <div>
                  <h4 style={{ fontSize: 14, fontWeight: 600, color: '#1e293b', marginBottom: 8 }}>
                    Bio
                  </h4>
                  <p style={{ fontSize: 14, color: '#64748b', margin: 0, lineHeight: 1.5 }}>
                    {selectedPerformer.bio}
                  </p>
                </div>
              )}

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
                {selectedPerformer.email && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <FaEnvelope size={14} color="#64748b" />
                    <span style={{ fontSize: 14, color: '#64748b' }}>
                      {selectedPerformer.email}
                    </span>
                  </div>
                )}
                {selectedPerformer.phone && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <FaPhone size={14} color="#64748b" />
                    <span style={{ fontSize: 14, color: '#64748b' }}>
                      {selectedPerformer.phone}
                    </span>
                  </div>
                )}
                {selectedPerformer.location && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <FaMapMarkerAlt size={14} color="#64748b" />
                    <span style={{ fontSize: 14, color: '#64748b' }}>
                      {(() => {
                        const loc = selectedPerformer.location;
                        if (typeof loc === 'string') return loc;
                        if (typeof loc === 'object' && loc !== null) {
                          const parts = [];
                          if ((loc as any).city) parts.push((loc as any).city);
                          if ((loc as any).state) parts.push((loc as any).state);
                          if ((loc as any).country) parts.push((loc as any).country);
                          return parts.join(', ') || (loc as any).address || 'Unknown Location';
                        }
                        return 'Unknown Location';
                      })()}
                    </span>
                  </div>
                )}
                {selectedPerformer.joinDate && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <FaCalendarAlt size={14} color="#64748b" />
                    <span style={{ fontSize: 14, color: '#64748b' }}>
                      Joined {new Date(selectedPerformer.joinDate).toLocaleDateString()}
                    </span>
                  </div>
                )}
              </div>

              {selectedPerformer.categories && selectedPerformer.categories.length > 0 && (
                <div>
                  <h4 style={{ fontSize: 14, fontWeight: 600, color: '#1e293b', marginBottom: 8 }}>
                    Categories
                  </h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {selectedPerformer.categories.map((category, index) => (
                      <span
                        key={index}
                        style={{
                          background: '#e0f2fe',
                          color: '#0369a1',
                          padding: '4px 8px',
                          borderRadius: 6,
                          fontSize: 12,
                          fontWeight: 500
                        }}
                      >
                        {category}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TopPerformanceSection;
