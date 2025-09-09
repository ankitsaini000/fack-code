"use client";

import { useState, useEffect, useRef, useCallback } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { useAuth } from '@/context/AuthContext';
import { useCreatorStore } from '@/store/creatorStore';
import { 
  Search, Filter, Star, Users, MapPin, Sparkles, 
  CheckCircle, Heart, ChevronDown, Globe,
  MessageSquare, Instagram, Youtube, Twitter
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { getFilteredCreators, getCategories, getCreatorReviewsDirect, getAvailableTags, getAvailableContentTypes, saveSearchHistory, getConversations, sendMessage as sendMessageAPI, getCreatorByUsername } from '@/services/api';

// Creator interface to define the expected shape of creator data
interface Creator {
  id: number;
  name: string;
  username: string;
  avatar: string;
  category: string;
  categories?: string[]; // Added categories array property
  subCategory?: string;
  location: string | {
    city?: string;
    state?: string;
    country?: string;
    address?: string;
    postalCode?: string;
  };
  bio: string;
  pricing: {
    basic: number;
    standard: number;
    premium: number;
  };
  rating: number;
  followers: {
    total: number;
    instagram?: number;
    tiktok?: number;
    youtube?: number;
    twitter?: number;
  };
  tags: string[];
  isVerified: boolean;
  platforms: string[];
  featuredWork?: string[];
  completedProjects: number;
  // Added properties for reviews
  reviews?: Array<{
    id?: string;
    text: string;
    rating?: number;
    createdAt?: string;
    brandId?: any;
    creatorId?: string;
    orderId?: any;
  }>;
  reviewCount?: number;
  // Additional properties for store compatibility
  level?: string;
  description?: string;
  startingPrice?: string;
}


// Define platforms for filtering
const platforms = [
  "All Platforms",
  "Instagram",
  "YouTube",
  "TikTok",
  "Twitter"
];

// Custom TikTok icon component
const TikTokIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg" 
    className={className}
  >
    <path 
      d="M19.321 6.34C18.5722 5.77448 18.033 4.99094 17.7733 4.09979C17.5137 3.20864 17.5456 2.25735 17.864 1.386H14.398V10.372C14.398 10.5564 14.3636 10.7389 14.2967 10.9093C14.2298 11.0796 14.1317 11.2344 14.0079 11.3641C13.884 11.4939 13.7369 11.596 13.5737 11.6658C13.4105 11.7355 13.2345 11.7717 13.057 11.7717C12.8795 11.7717 12.7035 11.7355 12.5403 11.6658C12.377 11.596 12.23 11.4939 12.1061 11.3641C11.9822 11.2344 11.8842 11.0796 11.8173 10.9093C11.7504 10.7389 11.716 10.5564 11.716 10.372C11.716 9.82309 11.9294 9.29669 12.3095 8.90148C12.6896 8.50627 13.1964 8.284 13.726 8.284C13.8713 8.284 14.015 8.301 14.154 8.334V4.994C14.0084 4.98116 13.862 4.97425 13.716 4.974C12.5105 4.96719 11.3294 5.3271 10.321 6.001C9.31269 6.6749 8.52542 7.6356 8.05287 8.75546C7.58033 9.87533 7.44322 11.1073 7.65876 12.3052C7.8743 13.5031 8.43151 14.616 9.26216 15.5108C10.0928 16.4056 11.1642 17.0447 12.3392 17.3513C13.5142 17.658 14.7486 17.6199 15.9027 17.2414C17.0568 16.8629 18.0767 16.1613 18.8456 15.222C19.6145 14.2826 20.1011 13.1426 20.244 11.934V7.894C20.9676 8.429 21.7753 8.82521 22.633 9.064L22.636 5.626C21.4459 5.62154 20.2864 5.15757 19.321 4.323V6.34Z" 
      fill="currentColor"
    />
  </svg>
);

