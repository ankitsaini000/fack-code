'use client';



import { useEffect, useState, useRef } from "react";

import { ChevronLeft, ChevronRight } from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";

import { Navigation, Grid } from "swiper/modules";

import "swiper/css";

import "swiper/css/navigation";

import "swiper/css/grid";

import { DashboardLayout } from "../layout/DashboardLayout";

import { useRouter } from "next/navigation";

import Link from "next/link";

import { useCreatorStore } from "@/store/creatorStore";

import PublishedCreators from '../creator/PublishedCreators';

import { getCategories, getPublishedCreators, getFilteredCreators, getAvailableTags, getAvailableContentTypes, saveSearchHistory, getRecentSearches, clearSearchHistory } from "@/services/api";

import { useAuth } from '@/context/AuthContext';

import { BrandSignupPopup } from '../modals/BrandSignupPopup';

import { createBrandPreference, getBrandPreference } from '../../services/brandPreference';

import { toast } from 'react-hot-toast';

import { fetchBrandMatches } from '@/api/matching';

import CreatorCard from '../creator/CreatorCard';

import { getDashboardRecommendations, getProfilesYouMayLike, getPopularProfilesByCategory, getBestCreatorsForBrand } from '@/services/api';



interface Creator {

  id: string;

  name: string;

  username: string;

  level: string;

  category: string;

  avatar: string;

  coverImage: string;

  description: string;

  rating: number;

  reviews: number;

  startingPrice: string;

  isOnline?: boolean;

  location: string;

  tags?: string[];

  followers?: string;

  isLiked: boolean;

}



// Category icon mapping

const categoryIcons: Record<string, string> = {

  "Fashion & Beauty": "👗",

  "Travel": "✈️",

  "Fitness & Health": "💪",

  "Health & Fitness": "💪",

  "Tech": "💻",

  "Technology & Gadgets": "💻",

  "Music": "🎵",

  "Gaming": "🎮",

  "Food & Cooking": "🍳",

  "Food & Beverage": "🍳",

  "Education": "📚",

  "Lifestyle": "🌟",

  "Finance & Business": "💼",

  "Entertainment": "🎬",

  "Parenting & Family": "👨‍👩‍👧‍👦",

  "Automobile": "🚗",

  "Art & Creativity": "🎨",

  "Home & Gardening": "🏡",

  "Pets & Animals": "🐾",

  "Motivation & Spirituality": "🧘",

  "Books & Literature": "📖",

  "Events & Festivals": "🎉",

  "Environment & Social Causes": "🌱",

  "Others": "📁"

};



// Comprehensive pricing utility function

const getStartingPrice = (creator: any): string | number | undefined => {

  // Debug logging for pricing

  console.log('💰 Pricing Debug - Creator:', creator?.name || creator?.fullName || creator?.username);

  console.log('💰 Pricing Debug - Raw startingPrice:', creator?.startingPrice);

  console.log('💰 Pricing Debug - Raw pricing object:', creator?.pricing);

  console.log('💰 Pricing Debug - Professional info pricing:', creator?.professionalInfo?.pricing);



  // Direct startingPrice field

  if (creator?.startingPrice !== undefined && creator?.startingPrice !== null) {

    const sp = creator.startingPrice;

    if (typeof sp === 'number' && !isNaN(sp) && sp > 0) return sp;

    if (typeof sp === 'string' && sp.trim()) return sp;

  }



  // Pricing object structure

  if (creator?.pricing) {

    // Basic pricing

    if (creator.pricing.basic) {

      const basicPrice = creator.pricing.basic.price || creator.pricing.basic;

      if (typeof basicPrice === 'number' && !isNaN(basicPrice) && basicPrice > 0) return basicPrice;

      if (typeof basicPrice === 'string' && basicPrice.trim()) return basicPrice;

    }



    // Standard pricing

    if (creator.pricing.standard) {

      const standardPrice = creator.pricing.standard.price || creator.pricing.standard;

      if (typeof standardPrice === 'number' && !isNaN(standardPrice) && standardPrice > 0) return standardPrice;

      if (typeof standardPrice === 'string' && standardPrice.trim()) return standardPrice;

    }



    // Premium pricing

    if (creator.pricing.premium) {

      const premiumPrice = creator.pricing.premium.price || creator.pricing.premium;

      if (typeof premiumPrice === 'number' && !isNaN(premiumPrice) && premiumPrice > 0) return premiumPrice;

      if (typeof premiumPrice === 'string' && premiumPrice.trim()) return premiumPrice;

    }



    // Any other pricing field

    for (const [key, value] of Object.entries(creator.pricing)) {

      if (key !== 'basic' && key !== 'standard' && key !== 'premium') {

        const price = (value as any)?.price || value;

        if (typeof price === 'number' && !isNaN(price) && price > 0) return price;

        if (typeof price === 'string' && price.trim()) return price;

      }

    }

  }



  // Alternative pricing fields

  const altFields = ['price', 'rate', 'cost', 'fee', 'amount'];

  for (const field of altFields) {

    if (creator?.[field] !== undefined && creator?.[field] !== null) {

      const value = creator[field];

      if (typeof value === 'number' && !isNaN(value) && value > 0) return value;

      if (typeof value === 'string' && value.trim()) return value;

    }

  }



  // Check professionalInfo for pricing

  if (creator?.professionalInfo?.pricing) {

    const profPricing = creator.professionalInfo.pricing;

    if (profPricing.basic) {

      const basicPrice = profPricing.basic.price || profPricing.basic;

      if (typeof basicPrice === 'number' && !isNaN(basicPrice) && basicPrice > 0) return basicPrice;

      if (typeof basicPrice === 'string' && basicPrice.trim()) return basicPrice;

    }

  }



  console.log('💰 Pricing Debug - No valid price found, returning undefined');

  return undefined;

};



// Category normalization function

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



// Helper function to deduplicate creators by username or ID

function deduplicateCreators(creators: any[]): any[] {

  const seen = new Set<string>();

  return creators.filter((creator) => {

    const username = creator.username || creator.personalInfo?.username || '';

    const id = creator._id || creator.id || '';

    

    // Create a unique key for this creator

    const key = username || id || Math.random().toString();

    

    if (seen.has(key)) {

      return false; // Skip duplicates

    }

    

    seen.add(key);

    return true; // Keep first occurrence

  });

}



// Enhanced search scoring and ranking function

function rankSearchResults(creators: any[], query: string, userPreferences?: any): any[] {

  const queryLower = query.toLowerCase();

  

  return creators.map(creator => {

    let score = 0;

    

    // Name matching (highest priority)

    const name = (creator.name || creator.personalInfo?.username || '').toLowerCase();

    const username = (creator.username || creator.personalInfo?.username || '').toLowerCase();

    

    if (name.includes(queryLower)) score += 100;

    if (username.includes(queryLower)) score += 90;

    if (name.startsWith(queryLower)) score += 20; // Bonus for prefix match

    if (username.startsWith(queryLower)) score += 15;

    

    // Category matching

    const categories = creator.professionalInfo?.categories || creator.category || [];

    if (Array.isArray(categories)) {

      categories.forEach(cat => {

        if (cat.toLowerCase().includes(queryLower)) score += 50;

      });

    } else if (categories.toLowerCase().includes(queryLower)) {

      score += 50;

    }

    

    // Tag matching

    const tags = creator.professionalInfo?.tags || [];

    if (Array.isArray(tags)) {

      tags.forEach(tag => {

        if (tag.toLowerCase().includes(queryLower)) score += 30;

      });

    }

    

    // Description matching

    const description = (creator.description || creator.descriptionFaq?.briefDescription || creator.personalInfo?.bio || '').toLowerCase();

    if (description.includes(queryLower)) score += 25;

    

    // Content type matching

    const contentTypes = creator.professionalInfo?.contentTypes || [];

    if (Array.isArray(contentTypes)) {

      contentTypes.forEach(ct => {

        if (ct.toLowerCase().includes(queryLower)) score += 40;

      });

    }

    

    // Social media platform matching

    const socialMedia = creator.socialMedia?.socialProfiles || {};

    Object.keys(socialMedia).forEach(platform => {

      if (platform.toLowerCase().includes(queryLower)) score += 35;

    });

    

    // Quality indicators (bonus points)

    if (creator.rating && creator.rating >= 4.5) score += 15;

    if (creator.metrics?.profileMetrics?.projectsCompleted > 10) score += 10;

    if (creator.metrics?.ratings?.count > 50) score += 8;

    

    // User preference matching (if available)

    if (userPreferences) {

      if (userPreferences.category && categories.includes(userPreferences.category)) score += 25;

      if (userPreferences.budget && creator.startingPrice) {

        const price = parseFloat(creator.startingPrice.toString().replace(/[^\d.]/g, ''));

        if (price <= userPreferences.budget) score += 20;

      }

    }

    

    return { ...creator, searchScore: score };

  }).sort((a, b) => (b.searchScore || 0) - (a.searchScore || 0)); // Sort by score descending

}



// Smart query expansion for better search coverage

function expandSearchQuery(query: string): string[] {

  const expansions = [];

  const queryLower = query.toLowerCase();

  

  // Add original query

  expansions.push(query);

  

  // Common synonyms and variations

  const synonyms: Record<string, string[]> = {

    'fashion': ['style', 'clothing', 'beauty', 'outfit', 'trend'],

    'tech': ['technology', 'gadget', 'software', 'app', 'digital'],

    'fitness': ['health', 'workout', 'exercise', 'gym', 'wellness'],

    'food': ['cooking', 'recipe', 'cuisine', 'chef', 'kitchen'],

    'travel': ['trip', 'vacation', 'journey', 'adventure', 'explore'],

    'gaming': ['game', 'stream', 'esports', 'player', 'gamer'],

    'music': ['song', 'artist', 'singer', 'band', 'audio'],

    'art': ['creative', 'design', 'painting', 'drawing', 'artist'],

    'business': ['entrepreneur', 'startup', 'company', 'corporate', 'professional'],

    'education': ['learning', 'teaching', 'course', 'tutorial', 'study']

  };

  

  // Add synonyms if query matches

  Object.entries(synonyms).forEach(([key, values]) => {

    if (queryLower.includes(key) || key.includes(queryLower)) {

      expansions.push(...values);

    }

  });

  

  // Add common variations

  if (queryLower.includes('photo')) expansions.push('photography', 'picture', 'image');

  if (queryLower.includes('video')) expansions.push('filming', 'recording', 'content');

  if (queryLower.includes('blog')) expansions.push('writing', 'article', 'post');

  

  return [...new Set(expansions)]; // Remove duplicates

}



const POPUP_DISMISS_KEY = 'brand_signup_popup_dismissed_at';

const POPUP_TIMEOUT = 4 * 60 * 1000; // 4 minutes in ms



