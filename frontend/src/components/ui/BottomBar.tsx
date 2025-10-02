'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import { useModal } from '../../context/ModalContext';
import { Home, Gift, MessageSquare, User, Users, Search, Bell, Handshake } from 'lucide-react';

const creatorMenu = [
  { label: 'Home', href: '/dashboard', icon: Home },
  { label: 'Available', href: '/available-promotions', icon: Handshake },
  { label: 'Messages', href: '/messages', icon: MessageSquare },
  { label: 'Notifications', href: '/notifications', icon: Bell },
  { label: 'Creator Dashboard', href: '/creator-dashboard', icon: User, center: true },
];

const brandMenu = [
  { label: 'Home', href: '/dashboard', icon: Home },
  { label: 'Find', href: '/find-creators', icon: Search },
  { label: 'Messages', href: '/messages', icon: MessageSquare },
  { label: 'Notifications', href: '/notifications', icon: Bell },
  { label: 'Brand Dashboard', href: '/brand-dashboard', icon: Users, center: true },
];

const BottomBar = () => {
  const { user, isAuthenticated } = useAuth();
  const { isBankAccountModalOpen } = useModal();
  const pathname = usePathname(); // Always call hooks at the top level
  const [isCustomQuoteModalOpen, setIsCustomQuoteModalOpen] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  
  // Check for modal states via CSS class on body
  useEffect(() => {
    const checkModalState = () => {
      const hasModalClass = document.body.classList.contains('custom-quote-modal-open') || 
                           document.body.classList.contains('quote-request-modal-open') ||
                           document.body.classList.contains('coming-soon-modal-open') ||
                           document.body.classList.contains('schedule-call-modal-open') ||
                           document.body.classList.contains('promotion-modal-open');
      
      setIsCustomQuoteModalOpen(hasModalClass);
    };
    
    // Initial check
    checkModalState();
    
    // Watch for changes to the body class
    const observer = new MutationObserver(checkModalState);
    observer.observe(document.body, { 
      attributes: true, 
      attributeFilter: ['class'] 
    });
    
    return () => observer.disconnect();
  }, []);

  // Check for mobile sidebar state via CSS class on body
  useEffect(() => {
    const checkSidebarState = () => {
      const hasSidebarClass = document.body.classList.contains('mobile-sidebar-open');
      setIsMobileSidebarOpen(hasSidebarClass);
    };
    
    // Initial check
    checkSidebarState();
    
    // Watch for changes to the body class
    const observer = new MutationObserver(checkSidebarState);
    observer.observe(document.body, { 
      attributes: true, 
      attributeFilter: ['class'] 
    });
    
    return () => observer.disconnect();
  }, []);
  
  // Early return after all hooks are called
  if (!isAuthenticated) return null;
  
  const isChatOrMessages = pathname?.startsWith('/messages') || pathname?.startsWith('/chat');
  const isCreatorSetup = pathname?.startsWith('/creator-setup');
  if (isChatOrMessages || isCreatorSetup) return null;
  
  // Hide bottom bar when custom quote modal is open on mobile
  if (isCustomQuoteModalOpen) return null;
  
  // Hide bottom bar when mobile sidebar is open
  if (isMobileSidebarOpen) return null;
  
  // Hide bottom bar when bank account modal is open on mobile
  if (isBankAccountModalOpen) return null;
  
  const role = user?.role === 'creator' ? 'creator' : 'brand';
  const menu = role === 'creator' ? creatorMenu : brandMenu;

  // Find center item
  const centerIdx = menu.findIndex((item) => item.center);
  const sideItems = menu.filter((item) => !item.center);
  const centerItem = menu[centerIdx];

  // Split side items for left/right
  const leftItems = sideItems.slice(0, 2);
  const rightItems = sideItems.slice(2);

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex justify-center md:hidden pointer-events-none bg-white bg-opacity-80 backdrop-blur-sm">
      <div className="pointer-events-auto w-full max-w-md mx-auto px-2"> {/* removed mb-3 to make it touch the bottom */}
        <div className="relative flex items-end justify-between bg-white rounded-t-2xl shadow-md px-3 py-2 min-h-[60px] border border-gray-100 border-opacity-80"> {/* increased height and changed to rounded-t-2xl */}
          {/* Left icons */}
          <div className="flex flex-1 justify-evenly">
            {leftItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link key={item.label} href={item.href} className="flex flex-col items-center">
                  <Icon className={`w-5 h-5 mb-1 transition-colors ${isActive ? 'text-[#6C47FF]' : 'text-gray-400'}`} /> {/* increased size for better visibility */}
                  <span className={`text-xs ${isActive ? 'text-[#6C47FF]' : 'text-gray-400'}`}>{item.label}</span> {/* increased text size */}
                </Link>
              );
            })}
          </div>

          {/* Center floating icon with notch */}
          <div className="absolute left-1/2 -translate-x-1/2 -top-6 z-10 flex flex-col items-center"> {/* increased top offset */}
            <Link href={centerItem.href} className="flex flex-col items-center">
              <span className="flex items-center justify-center w-12 h-12 rounded-full bg-[#6C47FF] shadow-lg ring-2 ring-white border border-gray-200"> {/* increased size for better visibility */}
                <centerItem.icon className="w-6 h-6 text-white" /> {/* increased icon size */}
              </span>
            </Link>
          </div>

          {/* Right icons */}
          <div className="flex flex-1 justify-evenly">
            {rightItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link key={item.label} href={item.href} className="flex flex-col items-center">
                  <Icon className={`w-5 h-5 mb-1 transition-colors ${isActive ? 'text-[#6C47FF]' : 'text-gray-400'}`} />
                  <span className={`text-xs ${isActive ? 'text-[#6C47FF]' : 'text-gray-400'}`}>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default BottomBar;