export default function FindCreatorsPage() {
  const { user } = useAuth();
  const { likedCreators, toggleLike, fetchLikedCreators } = useCreatorStore();
  
  // Categories state for filtering
  const [categories, setCategories] = useState<string[]>(["All Categories"]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categoryData, setCategoryData] = useState<Array<{name: string, subcategories?: Array<{name: string}>}>>([]);
  
  // Tags and Content Types state
  const [availableTags, setAvailableTags] = useState<Array<{tag: string, count: number}>>([]);
  const [availableContentTypes, setAvailableContentTypes] = useState<Array<{contentType: string, count: number}>>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedContentTypes, setSelectedContentTypes] = useState<string[]>([]);
  
  const [creators, setCreators] = useState<Creator[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedPlatform, setSelectedPlatform] = useState("All Platforms");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100000]);
  const [followerRange, setFollowerRange] = useState<[number, number]>([0, 1000000]);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [sortOption, setSortOption] = useState("relevance");
  const [loading, setLoading] = useState(true);
  
  // Message modal state
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [selectedCreator, setSelectedCreator] = useState<Creator | null>(null);
  const [messageContent, setMessageContent] = useState('');
  const [sendingMessage, setSendingMessage] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  
  // Pagination state
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [totalCreators, setTotalCreators] = useState(0);
  
  // Infinite scroll observer
  const observer = useRef<IntersectionObserver | null>(null);
  const lastCreatorElementRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (loading) return;
      if (observer.current) observer.current.disconnect();
      
      observer.current = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting && hasMore) {
          setPage(prevPage => prevPage + 1);
        }
      });
      
      if (node) observer.current.observe(node);
    },
    [loading, hasMore]
  );

  // Fetch categories, tags, and content types from backend
  useEffect(() => {
    const fetchFilterData = async () => {
      setCategoriesLoading(true);
      try {
        console.log('🚀 Fetching categories from backend...');
        console.log('🔗 API URL:', process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api');
        
        // Test the API endpoint directly first
        try {
          const testResponse = await fetch('http://localhost:5001/api/categories');
          console.log('🧪 Test response status:', testResponse.status);
          console.log('🧪 Test response ok:', testResponse.ok);
          if (testResponse.ok) {
            const testData = await testResponse.json();
            console.log('🧪 Test response data:', testData);
          }
        } catch (testError) {
          console.error('🧪 Test fetch error:', testError);
        }
        
        const [fetchedCategories, fetchedTags, fetchedContentTypes] = await Promise.all([
          getCategories(),
          getAvailableTags(),
          getAvailableContentTypes()
        ]);
        
        console.log('📊 Raw fetched categories:', fetchedCategories);
        console.log('📊 Raw fetched tags:', fetchedTags);
        console.log('📊 Raw fetched content types:', fetchedContentTypes);
        
        // Validate categories data
        if (!fetchedCategories || !Array.isArray(fetchedCategories)) {
          console.error('❌ Categories data is invalid:', fetchedCategories);
          throw new Error('Invalid categories data received');
        }
        
        if (fetchedCategories.length === 0) {
          console.warn('⚠️ No categories received from backend');
        }
        
        // Store full category data and add "All Categories" as the first option
        setCategoryData(fetchedCategories);
        const formattedCategories = ["All Categories", ...fetchedCategories.map((cat: any) => {
          console.log('🔍 Processing category:', cat);
          return cat.name || cat.title || 'Unknown Category';
        })];
        
        console.log('✅ Formatted categories:', formattedCategories);
        console.log('✅ Category data stored:', fetchedCategories);
        
        setCategories(formattedCategories);
        setAvailableTags(fetchedTags || []);
        setAvailableContentTypes(fetchedContentTypes || []);
        
        console.log('🎯 Categories state updated successfully');
      } catch (error: any) {
        console.error('❌ Error fetching filter data:', error);
        console.error('❌ Error details:', {
          message: error?.message || 'Unknown error',
          stack: error?.stack || 'No stack trace',
          name: error?.name || 'Unknown error type'
        });
        
        // Fallback to default categories if fetch fails
        const fallbackCategories = [
          "All Categories",
          "Fashion & Lifestyle",
          "Tech & Gaming",
          "Food & Cooking",
          "Fitness & Health",
          "Travel",
          "Beauty",
          "Education",
          "Entertainment",
          "Business"
        ];
        
        console.log('🔄 Using fallback categories:', fallbackCategories);
        setCategories(fallbackCategories);
        setAvailableTags([]);
        setAvailableContentTypes([]);
      } finally {
        setCategoriesLoading(false);
        console.log('🏁 Filter data fetching completed');
      }
    };
    
    fetchFilterData();
  }, []);

  // Fetch liked creators when component mounts
  useEffect(() => {
    if (user) {
      fetchLikedCreators();
    }
  }, [user, fetchLikedCreators]);

  // Helper function to convert local Creator to store Creator format
  const convertToStoreCreator = (creator: Creator) => {
    return {
      id: creator.id.toString(),
      name: creator.name,
      username: creator.username,
      avatar: creator.avatar,
      rating: creator.rating,
      reviews: creator.reviewCount || 0,
      category: creator.category,
      categories: creator.categories,
      level: creator.level || 'Creator',
      description: creator.bio,
      startingPrice: creator.pricing.basic.toString(),
      isLiked: true,
      location: typeof creator.location === 'string' ? creator.location : `${creator.location.city || ''} ${creator.location.state || ''} ${creator.location.country || ''}`.trim(),
      socialMedia: {
        instagram: creator.platforms.includes('Instagram') ? creator.username : '',
        twitter: creator.platforms.includes('Twitter') ? creator.username : '',
        youtube: creator.platforms.includes('YouTube') ? creator.username : '',
        tiktok: creator.platforms.includes('TikTok') ? creator.username : ''
      }
    };
  };

  // Debounce search input
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedQuery(searchQuery), 300);
    return () => clearTimeout(handler);
  }, [searchQuery]);

  // Fetch creators when debouncedQuery or filters change
  useEffect(() => {
    setPage(1);
    fetchCreators();
  }, [debouncedQuery, selectedCategory, selectedPlatform, priceRange, followerRange, sortOption, selectedTags, selectedContentTypes]);

  // Fetch more creators on page change (for infinite scroll)
  useEffect(() => {
    if (page > 1) fetchCreators();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  const fetchCreators = async () => {
    try {
      setLoading(true);
      
      // Map sort option to API format
      const sortByMap: Record<string, string> = {
        'relevance': 'relevance',
        'price-low': 'price-low',
        'price-high': 'price-high',
        'rating': 'rating',
        'followers': 'followers'
      };
      
      // Prepare filters for API - don't send category if "All Categories" is selected
      const apiCategory = selectedCategory === "All Categories" ? undefined : selectedCategory;
      
      console.log('API Request Details:', {
        selectedCategory,
        apiCategory,
        search: debouncedQuery,
        platform: selectedPlatform,
        page,
        limit: 9
      });
      
      const filters = {
        search: debouncedQuery,
        category: apiCategory,
        platform: selectedPlatform,
        priceMin: priceRange[0],
        priceMax: priceRange[1],
        followersMin: followerRange[0],
        followersMax: followerRange[1],
        sortBy: sortByMap[sortOption] || 'relevance',
        page,
        limit: 9, // Show 9 creators per page (3x3 grid)
        tags: selectedTags,
        contentTypes: selectedContentTypes
      };
      
      const result = await getFilteredCreators({
        search: debouncedQuery,
        category: apiCategory,
        platform: selectedPlatform,
        priceMin: priceRange[0],
        priceMax: priceRange[1],
        followersMin: followerRange[0],
        followersMax: followerRange[1],
        sortBy: sortByMap[sortOption] || 'relevance',
        page,
        limit: 9,
        tags: selectedTags,
        contentTypes: selectedContentTypes
      });
      console.log('Fetched creators:', result.creators); // Debug log
      console.log('API Response:', result); // Debug log
      
      // Save search to backend if there's a search query or filters
      if (debouncedQuery || selectedCategory !== 'All Categories' || selectedPlatform !== 'All Platforms' || selectedTags.length > 0 || selectedContentTypes.length > 0) {
        try {
          const searchQuery = debouncedQuery || `${selectedCategory !== 'All Categories' ? selectedCategory : ''} ${selectedPlatform !== 'All Platforms' ? selectedPlatform : ''} ${selectedTags.join(' ')} ${selectedContentTypes.join(' ')}`.trim();
          if (searchQuery) {
            await saveSearchHistory({
              query: searchQuery,
              searchType: debouncedQuery ? 'text' : 'category',
              filters: {
                category: selectedCategory !== 'All Categories' ? selectedCategory : undefined,
                platform: selectedPlatform !== 'All Platforms' ? selectedPlatform : undefined,
                tags: selectedTags.length > 0 ? selectedTags : undefined,
                contentTypes: selectedContentTypes.length > 0 ? selectedContentTypes : undefined,
                priceMin: priceRange[0],
                priceMax: priceRange[1],
                followersMin: followerRange[0],
                followersMax: followerRange[1]
              },
              resultsCount: result.creators.length
            });
          }
        } catch (error) {
          console.error('Error saving search history:', error);
          // Don't break the main functionality if search history fails
        }
      }
      
      // Enrich creators with reviews and ratings
      const enrichedCreators = await Promise.all(
        result.creators
          .filter((c: any) => c.isActive !== false)
          .map(async (creator: any) => {
            try {
              const reviewsData = await getCreatorReviewsDirect(creator.id);
              console.log('Reviews data for creator', creator.id, ':', reviewsData);
              return {
                ...creator,
                reviews: reviewsData?.reviews || [],
                reviewCount: reviewsData?.totalReviews || 0,
                rating: typeof reviewsData?.averageRating === 'number' ? reviewsData.averageRating : 0
              };
            } catch (err) {
              console.error('Error fetching reviews for creator', creator.id, err);
              return {
                ...creator,
                reviews: [],
                reviewCount: 0,
                rating: 0
              };
            }
          })
      );
      
      // First page replaces all creators, subsequent pages append
      if (page === 1) {
        setCreators(enrichedCreators);
      } else {
        setCreators(prev => [...prev, ...enrichedCreators]);
      }
      
      // Update pagination info
      setTotalCreators(result.pagination.total);
      setHasMore(result.pagination.hasMore);
    } catch (error) {
      console.error('Error fetching creators:', error);
    } finally {
      setLoading(false);
    }
  };



  // Open message modal for a creator
  const openMessageModal = (creator: Creator) => {
    setSelectedCreator(creator);
    setMessageContent('');
    setShowMessageModal(true);
  };

  // Close message modal
  const closeMessageModal = () => {
    setShowMessageModal(false);
    setSelectedCreator(null);
    setMessageContent('');
    setSendingMessage(false);
  };

  // Show success popup
  const showSuccessMessage = (message: string) => {
    setSuccessMessage(message);
    setShowSuccessPopup(true);
    // Auto-hide after 3 seconds
    setTimeout(() => {
      setShowSuccessPopup(false);
    }, 3000);
  };

  // Send message to creator
  const sendMessage = async () => {
    if (!selectedCreator || !messageContent.trim()) return;

    try {
      setSendingMessage(true);
      
      // Check if user is authenticated
      if (!user) {
        alert('Please login to send messages');
        return;
      }

      // First, try to find an existing conversation
      const conversations = await getConversations();
      console.log('Fetched conversations:', conversations);
      
      // Look for existing conversation with this creator
      console.log('Looking for conversation with creator:', selectedCreator.username);
      console.log('Creator data:', selectedCreator);
      
      const existingConversation = conversations.find((conv: any) => {
        const otherUser = conv.otherUser || conv.participants?.find((p: any) => p._id !== user?._id);
        console.log('Checking conversation:', conv._id, 'otherUser:', otherUser);
        
        if (!otherUser) return false;
        
        // Try multiple username matching strategies
        const creatorUsername = selectedCreator.username.replace('@', '');
        const conversationUsername = otherUser.username?.replace('@', '') || '';
        
        const usernameMatch = 
          otherUser.username === selectedCreator.username ||
          otherUser.username === creatorUsername ||
          conversationUsername === creatorUsername ||
          conversationUsername === selectedCreator.username;
        
        console.log('Username comparison:', {
          creatorUsername,
          conversationUsername,
          usernameMatch,
          exactMatch: otherUser.username === selectedCreator.username,
          noAtMatch: otherUser.username === creatorUsername,
          bothNoAt: conversationUsername === creatorUsername,
          reverseMatch: conversationUsername === selectedCreator.username
        });
        
        return usernameMatch;
      });
      
      console.log('Found existing conversation:', existingConversation);

      if (existingConversation) {
        // Extract the receiver ID from the conversation
        // The receiver is the other participant (not the current user)
        const receiverId = existingConversation.participants?.find((p: any) => p._id !== user?._id)?._id || 
                          existingConversation.otherUser?._id;
        
        console.log('Extracted receiver ID:', receiverId);
        console.log('Current user ID:', user?._id);
        console.log('Conversation participants:', existingConversation.participants);
        console.log('Conversation otherUser:', existingConversation.otherUser);
        
        if (!receiverId) {
          throw new Error('Could not determine message recipient');
        }
        
        // Send message to existing conversation
        await sendMessageAPI(receiverId, messageContent.trim());
        showSuccessMessage('Message sent successfully!');
        closeMessageModal();
        return;
      }

      // If no existing conversation, we need to create one
      console.log('No existing conversation found, attempting to create new one...');
      
      try {
        // Try to create a new conversation with the creator
        // First, we need to find the creator's user ID from their profile
        const creatorUsername = selectedCreator.username.replace('@', '');
        console.log('Creating conversation with creator username:', creatorUsername);
        
        // First, try to use the creator data we already have from the find-creators page
        console.log('Selected creator data from page:', selectedCreator);
        
        // The page data has a numeric ID, but we need a string user ID for the API
        // So we'll always need to get the creator profile from the API
        console.log('Page data ID not suitable for conversation creation, getting from API...');
        
        // Use the API service function to get creator profile
        const creatorResult = await getCreatorByUsername(creatorUsername);
        
        if (creatorResult.error || !creatorResult.data) {
          throw new Error(creatorResult.error || 'Creator profile not found');
        }

        const creatorData = creatorResult.data;
        console.log('Creator profile data:', creatorData);
        console.log('Available fields in creator data:', Object.keys(creatorData));
        
        // The API response has a nested structure: {success: true, data: {...}}
        // We need to access the actual creator data from creatorData.data
        const actualCreatorData = creatorData.data;
        console.log('Actual creator data:', actualCreatorData);
        console.log('Available fields in actual creator data:', Object.keys(actualCreatorData));
        
        // Try multiple possible fields for user ID from the actual creator data
        // The creator profile has userId as an object with _id field
        const creatorUserId = actualCreatorData.userId?._id || actualCreatorData.userId || actualCreatorData._id || actualCreatorData.id || actualCreatorData.user?._id;
        console.log('Trying to extract user ID:', {
          userId_object: actualCreatorData.userId,
          userId_id: actualCreatorData.userId?._id,
          _id: actualCreatorData._id,
          id: actualCreatorData.id,
          user_id: actualCreatorData.user?._id
        });
        
        if (!creatorUserId) {
          console.error('No user ID found in creator data. Full data:', actualCreatorData);
          console.error('Creator result structure:', creatorResult);
          throw new Error('Could not determine creator user ID. Creator data structure: ' + JSON.stringify(actualCreatorData, null, 2));
        }

        // Ensure we have a string user ID
        const creatorUserIdString = String(creatorUserId);
        console.log('Creator user ID (string):', creatorUserIdString);

        // Create new conversation
        const createResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api'}/messages/conversations`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ participantId: creatorUserIdString }),
        });

        if (!createResponse.ok) {
          throw new Error('Failed to create conversation');
        }

        const conversationData = await createResponse.json();
        console.log('Created new conversation:', conversationData);

        // Now send the message to the new conversation
        await sendMessageAPI(creatorUserIdString, messageContent.trim());
        
        showSuccessMessage('Message sent successfully! New conversation created.');
        closeMessageModal();
        
      } catch (err: any) {
        console.error('Error creating conversation:', err);
        alert(`Unable to create conversation: ${err.message}. Please try from the messages page.`);
        closeMessageModal();
      }
      
    } catch (err: any) {
      console.error('Error sending message:', err);
      alert(err.message || 'Failed to send message. Please try again.');
    } finally {
      setSendingMessage(false);
    }
  };

  // Get platform icon
  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case "Instagram":
        return <Instagram className="w-4 h-4" />;
      case "YouTube":
        return <Youtube className="w-4 h-4" />;
      case "TikTok":
        return <TikTokIcon />;
      case "Twitter":
        return <Twitter className="w-4 h-4" />;
      default:
        return <Globe className="w-4 h-4" />;
    }
  };

  // Format follower count
  const formatFollowers = (count: number) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    } else if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  };

  // Helper to highlight matched text
  function highlightMatch(text: string, query: string) {
    if (!query) return text;
    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    return text.split(regex).map((part, i) =>
      regex.test(part) ? <mark key={i} className="bg-yellow-200 text-black px-0.5 rounded">{part}</mark> : part
    );
  }

  // Filter out deactivated creators (isActive === false) before rendering
  const visibleCreators = creators.filter((c: any) => c.isActive !== false);

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gray-50">
        {/* Hero Search Section */}
        <div className="bg-gradient-to-br from-purple-600 via-purple-500 to-indigo-600 py-16">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center gap-3 mb-4">
              <Sparkles size={24} className="text-purple-200" />
              <span className="text-purple-100 font-medium text-sm sm:text-base">Find the perfect match</span>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
              Discover Your Ideal Creator Partners
            </h1>
            <p className="text-purple-100 mb-8 text-base sm:text-lg max-w-2xl">
              Connect with India's most influential content creators who align with your brand values and audience
            </p>

            {/* Search Bar */}
            <div className="flex gap-4 flex-col sm:flex-row">
              <div className="flex-1 relative">
                <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-200" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={selectedCategory !== "All Categories" ? `Search in ${selectedCategory}...` : "Search by name, category, or location"}
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl border-2 border-white/20 bg-white/10 backdrop-blur-sm text-white placeholder:text-purple-200 focus:outline-none focus:border-white/40 text-sm sm:text-base"
                  onKeyDown={e => { if (e.key === 'Enter') setDebouncedQuery(searchQuery); }}
                />
                {selectedCategory !== "All Categories" && (
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
                    <span className="px-2 py-1 bg-purple-500 text-white text-xs rounded-full">
                      {selectedCategory}
                    </span>
                    <button
                      onClick={() => {
                        setSelectedCategory("All Categories");
                        setSearchQuery("");
                        setDebouncedQuery("");
                      }}
                      className="text-white hover:text-purple-200 transition-colors"
                      title="Clear category filter"
                    >
                      ×
                    </button>
                  </div>
                )}
              </div>
              <button
                onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                className="px-6 py-3.5 bg-white text-purple-600 rounded-xl hover:bg-purple-50 transition-colors font-medium flex items-center gap-2 text-sm sm:text-base"
              >
                <Filter size={20} className="text-purple-600" />
                Filters
              </button>
              {(selectedCategory !== "All Categories" || selectedPlatform !== "All Platforms" || selectedTags.length > 0 || selectedContentTypes.length > 0) && (
                <button
                  onClick={() => {
                    setSelectedCategory("All Categories");
                    setSelectedPlatform("All Platforms");
                    setSelectedTags([]);
                    setSelectedContentTypes([]);
                    setSearchQuery("");
                    setDebouncedQuery("");
                    setPriceRange([0, 100000]);
                    setFollowerRange([0, 1000000]);
                    setSortOption("relevance");
                  }}
                  className="px-4 py-3.5 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-colors font-medium flex items-center gap-2 text-sm sm:text-base"
                >
                  Clear All
                </button>
              )}
            </div>

            {/* Advanced Filters */}
            {showAdvancedFilters && (
              <div className="mt-4 p-6 bg-white/10 backdrop-blur-sm rounded-xl border-2 border-white/20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-white text-xs sm:text-sm mb-2">
                      Category
                    </label>
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full px-4 py-2 rounded-lg bg-white/15 border border-white/25 text-purple-100 font-medium text-sm focus:text-white focus:bg-white/20"
                      disabled={categoriesLoading}
                    >
                      {categoriesLoading ? (
                        <option className="text-purple-800">Loading categories...</option>
                      ) : (
                        categories.map((category) => (
                          <option key={category} value={category} className="text-purple-800 bg-white">
                            {category}
                          </option>
                        ))
                      )}
                    </select>
                  </div>
                  <div>
                    <label className="block text-white text-xs sm:text-sm mb-2">
                      Platform
                    </label>
                    <select
                      value={selectedPlatform}
                      onChange={(e) => setSelectedPlatform(e.target.value)}
                      className="w-full px-4 py-2 rounded-lg bg-white/15 border border-white/25 text-purple-100 font-medium text-sm focus:text-white focus:bg-white/20"
                    >
                      {platforms.map((platform) => (
                        <option key={platform} value={platform} className="text-purple-800 bg-white">
                          {platform}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-white text-xs sm:text-sm mb-2">
                      Sort By
                    </label>
                    <select
                      value={sortOption}
                      onChange={(e) => setSortOption(e.target.value)}
                      className="w-full px-4 py-2 rounded-lg bg-white/15 border border-white/25 text-purple-100 font-medium text-sm focus:text-white focus:bg-white/20"
                    >
                      <option value="relevance" className="text-purple-800 bg-white">Most Relevant</option>
                      <option value="price-low" className="text-purple-800 bg-white">Price: Low to High</option>
                      <option value="price-high" className="text-purple-800 bg-white">Price: High to Low</option>
                      <option value="rating" className="text-purple-800 bg-white">Highest Rated</option>
                      <option value="followers" className="text-purple-800 bg-white">Most Followers</option>
                    </select>
                  </div>
                  
                  {/* Tags Filter */}
                  <div className="md:col-span-2">
                    <label className="block text-white text-xs sm:text-sm mb-2">
                      Tags
                    </label>
                    <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
                      {availableTags.slice(0, 10).map((tagData) => (
                        <button
                          key={tagData.tag}
                          onClick={() => {
                            setSelectedTags(prev => 
                              prev.includes(tagData.tag) 
                                ? prev.filter(t => t !== tagData.tag)
                                : [...prev, tagData.tag]
                            );
                          }}
                          className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                            selectedTags.includes(tagData.tag)
                              ? 'bg-white text-purple-600'
                              : 'bg-white/20 text-white hover:bg-white/30'
                          }`}
                        >
                          {tagData.tag} ({tagData.count})
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  {/* Content Types Filter */}
                  <div className="md:col-span-2">
                    <label className="block text-white text-xs sm:text-sm mb-2">
                      Content Types
                    </label>
                    <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
                      {availableContentTypes.slice(0, 8).map((contentTypeData) => (
                        <button
                          key={contentTypeData.contentType}
                          onClick={() => {
                            setSelectedContentTypes(prev => 
                              prev.includes(contentTypeData.contentType) 
                                ? prev.filter(t => t !== contentTypeData.contentType)
                                : [...prev, contentTypeData.contentType]
                            );
                          }}
                          className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                            selectedContentTypes.includes(contentTypeData.contentType)
                              ? 'bg-white text-purple-600'
                              : 'bg-white/20 text-white hover:bg-white/30'
                          }`}
                        >
                          {contentTypeData.contentType} ({contentTypeData.count})
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-white text-xs sm:text-sm mb-2">
                      Price Range (₹)
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="range"
                        min="0"
                        max="100000"
                        step="5000"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                        className="w-full"
                      />
                      <span className="text-white whitespace-nowrap">
                        ₹{priceRange[0].toLocaleString()} - ₹{priceRange[1].toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-white text-xs sm:text-sm mb-2">
                      Follower Count
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="range"
                        min="0"
                        max="1000000"
                        step="50000"
                        value={followerRange[1]}
                        onChange={(e) => setFollowerRange([followerRange[0], parseInt(e.target.value)])}
                        className="w-full"
                      />
                      <span className="text-white whitespace-nowrap">
                        {formatFollowers(followerRange[0])} - {formatFollowers(followerRange[1])}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* All Categories Display */}
                          <div className="mt-6">
 
                <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                {categoriesLoading ? (
                  <div className="flex justify-center min-w-full">
                    <div className="px-4 py-2 bg-white/10 text-white rounded-full text-sm flex items-center">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                      Loading categories from database...
                    </div>
                  </div>
                ) : categories.length === 1 ? (
                  <div className="flex justify-center min-w-full">
                    <div className="px-4 py-2 bg-red-500/20 text-red-200 rounded-full text-sm">
                      No categories found. Please check backend connection.
                    </div>
                  </div>
                ) : (
                  categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => {
                        console.log('Category clicked:', category);
                        setSelectedCategory(category);
                        if (category === "All Categories") {
                          setSearchQuery("");
                          setDebouncedQuery("");
                        } else {
                          setSearchQuery(category);
                          setDebouncedQuery(category);
                        }
                      }}
                      className={`px-3 py-2 rounded-full text-xs sm:text-sm whitespace-nowrap transition-all duration-200 font-semibold min-h-[40px] flex items-center justify-center ${
                        selectedCategory === category
                          ? "bg-white text-purple-700 shadow-lg transform scale-105 font-bold"
                          : "bg-white/15 text-purple-100 hover:bg-white/25 hover:text-white hover:scale-105 border border-white/20"
                      }`}
                    >
                      {category}
                    </button>
                  ))
                )}
              </div>
              
              {/* Visual Scroll Indicator */}
              {categoryData.length > 15 && (
                <div className="mt-3 flex items-center justify-center">
                  <div className="flex items-center gap-2 text-purple-200 text-xs">
                    <div className="w-2 h-2 bg-purple-300 rounded-full animate-bounce"></div>
                    <span>Scroll horizontally to see all {categoryData.length} categories</span>
                    <div className="w-2 h-2 bg-purple-300 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                  </div>
                </div>
              )}
              
              {/* Subcategories Display */}
              {selectedCategory !== "All Categories" && categoryData.length > 0 && (
                <div className="mt-4">
                  <h4 className="text-white text-xs sm:text-base font-medium mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 bg-purple-300 rounded-full"></span>
                    Subcategories in {selectedCategory}
                    <span className="text-purple-200 text-xs">({categoryData.find(cat => cat.name === selectedCategory)?.subcategories?.length || 0})</span>
                  </h4>
                  <div className="flex gap-2 sm:gap-3 overflow-x-auto pb-3 scrollbar-hide">
                    {categoryData
                      .find(cat => cat.name === selectedCategory)
                      ?.subcategories?.map((subcategory) => (
                        <button
                          key={subcategory.name}
                          onClick={() => {
                            setSearchQuery(subcategory.name);
                            setDebouncedQuery(subcategory.name);
                          }}
                          className="px-3 sm:px-4 py-2 sm:py-2.5 bg-white/20 hover:bg-white/30 text-purple-100 hover:text-white text-[10px] sm:text-xs rounded-full hover:scale-105 transition-all duration-200 font-semibold shadow-sm border border-white/20 hover:border-white/30 min-w-max"
                        >
                          {subcategory.name}
                        </button>
                      ))}
                  </div>
                </div>
              )}
            </div>
            
            {/* Search Suggestions */}
            {searchQuery.length === 0 && (
              <div className="mt-4">
                <p className="text-purple-200 text-xs sm:text-sm mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 bg-yellow-300 rounded-full"></span>
                  Popular searches
                  <span className="text-purple-200 text-xs">({categories.slice(1, 7).length} suggestions)</span>
                </p>
                <div className="flex gap-2 sm:gap-3 overflow-x-auto pb-3 scrollbar-hide">
                  {categories.slice(1, 7).map((category) => (
                    <button
                      key={category}
                      onClick={() => {
                        console.log('Search suggestion category clicked:', category);
                        setSelectedCategory(category);
                        setSearchQuery(category);
                        setDebouncedQuery(category);
                      }}
                      className="px-3 sm:px-4 py-2 sm:py-2.5 bg-gradient-to-r from-purple-500/25 to-indigo-500/25 hover:from-purple-500/35 hover:to-indigo-500/35 text-purple-100 hover:text-white text-[10px] sm:text-xs rounded-full hover:scale-105 transition-all duration-200 font-semibold shadow-sm border border-purple-300/30 hover:border-purple-300/50 min-w-max backdrop-blur-sm"
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-6 py-12">
                  {/* Results Info */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">
              {totalCreators} Creators Found
            </h2>
            <div className="text-gray-600 space-y-1">
              {selectedCategory !== "All Categories" && (
                <p className="flex items-center gap-2">
                  <span className="px-2 py-1 bg-purple-100 text-purple-700 text-sm rounded-full">
                    Category: {selectedCategory}
                  </span>
                </p>
              )}
              {searchQuery && selectedCategory === "All Categories" && (
                <p>Showing results for "{searchQuery}"</p>
              )}
              {searchQuery && selectedCategory !== "All Categories" && (
                <p>Showing results for "{searchQuery}" in {selectedCategory}</p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/liked-creators"
              className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
            >
              <Heart size={16} className="fill-white" />
              Liked Creators ({likedCreators.length})
            </Link>
          </div>
        </div>



          {/* Initial Loading State */}
          {loading && creators.length === 0 ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
            </div>
          ) : (
            <>
              {/* Creators Grid */}
              {visibleCreators.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
                  {visibleCreators.map((creator, idx) => {
                    // Add ref to the last element for infinite scrolling
                    const isLastElement = idx === visibleCreators.length - 1;
                    
                    return (
                      <div
                        key={creator.id}
                        ref={isLastElement ? lastCreatorElementRef : null}
                        className="bg-white rounded-2xl shadow p-6 flex flex-col gap-4"
                      >
                        <div className="flex items-center gap-4">
                          <img src={creator.avatar} alt={creator.name} className="w-16 h-16 rounded-full object-cover" />
                          <div>
                            <h3 className="text-lg font-bold text-gray-900">
                              {highlightMatch(creator.name, debouncedQuery)}
                            </h3>
                            <p className="text-sm text-gray-500">
                              {highlightMatch(creator.username, debouncedQuery)}
                            </p>
                            <p className="text-xs text-gray-500">
                              {creator.categories && creator.categories.length > 0 
                                ? highlightMatch(creator.categories.join(', '), debouncedQuery)
                                : creator.category 
                                  ? highlightMatch(creator.category, debouncedQuery)
                                  : ''}
                            </p>
                          </div>
                        </div>
                        <p className="text-gray-700 text-sm line-clamp-3">
                          {highlightMatch(creator.bio, debouncedQuery)}
                        </p>
                        <div className="flex items-center gap-4 mb-4 text-sm">
                          <div className="flex items-center gap-1">
                            <Star size={16} className="text-yellow-400 fill-yellow-400" />
                            <span className="font-medium">{typeof creator.rating === 'number' ? creator.rating.toFixed(1) : '0.0'} / 5</span>
                            {creator.reviewCount && creator.reviewCount > 0 && (
                              <span className="text-gray-500 ml-1">({creator.reviewCount})</span>
                            )}
                          </div>
                          {creator.reviews && Array.isArray(creator.reviews) && creator.reviews.length > 0 && creator.reviews[0]?.text && (
                            <div className="mt-2 text-sm text-gray-600 italic border-l-2 border-gray-200 pl-2">
                              "{creator.reviews[0].text?.substring(0, 100)}{creator.reviews[0].text && creator.reviews[0].text.length > 100 ? '...' : ''}"
                            </div>
                          )}
                          <div className="flex items-center gap-1">
                            <Users size={16} className="text-gray-400" />
                            <span>{formatFollowers(creator.followers.total)}</span>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-4">
                          {creator.platforms.map((platform) => (
                            <span
                              key={platform}
                              className="px-2 py-1 bg-purple-50 text-purple-600 rounded-full text-xs flex items-center gap-1"
                            >
                              {getPlatformIcon(platform)}
                              {platform}
                            </span>
                          ))}
                        </div>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {creator.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="pt-4 border-t border-gray-100">
                          <div className="flex justify-between items-center mb-4">
                            <span className="text-sm text-gray-500">Starting from</span>
                            <span className="font-semibold text-gray-900">
                              ₹{creator.pricing.basic.toLocaleString()}
                            </span>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => toggleLike(convertToStoreCreator(creator))}
                              className={`p-2 rounded-lg transition-colors ${
                                likedCreators.some(liked => liked.id === creator.id.toString())
                                  ? "text-red-500 bg-red-50"
                                  : "text-gray-400 hover:text-red-500 hover:bg-red-50"
                              }`}
                            >
                              <Heart size={20} className={likedCreators.some(liked => liked.id === creator.id.toString()) ? "fill-red-500" : ""} />
                            </button>
                            <button
                              onClick={() => window.open(`/creator/${creator.username.replace('@', '')}`, '_blank', 'noopener,noreferrer')}
                              className="flex-1 w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                            >
                              View Profile
                            </button>
                            <button 
                              onClick={() => openMessageModal(creator)}
                              className="p-2 bg-purple-100 text-purple-600 rounded-lg hover:bg-purple-200 transition-colors"
                            >
                              <MessageSquare size={20} />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* No Results */}
              {!loading && creators.length === 0 && (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search size={32} className="text-purple-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {selectedCategory === "All Categories" ? "No creators available" : "No creators found"}
                  </h3>
                  <p className="text-gray-600">
                    {selectedCategory === "All Categories" 
                      ? "There are currently no creators in the database. Please try selecting a specific category or contact support."
                      : "Try adjusting your search or filters to find what you're looking for"
                    }
                  </p>
                  {selectedCategory === "All Categories" && (
                    <div className="mt-4">
                      <p className="text-sm text-gray-500">
                        Debug Info: Category: "{selectedCategory}", Search: "{debouncedQuery}", Platform: "{selectedPlatform}"
                      </p>
                    </div>
                  )}
                </div>
              )}
              
              {/* Loading More Indicator (for infinite scroll) */}
              {loading && creators.length > 0 && (
                <div className="flex justify-center items-center py-6 mt-6">
                  <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-purple-500 mr-3"></div>
                  <span className="text-gray-600">Loading more creators...</span>
                </div>
              )}
              
              {/* End of Results */}
              {!loading && !hasMore && creators.length > 0 && (
                <div className="text-center py-8 mt-6">
                  <p className="text-gray-500">You've reached the end of the results</p>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Message Modal */}
      {showMessageModal && selectedCreator && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={closeMessageModal}
        >
          <div 
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center gap-4">
                <img 
                  src={selectedCreator.avatar} 
                  alt={selectedCreator.name} 
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="font-semibold text-gray-900">{selectedCreator.name}</h3>
                  <p className="text-sm text-gray-500">{selectedCreator.username}</p>
                </div>
              </div>
              <button
                onClick={closeMessageModal}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              <div className="mb-4">
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message to {selectedCreator.name}
                </label>
                                  <textarea
                    id="message"
                    value={messageContent}
                    onChange={(e) => setMessageContent(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        if (messageContent.trim() && !sendingMessage) {
                          sendMessage();
                        }
                      }
                    }}
                    placeholder="Type your message here... (Press Enter to send, Shift+Enter for new line)"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                    rows={4}
                    disabled={sendingMessage}
                    maxLength={1000}
                  />
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-xs text-gray-500">
                      {messageContent.length}/1000 characters
                    </span>
                    {messageContent.length > 800 && (
                      <span className="text-xs text-orange-500">
                        {1000 - messageContent.length} characters left
                      </span>
                    )}
                  </div>
              </div>

              {/* Creator Info */}
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="flex-1">
                    <p className="text-sm text-gray-600 mb-1">
                      <span className="font-medium">Category:</span> {selectedCreator.category || selectedCreator.categories?.join(', ')}
                    </p>
                    <p className="text-sm text-gray-600 mb-1">
                      <span className="font-medium">Starting Price:</span> ₹{selectedCreator.pricing.basic.toLocaleString()}
                    </p>
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Followers:</span> {selectedCreator.followers.total.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex gap-3 p-6 border-t border-gray-200 bg-gray-50">
              <button
                onClick={closeMessageModal}
                disabled={sendingMessage}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={sendMessage}
                disabled={!messageContent.trim() || sendingMessage}
                className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {sendingMessage ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Sending...
                  </>
                ) : (
                  'Send Message'
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Popup */}
      {showSuccessPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 text-center">
            {/* Success Icon */}
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            
            {/* Success Message */}
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Success!</h3>
            <p className="text-gray-600 mb-6">{successMessage}</p>
            
            {/* Close Button */}
            <button
              onClick={() => setShowSuccessPopup(false)}
              className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
            >
              Great!
            </button>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}