export function Dashboard() {

  const router = useRouter();

  const { toggleLike } = useCreatorStore();

  const { user, isAuthenticated } = useAuth();

  const [showBrandPopup, setShowBrandPopup] = useState(false);

  const popupTimerRef = useRef<NodeJS.Timeout | null>(null);



  // Categories State

  const [categories, setCategories] = useState<{ name: string; subcategories: { name: string }[] }[]>([]);

  const [categoriesLoading, setCategoriesLoading] = useState(true);

  const [categoriesError, setCategoriesError] = useState<string | null>(null);



  // Top Creators State

  const [topCreatorsList, setTopCreatorsList] = useState<any[]>([]);

  const [topCreatorsLoading, setTopCreatorsLoading] = useState(true);

  const [topCreatorsError, setTopCreatorsError] = useState<string | null>(null);

  const [lastRefreshTime, setLastRefreshTime] = useState<number>(Date.now());

  const [refreshInterval, setRefreshInterval] = useState<NodeJS.Timeout | null>(null);

  const [viewedCreators, setViewedCreators] = useState<Set<string>>(new Set());



  // Match Data State

  const [matches, setMatches] = useState<any[]>([]);

  const [matchesLoading, setMatchesLoading] = useState(false);

  const [matchesError, setMatchesError] = useState<string | null>(null);



  // Shuffle matches for brand view

  function shuffleArray(array: any[]) {

    const arr = array.slice();

    for (let i = arr.length - 1; i > 0; i--) {

      const j = Math.floor(Math.random() * (i + 1));

      [arr[i], arr[j]] = [arr[j], arr[i]];

    }

    return arr;

  }

  const shuffledMatches = shuffleArray(matches);



  // Enhanced creator selection algorithm with multiple strategies

  const selectCreatorsWithStrategy = (creators: any[], strategy: 'random' | 'weighted' | 'new' | 'popular' = 'weighted'): any[] => {

    if (creators.length <= 3) return creators;



    switch (strategy) {

      case 'random':

        return shuffleArray([...creators]).slice(0, 3);

      

      case 'new':

        // Prioritize newer creators (those with fewer views/interactions)

        const sortedByNew = [...creators].sort((a, b) => {

          const aViews = a.totalViews || a.views || 0;

          const bViews = b.totalViews || b.views || 0;

          return aViews - bViews;

        });

        return sortedByNew.slice(0, 3);

      

      case 'popular':

        // Prioritize popular creators (those with more views/interactions)

        const sortedByPopular = [...creators].sort((a, b) => {

          const aViews = a.totalViews || a.views || 0;

          const bViews = b.totalViews || b.views || 0;

          return bViews - aViews;

        });

        return sortedByPopular.slice(0, 3);

      

      case 'weighted':

      default:

        // Weighted algorithm: 40% new creators, 30% random, 30% popular

        const newCreators: any[] = selectCreatorsWithStrategy(creators, 'new').slice(0, 1);

        const randomCreators: any[] = selectCreatorsWithStrategy(creators, 'random').slice(0, 1);

        const popularCreators: any[] = selectCreatorsWithStrategy(creators, 'popular').slice(0, 1);

        

        // Combine and shuffle to avoid predictable order

        const combined: any[] = [...newCreators, ...randomCreators, ...popularCreators];

        return shuffleArray(combined).slice(0, 3);

    }

  };



  // Get rotation strategy based on time and user behavior

  const getRotationStrategy = (): 'random' | 'weighted' | 'new' | 'popular' => {

    const now = Date.now();

    const timeSinceLastRefresh = now - lastRefreshTime;

    

    // If user has viewed many creators, prioritize new ones

    if (viewedCreators.size > 5) {

      return 'new';

    }

    

    // If it's been more than 5 minutes, show new creators

    if (timeSinceLastRefresh > 5 * 60 * 1000) {

      return 'new';

    }

    

    // If it's been more than 2 minutes, use weighted approach

    if (timeSinceLastRefresh > 2 * 60 * 1000) {

      return 'weighted';

    }

    

    // Otherwise, use random for variety

    return 'random';

  };



  // Track when user views a creator profile

  const trackCreatorView = (creatorId: string) => {

    setViewedCreators(prev => new Set([...prev, creatorId]));

    

    // Store in localStorage for persistence

    if (typeof window !== 'undefined') {

      const stored = localStorage.getItem('viewedCreators');

      const viewed = stored ? JSON.parse(stored) : [];

      if (!viewed.includes(creatorId)) {

        viewed.push(creatorId);

        localStorage.setItem('viewedCreators', JSON.stringify(viewed.slice(-20))); // Keep last 20

      }

    }

  };






  // Function to handle creator card clicks and show similar creators

  const handleCreatorClick = async (creator: any) => {

    // Get the primary category from the creator

    const primaryCategory = creator.categories?.[0] || creator.category || 'creator';

    

    // Create a search query based on the creator's category

    const searchQuery = `similar to ${primaryCategory} creators`;

    


    

    // Fetch similar creators based on the category

    await fetchSimilarCreators(searchQuery, []);

  };



  // Recommendations State

  const [recommendations, setRecommendations] = useState<any[]>([]);

  const [recommendationsLoading, setRecommendationsLoading] = useState(false);



  // Helpers to compute rating/reviewCount robustly

  const toNumber = (value: any): number => {

    if (typeof value === 'number') return value;

    if (typeof value === 'string') {

      const parsed = parseFloat(value);

      return isNaN(parsed) ? NaN : parsed;

    }

    return NaN;

  };



  const computeReviewCount = (creator: any): number => {

    if (Array.isArray(creator?.reviews)) return creator.reviews.length;

    const metricsCount = creator?.metrics?.ratings?.count;

    if (typeof metricsCount === 'number') return metricsCount;

    if (typeof creator?.reviewCount === 'number') return creator.reviewCount;

    return 0;

  };



  const computeRating = (creator: any): number => {

    const explicit = toNumber(creator?.rating);

    if (!isNaN(explicit) && explicit > 0) return explicit;



    const metricsAvg = toNumber(creator?.metrics?.ratings?.average);

    if (!isNaN(metricsAvg) && metricsAvg > 0) return metricsAvg;



    // Try alternative average fields

    const altAvg = toNumber(creator?.metrics?.averageRating ?? creator?.averageRating);

    if (!isNaN(altAvg) && altAvg > 0) return altAvg;



    // Compute from reviews array if available

    if (Array.isArray(creator?.reviews) && creator.reviews.length > 0) {

      const withNumbers = creator.reviews

        .map((r: any) => toNumber(r?.rating))

        .filter((n: number) => !isNaN(n));

      if (withNumbers.length > 0) {

        const sum = withNumbers.reduce((acc: number, n: number) => acc + n, 0);

        return sum / withNumbers.length;

      }

    }

    return 0;

  };



  // Profiles You May Like State

  const [profilesYouMayLike, setProfilesYouMayLike] = useState<any[]>([]);

  const [profilesYouMayLikeLoading, setProfilesYouMayLikeLoading] = useState(false);



  // Best Creators State

  const [bestCreators, setBestCreators] = useState<any[]>([]);

  const [bestCreatorsLoading, setBestCreatorsLoading] = useState(false);

  

  // Tags and Content Types State

  const [availableTags, setAvailableTags] = useState<Array<{tag: string, count: number}>>([]);

  const [availableContentTypes, setAvailableContentTypes] = useState<Array<{contentType: string, count: number}>>([]);

  const [tagBasedRecommendations, setTagBasedRecommendations] = useState<any[]>([]);

  const [trendingCategoriesRecommendations, setTrendingCategoriesRecommendations] = useState<any[]>([]);

  const [contentTypeBasedRecommendations, setContentTypeBasedRecommendations] = useState<any[]>([]);

  

  // Search-based recommendations state

  const [searchBasedRecommendations, setSearchBasedRecommendations] = useState<any[]>([]);

  const [searchHistory, setSearchHistory] = useState<string[]>([]);

  const [recentSearches, setRecentSearches] = useState<Array<{query: string, timestamp: number}>>([]);

  const [searchHistoryLoading, setSearchHistoryLoading] = useState(false);



  // Similar to section state

  const [similarToResults, setSimilarToResults] = useState<any[]>([]);

  const [similarToLoading, setSimilarToLoading] = useState(false);

  const [showSimilarTo, setShowSimilarTo] = useState(false);

  const [persistentSearchQuery, setPersistentSearchQuery] = useState<string>('');



  // Function to fetch top creators from backend with enhanced rotation

  const fetchTopCreators = async (forceRefresh: boolean = false) => {

    setTopCreatorsLoading(true);

    setTopCreatorsError(null);

    try {

      const creators = await getPublishedCreators();

      console.log('🎯 Dashboard Debug - Received creators from getPublishedCreators:', creators);

      

      // Filter only active profiles. Backend returns published items and may omit fields,

      // so treat missing publish fields as published while excluding deactivated ones.

      const publishedCreators = creators.filter((creator: any) => {

        const isActive = creator?.isActive !== false;

        const statusOk = creator?.status ? creator.status === 'published' : true;

        const publishInfoOk =

          creator?.publishInfo && typeof creator.publishInfo.isPublished !== 'undefined'

            ? creator.publishInfo.isPublished === true

            : true;

        return isActive && statusOk && publishInfoOk;

      });

      

      publishedCreators.forEach((creator: any, index: number) => {

        console.log(`🎯 Dashboard Debug - Published Creator ${index + 1}:`, {

          name: creator.userId?.fullName || creator.personalInfo?.username,

          categories: creator.professionalInfo?.categories,

          category: creator.professionalInfo?.category,

          status: creator.status,

          isPublished: creator.publishInfo?.isPublished

        });

      });

      

      // Use enhanced selection algorithm instead of simple shuffle

      const strategy = forceRefresh ? 'new' : getRotationStrategy();

      const selectedCreators = selectCreatorsWithStrategy(publishedCreators, strategy);

      

      console.log(`🎯 Dashboard Debug - Using strategy: ${strategy}, Selected ${selectedCreators.length} creators`);

      

      setTopCreatorsList(selectedCreators);

      setLastRefreshTime(Date.now());

    } catch (err) {

      setTopCreatorsError("Failed to load top creators");

    } finally {

      setTopCreatorsLoading(false);

    }

  };



  // Manual refresh function for user-triggered updates

  const refreshCreators = () => {

    fetchTopCreators(true);

    toast.success('Discovering new creators for you!', {

      duration: 2000,

      position: 'top-right',

    });

  };



  // Function to fetch similar creators based on search query

  const fetchSimilarCreators = async (query: string, currentSearchResults: any[] = []) => {

    if (!query.trim() || query.trim().length < 2) {

      // Don't hide the section, just don't fetch new results

      return;

    }



    setSimilarToLoading(true);

    try {

      // Get all published creators first

      const allCreators = await getPublishedCreators();

      

      // Filter active creators

      const publishedCreators = allCreators.filter((creator: any) => {

        const isActive = creator?.isActive !== false;

        const statusOk = creator?.status ? creator.status === 'published' : true;

        const publishInfoOk =

          creator?.publishInfo && typeof creator.publishInfo.isPublished !== 'undefined'

            ? creator.publishInfo.isPublished === true

            : true;

        return isActive && statusOk && publishInfoOk;

      });



      // Find similar creators using enhanced ranking

      const similarCreators = rankSearchResults(publishedCreators, query);

      

      // Use currentSearchResults if provided, otherwise use searchResults state

      const mainResults = currentSearchResults.length > 0 ? currentSearchResults : searchResults;

      

      // Take top 8 similar creators (excluding exact matches from main search)

      let filteredSimilar = similarCreators

        .filter(creator => {

          // Exclude creators that are already in main search results

          const isInMainResults = mainResults.some(mainCreator => 

            (mainCreator.username || mainCreator.personalInfo?.username) === 

            (creator.username || creator.personalInfo?.username)

          );

          return !isInMainResults;

        })

        .slice(0, 8);



      // If no similar creators after filtering, show top similar creators anyway

      if (filteredSimilar.length === 0 && similarCreators.length > 0) {

        filteredSimilar = similarCreators.slice(0, 8);

      }



      setSimilarToResults(filteredSimilar);

      setShowSimilarTo(filteredSimilar.length > 0);

      

      // Store the search query persistently so section remains visible

      if (filteredSimilar.length > 0) {

        setPersistentSearchQuery(query);

        

        // Store in localStorage for persistence across page reloads

        if (typeof window !== 'undefined') {

          localStorage.setItem('persistentSearchQuery', query);

        }

        


        


        

        toast.success(`Found ${filteredSimilar.length} similar creators!`, {

          duration: 3000,

          position: 'top-right',

        });

      }

      



    } catch (error) {

      console.error('Error fetching similar creators:', error);

      setSimilarToResults([]);

      setShowSimilarTo(false);

    } finally {

      setSimilarToLoading(false);

    }

  };



  // Function to fetch categories from backend

  const fetchCategories = async () => {

    setCategoriesLoading(true);

    setCategoriesError(null);

    try {

      const cats = await getCategories();

      // Normalize and deduplicate

      const normalizedMap = new Map();

      cats.forEach((cat: any) => {

        const normName = normalizeCategoryName(cat.name);

        if (!normalizedMap.has(normName)) {

          normalizedMap.set(normName, { ...cat, name: normName });

        }

      });

      setCategories(Array.from(normalizedMap.values()));

    } catch (err) {

      setCategoriesError("Failed to load categories");

    } finally {

      setCategoriesLoading(false);

    }

  };



  useEffect(() => {

    document.title = "Home | Creator Platform";

    

    // Clear search query from localStorage on page reload and reset search state

    if (typeof window !== 'undefined') {

      localStorage.removeItem("searchQuery");

    }

    

    // Reset search-related state on page reload

    setSearchResults([]);

    setShowSearchResults(false);

    setShowLiveResults(false);

    setShowSuggestions(false);

    

    // Load viewed creators from localStorage

    if (typeof window !== 'undefined') {

      const stored = localStorage.getItem('viewedCreators');

      if (stored) {

        const viewed = JSON.parse(stored);

        setViewedCreators(new Set(viewed));

      }

      

      // Load persistent search query for similar section

      const persistentQuery = localStorage.getItem('persistentSearchQuery');

      if (persistentQuery) {

        setPersistentSearchQuery(persistentQuery);

        setShowSimilarTo(true);

        // Fetch similar creators for the persistent query

        fetchSimilarCreators(persistentQuery, []);

      }

    }

    

    // Load search history from backend

    const loadSearchHistory = async () => {

      if (isAuthenticated && user?.role === 'brand') {

        setSearchHistoryLoading(true);

        try {

          const recentSearchesData = await getRecentSearches(10);

          const formattedSearches = recentSearchesData.map((search: any) => ({

            query: search.query,

            timestamp: new Date(search.createdAt).getTime()

          }));

          setRecentSearches(formattedSearches);

          setSearchHistory(formattedSearches.map((s: any) => s.query));

        } catch (error) {

          console.error('Error loading search history from backend:', error);

          // Fallback to localStorage

          try {

            const savedSearches = localStorage.getItem('recentSearches');

            const savedHistory = localStorage.getItem('searchHistory');

            if (savedSearches) {

              setRecentSearches(JSON.parse(savedSearches));

            }

            if (savedHistory) {

              setSearchHistory(JSON.parse(savedHistory));

            }

          } catch (localError) {

            console.error('Error loading search history from localStorage:', localError);

          }

        } finally {

          setSearchHistoryLoading(false);

        }

      }

    };

    

    loadSearchHistory();

    

    // Fetch categories

    fetchCategories();

    

    // Fetch top creators

    fetchTopCreators();

    

    // Fetch matches for brand user

    if (isAuthenticated && user?.role === 'brand' && user?._id) {

      setMatchesLoading(true);

      fetchBrandMatches(user._id)

        .then(setMatches)

        .catch(() => {

          // Set empty matches array instead of error

          setMatches([]);

          // Don't set error message

        })

        .finally(() => setMatchesLoading(false));

    }

  }, [isAuthenticated, user]);

  

  // Add an effect to reload creators when the page is refreshed

  useEffect(() => {

    // Add event listener for page visibility change

    const handleVisibilityChange = () => {

      if (document.visibilityState === 'visible') {

        // Reload creators when page becomes visible (including refresh)

        fetchTopCreators();

      }

    };

    

    document.addEventListener('visibilitychange', handleVisibilityChange);

    

    // Clean up the event listener

    return () => {

      document.removeEventListener('visibilitychange', handleVisibilityChange);

    };

  }, []);



  // Auto-refresh creators every 3 minutes for better user experience

  useEffect(() => {

    const interval = setInterval(() => {

      fetchTopCreators();

    }, 3 * 60 * 1000); // 3 minutes



    setRefreshInterval(interval);



    return () => {

      if (interval) {

        clearInterval(interval);

      }

    };

  }, []);



  useEffect(() => {

    if (isAuthenticated && user?.role === 'brand' && user?._id) {

      // Check if brand preference already exists

      getBrandPreference(user._id)

        .then(() => setShowBrandPopup(false))

        .catch(() => {

          // Check localStorage for last dismissed time

          const lastDismissed = localStorage.getItem(POPUP_DISMISS_KEY);

          if (lastDismissed && Date.now() - Number(lastDismissed) < POPUP_TIMEOUT) {

            setShowBrandPopup(false);

            // Set a timer for the remaining time to show the popup automatically

            if (popupTimerRef.current) clearTimeout(popupTimerRef.current);

            popupTimerRef.current = setTimeout(() => {

              setShowBrandPopup(true);

            }, POPUP_TIMEOUT - (Date.now() - Number(lastDismissed)));

          } else {

            setShowBrandPopup(true);

          }

        });

    }

    return () => {

      if (popupTimerRef.current) clearTimeout(popupTimerRef.current);

    };

  }, [isAuthenticated, user]);



  useEffect(() => {

    if (isAuthenticated && user?.role === 'brand') {

      setRecommendationsLoading(true);

      let recent: string[] = [];

      try {

        recent = JSON.parse(localStorage.getItem('recentlyViewedCreators') || '[]');

      } catch (e) {

        recent = [];

      }

      

      // Generate recommendations based on search history

      const generateHistoryBasedRecommendations = async () => {

        if (searchHistory.length > 0) {

          // Use the most recent search for recommendations

          const latestSearch = searchHistory[0];

          await generateSearchBasedRecommendations(latestSearch);

        }

      };

      

      getDashboardRecommendations(recent)

        .then(creators => {

          // Filter only active profiles; treat missing publish fields as published

          const publishedCreators = creators.filter((creator: any) => {

            const isActive = creator?.isActive !== false;

            const statusOk = creator?.status ? creator.status === 'published' : true;

            const publishInfoOk =

              creator?.publishInfo && typeof creator.publishInfo.isPublished !== 'undefined'

                ? creator.publishInfo.isPublished === true

                : true;

            return isActive && statusOk && publishInfoOk;

          });

          setRecommendations(publishedCreators);

        })

        .catch(() => setRecommendations([]))

        .finally(() => setRecommendationsLoading(false));



      setProfilesYouMayLikeLoading(true);

      getProfilesYouMayLike()

        .then(creators => {

          const publishedCreators = creators.filter((creator: any) => {

            const isActive = creator?.isActive !== false;

            const statusOk = creator?.status ? creator.status === 'published' : true;

            const publishInfoOk =

              creator?.publishInfo && typeof creator.publishInfo.isPublished !== 'undefined'

                ? creator.publishInfo.isPublished === true

                : true;

            return isActive && statusOk && publishInfoOk;

          });

          setProfilesYouMayLike(publishedCreators);

        })

        .catch(() => setProfilesYouMayLike([]))

        .finally(() => setProfilesYouMayLikeLoading(false));

        

      // Generate history-based recommendations

      generateHistoryBasedRecommendations();

    }

  }, [isAuthenticated, user, searchHistory]);

  

  // Fetch tags and content types from backend

  useEffect(() => {

    const fetchBackendData = async () => {

      try {

        console.log('📡 Fetching tags and content types from backend...');

        

        // Fetch tags from backend

        const tagsResponse = await getAvailableTags();

        console.log('📡 Tags fetched from backend:', tagsResponse);

        setAvailableTags(Array.isArray(tagsResponse) ? tagsResponse : []);

        

        // Fetch content types from backend

        const contentTypesResponse = await getAvailableContentTypes();

        console.log('📡 Content types fetched from backend:', contentTypesResponse);

        setAvailableContentTypes(Array.isArray(contentTypesResponse) ? contentTypesResponse : []);

        

      } catch (error) {

        console.error('❌ Error fetching backend data:', error);

        // Fallback to empty arrays if backend fails

        setAvailableTags([]);

        setAvailableContentTypes([]);

      }

    };

    

    fetchBackendData();

  }, []);

  





  useEffect(() => {

    if (isAuthenticated && user?.role === 'brand') {

      setBestCreatorsLoading(true);

      

      // Fetch tags, content types, and categories for enhanced recommendations

      Promise.all([

        getAvailableTags(),

        getAvailableContentTypes(),

        getCategories()

      ]).then(([tags, contentTypes, cats]) => {

        setAvailableTags(tags);

        setAvailableContentTypes(contentTypes);

        

        // Update categories state for display and get trending categories

        if (cats.length > 0) {

          const normalizedMap = new Map();

          cats.forEach((cat: any) => {

            const normName = normalizeCategoryName(cat.name);

            if (!normalizedMap.has(normName)) {

              normalizedMap.set(normName, { ...cat, name: normName });

            }

          });

          const normalizedCategories = Array.from(normalizedMap.values());

          setCategories(normalizedCategories);

          

          // Get trending categories recommendations (top trending category) - only published profiles

          const topCategory = normalizedCategories[0]?.name;

          if (topCategory) {

            getFilteredCreators({ category: topCategory, limit: 6 })

            .then(result => {

              // Filter only active profiles; treat missing publish fields as published

              const publishedCreators = result.creators.filter((creator: any) => {

                const isActive = creator?.isActive !== false;

                const statusOk = creator?.status ? creator.status === 'published' : true;

                const publishInfoOk =

                  creator?.publishInfo && typeof creator.publishInfo.isPublished !== 'undefined'

                    ? creator.publishInfo.isPublished === true

                    : true;

                return isActive && statusOk && publishInfoOk;

              });

              setTrendingCategoriesRecommendations(publishedCreators);

            })

            .catch(() => setTrendingCategoriesRecommendations([]));

          }

        }

        

        // Keep tag-based recommendations for backward compatibility

        if (tags.length > 0) {

          const topTags = tags.slice(0, 3).map((t: {tag: string, count: number}) => t.tag);

          getFilteredCreators({ tags: topTags, limit: 6 })

            .then(result => {

              // Filter only active profiles; treat missing publish fields as published

              const publishedCreators = result.creators.filter((creator: any) => {

                const isActive = creator?.isActive !== false;

                const statusOk = creator?.status ? creator.status === 'published' : true;

                const publishInfoOk =

                  creator?.publishInfo && typeof creator.publishInfo.isPublished !== 'undefined'

                    ? creator.publishInfo.isPublished === true

                    : true;

                return isActive && statusOk && publishInfoOk;

              });

              setTagBasedRecommendations(publishedCreators);

            })

            .catch(() => setTagBasedRecommendations([]));

        }

        

        // Get content type-based recommendations (top 3 content types) - only published profiles

        if (contentTypes.length > 0) {

          const topContentTypes = contentTypes.slice(0, 3).map((ct: {contentType: string, count: number}) => ct.contentType);

          getFilteredCreators({ contentTypes: topContentTypes, limit: 6 })

            .then(result => {

              const publishedCreators = result.creators.filter((creator: any) => {

                const isActive = creator?.isActive !== false;

                const statusOk = creator?.status ? creator.status === 'published' : true;

                const publishInfoOk =

                  creator?.publishInfo && typeof creator.publishInfo.isPublished !== 'undefined'

                    ? creator.publishInfo.isPublished === true

                    : true;

                return isActive && statusOk && publishInfoOk;

              });

              setContentTypeBasedRecommendations(publishedCreators);

            })

            .catch(() => setContentTypeBasedRecommendations([]));

        }

      }).catch(() => {

        setAvailableTags([]);

        setAvailableContentTypes([]);

      });

      

      getBestCreatorsForBrand()

        .then(creators => {

          // Filter only active profiles (treat missing publish fields as published)

          const publishedCreators = creators.filter((creator: any) => {

            const isActive = creator?.isActive !== false;

            const statusOk = creator?.status ? creator.status === 'published' : true;

            const publishInfoOk =

              creator?.publishInfo && typeof creator.publishInfo.isPublished !== 'undefined'

                ? creator.publishInfo.isPublished === true

                : true;

            return isActive && statusOk && publishInfoOk;

          });

          setBestCreators(publishedCreators);

        })

        .catch(() => setBestCreators([]))

        .finally(() => setBestCreatorsLoading(false));

    }

  }, [isAuthenticated, user]);



  const handleBrandPopupClose = () => {

    setShowBrandPopup(false);

    localStorage.setItem(POPUP_DISMISS_KEY, Date.now().toString());

    // Set a timer to show the popup again after 4 minutes

    if (popupTimerRef.current) clearTimeout(popupTimerRef.current);

    popupTimerRef.current = setTimeout(() => {

      setShowBrandPopup(true);

    }, POPUP_TIMEOUT);

    

    // Instead of reloading, show general creator recommendations

    if (isAuthenticated && user?.role === 'brand') {

      setBestCreatorsLoading(true);

      

      // Try to get brand-specific creators first, fallback to general recommendations

      getBestCreatorsForBrand()

        .then(creators => {

          if (creators && creators.length > 0) {

            // Filter only published profiles

            const publishedCreators = creators.filter((creator: any) => 

              creator.status === 'published' && 

              creator.publishInfo?.isPublished === true &&

              creator.isActive !== false

            );

            setBestCreators(publishedCreators);

          } else {

            // Fallback: Use general published creators as recommendations

            return getPublishedCreators().then(generalCreators => {

              // Filter only active profiles and shuffle (treat missing publish fields as published)

              const publishedCreators = generalCreators.filter((creator: any) => {

                const isActive = creator?.isActive !== false;

                const statusOk = creator?.status ? creator.status === 'published' : true;

                const publishInfoOk =

                  creator?.publishInfo && typeof creator.publishInfo.isPublished !== 'undefined'

                    ? creator.publishInfo.isPublished === true

                    : true;

                return isActive && statusOk && publishInfoOk;

              });

              const shuffled = publishedCreators.sort(() => 0.5 - Math.random());

              setBestCreators(shuffled.slice(0, 6));

            });

          }

        })

        .catch(() => {

          // If brand-specific API fails, use general published creators

          getPublishedCreators()

            .then(generalCreators => {

              // Filter only active profiles and shuffle (treat missing publish fields as published)

              const publishedCreators = generalCreators.filter((creator: any) => {

                const isActive = creator?.isActive !== false;

                const statusOk = creator?.status ? creator.status === 'published' : true;

                const publishInfoOk =

                  creator?.publishInfo && typeof creator.publishInfo.isPublished !== 'undefined'

                    ? creator.publishInfo.isPublished === true

                    : true;

                return isActive && statusOk && publishInfoOk;

              });

              const shuffled = publishedCreators.sort(() => 0.5 - Math.random());

              setBestCreators(shuffled.slice(0, 6));

            })

            .catch(() => setBestCreators([]))

        })

        .finally(() => setBestCreatorsLoading(false));

    }

    

    // Remove the page reload

    // window.location.reload();

  };



  const handleBrandPopupSubmit = async (data: any) => {

    setShowBrandPopup(false);

    // --- Send data to backend ---

    try {

      if (!user || !user._id) throw new Error('User not found');

      const payload = {

        brandId: user._id,

        category: Array.isArray(data.category) ? data.category.join(',') : data.category,

        marketingCampaignType: data.marketingCampaignType,

        physicalAppearanceRequirement: data.physicalAppearance,

        ageTargeting: (data.targetAgeRanges || []).join(','),

        genderTargeting: (data.targetGenders || []).join(','),

        socialMediaPreferences: data.socialMediaPreferences,

        budget: Number(data.budgetMax || data.budgetMin || 0),

      };

      await createBrandPreference(payload);

      toast.success('Preferences saved!');

      setShowBrandPopup(false); // Hide popup after successful submit

      window.location.reload(); // Refresh the page after submit

    } catch (err: any) {

      toast.error('Failed to save preferences: ' + (err?.message || 'Unknown error'));

    }

  };



  // Hero Section Data

  const heroStats = [

    { value: "12K+", label: "NETWORKS" },

    { value: "76K+", label: "BRANDS" },

    { value: "55K+", label: "CREATORS" },

  ];



  // Top Creators Data

  const topCreators: Creator[] = [

    // Fashion & Beauty Creators

    {

      id: "@stylemaven",

      name: "Style Maven",

      username: "@stylemaven",

      level: "Level 1 Creator",

      category: "Fashion & Beauty",

      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",

      coverImage:

        "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04",

      description:

        "Fashion blogger and style consultant specializing in sustainable fashion",

      rating: 4.9,

      reviews: 485,

      startingPrice: "₹45000",

      location: "Mumbai, India",

      isLiked: false,

    },

    {

      id: "@beautyqueen",

      name: "Beauty Expert",

      username: "@beautyqueen",

      level: "Level 2 Creator",

      category: "Fashion & Beauty",

      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80",

      coverImage:

        "https://images.unsplash.com/photo-1512496015851-a90fb38ba796",

      description: "Professional makeup artist and beauty influencer",

      rating: 4.8,

      reviews: 380,

      startingPrice: "₹40000",

      location: "Delhi, India",

      isLiked: false,

    },



    // Tech Creators

    {

      id: "@techguru",

      name: "Tech Guru",

      username: "@techguru",

      level: "Level 3 Creator",

      category: "Tech",

      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",

      coverImage:

        "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634",

      description: "Tech reviewer and gadget specialist",

      rating: 4.9,

      reviews: 450,

      startingPrice: "₹55000",

      location: "Mumbai, India",

      isLiked: false,

    },

    {

      id: "@codemaster",

      name: "Code Master",

      username: "@codemaster",

      level: "Level 2 Creator",

      category: "Tech",

      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",

      coverImage: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0",

      description: "Software developer and tech educator",

      rating: 4.7,

      reviews: 320,

      startingPrice: "₹48000",

      location: "Delhi, India",

      isLiked: false,

    },



    // Travel Creators

    {

      id: "@wanderlust",

      name: "Wanderlust",

      username: "@wanderlust",

      level: "Level 2 Creator",

      category: "Travel",

      avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6",

      coverImage:

        "https://images.unsplash.com/photo-1488646953014-85cb44e25828",

      description: "Travel blogger exploring hidden gems worldwide",

      rating: 4.8,

      reviews: 410,

      startingPrice: "₹42000",

      location: "Mumbai, India",

      isLiked: false,

    },

    {

      id: "@globetrotter",

      name: "Globe Trotter",

      username: "@globetrotter",

      level: "Level 1 Creator",

      category: "Travel",

      avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61",

      coverImage:

        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",

      description: "Adventure travel and photography expert",

      rating: 4.6,

      reviews: 280,

      startingPrice: "₹38000",

      location: "Delhi, India",

      isLiked: false,

    },



    // Fitness & Health Creators

    {

      id: "@fitnesspro",

      name: "Fitness Pro",

      username: "@fitnesspro",

      level: "Level 3 Creator",

      category: "Fitness & Health",

      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb",

      coverImage:

        "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",

      description: "Personal trainer and nutrition expert",

      rating: 4.9,

      reviews: 520,

      startingPrice: "₹50000",

      location: "Mumbai, India",

      isLiked: false,

    },

    {

      id: "@wellnessguide",

      name: "Wellness Guide",

      username: "@wellnessguide",

      level: "Level 2 Creator",

      category: "Fitness & Health",

      avatar: "https://images.unsplash.com/photo-1548142813-c348350df52b",

      coverImage:

        "https://images.unsplash.com/photo-1517130038641-a774d04afb3c",

      description: "Holistic health coach and yoga instructor",

      rating: 4.7,

      reviews: 340,

      startingPrice: "₹45000",

      location: "Delhi, India",

      isLiked: false,

    },



    // Music Creators

    {

      id: "@musicmaestro",

      name: "Music Maestro",

      username: "@musicmaestro",

      level: "Level 2 Creator",

      category: "Music",

      avatar: "https://images.unsplash.com/photo-1463453091185-61582044d556",

      coverImage:

        "https://images.unsplash.com/photo-1511735111819-9a3f7709049c",

      description: "Music producer and vocal coach",

      rating: 4.8,

      reviews: 390,

      startingPrice: "₹46000",

      location: "Mumbai, India",

      isLiked: false,

    },

    {

      id: "@rhythmmaster",

      name: "Rhythm Master",

      username: "@rhythmmaster",

      level: "Level 1 Creator",

      category: "Music",

      avatar: "https://images.unsplash.com/photo-1536321115970-5dfa13356211",

      coverImage:

        "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae",

      description: "DJ and electronic music producer",

      rating: 4.6,

      reviews: 260,

      startingPrice: "₹40000",

      location: "Delhi, India",

      isLiked: false,

    },



    // Gaming Creators

    {

      id: "@gamemaster",

      name: "Game Master",

      username: "@gamemaster",

      level: "Level 3 Creator",

      category: "Gaming",

      avatar: "https://images.unsplash.com/photo-1566492031773-4f4e44671857",

      coverImage: "https://images.unsplash.com/photo-1542751371-adc38448a05e",

      description: "Professional gamer and strategy guide creator",

      rating: 4.9,

      reviews: 480,

      startingPrice: "₹52000",

      location: "Mumbai, India",

      isLiked: false,

    },

    {

      id: "@streampro",

      name: "Stream Pro",

      username: "@streampro",

      level: "Level 2 Creator",

      category: "Gaming",

      avatar: "https://images.unsplash.com/photo-1557555187-23d685287bc3",

      coverImage:

        "https://images.unsplash.com/photo-1538481199705-c710c4e965fc",

      description: "Game streamer and community builder",

      rating: 4.7,

      reviews: 350,

      startingPrice: "₹44000",

      location: "Delhi, India",

      isLiked: false,

    },



    // Food & Cooking Creators

    {

      id: "@chefsupreme",

      name: "Chef Supreme",

      username: "@chefsupreme",

      level: "Level 2 Creator",

      category: "Food & Cooking",

      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80",

      coverImage: "https://images.unsplash.com/photo-1556910103-1c02745aae4d",

      description: "Professional chef and recipe developer",

      rating: 4.8,

      reviews: 430,

      startingPrice: "₹47000",

      location: "Mumbai, India",

      isLiked: false,

    },

    {

      id: "@foodartist",

      name: "Food Artist",

      username: "@foodartist",

      level: "Level 1 Creator",

      category: "Food & Cooking",

      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",

      coverImage:

        "https://images.unsplash.com/photo-1495521821757-a1efb6729352",

      description: "Food photographer and styling expert",

      rating: 4.6,

      reviews: 290,

      startingPrice: "₹41000",

      location: "Delhi, India",

      isLiked: false,

    },



    // Education Creators

    {

      id: "@learningpro",

      name: "Learning Pro",

      username: "@learningpro",

      level: "Level 3 Creator",

      category: "Education",

      avatar: "https://images.unsplash.com/photo-1507152832244-10d45c7eda57",

      coverImage:

        "https://images.unsplash.com/photo-1524178232363-1fb2b075b655",

      description: "Online course creator and education expert",

      rating: 4.9,

      reviews: 510,

      startingPrice: "₹54000",

      location: "Mumbai, India",

      isLiked: false,

    },

    {

      id: "@studyguide",

      name: "Study Guide",

      username: "@studyguide",

      level: "Level 2 Creator",

      category: "Education",

      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956",

      coverImage:

        "https://images.unsplash.com/photo-1523050854058-8df90110c9f1",

      description: "Academic tutor and study skills coach",

      rating: 4.7,

      reviews: 330,

      startingPrice: "₹43000",

      location: "Delhi, India",

      isLiked: false,

    },

  ];



  const [selectedCategory, setSelectedCategory] = useState(() => {

    if (typeof window !== 'undefined') {

      return localStorage.getItem("selectedCategory") || "All";

    }

    return "All";

  });



  const [selectedSearchCategory, setSelectedSearchCategory] = useState(() => {

    if (typeof window !== 'undefined') {

      return localStorage.getItem("selectedSearchCategory") || "All";

    }

    return "All";

  });



  const [searchQuery, setSearchQuery] = useState("");



  const handleCategorySelect = (category: string) => {

    setSelectedCategory(category);

    localStorage.setItem("selectedCategory", category);

  };



  const handleSearchCategorySelect = async (category: string) => {

    setSelectedSearchCategory(category);

    setIsCategoryDropdownOpen(false);

    localStorage.setItem("selectedSearchCategory", category);

    

    // Save category selection to search history for recommendations

    if (category !== "All Categories") {

      await saveSearchToHistory(category, 'category', { category });

      await generateSearchBasedRecommendations(category);

    }

  };



  // Function to save search to history

  const saveSearchToHistory = async (query: string, searchType: 'text' | 'category' | 'tag' | 'contentType' = 'text', filters?: any) => {

    if (!query.trim()) return;

    

    try {

      // Save to backend

      await saveSearchHistory({

        query: query.trim(),

        searchType,

        filters,

        resultsCount: 0 // Will be updated after search results

      });

      

      // Update local state

      const newSearch = { query: query.trim(), timestamp: Date.now() };

      const updatedSearches = [newSearch, ...recentSearches.filter(s => s.query !== query.trim())].slice(0, 10);

      setRecentSearches(updatedSearches);

      

      // Update search history for recommendations

      const uniqueQueries = [...new Set([query.trim(), ...searchHistory.filter(q => q !== query.trim())])].slice(0, 20);

      setSearchHistory(uniqueQueries);

    } catch (error) {

      console.error('Error saving search to history:', error);

      // Fallback to localStorage if backend fails

      const newSearch = { query: query.trim(), timestamp: Date.now() };

      const updatedSearches = [newSearch, ...recentSearches.filter(s => s.query !== query.trim())].slice(0, 10);

      setRecentSearches(updatedSearches);

      localStorage.setItem('recentSearches', JSON.stringify(updatedSearches));

      

      const uniqueQueries = [...new Set([query.trim(), ...searchHistory.filter(q => q !== query.trim())])].slice(0, 20);

      setSearchHistory(uniqueQueries);

      localStorage.setItem('searchHistory', JSON.stringify(uniqueQueries));

    }

  };



  // Function to generate search-based recommendations

  const generateSearchBasedRecommendations = async (searchQuery: string) => {

    try {

      // Get similar creators based on search query

      const result = await getFilteredCreators({ 

        search: searchQuery, 

        limit: 6,

        tags: searchQuery.toLowerCase().includes('tag') ? availableTags.slice(0, 3).map(t => t.tag) : [],

        contentTypes: searchQuery.toLowerCase().includes('content') || searchQuery.toLowerCase().includes('type') ? 

          availableContentTypes.slice(0, 3).map(ct => ct.contentType) : []

      });

      

      // Filter only active profiles (missing publish fields are treated as published)

      const publishedCreators = result.creators.filter((creator: any) => {

        const isActive = creator?.isActive !== false;

        const statusOk = creator?.status ? creator.status === 'published' : true;

        const publishInfoOk =

          creator?.publishInfo && typeof creator.publishInfo.isPublished !== 'undefined'

            ? creator.publishInfo.isPublished === true

            : true;

        return isActive && statusOk && publishInfoOk;

      });

      

      setSearchBasedRecommendations(publishedCreators);

    } catch (error) {

      console.error('Error generating search-based recommendations:', error);

      setSearchBasedRecommendations([]);

    }

  };



  // Function to generate real-time search suggestions

  const generateSearchSuggestions = async (query: string) => {

    if (query.trim().length < 2) {

      setSearchSuggestions([]);

      setShowSuggestions(false);

      setShowLiveResults(false);

      setShowSearchResults(false); // Don't show main search results for live search

      return;

    }



    setSuggestionsLoading(true);

    setShowSuggestions(true);



    try {

      // Generate comprehensive suggestions based on available data

      const suggestions: string[] = [];

      

      // Add category suggestions

      if (categories.length > 0) {

        const categoryMatches = categories

          .filter(cat => cat.name.toLowerCase().includes(query.toLowerCase()))

          .slice(0, 4)

          .map(cat => cat.name);

        suggestions.push(...categoryMatches);

      }

      

      // Add tag suggestions

      if (availableTags.length > 0) {

        const tagMatches = availableTags

          .filter(tag => tag.tag.toLowerCase().includes(query.toLowerCase()))

          .slice(0, 3)

          .map(tag => tag.tag);

        suggestions.push(...tagMatches);

      }

      

      // Add content type suggestions

      if (availableContentTypes.length > 0) {

        const contentTypeMatches = availableContentTypes

          .filter(ct => ct.contentType.toLowerCase().includes(query.toLowerCase()))

          .slice(0, 3)

          .map(ct => ct.contentType);

        suggestions.push(...contentTypeMatches);

      }

      

      // Add social media platform suggestions

      const socialMediaPlatforms = [

        'Instagram', 'YouTube', 'TikTok', 'Twitter', 'Facebook', 'LinkedIn', 'Snapchat'

      ];

      

      const socialMediaMatches = socialMediaPlatforms

        .filter(platform => platform.toLowerCase().includes(query.toLowerCase()))

        .slice(0, 2);

      suggestions.push(...socialMediaMatches);

      

      // Add popular search suggestions

      const popularSearches = [

        'fashion', 'beauty', 'tech', 'fitness', 'food', 'travel', 'gaming', 'music',

        'education', 'business', 'lifestyle', 'parenting', 'pets', 'art', 'photography'

      ];

      

      const popularMatches = popularSearches

        .filter(term => term.toLowerCase().includes(query.toLowerCase()))

        .slice(0, 3);

      suggestions.push(...popularMatches);

      

      // Add recent searches that match

      const recentMatches = recentSearches

        .filter(search => search.query.toLowerCase().includes(query.toLowerCase()))

        .slice(0, 3)

        .map(search => search.query);

      suggestions.push(...recentMatches);

      

      // Remove duplicates and limit results

      const uniqueSuggestions = [...new Set(suggestions)].slice(0, 10);

      setSearchSuggestions(uniqueSuggestions);

      

      // Trigger live search for creators

      if (debouncedSearch) {

        clearTimeout(debouncedSearch);

      }

      

      const newDebouncedSearch = setTimeout(async () => {

        await performLiveSearch(query);

      }, 300); // 300ms delay for better performance

      

      setDebouncedSearch(newDebouncedSearch);

      

    } catch (error) {

      console.error('Error generating search suggestions:', error);

      setSearchSuggestions([]);

    } finally {

      setSuggestionsLoading(false);

    }

  };

  

  // Function to perform live search for creators

  const performLiveSearch = async (query: string) => {

    if (query.trim().length < 2) return;

    

    setLiveSearchLoading(true);

    setShowLiveResults(true);

    setShowSearchResults(false); // Don't show main search results for live search

    

    try {

      console.log('🔍 Live search for:', query);

      

      // Enhanced search with multiple criteria

      const searchFilters = {

        search: query,

        limit: 6,

        tags: query.toLowerCase().includes('tag') ? availableTags.slice(0, 3).map(t => t.tag) : [],

        contentTypes: query.toLowerCase().includes('content') || query.toLowerCase().includes('type') ? 

          availableContentTypes.slice(0, 3).map(ct => ct.contentType) : [],

        platform: query.toLowerCase().includes('instagram') ? 'instagram' :

                 query.toLowerCase().includes('youtube') ? 'youtube' :

                 query.toLowerCase().includes('tiktok') ? 'tiktok' :

                 query.toLowerCase().includes('twitter') ? 'twitter' :

                 query.toLowerCase().includes('facebook') ? 'facebook' :

                 query.toLowerCase().includes('linkedin') ? 'linkedin' : undefined

      };

      

      console.log('🔍 Live Search Debug - Filters:', searchFilters);

      

      // Call backend API

      const result = await getFilteredCreators(searchFilters);

      

      console.log('🔍 Live Search Debug - Backend Response:', result);

      

      // Get creators from response and deduplicate

      const publishedCreators = result.creators || [];

      

      // Use helper function to deduplicate creators

      const uniqueCreators = deduplicateCreators(publishedCreators);

      

      // Apply enhanced ranking to live search results

      const rankedCreators = rankSearchResults(uniqueCreators, query, userPreferences);

      

      console.log('🔍 Live Search Debug - Ranked results:', rankedCreators);

      setLiveSearchResults(rankedCreators);

      

      // Don't automatically fetch similar creators for live search

      

    } catch (error) {

      console.error('Error performing live search:', error);

      setLiveSearchResults([]);

    } finally {

      setLiveSearchLoading(false);

    }

  };



  const handleSearch = async (query: string) => {

    setSearchQuery(query);

    localStorage.setItem("searchQuery", query);

    

    if (query.trim() === "") {

      setShowSearchResults(false);

      setShowLiveResults(false);

      setSearchResults([]);

      setLiveSearchResults([]);

      setSearchError(null);

      // Keep similar section visible even when search is cleared

      return;

    }

    

    setSearchLoading(true);

    setIsSearching(true); // Set flag to prevent clearing results

    setSearchButtonClicked(true); // Set flag to track search button click

    setSearchError(null);

    setShowSearchResults(true); // Show main search results when search icon is clicked

    setShowLiveResults(false); // Hide live results when performing main search

    

    // Force show search results and prevent them from being hidden

    setShowSearchResults(true);

    

    console.log('🔍 Search started - Setting showSearchResults to true');

    

    try {

      console.log('🔍 Starting comprehensive search for:', query);

      

      // Enhanced search with multiple criteria and query expansion

      const expandedQueries = expandSearchQuery(query);

      const searchFilters = {

        search: query,

        expandedQueries: expandedQueries.slice(0, 3), // Use top 3 expanded queries

        limit: 20, // Increased limit for better ranking

        category: selectedSearchCategory !== "All Categories" ? selectedSearchCategory : undefined,

        tags: query.toLowerCase().includes('tag') ? availableTags.slice(0, 8).map(t => t.tag) : [],

        contentTypes: query.toLowerCase().includes('content') || query.toLowerCase().includes('type') ? 

          availableContentTypes.slice(0, 8).map(ct => ct.contentType) : [],

        platform: query.toLowerCase().includes('instagram') ? 'instagram' :

                 query.toLowerCase().includes('youtube') ? 'youtube' :

                 query.toLowerCase().includes('tiktok') ? 'tiktok' :

                 query.toLowerCase().includes('twitter') ? 'twitter' :

                 query.toLowerCase().includes('facebook') ? 'facebook' :

                 query.toLowerCase().includes('linkedin') ? 'linkedin' : undefined,

        // Add quality filters

        minRating: 3.5,

        minProjects: 1,

        verifiedOnly: false

      };

      

      console.log('🔍 Search Debug - Filters:', searchFilters);

      

      // Call backend API with enhanced filters

      const res = await getFilteredCreators(searchFilters);

      console.log('🔍 Search Debug - Backend Response:', res);

      

      // Get creators from response and deduplicate

      const publishedCreators = res.creators || [];

      

      // Use helper function to deduplicate creators

      const uniqueCreators = deduplicateCreators(publishedCreators);

      

      // Apply enhanced ranking to main search results

      const rankedCreators = rankSearchResults(uniqueCreators, query, userPreferences);

      

      console.log('🔍 Search Debug - Ranked results:', rankedCreators);

      setSearchResults(rankedCreators);

      console.log('🔍 Search Debug - Set searchResults to:', uniqueCreators);

      

      // Save search to history with results count

      const finalResultsCount = uniqueCreators.length > 0 ? uniqueCreators.length : liveSearchResults.length;

      await saveSearchToHistory(query, 'text', { 

        resultsCount: finalResultsCount,

        filters: searchFilters 

      });

      

      // Generate search-based recommendations

      await generateSearchBasedRecommendations(query);

      

      // Don't automatically fetch similar creators - only show on user actions

      

      // Show results with enhanced insights

      if (rankedCreators.length > 0) {

        const topResult = rankedCreators[0];

        const topScore = topResult.searchScore || 0;

        

        let message = `Found ${rankedCreators.length} creators matching "${query}"`;

        if (topScore >= 100) {

          message += ` - Excellent match found!`;

        } else if (topScore >= 70) {

          message += ` - Great matches available`;

        } else if (topScore >= 50) {

          message += ` - Good matches found`;

        }

        

        toast.success(message);

        

        // Show search insights in console for debugging

        console.log('🔍 Search Insights:', {

          query,

          totalResults: rankedCreators.length,

          topScore,

          topResult: {

            name: topResult.name || topResult.personalInfo?.username,

            score: topScore,

            category: topResult.professionalInfo?.categories?.[0] || topResult.category

          }

        });

      } else {

        // If main search has no results, check if live search has results

        if (liveSearchResults.length > 0) {

          // Use live search results instead of showing "no results"

          setSearchResults(liveSearchResults);

          toast.success(`Found ${liveSearchResults.length} creators from live search matching "${query}"`);

        } else {

          toast(`No creators found for "${query}". Try different keywords or browse categories.`);

        }

      }

      

    } catch (err) {

      console.error('🔍 Search Error:', err);

      setSearchError("Failed to fetch search results. Please check your connection and try again.");

      setSearchResults([]);

      toast.error("Search failed. Please try again.");

    } finally {

      setSearchLoading(false);

      setIsSearching(false); // Clear flag after search is complete

      // Keep search button clicked flag for a bit longer to prevent onBlur from hiding results

      setTimeout(() => {

        setSearchButtonClicked(false);

      }, 1000);

    }

  };



  const handleSearchInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {

    if (e.key === "Enter") {

      handleSearch(searchQuery);

    }

  };



  const [showSearchResults, setShowSearchResults] = useState(false);

  const [searchResults, setSearchResults] = useState<any[]>([]);

  const [searchLoading, setSearchLoading] = useState(false);

  const [searchError, setSearchError] = useState<string | null>(null);

  

  // Enhanced search state

  const [searchSuggestions, setSearchSuggestions] = useState<string[]>([]);

  const [showSuggestions, setShowSuggestions] = useState(false);

  const [suggestionsLoading, setSuggestionsLoading] = useState(false);

  const [liveSearchResults, setLiveSearchResults] = useState<any[]>([]);

  const [liveSearchLoading, setLiveSearchLoading] = useState(false);

  const [showLiveResults, setShowLiveResults] = useState(false);

  const [debouncedSearch, setDebouncedSearch] = useState<NodeJS.Timeout | null>(null);

  const [isSearching, setIsSearching] = useState(false); // Flag to prevent clearing results during search

  const [searchButtonClicked, setSearchButtonClicked] = useState(false); // Flag to track search button clicks

  const searchButtonRef = useRef<HTMLButtonElement>(null); // Ref to track search button

  const [userPreferences, setUserPreferences] = useState<any>(null); // User preferences for search ranking

  

  // Cleanup debounced search on unmount

  useEffect(() => {

    return () => {

      if (debouncedSearch) {

        clearTimeout(debouncedSearch);

      }

    };

  }, [debouncedSearch]);



  // Close search results when clicking outside

  useEffect(() => {

    const handleClickOutside = (event: MouseEvent) => {

      const target = event.target as Element;

      if (!target.closest('.search-container')) {

        setShowSearchResults(false);

        setShowSuggestions(false);

        setShowLiveResults(false);

      }

    };



    document.addEventListener('mousedown', handleClickOutside);

    return () => {

      document.removeEventListener('mousedown', handleClickOutside);

    };

  }, []);



  // Debug: Monitor searchResults state changes

  useEffect(() => {

    console.log('🔍 searchResults state changed:', searchResults);

  }, [searchResults]);



  // Keep search results visible when there are results

  useEffect(() => {

    if (searchResults.length > 0 && !searchLoading) {

      setShowSearchResults(true);

    }

  }, [searchResults, searchLoading]);



  // Load user preferences for better search ranking

  useEffect(() => {

    if (isAuthenticated && user?.role === 'brand') {

      // Load brand preferences for search ranking

      getBrandPreference(user._id)

        .then((preferences) => {

          if (preferences) {

            setUserPreferences({

              category: preferences.category,

              budget: preferences.budget,

              marketingCampaignType: preferences.marketingCampaignType

            });

          }

        })

        .catch(() => {

          // If no preferences, use default

          setUserPreferences(null);

        });

    }

  }, [isAuthenticated, user]);





  

  // Add state for dropdown

  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);



  // Add state for category dropdown window

  const [categoryDropdownStart, setCategoryDropdownStart] = useState(0);

  const categoriesPerPage = 4;

  const visibleCategories = categories.slice(categoryDropdownStart, categoryDropdownStart + categoriesPerPage);



  const handleCategoryDropdownPrev = () => {

    setCategoryDropdownStart((prev) => Math.max(0, prev - categoriesPerPage));

  };

  const handleCategoryDropdownNext = () => {

    setCategoryDropdownStart((prev) =>

      Math.min(categories.length - categoriesPerPage, prev + categoriesPerPage)

    );

  };



  const filteredCreators = topCreators.filter((creator) => {

    if (selectedCategory === "All") return true;

    return creator.category === selectedCategory;

  });



  return (

    <>

      {showBrandPopup && (

        <BrandSignupPopup

          isOpen={showBrandPopup}

          onClose={handleBrandPopupClose}

          isSignedIn={true}

          onSubmit={handleBrandPopupSubmit}

        />

      )}

      <DashboardLayout>

        <main className="p-6 space-y-8">





          {/* Hero and Top Creators Section */}

          <div className="grid lg:grid-cols-3 gap-6">

            {/* Hero Section */}

            <div className="lg:col-span-2 bg-gradient-to-r from-purple-500 to-purple-600 rounded-3xl p-6 text-white">

              <h1 className="text-display-md font-display mb-4">We Help To Hires</h1>



              {/* Stats */}

              <div className="flex gap-8 mb-6">

                {heroStats.map((stat) => (

                  <div key={stat.label}>

                    <p className="text-2xl font-bold">{stat.value}</p>

                    <p className="text-xs opacity-80">{stat.label}</p>

                  </div>

                ))}

              </div>



              <button className="bg-white text-purple-600 px-5 py-1.5 rounded-full text-sm font-medium hover:bg-opacity-90 transition-colors mb-8">

                Explore

              </button>



              {/* Search Section - Moved to bottom */}

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-auto">

                {/* Categories Dropdown */}

                <div className="relative w-full sm:min-w-[200px] mb-3 sm:mb-0">

                  <button

                    onClick={() =>

                      setIsCategoryDropdownOpen(!isCategoryDropdownOpen)

                    }

                    className="w-full flex items-center justify-between bg-white/10 backdrop-blur-sm text-white px-5 py-3 rounded-full border border-white/20"

                  >

                    <span>{selectedSearchCategory}</span>

                    <svg

                      className={`w-4 h-4 transition-transform ${

                        isCategoryDropdownOpen ? "rotate-180" : ""

                      }`}

                      viewBox="0 0 24 24"

                      fill="none"

                    >

                      <path

                        d="M6 9L12 15L18 9"

                        stroke="currentColor"

                        strokeWidth="2"

                        strokeLinecap="round"

                        strokeLinejoin="round"

                      />

                    </svg>

                  </button>



                  {/* Dropdown Menu */}

                  {isCategoryDropdownOpen && (

                    <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-lg overflow-hidden z-50 w-full min-w-[220px] max-w-xs">

                      <div className="flex items-center justify-between px-2 pt-2 pb-1">

                        <button

                          className="p-1.5 rounded-lg bg-gray-50 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"

                          onClick={handleCategoryDropdownPrev}

                          disabled={categoryDropdownStart === 0}

                        >

                          <ChevronLeft className="w-4 h-4 text-gray-600" />

                        </button>

                        <span className="text-gray-900 font-semibold text-sm">Choose a category</span>

                        <button

                          className="p-1.5 rounded-lg bg-gray-50 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"

                          onClick={handleCategoryDropdownNext}

                          disabled={categoryDropdownStart + categoriesPerPage >= categories.length}

                        >

                          <ChevronRight className="w-4 h-4 text-gray-600" />

                        </button>

                      </div>

                      <div className="divide-y">

                        <div

                          className={`p-2 hover:bg-gray-50 cursor-pointer text-gray-900 ${selectedSearchCategory === "All Categories" ? "bg-purple-100" : ""}`}

                          onClick={() => handleSearchCategorySelect("All Categories")}

                        >

                          <div className="flex items-center gap-2">

                            <span>{categoryIcons["Others"]}</span>

                            <div>

                              <h3 className="font-medium text-gray-900 text-xs truncate">All Categories</h3>

                            </div>

                          </div>

                        </div>

                        {visibleCategories.map((category) => (

                          <div

                            key={category.name}

                            className={`p-2 hover:bg-gray-50 cursor-pointer text-gray-900 ${selectedSearchCategory === category.name ? "bg-purple-100" : ""}`}

                            onClick={() => handleSearchCategorySelect(category.name)}

                          >

                            <div className="flex items-center gap-2">

                              <span>{categoryIcons[normalizeCategoryName(category.name)] || "📁"}</span>

                              <div>

                                <h3 className="font-medium text-gray-900 text-xs truncate">

                                  {normalizeCategoryName(category.name)}

                                </h3>

                                <p className="text-[10px] text-gray-500">

                                  {category.subcategories?.length || 0} subcategories

                                </p>

                              </div>

                            </div>

                          </div>

                        ))}

                      </div>

                    </div>

                  )}

                </div>



                {/* Search Input */}

                <div className="relative w-full search-container">

                  <input

                    type="text"

                    value={searchQuery}

                    onChange={(e) => {

                      const value = e.target.value;

                      setSearchQuery(value);

                      

                      // Clear results if search is empty

                      if (!value.trim()) {

                        setShowSearchResults(false);

                        setShowLiveResults(false);

                        setLiveSearchResults([]);

                        setSearchResults([]);

                        setSearchSuggestions([]);

                        setShowSuggestions(false);

                        return;

                      }

                      

                      // For live search, only show suggestions, not main search results

                      // But don't clear search results if we're using them as fallback

                      // Also don't clear if we're currently in a search operation

                      // Never clear search results if they exist

                      if (searchResults.length === 0 && !searchLoading && !isSearching) {

                        setShowSearchResults(false);

                      }

                      

                      // Generate real-time suggestions

                      generateSearchSuggestions(value);

                    }}

                    onKeyDown={handleSearchInputKeyDown}

                    onFocus={() => {

                      if (searchQuery.trim().length >= 2) {

                        setShowSuggestions(true);

                      }

                    }}

                    onBlur={(e) => {

                      // Check if the blur is caused by clicking the search button

                      const relatedTarget = e.relatedTarget as Element;

                      if (relatedTarget === searchButtonRef.current) {

                        // Don't hide results if clicking search button

                        return;

                      }

                      

                      // Delay hiding suggestions to allow clicking on them

                      setTimeout(() => {

                        setShowSuggestions(false);

                        // Don't hide search results if we're currently searching

                        if (!searchLoading && !isSearching) {

                          setShowSearchResults(false);

                        }

                      }, 300);

                    }}

                    placeholder="Search creators, categories, tags, social media..."

                    className="w-full px-5 py-3 rounded-full bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50"

                  />

                  

                  {/* Search Status Indicator */}

                  {(searchLoading || liveSearchLoading) && (

                    <div className="absolute right-14 top-1/2 -translate-y-1/2">

                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-purple-600"></div>

                    </div>

                  )}

                  

                  <button

                    ref={searchButtonRef}

                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-purple-500 p-2 rounded-full hover:bg-purple-600 transition-colors"

                    onClick={() => handleSearch(searchQuery)}

                    disabled={searchLoading}

                  >

                    <svg

                      className="w-5 h-5 text-white"

                      fill="none"

                      stroke="currentColor"

                      viewBox="0 0 24 24"

                    >

                      <path

                        strokeLinecap="round"

                        strokeLinejoin="round"

                        strokeWidth="2"

                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"

                      />

                    </svg>

                  </button>



                  {/* Real-time Search Suggestions */}

                  {showSuggestions && searchQuery.trim().length >= 2 && (

                    <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl overflow-hidden z-50 border border-gray-100">

                      {/* Suggestions Header */}

                      <div className="px-4 py-3 border-b border-gray-100 bg-gradient-to-r from-purple-50 to-pink-50">

                        <div className="flex items-center gap-2">

                          <span className="text-purple-600">💡</span>

                          <h3 className="text-sm font-semibold text-gray-900">Search Suggestions</h3>

                          <span className="text-xs text-gray-500 ml-auto">

                            {suggestionsLoading ? 'Loading...' : `${searchSuggestions.length} suggestions`}

                          </span>

                        </div>

                      </div>

                      

                      {/* Suggestions List */}

                      <div className="max-h-[300px] overflow-y-auto">

                        {suggestionsLoading ? (

                          <div className="p-4 text-center">

                            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-purple-600 mx-auto mb-2"></div>

                            <div className="text-sm text-gray-500">Finding suggestions...</div>

                          </div>

                        ) : searchSuggestions.length > 0 ? (

                          <div className="divide-y divide-gray-100">

                            {searchSuggestions.map((suggestion, index) => (

                              <button

                                key={index}

                                onClick={async () => {

                                  setSearchQuery(suggestion);

                                  setShowSuggestions(false);

                                  await handleSearch(suggestion);

                                  

                                  // Trigger similar creators when user clicks on suggestion

                                  await fetchSimilarCreators(suggestion, []);

                                }}

                                className="w-full text-left px-4 py-3 hover:bg-purple-50 transition-colors group"

                              >

                                <div className="flex items-center gap-3">

                                  <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center group-hover:bg-purple-200 transition-colors">

                                    <span className="text-purple-600 text-sm">🔍</span>

                                  </div>

                                  <div className="flex-1">

                                    <div className="text-sm font-medium text-gray-900 group-hover:text-purple-700 transition-colors">

                                      {suggestion}

                                    </div>

                                    <div className="text-xs text-gray-500">

                                      Click to search for "{suggestion}"

                                    </div>

                                  </div>

                                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">

                                    <ChevronRight className="w-4 h-4 text-purple-500" />

                                  </div>

                                </div>

                              </button>

                            ))}

                          </div>

                        ) : (

                          <div className="p-4 text-center text-gray-500">

                            <div className="text-sm">No suggestions found</div>

                            <div className="text-xs mt-1">Try different keywords</div>

                          </div>

                        )}

                      </div>

                      

                      {/* Live Search Results */}

                      {showLiveResults && (

                        <div className="border-t border-gray-100">

                          <div className="px-4 py-3 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-100">

                            <div className="flex items-center gap-2">

                              <span className="text-blue-600">⚡</span>

                              <h4 className="text-sm font-medium text-gray-900">Live Results</h4>

                              <span className="text-xs text-gray-500 ml-auto">

                                {liveSearchLoading ? 'Searching...' : `${liveSearchResults.length} creators found`}

                              </span>

                            </div>

                          </div>

                          

                          <div className="max-h-[250px] overflow-y-auto">

                            {liveSearchLoading ? (

                              <div className="p-4 text-center">

                                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600 mx-auto mb-2"></div>

                                <div className="text-xs text-gray-500">Finding creators...</div>

                              </div>

                            ) : liveSearchResults.length > 0 ? (

                              <div className="divide-y divide-gray-100">

                                {liveSearchResults.map((creator, index) => (

                                  <div

                                    key={creator.username || creator._id || index}

                                    className="p-3 hover:bg-blue-50 transition-colors cursor-pointer"

                                    onClick={() => {

                                      setShowSuggestions(false);

                                      setShowLiveResults(false);

                                      window.open(`/creator/${(creator.username || creator.personalInfo?.username || "").replace(/^@/, "")}`, '_blank', 'noopener,noreferrer');

                                    }}

                                  >

                                    <div className="flex items-center gap-3">

                                      <img

                                        src={creator.avatar || creator.personalInfo?.profileImage || "/avatars/placeholder-1.svg"}

                                        alt={creator.name || creator.personalInfo?.username || "Creator"}

                                        className="w-10 h-10 rounded-full object-cover border border-gray-200"

                                      />

                                      <div className="flex-1 min-w-0">

                                        <div className="flex items-center gap-2 mb-1">

                                          <h5 className="text-sm font-medium text-gray-900 truncate">

                                            {creator.name || creator.personalInfo?.username || "Creator"}

                                          </h5>

                                        </div>

                                        <p className="text-xs text-gray-600 truncate mb-1">

                                          @{creator.username || creator.personalInfo?.username || "username"}

                                        </p>

                                        <div className="flex items-center gap-2 text-xs text-gray-500">

                                          <span className="flex items-center gap-1">

                                            <span>{categoryIcons[normalizeCategoryName(creator.professionalInfo?.categories?.[0] || creator.professionalInfo?.category || creator.category || creator.categories?.[0] || "Others")] || "📁"}</span>

                                            <span className="truncate max-w-[80px]">

                                              {normalizeCategoryName(creator.professionalInfo?.categories?.[0] || creator.professionalInfo?.category || creator.category || creator.categories?.[0] || "Others")}

                                            </span>

                                          </span>

                                          {creator.rating && (

                                            <span className="flex items-center gap-1">

                                              <span className="text-yellow-500">⭐</span>

                                              <span>{creator.rating.toFixed(1)}</span>

                                            </span>

                                          )}

                                        </div>

                                      </div>

                                      <div className="text-xs text-gray-400">

                                        {index + 1}

                                      </div>

                                    </div>

                                  </div>

                                ))}

                              </div>

                            ) : (

                              <div className="p-4 text-center text-gray-500">

                                <div className="text-xs">No creators found</div>

                                <div className="text-xs mt-1">Try different keywords</div>

                              </div>

                            )}

                          </div>

                        </div>

                      )}

                    </div>

                  )}



                  {/* Search Results Dropdown - Show when there are results or when explicitly shown */}

                  {(() => {

                    const shouldShow = (showSearchResults || searchResults.length > 0 || liveSearchResults.length > 0) && searchQuery;

                    console.log('🔍 Search dropdown condition:', { shouldShow, showSearchResults, searchQuery, searchResultsLength: searchResults.length, liveSearchResultsLength: liveSearchResults.length });

                    return shouldShow;

                  })() && (

                    <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-lg overflow-hidden max-h-[400px] overflow-y-auto z-50">

                      {searchQuery.length >= 2 && !searchLoading && !searchError && searchResults.length === 0 && (

                        <div className="p-4 text-center text-gray-400 border-b">Try searching for creators by name, username, or category.</div>

                      )}

                      {searchLoading ? (

                        <div className="p-4 text-center text-gray-500">Loading...</div>

                      ) : searchError ? (

                        <div className="p-4 text-center text-red-500">{searchError}</div>

                      ) : (searchResults.length > 0 || liveSearchResults.length > 0) ? (

                        [...searchResults, ...liveSearchResults].map((creator) => (

                          <div

                            key={creator.username || creator._id || Math.random()}

                            className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer flex items-center gap-3 p-3"

                            onClick={() => window.open(`/creator/${(creator.username || creator.personalInfo?.username || "").replace(/^@/, "")}`, '_blank', 'noopener,noreferrer')}

                          >

                            <img

                              src={creator.avatar || creator.personalInfo?.profileImage || "/avatars/placeholder-1.svg"}

                              alt={creator.name || creator.personalInfo?.username || "Creator"}

                              className="w-12 h-12 rounded-full object-cover"

                            />

                            <div className="flex-1 min-w-0">

                              <h3 className="text-sm font-semibold text-gray-900 truncate">

                                {creator.name || creator.personalInfo?.username || "Creator"}

                              </h3>

                              <p className="text-xs text-gray-500 truncate">

                                @{creator.username || creator.personalInfo?.username || "username"}

                              </p>

                              <p className="text-[10px] text-gray-500 truncate flex items-center gap-1">

                                <span>{categoryIcons[normalizeCategoryName(creator.professionalInfo?.categories?.[0] || creator.professionalInfo?.category || creator.category || creator.categories?.[0] || "Others")] || "📁"}</span>

                                <span>{normalizeCategoryName(creator.professionalInfo?.categories?.[0] || creator.professionalInfo?.category || creator.category || creator.categories?.[0] || "Others")}</span>

                              </p>

                            </div>

                          </div>

                        ))

                      ) : (

                        searchQuery.length < 2 ? null : <div className="p-4 text-center text-gray-400">No results found</div>

                      )}

                    </div>

                  )}

                </div>

              </div>

            </div>



            {/* Top Creators Card */}

            <div className="bg-white rounded-3xl p-6 shadow-sm">

              <div className="flex justify-between items-center mb-4">

                <div className="flex items-center gap-2">

                  <h2 className="text-sm sm:text-lg font-semibold text-gray-900">

                    Best Creators

                  </h2>

                  <button 

                    className="p-1 rounded-full hover:bg-gray-100 text-gray-500 transition-colors duration-200"

                    onClick={refreshCreators}

                    title="Refresh creators list - Discover new creators"

                    disabled={topCreatorsLoading}

                  >

                    {topCreatorsLoading ? (

                      <svg className="animate-spin h-4 w-4 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">

                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>

                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>

                      </svg>

                    ) : (

                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">

                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />

                      </svg>

                    )}

                  </button>

                  <span className="text-xs text-gray-400">

                    Updated {Math.floor((Date.now() - lastRefreshTime) / 1000 / 60)}m ago

                  </span>

                </div>

                <button 

                  className="text-purple-600 text-[8px] sm:text-xs font-medium whitespace-nowrap px-1 py-0.5"

                  onClick={() => window.open('/find-creators', '_blank', 'noopener,noreferrer')}

                >

                  View all

                </button>

              </div>

              <div className="space-y-3">

                {topCreatorsLoading ? (

                  <div className="text-center text-gray-500">Loading top creators...</div>

                ) : topCreatorsError ? (

                  <div className="text-center text-red-500">{topCreatorsError}</div>

                ) : topCreatorsList.length === 0 ? (

                  <div className="text-center text-gray-400">No creators found</div>

                ) : (

                  topCreatorsList.map((creator, index) => (

                    <div

                      key={creator.username || index}

                      className="flex items-center justify-between py-2"

                    >

                      <div className="flex items-center gap-3">

                        <img

                          src={creator.avatar || creator.personalInfo?.profileImage || "/avatars/placeholder-1.svg"}

                          alt={creator.name || creator.personalInfo?.username || "Creator"}

                          className="w-9 h-9 rounded-full object-cover"

                        />

                        <div>

                          <h3 className="text-sm font-medium text-gray-900 truncate max-w-[120px]">

                            {creator.name || creator.personalInfo?.username || "Creator"}

                          </h3>

                          <p className="text-xs text-gray-500 truncate max-w-[120px]">

                            @{creator.username || creator.personalInfo?.username || "username"}

                          </p>

                          <p className="text-[10px] text-gray-500 truncate max-w-[120px] flex items-center gap-1">

                            {(() => {

                              const catRaw = Array.isArray(creator.professionalInfo?.categories) && creator.professionalInfo.categories.length > 0

                                ? creator.professionalInfo.categories[0]

                                : creator.professionalInfo?.category || creator.category || "Others";

                              const cat = normalizeCategoryName(catRaw);

                              return <>

                                <span>{categoryIcons[cat] || "📁"}</span>

                                <span>{cat}</span>

                              </>;

                            })()}

                          </p>

                        </div>

                      </div>

                      <button 

                        className="text-sm text-purple-600 font-medium hover:text-purple-700 transition-colors duration-200"

                        onClick={() => {

                          const creatorId = creator.username || creator.personalInfo?.username || creator._id || index.toString();

                          trackCreatorView(creatorId);

                          window.open(`/creator/${(creator.username || creator.personalInfo?.username || "").replace(/^@/, "").trim()}`, '_blank', 'noopener,noreferrer');

                        }}

                      >

                        View

                      </button>

                    </div>

                  ))

                )}

              </div>

            </div>

          </div>



          {/* Categories Section with Slider */}

          <div className="relative">

            {/* Header with Navigation */}

            <div className="flex items-center justify-between mb-6">

              <h2 className="text-heading-lg font-heading text-gray-900">Categories</h2>

              <div className="flex items-center gap-4">

                <div className="flex gap-2">

                  <button className="category-prev p-1.5 rounded-lg bg-gray-50 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed">

                    <ChevronLeft className="w-4 h-4 text-gray-600" />

                  </button>

                  <button className="category-next p-1.5 rounded-lg bg-gray-50 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed">

                    <ChevronRight className="w-4 h-4 text-gray-600" />

                  </button>

                </div>

                <button 

                  className="text-purple-600 text-[8px] sm:text-xs font-medium whitespace-nowrap px-1 py-0.5"

                  onClick={() => window.open('/categories', '_blank', 'noopener,noreferrer')}

                >

                  View all

                </button>

              </div>

            </div>



            {/* Slider */}

            {categoriesLoading ? (

              <div className="p-4 text-center text-gray-500">Loading categories...</div>

            ) : categoriesError ? (

              <div className="p-4 text-center text-red-500">{categoriesError}</div>

            ) : categories.length === 0 ? (

              <div className="p-4 text-center text-gray-400">No categories found</div>

            ) : (

              <Swiper

                modules={[Navigation, Grid]}

                spaceBetween={16}

                slidesPerView={1}

                navigation={{

                  prevEl: ".category-prev",

                  nextEl: ".category-next",

                }}

                breakpoints={{

                  640: { slidesPerView: 2 },

                  768: { slidesPerView: 3 },

                  1024: { slidesPerView: 4 },

                }}

                className="categories-slider scrollbar-hide"

              >

                {categories.map((category) => (

                  <SwiperSlide key={category.name}>

                    <div

                      className="bg-white rounded-xl p-2 shadow-sm hover:shadow-md transition-all cursor-pointer flex items-center justify-center"

                      style={{ minWidth: '70px', minHeight: '40px' }}

                      onClick={() => window.open(`/categories/${encodeURIComponent(normalizeCategoryName(category.name))}`, '_blank', 'noopener,noreferrer')}

                    >

                      <div className="flex flex-col items-center gap-1 w-full">

                        <span className="text-base mb-0.5">{categoryIcons[normalizeCategoryName(category.name)] || "📁"}</span>

                        <h3 className="font-medium text-gray-900 text-[10px] mb-0 text-center truncate w-full">

                          {normalizeCategoryName(category.name)}

                        </h3>

                        <p className="text-[8px] text-gray-500 text-center">

                          {category.subcategories?.length || 0} subcategories

                        </p>

                      </div>

                    </div>

                  </SwiperSlide>

                ))}

              </Swiper>

            )}

          </div>



          {/* Similar to Section - Shows when user searches */}

          {showSimilarTo && similarToResults.length > 0 && (

            <div className="relative mb-5 sm:mb-7">

              {/* Header with Navigation - Compact */}

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0 mb-3 sm:mb-4">

                {/* Title and Badge - Compact */}

                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">

                  <h2 className="text-sm sm:text-lg font-semibold text-gray-900 leading-tight">

                    {persistentSearchQuery.includes('similar to') 

                      ? persistentSearchQuery.replace('similar to ', '').replace(' creators', '') + ' Creators'

                      : `Similar to "${persistentSearchQuery}"`

                    }

                  </h2>

                  <span className="bg-purple-100 text-purple-600 px-2 py-1 rounded-full text-xs font-medium w-fit">

                    {similarToResults.length} creators

                  </span>

                </div>

                

                {/* Actions - Compact */}

                <div className="flex items-center justify-between sm:justify-end gap-1 sm:gap-2">

                  {/* Navigation Buttons - Compact */}

                  <div className="flex gap-1">

                    <button className="similar-creators-prev p-1.5 rounded-md bg-gray-50 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed">

                      <ChevronLeft className="w-4 h-4 text-gray-600" />

                    </button>

                    <button className="similar-creators-next p-1.5 rounded-md bg-gray-50 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed">

                      <ChevronRight className="w-4 h-4 text-gray-600" />

                    </button>

                  </div>

                  

                  {/* Action Buttons - Compact */}

                  <div className="flex items-center gap-1 sm:gap-2">

                    <button

                      onClick={async () => {


                        window.open(`/find-creators?search=${encodeURIComponent(persistentSearchQuery)}`, '_blank', 'noopener,noreferrer');

                      }}

                      className="text-purple-600 text-xs font-medium hover:text-purple-700 transition-colors px-1.5 py-0.5 rounded hover:bg-purple-50"

                    >

                      View All

                    </button>

                    <button

                      onClick={async () => {


                        setShowSimilarTo(false);

                        setSimilarToResults([]);

                        setPersistentSearchQuery('');

                        

                        // Clear from localStorage

                        if (typeof window !== 'undefined') {

                          localStorage.removeItem('persistentSearchQuery');

                        }

                      }}

                      className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded hover:bg-gray-100"

                      title="Hide similar creators"

                    >

                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">

                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />

                      </svg>

                    </button>

                  </div>

                </div>

              </div>

              

              {similarToLoading ? (

                <div className="flex items-center justify-center py-2">

                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-purple-600"></div>

                  <span className="ml-2 text-gray-500 text-[10px]">Finding similar creators...</span>

                </div>

              ) : (

                <Swiper

                  modules={[Navigation]}

                  spaceBetween={8}

                  slidesPerView={1.3}

                  navigation={{

                    prevEl: ".similar-creators-prev",

                    nextEl: ".similar-creators-next",

                  }}

                  breakpoints={{

                    480: { slidesPerView: 1.8, spaceBetween: 10 },

                    640: { slidesPerView: 2.2, spaceBetween: 10 },

                    768: { slidesPerView: 3, spaceBetween: 12 },

                    1024: { slidesPerView: 4, spaceBetween: 14 },

                    1280: { slidesPerView: 5, spaceBetween: 16 },

                  }}

                  className="similar-creators-slider"

                >

                  {similarToResults.map((creator, index) => (

                    <SwiperSlide key={creator.username || creator._id || index}>

                      <div

                        className="bg-white rounded-md p-1.5 sm:p-2 shadow-sm hover:shadow-md transition-all cursor-pointer group h-full"

                        onClick={async () => {

                          const creatorId = creator.username || creator.personalInfo?.username || creator._id || index.toString();

                          trackCreatorView(creatorId);

                          


                          

                          window.open(`/creator/${(creator.username || creator.personalInfo?.username || "").replace(/^@/, "").trim()}`, '_blank', 'noopener,noreferrer');

                        }}

                      >

                        <div className="flex items-center gap-2.5 h-full">

                          <img

                            src={creator.avatar || creator.personalInfo?.profileImage || "/avatars/placeholder-1.svg"}

                            alt={creator.name || creator.personalInfo?.username || "Creator"}

                            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover group-hover:scale-105 transition-transform flex-shrink-0"

                          />

                          <div className="flex flex-col justify-center min-w-0 flex-1">

                            <h3 className="text-xs sm:text-sm font-semibold text-gray-900 truncate group-hover:text-purple-600 transition-colors leading-tight">

                              {creator.name || creator.personalInfo?.username || "Creator"}

                            </h3>

                            <div className="flex items-center gap-1 mt-0.5">

                              <span className="text-[10px] sm:text-xs text-gray-500 truncate">

                                @{creator.username || creator.personalInfo?.username || "username"}

                              </span>

                              <span className="text-[10px]">{categoryIcons[normalizeCategoryName(creator.professionalInfo?.categories?.[0] || creator.professionalInfo?.category || creator.category || "Others")] || "📁"}</span>

                              <span className="text-[10px] text-gray-500 truncate max-w-[50px] sm:max-w-[60px]">

                                {normalizeCategoryName(creator.professionalInfo?.categories?.[0] || creator.professionalInfo?.category || creator.category || "Others")}

                              </span>

                            </div>

                          </div>

                        </div>

                      </div>

                    </SwiperSlide>

                  ))}

                </Swiper>

              )}

            </div>

          )}



          {/* What you might be looking for Section */}

          {isAuthenticated && user?.role === 'brand' && recommendations.length > 0 && (

            <section className="mb-10">

              <div className="flex items-center justify-between mb-6">

                <h2 className="text-heading-lg font-heading text-gray-900">What you might be looking for</h2>

                <div className="flex items-center gap-4">

                  <div className="flex gap-2">

                    <button className="recommendations-prev p-1.5 rounded-lg bg-gray-50 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed">

                      <ChevronLeft className="w-4 h-4 text-gray-600" />

                    </button>

                    <button className="recommendations-next p-1.5 rounded-lg bg-gray-50 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed">

                      <ChevronRight className="w-4 h-4 text-gray-600" />

                    </button>

                  </div>

                  <button className="text-purple-600 text-[10px] sm:text-xs font-medium whitespace-nowrap px-1 py-0.5">View all</button>

                </div>

              </div>

              <div className="relative">

                <Swiper

                  modules={[Navigation, Grid]}

                  spaceBetween={16}

                  slidesPerView={1}

                  navigation={{

                    prevEl: ".recommendations-prev",

                    nextEl: ".recommendations-next",

                  }}

                  breakpoints={{

                    640: { slidesPerView: 2 },

                    1024: { slidesPerView: 3 },

                  }}

                                          className="recommendations-slider"

                >

                  {recommendations.map((creator) => (

                    <SwiperSlide key={creator.id || creator._id}>

                      <CreatorCard

                        id={creator.id || creator._id}

                        username={creator.username || creator.personalInfo?.username || ''}

                        fullName={creator.name || creator.personalInfo?.username || ''}

                        avatar={creator.avatar || creator.personalInfo?.profileImage}

                        categories={Array.isArray(creator.professionalInfo?.categories) && creator.professionalInfo.categories.length > 0

                          ? creator.professionalInfo.categories

                          : (creator.category ? [creator.category] : (Array.isArray(creator.categories) ? creator.categories : []))}

                        // level={creator.level || creator.professionalInfo?.title || ''}

                        description={creator.description || creator.descriptionFaq?.briefDescription || creator.personalInfo?.bio || creator.bio || ''}

                        rating={computeRating(creator)}

                        reviewCount={computeReviewCount(creator)}

                        startingPrice={getStartingPrice(creator)}

                        isLiked={false}

                        title={creator.title || creator.professionalInfo?.title || ''}

                        completedProjects={creator.metrics?.profileMetrics?.projectsCompleted || creator.metrics?.completedProjects || 0}

                        onCreatorClick={handleCreatorClick}

                         socialMedia={{

                           instagram: creator.socialMedia?.socialProfiles?.instagram?.url || creator.socialMedia?.socialProfiles?.instagram,

                           twitter: creator.socialMedia?.socialProfiles?.twitter?.url || creator.socialMedia?.socialProfiles?.twitter,

                           linkedin: creator.socialMedia?.socialProfiles?.linkedin?.url || creator.socialMedia?.socialProfiles?.linkedin,

                           youtube: creator.socialMedia?.socialProfiles?.youtube?.url || creator.socialMedia?.socialProfiles?.youtube,

                           facebook: creator.socialMedia?.socialProfiles?.facebook?.url || creator.socialMedia?.socialProfiles?.facebook,

                         }}

                      />

                    </SwiperSlide>

                  ))}

                </Swiper>

                {recommendationsLoading && <div>Loading recommendations...</div>}

                {!recommendationsLoading && recommendations.length === 0 && <div>No recommendations found.</div>}

              </div>

            </section>

          )}



          {/* Best Creators For Brand Section */}

          {isAuthenticated && user?.role === 'brand' && bestCreators.length > 0 && (

            <section className="mb-10">

              <div className="flex items-center justify-between mb-6">

                <h2 className="text-heading-lg font-heading text-gray-900">Best creators for your brand</h2>

                <div className="flex items-center gap-4">

                  <div className="flex gap-2">

                    <button className="best-creators-prev p-1.5 rounded-lg bg-gray-50 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed">

                      <ChevronLeft className="w-4 h-4 text-gray-600" />

                    </button>

                    <button className="best-creators-next p-1.5 rounded-lg bg-gray-50 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed">

                      <ChevronRight className="w-4 h-4 text-gray-600" />

                    </button>

                  </div>

                  <button className="text-purple-600 text-[10px] sm:text-xs font-medium whitespace-nowrap px-1 py-0.5">View all</button>

                </div>

              </div>

              <div className="relative">

                <Swiper

                  modules={[Navigation, Grid]}

                  spaceBetween={16}

                  slidesPerView={1}

                  navigation={{

                    prevEl: ".best-creators-prev",

                    nextEl: ".best-creators-next",

                  }}

                  breakpoints={{

                    640: { slidesPerView: 2 },

                    1024: { slidesPerView: 3 },

                  }}

                                          className="best-creators-slider"

                >

                  {bestCreators.map((creator) => (

                    <SwiperSlide key={creator.id || creator._id}>

                      <CreatorCard

                        id={creator.id || creator._id}

                        username={creator.username || creator.personalInfo?.username || ''}

                        fullName={creator.name || creator.personalInfo?.username || ''}

                        avatar={creator.avatar || creator.personalInfo?.profileImage}

                        categories={Array.isArray(creator.professionalInfo?.categories) && creator.professionalInfo.categories.length > 0

                          ? creator.professionalInfo.categories

                          : (creator.category ? [creator.category] : (Array.isArray(creator.categories) ? creator.categories : []))}

                        // level={creator.level || creator.professionalInfo?.title || ''}

                        description={creator.description || creator.descriptionFaq?.briefDescription || creator.personalInfo?.bio || creator.bio || ''}

                        rating={computeRating(creator)}

                        reviewCount={computeReviewCount(creator)}

                        startingPrice={getStartingPrice(creator)}

                        isLiked={false}

                        title={creator.title || creator.professionalInfo?.title || ''}

                        completedProjects={creator.metrics?.profileMetrics?.projectsCompleted || creator.metrics?.completedProjects || 0}

                        onCreatorClick={handleCreatorClick}

                        socialMedia={{

                          instagram: creator.socialMedia?.socialProfiles?.instagram?.url || creator.socialMedia?.socialProfiles?.instagram,

                          twitter: creator.socialMedia?.socialProfiles?.twitter?.url   || creator.socialMedia?.socialProfiles?.twitter,

                          linkedin: creator.socialMedia?.socialProfiles?.linkedin?.url || creator.socialMedia?.socialProfiles?.linkedin,

                          youtube: creator.socialMedia?.socialProfiles?.youtube?.url || creator.socialMedia?.socialProfiles?.youtube,

                          facebook: creator.socialMedia?.socialProfiles?.facebook?.url || creator.socialMedia?.socialProfiles?.facebook,

                          // tiktok: creator.socialMedia?.socialProfiles?.tiktok?.url || creator.socialMedia?.socialProfiles?.tiktok,

                        }}

                      />

                    </SwiperSlide>

                  ))}

                </Swiper>

                {bestCreatorsLoading && <div>Loading best creators...</div>}

                {!bestCreatorsLoading && bestCreators.length === 0 && <div>No best creators found.</div>}

              </div>

            </section>

          )}



          {/* Trending Categories Section */}

          {isAuthenticated && user?.role === 'brand' && trendingCategoriesRecommendations.length > 0 && (

            <section className="mb-10">

              <div className="flex items-center justify-between mb-6">

                <h2 className="text-sm sm:text-xl font-semibold text-gray-900">
                  <span className="hidden sm:inline">
                    Trending in {categories.slice(0, 3).map(cat => cat.name).join(', ')}
                  </span>
                  <span className="sm:hidden">
                    Trending in {categories.slice(0, 2).map(cat => cat.name).join(', ')}{categories.length > 2 ? '...' : ''}
                  </span>
                </h2>

                <div className="flex items-center gap-4">

                  <div className="flex gap-2">

                    <button className="tag-recommendations-prev p-1.5 rounded-lg bg-gray-50 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed">

                      <ChevronLeft className="w-4 h-4 text-gray-600" />

                    </button>

                    <button className="tag-recommendations-next p-1.5 rounded-lg bg-gray-50 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed">

                      <ChevronRight className="w-4 h-4 text-gray-600" />

                    </button>

                  </div>

                  <button 

                    className="text-purple-600 text-[10px] sm:text-xs font-medium whitespace-nowrap px-1 py-0.5"

                    onClick={() => window.open('/find-creators', '_blank', 'noopener,noreferrer')}

                  >

                    View all

                  </button>

                </div>

              </div>

              <div className="relative">

                <Swiper

                  modules={[Navigation, Grid]}

                  spaceBetween={16}

                  slidesPerView={1}

                  navigation={{

                    prevEl: ".tag-recommendations-prev",

                    nextEl: ".tag-recommendations-next",

                  }}

                  breakpoints={{

                    640: { slidesPerView: 2 },

                    1024: { slidesPerView: 3 },

                  }}

                                          className="tag-recommendations-slider"

                >

                  {trendingCategoriesRecommendations.map((creator) => (

                    <SwiperSlide key={creator.id || creator._id}>

                      <CreatorCard

                        id={creator.id || creator._id}

                        username={creator.username || creator.personalInfo?.username || ''}

                        fullName={creator.name || creator.personalInfo?.username || ''}

                        avatar={creator.avatar || creator.personalInfo?.profileImage}

                        categories={Array.isArray(creator.professionalInfo?.categories) && creator.professionalInfo.categories.length > 0

                          ? creator.professionalInfo.categories

                          : (creator.category ? [creator.category] : (Array.isArray(creator.categories) ? creator.categories : []))}

                        description={creator.description || creator.descriptionFaq?.briefDescription || creator.personalInfo?.bio || creator.bio || ''}

                        rating={computeRating(creator)}

                        reviewCount={computeReviewCount(creator)}

                        startingPrice={getStartingPrice(creator)}

                        isLiked={false}

                        title={creator.title || creator.professionalInfo?.title || ''}

                        completedProjects={creator.metrics?.profileMetrics?.projectsCompleted || creator.metrics?.completedProjects || 0}

                        onCreatorClick={handleCreatorClick}

                        socialMedia={{

                          instagram: creator.socialMedia?.socialProfiles?.instagram?.url || creator.socialMedia?.socialProfiles?.instagram,

                          twitter: creator.socialMedia?.socialProfiles?.twitter?.url   || creator.socialMedia?.socialProfiles?.twitter,

                          linkedin: creator.socialMedia?.socialProfiles?.linkedin?.url || creator.socialMedia?.socialProfiles?.linkedin,

                          youtube: creator.socialMedia?.socialProfiles?.youtube?.url || creator.socialMedia?.socialProfiles?.youtube,

                          facebook: creator.socialMedia?.socialProfiles?.facebook?.url || creator.socialMedia?.socialProfiles?.facebook,

                        }}

                      />

                    </SwiperSlide>

                  ))}

                </Swiper>

              </div>

            </section>

          )}



          {/* Content Type-Based Recommendations Section */}

          {isAuthenticated && user?.role === 'brand' && contentTypeBasedRecommendations.length > 0 && (

            <section className="mb-10">

              <div className="flex items-center justify-between mb-6">

                <h2 className="text-sm sm:text-xl font-semibold text-gray-900">
                  <span className="hidden sm:inline">
                    Popular {availableContentTypes.slice(0, 3).map(ct => ct.contentType).join(', ')} Creators
                  </span>
                  <span className="sm:hidden">
                    Popular {availableContentTypes.slice(0, 3).map(ct => ct.contentType).join(', ')}{availableContentTypes.length > 3 ? '...' : ''} Creators
                  </span>
                </h2>

                <div className="flex items-center gap-4">

                  <div className="flex gap-2">

                    <button className="content-type-recommendations-prev p-1.5 rounded-lg bg-gray-50 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed">

                      <ChevronLeft className="w-4 h-4 text-gray-600" />

                    </button>

                    <button className="content-type-recommendations-next p-1.5 rounded-lg bg-gray-50 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed">

                      <ChevronRight className="w-4 h-4 text-gray-600" />

                    </button>

                  </div>

                  <button 

                    className="text-purple-600 text-[10px] sm:text-xs font-medium whitespace-nowrap px-1 py-0.5"

                    onClick={() => window.open('/find-creators', '_blank', 'noopener,noreferrer')}

                  >

                    View all

                  </button>

                </div>

              </div>

              <div className="relative">

                <Swiper

                  modules={[Navigation, Grid]}

                  spaceBetween={16}

                  slidesPerView={1}

                  navigation={{

                    prevEl: ".content-type-recommendations-prev",

                    nextEl: ".content-type-recommendations-next",

                  }}

                  breakpoints={{

                    640: { slidesPerView: 2 },

                    1024: { slidesPerView: 3 },

                  }}

                                          className="content-type-recommendations-slider"

                >

                  {contentTypeBasedRecommendations.map((creator) => (

                    <SwiperSlide key={creator.id || creator._id}>

                      <CreatorCard

                        id={creator.id || creator._id}

                        username={creator.username || creator.personalInfo?.username || ''}

                        fullName={creator.name || creator.personalInfo?.username || ''}

                        avatar={creator.avatar || creator.personalInfo?.profileImage}

                        categories={Array.isArray(creator.professionalInfo?.categories) && creator.professionalInfo.categories.length > 0

                          ? creator.professionalInfo.categories

                          : (creator.category ? [creator.category] : (Array.isArray(creator.categories) ? creator.categories : []))}

                        description={creator.description || creator.descriptionFaq?.briefDescription || creator.personalInfo?.bio || creator.bio || ''}

                        rating={computeRating(creator)}

                        reviewCount={computeReviewCount(creator)}

                        startingPrice={getStartingPrice(creator)}

                        isLiked={false}

                        title={creator.title || creator.professionalInfo?.title || ''}

                        completedProjects={creator.metrics?.profileMetrics?.projectsCompleted || creator.metrics?.completedProjects || 0}

                        onCreatorClick={handleCreatorClick}

                        socialMedia={{

                          instagram: creator.socialMedia?.socialProfiles?.instagram?.url || creator.socialMedia?.socialProfiles?.instagram,

                          twitter: creator.socialMedia?.socialProfiles?.twitter?.url   || creator.socialMedia?.socialProfiles?.twitter,

                          linkedin: creator.socialMedia?.socialProfiles?.linkedin?.url || creator.socialMedia?.socialProfiles?.linkedin,

                          youtube: creator.socialMedia?.socialProfiles?.youtube?.url || creator.socialMedia?.socialProfiles?.youtube,

                          facebook: creator.socialMedia?.socialProfiles?.facebook?.url || creator.socialMedia?.socialProfiles?.facebook,

                        }}

                      />

                    </SwiperSlide>

                  ))}

                </Swiper>

              </div>

            </section>

          )}



          {/* Search-Based Recommendations Section */}

          {isAuthenticated && user?.role === 'brand' && searchBasedRecommendations.length > 0 && (

            <section className="mb-10">

              <div className="flex items-center justify-between mb-6">

                <h2 className="text-sm sm:text-xl font-semibold text-gray-900">

                  Similar to "{searchHistory[0] || 'your search'}"

                </h2>

                <div className="flex items-center gap-4">

                  <div className="flex gap-2">

                    <button className="search-recommendations-prev p-1.5 rounded-lg bg-gray-50 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed">

                      <ChevronLeft className="w-4 h-4 text-gray-600" />

                    </button>

                    <button className="search-recommendations-next p-1.5 rounded-lg bg-gray-50 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed">

                      <ChevronRight className="w-4 h-4 text-gray-600" />

                    </button>

                  </div>

                  <button 

                    className="text-purple-600 text-[10px] sm:text-xs font-medium whitespace-nowrap px-1 py-0.5"

                    onClick={() => window.open('/find-creators', '_blank', 'noopener,noreferrer')}

                  >

                    View all

                  </button>

                </div>

              </div>

              <div className="relative">

                <Swiper

                  modules={[Navigation, Grid]}

                  spaceBetween={16}

                  slidesPerView={1}

                  navigation={{

                    prevEl: ".search-recommendations-prev",

                    nextEl: ".search-recommendations-next",

                  }}

                  breakpoints={{

                    640: { slidesPerView: 2 },

                    1024: { slidesPerView: 3 },

                  }}

                                          className="search-recommendations-slider"

                >

                  {searchBasedRecommendations.map((creator) => (

                    <SwiperSlide key={creator.id || creator._id}>

                      <CreatorCard

                        id={creator.id || creator._id}

                        username={creator.username || creator.personalInfo?.username || ''}

                        fullName={creator.name || creator.personalInfo?.username || ''}

                        avatar={creator.avatar || creator.personalInfo?.profileImage}

                        categories={creator.professionalInfo?.categories || []}

                        description={creator.description || creator.descriptionFaq?.briefDescription || creator.personalInfo?.bio || creator.bio || ''}

                        rating={(creator.metrics?.ratings?.average ?? creator.rating ?? 0)}

                        reviewCount={(Array.isArray(creator.reviews) ? creator.reviews.length : (typeof creator.metrics?.ratings?.count === 'number' ? creator.metrics.ratings.count : (typeof creator.reviewCount === 'number' ? creator.reviewCount : 0)))}

                        startingPrice={getStartingPrice(creator)}

                        isLiked={false}

                        title={creator.title || creator.professionalInfo?.title || ''}

                        completedProjects={creator.metrics?.profileMetrics?.projectsCompleted || creator.metrics?.completedProjects || 0}

                        onCreatorClick={handleCreatorClick}

                        socialMedia={{

                          instagram: creator.socialMedia?.socialProfiles?.instagram?.url || creator.socialMedia?.socialProfiles?.instagram,

                          twitter: creator.socialMedia?.socialProfiles?.twitter?.url   || creator.socialMedia?.socialProfiles?.twitter,

                          linkedin: creator.socialMedia?.socialProfiles?.linkedin?.url || creator.socialMedia?.socialProfiles?.linkedin,

                          youtube: creator.socialMedia?.socialProfiles?.youtube?.url || creator.socialMedia?.socialProfiles?.youtube,

                          facebook: creator.socialMedia?.socialProfiles?.facebook?.url || creator.socialMedia?.socialProfiles?.facebook,

                        }}

                      />

                    </SwiperSlide>

                  ))}

                </Swiper>

              </div>

            </section>

          )}



          {/* Recent Searches Section */}

          {isAuthenticated && user?.role === 'brand' && recentSearches.length > 0 && (

            <section className="mb-10">

              <div className="flex items-center justify-between mb-6">

                <h2 className="text-heading-lg font-heading text-gray-900">Recent Searches</h2>

                <button 

                  onClick={async () => {

                    try {

                      await clearSearchHistory();

                      setRecentSearches([]);

                      setSearchHistory([]);

                      localStorage.removeItem('recentSearches');

                      localStorage.removeItem('searchHistory');

                    } catch (error) {

                      console.error('Error clearing search history:', error);

                      // Fallback to local clearing

                      setRecentSearches([]);

                      setSearchHistory([]);

                      localStorage.removeItem('recentSearches');

                      localStorage.removeItem('searchHistory');

                    }

                  }}

                  className="text-purple-600 text-sm font-medium hover:text-purple-700"

                >

                  Clear history

                </button>

              </div>

              <div className="flex flex-wrap gap-2">

                {recentSearches.slice(0, 8).map((search, index) => (

                  <button

                    key={index}

                    onClick={() => handleSearch(search.query)}

                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full text-sm font-medium transition-colors"

                  >

                    {search.query}

                  </button>

                ))}

              </div>

            </section>

          )}



          {/* Best Match For You Section */}

          {isAuthenticated && user?.role === 'brand' && (

            <section className="mb-10">

              <div className="flex items-center justify-between mb-6">

                <h2 className="text-heading-lg font-heading text-gray-900">Best Match For You</h2>

                <div className="flex items-center gap-4">

                  <div className="flex gap-2">

                    <button className="best-matches-prev p-1.5 rounded-lg bg-gray-50 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed">

                      <ChevronLeft className="w-4 h-4 text-gray-600" />

                    </button>

                    <button className="best-matches-next p-1.5 rounded-lg bg-gray-50 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed">

                      <ChevronRight className="w-4 h-4 text-gray-600" />

                    </button>

                  </div>

                  <button className="text-purple-600 text-[10px] sm:text-xs font-medium whitespace-nowrap px-1 py-0.5">View all</button>

                </div>

              </div>

              <div className="relative">

                {matchesLoading && <div>Loading matches...</div>}

                {matchesError && <div className="text-red-500">{matchesError}</div>}

                {!matchesLoading && shuffledMatches.length === 0 && <div>No matches found.</div>}

                {!matchesLoading && shuffledMatches.length > 0 && (

                  <Swiper

                    modules={[Navigation]}

                    spaceBetween={16}

                    slidesPerView={1}

                    navigation={{

                      prevEl: ".best-matches-prev",

                      nextEl: ".best-matches-next",

                    }}

                    breakpoints={{

                      640: { slidesPerView: 2 },

                      1024: { slidesPerView: 3 },

                    }}

                    className="best-matches-slider"

                  >

                    {shuffledMatches.map((match) => {

                      const profile = match.profile;

                      const creatorCardProps = {

                        id: match.creatorId,

                        username: profile.personalInfo?.username || '',

                        fullName: `${profile.personalInfo?.firstName || ''} ${profile.personalInfo?.lastName || ''}`.trim(),

                        avatar: profile.personalInfo?.profileImage,

                        category: profile.professionalInfo?.categories?.join(', ') || '',

                        // level: profile.professionalInfo?.title || '',

                        description: profile.descriptionFaq?.briefDescription || '',

                        rating: profile.metrics?.ratings?.average || 0,

                        reviewCount: profile.metrics?.ratings?.count || 0,

                        startingPrice: getStartingPrice(profile),

                        isLiked: false,

                        title: profile.professionalInfo?.title || '',

                        completedProjects: match.metrics?.profileMetrics?.projectsCompleted || match.metrics?.completedProjects || 0,

                        socialMedia: {

                           instagram: profile.socialMedia?.socialProfiles?.instagram?.url || profile.socialMedia?.socialProfiles?.instagram,

                          twitter: profile.socialMedia?.socialProfiles?.twitter?.url   || profile.socialMedia?.socialProfiles?.twitter,

                          linkedin: profile.socialMedia?.socialProfiles?.linkedin?.url || profile.socialMedia?.socialProfiles?.linkedin,

                          youtube: profile.socialMedia?.socialProfiles?.youtube?.url || profile.socialMedia?.socialProfiles?.youtube,

                          facebook: profile.socialMedia?.socialProfiles?.facebook?.url || profile.socialMedia?.socialProfiles?.facebook,

                          // tiktok: creator.socialMedia?.socialProfiles?.tiktok?.url || creator.socialMedia?.socialProfiles?.tiktok,

                        },

                      };

                                              return (

                          <SwiperSlide key={match.creatorId}>

                            <CreatorCard {...creatorCardProps} onCreatorClick={handleCreatorClick} />

                          </SwiperSlide>

                        );

                    })}

                  </Swiper>

                )}

              </div>

            </section>

          )}



          {/* Creators Under Top Categories Section */}

          {false && (

          <section className="mb-10">

            <h2 className="text-display-sm font-display mb-4">Creators Under Top Categories</h2>

            {categories.slice(0, 4).map((category) => (

              <div key={category.name} className="mb-8">

                <h3 className="text-heading-lg font-heading mb-2">{category.name}</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                  {topCreatorsList

                    .filter((creator) =>

                      creator.category === category.name ||

                      (creator.professionalInfo?.categories && creator.professionalInfo.categories.includes(category.name))

                    )

                    .slice(0, 4)

                    .map((creator) => (

                      <CreatorCard

                        key={creator.id || creator._id}

                        id={creator.id || creator._id}

                        username={creator.username || creator.personalInfo?.username || ''}

                        fullName={creator.name || creator.personalInfo?.username || ''}

                        avatar={creator.avatar || creator.personalInfo?.profileImage}

                        categories={creator.professionalInfo?.categories || []}

                        level={creator.level || creator.professionalInfo?.title || ''}

                        description={creator.description || creator.descriptionFaq?.briefDescription || ''}

                        rating={(creator.metrics?.ratings?.average ?? creator.rating ?? 0)}

                        reviewCount={(Array.isArray(creator.reviews) ? creator.reviews.length : (typeof creator.metrics?.ratings?.count === 'number' ? creator.metrics.ratings.count : (typeof creator.reviewCount === 'number' ? creator.reviewCount : 0)))}

                        startingPrice={getStartingPrice(creator)}

                        isLiked={false}

                        title={creator.title || creator.professionalInfo?.title || ''}

                        completedProjects={creator.metrics?.profileMetrics?.projectsCompleted || creator.metrics?.completedProjects || 0}

                        onCreatorClick={handleCreatorClick}

                        socialMedia={{

                          instagram: creator.socialMedia?.socialProfiles?.instagram?.url || creator.socialMedia?.socialProfiles?.instagram,

                          twitter: creator.socialMedia?.socialProfiles?.twitter?.url || creator.socialMedia?.socialProfiles?.twitter,

                          linkedin: creator.socialMedia?.socialProfiles?.linkedin?.url || creator.socialMedia?.socialProfiles?.linkedin,

                          youtube: creator.socialMedia?.socialProfiles?.youtube?.url || creator.socialMedia?.socialProfiles?.youtube,

                          facebook: creator.socialMedia?.socialProfiles?.facebook?.url || creator.socialMedia?.socialProfiles?.facebook,

                          // tiktok: creator.socialMedia?.socialProfiles?.tiktok?.url || creator.socialMedia?.socialProfiles?.tiktok,

                        }}

                      />

                    ))}

                </div>

              </div>

            ))}

          </section>

          )}



          {/* Top Creators Section */}

          <div>

            <PublishedCreators title="Top Creators" limit={9} />

          </div>

        </main>

      </DashboardLayout>

    </>

  );

}





