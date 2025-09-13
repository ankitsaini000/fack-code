"use client";

import { Menu, ChevronDown, X, Grid, TrendingUp, Users, Camera, Music, BookOpen, Heart, Home, Sparkles, Calendar, Globe } from "lucide-react";
import React, { useState, useEffect } from "react";
import { AuthModal } from "../auth/AuthModal";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "../../context/AuthContext";
import NotificationDropdown from "../NotificationDropdown";
import Link from "next/link";
import Image from "next/image";
import { Button } from "../ui/button";
import { getCategories } from "../../services/api";

// Helper function to normalize category names
function normalizeCategoryName(name: string): string {
  if (!name) return "Others";
  const n = name.toLowerCase();
  if (["tech", "technology", "technology & gadgets"].includes(n)) return "Technology & Gadgets";
  if (["food & cooking", "food & beverage"].includes(n)) return "Food & Beverage";
  if (["fitness & health", "health & fitness"].includes(n)) return "Health & Fitness";
  if (["art", "creativity", "art & creativity"].includes(n)) return "Art & Creativity";
  if (["parenting", "family", "parenting & family"].includes(n)) return "Parenting & Family";
  if (["home", "gardening", "home & gardening"].includes(n)) return "Home & Gardening";
  if (["motivation", "spirituality", "motivation & spirituality"].includes(n)) return "Motivation & Spirituality";
  if (["books", "literature", "books & literature"].includes(n)) return "Books & Literature";
  if (["events", "festivals", "events & festivals"].includes(n)) return "Events & Festivals";
  if (["environment", "social causes", "environment & social causes"].includes(n)) return "Environment & Social Causes";
  return name;
}

// Helper function to get category icon
function getCategoryIcon(categoryName: string) {
  const name = categoryName.toLowerCase();
  if (["tech", "technology", "technology & gadgets"].includes(name)) return <TrendingUp className="w-4 h-4" />;
  if (["food & cooking", "food & beverage"].includes(name)) return <Users className="w-4 h-4" />;
  if (["fitness & health", "health & fitness"].includes(name)) return <Heart className="w-4 h-4" />;
  if (["art", "creativity", "art & creativity"].includes(name)) return <Camera className="w-4 h-4" />;
  if (["parenting", "family", "parenting & family"].includes(name)) return <Users className="w-4 h-4" />;
  if (["home", "gardening", "home & gardening"].includes(name)) return <Home className="w-4 h-4" />;
  if (["motivation", "spirituality", "motivation & spirituality"].includes(name)) return <Sparkles className="w-4 h-4" />;
  if (["books", "literature", "books & literature"].includes(name)) return <BookOpen className="w-4 h-4" />;
  if (["events", "festivals", "events & festivals"].includes(name)) return <Calendar className="w-4 h-4" />;
  if (["environment", "social causes", "environment & social causes"].includes(name)) return <Globe className="w-4 h-4" />;
  return <Grid className="w-4 h-4" />;
}

// Add this type for the dropdown menu
interface UserMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onLogout: () => void;
  onSettings: () => void;
}

// Add UserMenu component
const UserMenu = ({ isOpen, onClose, onLogout, onSettings }: UserMenuProps) => {
  const router = useRouter();
  
  if (!isOpen) return null;

  const go = (path: string) => {
    router.push(path);
    onClose();
  };

  return (
    <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl py-2 border border-gray-200 z-50">
      <button onClick={() => go('/dashboard')} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Dashboard</button>
      <button onClick={() => go('/profile')} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Profile</button>
      <button onClick={() => go('/liked-creators')} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Liked Creators</button>
      <button onClick={onSettings} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Settings</button>
      <div className="my-1 h-px bg-gray-100" />
      <button onClick={onLogout} className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100">Sign out</button>
    </div>
  );
};

