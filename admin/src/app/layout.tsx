"use client";

import './globals.css';
import Sidebar from '../components/Sidebar';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { NotificationProvider } from '../context/NotificationContext';
import NotificationDropdown from '../components/NotificationDropdown';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const hideSidebar = pathname === '/login' || pathname === '/signup';
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (pathname !== '/login' && pathname !== '/signup') {
      if (typeof window !== 'undefined' && !localStorage.getItem('token')) {
        window.location.href = '/login';
      }
    }
  }, [pathname]);

  // Close sidebar when route changes on mobile
  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  return (
    <html lang="en">
      <body style={{ fontFamily: 'Inter, sans-serif', background: '#f7f8fa', minHeight: '100vh', margin: 0 }}>
        <NotificationProvider>
          <div className="admin-layout">
            {!hideSidebar && (
              <>
                {/* Mobile Overlay */}
                {sidebarOpen && (
                  <div 
                    className="mobile-overlay"
                    onClick={() => setSidebarOpen(false)}
                  />
                )}
                
                {/* Mobile Menu Button */}
                <button
                  className="mobile-menu-btn"
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  aria-label="Toggle sidebar"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <line x1="3" y1="12" x2="21" y2="12"></line>
                    <line x1="3" y1="18" x2="21" y2="18"></line>
                  </svg>
                </button>

                {/* Sidebar */}
                <Sidebar 
                  isOpen={sidebarOpen} 
                  onClose={() => setSidebarOpen(false)} 
                />
              </>
            )}
            
            <main className="main-content">
              {/* Notification Bell in top right */}
              {!hideSidebar && (
                <div className="notification-container">
                  <NotificationDropdown />
                </div>
              )}
              {children}
            </main>
          </div>
        </NotificationProvider>
      </body>
    </html>
  );
}