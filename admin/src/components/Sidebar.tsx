"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from 'next/navigation';

const sidebarLinks = [
  { label: "Reports", icon: "📊", route: "/dashboard", active:true },
  { label: "Creator", icon: "🧑‍🎤", route: "/creator" },
  { label: "Brand", icon: "🏢", route: "/brand" },
  { label: "Blog", icon: "📝", route: "/blog" }, // Added Blog link
  { label: "Orders", icon: "🛒", route: "/orders" }, // Added Orders link
  { label: "Invoices", icon: "🧾", route: "/invoices" }, // Added Invoices link
  { label: "Messages", icon: "💬", route: "/messages" },
  { label: "Documents / verifaiction", icon: "📄", route: "/documents-verification" }, // Added Documents link
  { label: "Resources", icon: "📚", route: "/resources" }, // Added Resources link
  { label: "Case Studies", icon: "📊", route: "/case-studies" }, // Added Case Studies link
  { label: "Success Stories", icon: "🏆", route: "/success-stories" }, // Added Success Stories link
  { label: "All Promotions", icon: "🎁", route: "/all-promotions" }, // Added All Promotions link
  { label: "Quote Requests", icon: "📝", route: "/quote-requests" }, // Added Quote Requests link
  { label: "Work Submissions", icon: "📦", route: "/work-submissions" }, // Added Work Submissions link
  { label: "Suspend/Deactivate Account", icon: "⛔", route: "/suspend-account" }, // Added link
  { label: "Live Support", icon: "🎧", route: "/live-support" }, // Added Live Support link
  { label: "Support Demo", icon: "🚀", route: "/support-demo" }, // Added Support Demo link
  { label: "People", icon: "👥" },
  { label: "Activities", icon: "📝" },
  { label: "Get Started", icon: "❓", support: true },
  { label: "Settings", icon: "⚙️", support: true },
];

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export default function Sidebar({ isOpen = true, onClose }: SidebarProps) {
  const pathname = usePathname();
  const [userInfo, setUserInfo] = useState({
    name: 'Sam Wheeler',
    email: 'samwheeler@example.com',
    avatar: 'S'
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserInfo = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          // Try to get user info from localStorage as fallback
          const savedUser = localStorage.getItem('userInfo');
          if (savedUser) {
            const userData = JSON.parse(savedUser);
            setUserInfo({
              name: userData.name || 'User',
              email: userData.email || 'user@example.com',
              avatar: (userData.name || 'U').charAt(0).toUpperCase()
            });
          }
          setLoading(false);
          return;
        }

        // Try to fetch user info from the backend
        const response = await fetch('http://localhost:5001/api/users/me', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (response.ok) {
          const userData = await response.json();
          console.log('User data from backend:', userData);
          
          if (userData.success && userData.data) {
            const user = userData.data;
            const userInfo = {
              name: user.name || user.fullName || 'User',
              email: user.email || 'user@example.com',
              avatar: (user.name || user.fullName || 'U').charAt(0).toUpperCase()
            };
            
            setUserInfo(userInfo);
            
            // Save to localStorage for future use
            localStorage.setItem('userInfo', JSON.stringify(userInfo));
          }
        } else {
          console.log('Failed to fetch user info from backend, trying localStorage');
          // Try localStorage as fallback
          const savedUser = localStorage.getItem('userInfo');
          if (savedUser) {
            const userData = JSON.parse(savedUser);
            setUserInfo({
              name: userData.name || 'User',
              email: userData.email || 'user@example.com',
              avatar: (userData.name || 'U').charAt(0).toUpperCase()
            });
          }
        }
      } catch (error) {
        console.error('Error fetching user info:', error);
        console.log('Using localStorage or default user info');
        
        // Try localStorage as fallback
        const savedUser = localStorage.getItem('userInfo');
        if (savedUser) {
          const userData = JSON.parse(savedUser);
          setUserInfo({
            name: userData.name || 'User',
            email: userData.email || 'user@example.com',
            avatar: (userData.name || 'U').charAt(0).toUpperCase()
          });
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUserInfo();
  }, []);
  
  return (
    <aside className={`sidebar ${isOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
      <div className="sidebar-content">
        {/* Mobile Close Button */}
        <button 
          className="mobile-close-btn"
          onClick={onClose}
          aria-label="Close sidebar"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        {/* Logo */}
        <div className="sidebar-logo">Influencer</div>
        
        {/* Nav */}
        <nav className="sidebar-nav">
          {sidebarLinks.filter(l => !l.support).map(link => {
            const isActive = link.route && pathname.startsWith(link.route);
            return link.route ? (
              <Link href={link.route} key={link.label} className="nav-link">
                <div className={`nav-item ${isActive ? 'nav-item-active' : ''}`}>
                  <span className="nav-icon">{link.icon}</span> 
                  <span className="nav-label">{link.label}</span>
                </div>
              </Link>
            ) : (
              <div key={link.label} className="nav-item nav-item-disabled">
                <span className="nav-icon">{link.icon}</span> 
                <span className="nav-label">{link.label}</span>
              </div>
            );
          })}
        </nav>
        
        <div className="sidebar-support">
          <div className="support-title">Support</div>
          {sidebarLinks.filter(l => l.support).map(link => (
            <div key={link.label} className="support-item">
              <span className="support-icon">{link.icon}</span> 
              <span className="support-label">{link.label}</span>
            </div>
          ))}
        </div>
      </div>
      
      {/* User info */}
      <div className="sidebar-user">
        <div className="user-info" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '12px',
          background: '#f8fafc',
          borderRadius: '8px',
          border: '1px solid #e5e7eb'
        }}>
          <div className="user-avatar" style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '16px',
            fontWeight: '600',
            flexShrink: 0
          }}>
            {userInfo.avatar}
          </div>
          <div className="user-details" style={{
            flex: 1,
            minWidth: 0
          }}>
            <div className="user-name" style={{
              fontSize: '14px',
              fontWeight: '600',
              color: '#111827',
              marginBottom: '2px',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis'
            }}>
              {userInfo.name}
            </div>
            <div className="user-email" style={{
              fontSize: '11px',
              color: '#6b7280',
              fontWeight: '400',
              lineHeight: '1.3',
              wordBreak: 'break-all',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              maxWidth: '150px'
            }}>
              {userInfo.email}
            </div>
          </div>
        </div>
        <button
          onClick={() => {
            localStorage.clear();
            window.location.href = '/login';
          }}
          className="logout-btn"
          style={{
            background: '#ef4444',
            color: '#ffffff',
            border: 'none',
            borderRadius: '6px',
            padding: '8px 16px',
            fontSize: '12px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'background 0.2s',
            width: '100%',
            marginTop: '8px'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.background = '#dc2626';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.background = '#ef4444';
          }}
        >
          {loading ? 'Loading...' : 'Logout'}
        </button>
      </div>
    </aside>
  );
} 