export const Header: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalView, setAuthModalView] = useState<"login" | "register">(
    "login"
  );
  const { user, logout } = useAuth();
  const [isBecomingCreator, setIsBecomingCreator] = useState(false);

  const isBecomingCreatorPage = pathname === "/become-creator";

  // Add these states
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const menuRef = React.useRef<HTMLDivElement>(null);

  // Categories state
  const [categories, setCategories] = useState<any[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(false);
  const [categoriesError, setCategoriesError] = useState<string | null>(null);
  const [categoriesDropdownOpen, setCategoriesDropdownOpen] = useState(false);
  const categoriesRef = React.useRef<HTMLDivElement>(null);

  // Fetch categories on mount
  useEffect(() => {
    setCategoriesLoading(true);
    getCategories()
      .then((data) => {
        setCategories(data);
        setCategoriesError(null);
      })
      .catch((err) => {
        setCategoriesError("Failed to load categories");
        setCategories([]);
      })
      .finally(() => setCategoriesLoading(false));
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (categoriesRef.current && !categoriesRef.current.contains(event.target as Node)) {
        setCategoriesDropdownOpen(false);
      }
    };
    if (categoriesDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [categoriesDropdownOpen]);

  // Add click outside handler
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setUserMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
    router.push("/");
  };

  const handleSettings = () => {
    router.push("/settings");
    setUserMenuOpen(false);
  };

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const openAuthModal = (view: "login" | "register") => {
    setAuthModalView(view);
    setIsAuthModalOpen(true);
  };

  useEffect(() => {
    const handleShowAuthModal = (e: CustomEvent) => {
      setAuthModalView(e.detail.view);
      setIsAuthModalOpen(true);
    };

    document.addEventListener(
      "show-auth-modal",
      handleShowAuthModal as EventListener
    );

    return () => {
      document.removeEventListener(
        "show-auth-modal",
        handleShowAuthModal as EventListener
      );
    };
  }, []);

  const handleBecomingCreator = () => {
    if (isBecomingCreatorPage) {
      if (!user) {
        openAuthModal("login");
      } else {
        router.push("/search");
      }
    } else {
      router.push("/become-creator");
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="text-lg sm:text-xl md:text-2xl font-bold text-gradient-primary transition-all duration-500 cursor-pointer">Logo</div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <div
            className="relative"
            ref={categoriesRef}
          >
            <button
                className="flex items-center space-x-2 text-gray-700 hover:text-purple-600 hover:bg-purple-50 px-3 py-2 rounded-lg transition-all duration-300 text-sm font-medium"
                onClick={() => setCategoriesDropdownOpen(!categoriesDropdownOpen)}
              type="button"
            >
              <span>Categories</span>
              <ChevronDown className="h-4 w-4" />
            </button>
            {categoriesDropdownOpen && (
              <div
                className="absolute left-0 mt-3 w-[500px] bg-white shadow-2xl rounded-2xl py-4 z-50 animate-fadeInUp max-h-[400px] overflow-y-auto border border-gray-100"
              >
                {/* Header */}
                <div className="px-6 pb-3 border-b border-gray-100">
                  <h3 className="text-lg font-semibold text-gray-900">Browse Categories</h3>
                  <p className="text-sm text-gray-500 mt-1">Discover amazing creators in your favorite categories</p>
                </div>
                
                {/* Categories Grid */}
                <div className="px-4 py-2">
                {categoriesLoading && (
                    <div className="flex items-center justify-center py-8">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
                      <span className="ml-3 text-gray-500">Loading categories...</span>
                    </div>
                )}
                {categoriesError && (
                    <div className="px-4 py-6 text-center">
                      <div className="text-red-500 text-sm bg-red-50 px-4 py-3 rounded-lg">{categoriesError}</div>
                    </div>
                )}
                {!categoriesLoading && !categoriesError && categories.length === 0 && (
                    <div className="px-4 py-6 text-center text-gray-500 text-sm">No categories found</div>
                )}
                  {!categoriesLoading && !categoriesError && (
                    <div className="grid grid-cols-2 gap-2">
                      {categories.map((cat: any) => (
                  <button
                    key={cat._id || cat.name}
                          className="group flex items-center space-x-3 w-full text-left px-4 py-3 rounded-xl hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 hover:border-purple-200 border border-transparent transition-all duration-200 hover:shadow-md"
                    onClick={() => {
                            // Navigate to category page
                            router.push(`/categories/${encodeURIComponent(normalizeCategoryName(cat.name))}`);
                            setCategoriesDropdownOpen(false);
                    }}
                  >
                          <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg flex items-center justify-center text-purple-600 group-hover:from-purple-200 group-hover:to-pink-200 transition-colors">
                            {getCategoryIcon(cat.name)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium text-gray-900 group-hover:text-purple-700 transition-colors truncate">
                    {cat.name}
                            </div>
                            <div className="text-xs text-gray-500 group-hover:text-purple-600 transition-colors">
                              Explore creators
                            </div>
                          </div>
                          <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                            <ChevronDown className="w-4 h-4 text-purple-500 rotate-[-90deg]" />
                          </div>
                  </button>
                ))}
                    </div>
                  )}
                </div>
                
                {/* Footer */}
                <div className="px-6 pt-3 border-t border-gray-100">
                  <div className="text-xs text-gray-400 text-center">
                    Click any category to explore creators and content
                  </div>
                </div>
              </div>
            )}
          </div>
          <Link href="contact-us" className="text-gray-700 hover:text-purple-600 hover:bg-purple-50 px-3 py-2 rounded-lg transition-all duration-300 text-sm sm:text-base">
            Contact us
          </Link>
          {!user && (
            <button
              onClick={handleBecomingCreator}
              className="text-gray-700 hover:text-purple-600 hover:bg-purple-50 px-3 py-2 rounded-lg transition-all duration-300 font-medium text-sm sm:text-base"
            >
              {isBecomingCreatorPage ? "Hire an Influencer" : "Become a Creator"}
            </button>
          )}
        </div>

        {/* Auth Buttons - Updated styling */}
        <div className="hidden md:flex items-center space-x-4">
          {user ? (
            <div className="flex items-center space-x-4" ref={menuRef}>
              <NotificationDropdown />
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 hover:bg-purple-50 p-2 rounded-lg transition-colors"
                >
                  {user.avatar ? (
                    <img
                      src={user.avatar}
                      alt={user.fullName || user.email}
                      className="w-8 h-8 rounded-full"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                      <span className="text-sm font-medium text-purple-600">
                        {(user.fullName || user.email).charAt(0).toUpperCase()}
                      </span>
                    </div>
                  )}
                  <span className="text-gray-700">
                    {user.fullName || user.email.split("@")[0]}
                  </span>
                </button>
                <UserMenu
                  isOpen={userMenuOpen}
                  onClose={() => setUserMenuOpen(false)}
                  onLogout={handleLogout}
                  onSettings={handleSettings}
                />
              </div>
            </div>
          ) : (
            <>
              <button
                onClick={() => router.push('/login')}
                className="px-3 py-2 sm:px-4 text-gray-700 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-all duration-300 text-sm sm:text-base"
              >
                Sign in
              </button>
              <button
                onClick={() => router.push('/register')}
                  className="px-4 py-2 sm:px-6 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-pink-600 hover:to-purple-600 text-white rounded-lg transition-all duration-300 font-medium text-sm sm:text-base shadow-md hover:shadow-lg"
              >
                Register
              </button>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center space-x-2">
          {/* Notification icon for logged-in users */}
          {user && (
            <div className="mr-2">
              <NotificationDropdown />
            </div>
          )}
          
          {/* Mobile Menu Toggle */}
          <button
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            onClick={handleMobileMenuToggle}
            className="p-2 rounded-lg hover:bg-white/30 active:bg-white/40 transition-colors"
            type="button"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6 text-gray-700" />
            ) : (
              <Menu className="h-6 w-6 text-gray-700" />
            )}
          </button>
        </div>

      </nav>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-purple-200/50 bg-gradient-to-b from-purple-100/90 via-pink-100/90 to-purple-100/90 backdrop-blur-xl">
          <div className="container mx-auto px-4 py-4 space-y-3">
            {/* Categories dropdown for mobile */}
            <div className="relative">
              <button
                className="flex items-center justify-between w-full text-left text-gray-700 hover:text-purple-600 py-2"
                onClick={() => setCategoriesDropdownOpen(!categoriesDropdownOpen)}
              >
                <span>Categories</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${categoriesDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              {categoriesDropdownOpen && (
                <div className="mt-3 ml-4 border-l-2 border-purple-200 pl-4 bg-white rounded-xl shadow-lg border border-gray-100">
                  {/* Mobile Header - Fixed */}
                  <div className="p-4 pb-3 border-b border-gray-100 bg-white rounded-t-xl">
                    <h4 className="text-base font-semibold text-gray-900">Categories</h4>
                    <p className="text-xs text-gray-500 mt-1">Choose a category to explore</p>
                  </div>
                  
                  {/* Mobile Categories List - Scrollable */}
                  <div className="max-h-[300px] overflow-y-auto px-4 py-2">
                  {categoriesLoading && (
                      <div className="flex items-center justify-center py-8">
                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-purple-600"></div>
                        <span className="ml-2 text-gray-500 text-sm">Loading...</span>
                      </div>
                  )}
                  {categoriesError && (
                      <div className="text-red-500 text-sm bg-red-50 px-3 py-2 rounded-lg">{categoriesError}</div>
                  )}
                  {!categoriesLoading && !categoriesError && categories.length === 0 && (
                      <div className="text-gray-500 text-sm text-center py-8">No categories found</div>
                  )}
                    {!categoriesLoading && !categoriesError && (
                      <div className="space-y-2">
                        {categories.map((cat: any) => (
                    <button
                      key={cat._id || cat.name}
                            className="group flex items-center space-x-3 w-full text-left px-3 py-2.5 rounded-lg hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 transition-all duration-200"
                      onClick={() => {
                              // Navigate to category page
                              router.push(`/categories/${encodeURIComponent(normalizeCategoryName(cat.name))}`);
                        setCategoriesDropdownOpen(false);
                              setIsMobileMenuOpen(false);
                      }}
                    >
                            <div className="flex-shrink-0 w-7 h-7 bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg flex items-center justify-center text-purple-600">
                              {getCategoryIcon(cat.name)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="text-sm font-medium text-gray-700 group-hover:text-purple-700 transition-colors">
                      {cat.name}
                              </div>
                            </div>
                            <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                              <ChevronDown className="w-4 h-4 text-purple-500 rotate-[-90deg]" />
                            </div>
                    </button>
                  ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
            
            <Link href="#" className="block text-gray-700 hover:text-purple-600">Contact us</Link>
            
            {user ? (
              <>
                {/* User profile section for mobile */}
                <div className="border-t border-gray-100 pt-3 mt-3">
                  <div className="flex items-center space-x-3 mb-4 p-3 bg-gray-50 rounded-lg">
                    {user.avatar ? (
                      <img
                        src={user.avatar}
                        alt={user.fullName || user.email}
                        className="w-12 h-12 rounded-full"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
                        <span className="text-lg font-medium text-purple-600">
                          {(user.fullName || user.email).charAt(0).toUpperCase()}
                        </span>
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {user.fullName || 'User'}
                      </p>
                      <p className="text-xs text-gray-500 truncate">
                        {user.email}
                      </p>
                    </div>
                  </div>
                  
                  {/* User navigation items for mobile */}
                  <div className="space-y-2">
                    <button
                      onClick={() => {
                        router.push('/dashboard');
                        setIsMobileMenuOpen(false);
                      }}
                      className="block w-full text-left text-gray-700 hover:text-purple-600 py-2"
                    >
                      Dashboard
                    </button>
                    <button
                      onClick={() => {
                        router.push('/profile');
                        setIsMobileMenuOpen(false);
                      }}
                      className="block w-full text-left text-gray-700 hover:text-purple-600 py-2"
                    >
                      Profile
                    </button>
                    <button
                      onClick={() => {
                        router.push('/liked-creators');
                        setIsMobileMenuOpen(false);
                      }}
                      className="block w-full text-left text-gray-700 hover:text-purple-600 py-2"
                    >
                      Liked Creators
                    </button>
                    <button
                      onClick={() => {
                        router.push('/settings');
                        setIsMobileMenuOpen(false);
                      }}
                      className="block w-full text-left text-gray-700 hover:text-purple-600 py-2"
                    >
                      Settings
                    </button>
                    <div className="border-t border-gray-100 my-2"></div>
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsMobileMenuOpen(false);
                      }}
                      className="block w-full text-left text-red-600 hover:text-red-700 py-2 font-medium"
                    >
                      Sign out
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <button
                  onClick={handleBecomingCreator}
                  className="block w-full text-left text-gray-700 hover:text-purple-600"
                >
                  {isBecomingCreatorPage ? 'Hire an Influencer' : 'Become a Creator'}
                </button>
                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => router.push('/login')}
                    className="flex-1 px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:border-purple-300 hover:text-purple-600 hover:bg-purple-50"
                  >
                    Sign in
                  </button>
                  <button
                    onClick={() => router.push('/register')}
                    className="flex-1 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 hover:from-pink-600 hover:to-purple-600 text-white shadow-md"
                  >
                    Register
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        initialView={authModalView}
        onLogin={user ? undefined : async (identifier: string, password: string) => {
          // Close modal and redirect to login page
          setIsAuthModalOpen(false);
          router.push('/login');
        }}
        onSignup={user ? undefined : async (userData: any) => {
          // Close modal and redirect to register page
          setIsAuthModalOpen(false);
          router.push('/register');
        }}
      />
    </header>
  );
};

