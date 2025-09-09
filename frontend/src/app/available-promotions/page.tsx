"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { DashboardLayout } from "../../components/layout/DashboardLayout";
import { 
  Search, Filter, Briefcase, Star, Clock, ChevronDown, 
  IndianRupee, Calendar, Tag, CheckCircle, MessageSquare,
  Bookmark, BookmarkPlus, ThumbsUp, Heart, Users, Megaphone,
  Hash, ArrowUp, ArrowDown, Globe, Target, Sliders, X, AlertCircle,
  Sparkles, TrendingUp, Shield, BadgeCheck
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getPromotions, applyToPromotion, getCategories } from "../../services/api";
import { useSavedPromotionStore } from "../../store/savedPromotionStore";

// Helper to format budgets with Indian commas and rupee symbol, including ranges
const formatBudget = (budget: string | number) => {
  if (!budget || budget === 'Not specified') return 'Not specified';

  const budgetStr = String(budget).trim();

  // Handle ranges: "1000 - 23334", "₹1,000 - 23,334", "1000 to 23334"
  const rangeParts = budgetStr.split(/\s*(?:-|–|to)\s*/i);
  if (rangeParts.length === 2) {
    const [minPart, maxPart] = rangeParts;
    const min = Number(String(minPart).replace(/[^\d.]/g, ''));
    const max = Number(String(maxPart).replace(/[^\d.]/g, ''));
    const formattedMin = !isNaN(min) ? min.toLocaleString('en-IN') : String(minPart).trim();
    const formattedMax = !isNaN(max) ? max.toLocaleString('en-IN') : String(maxPart).trim();
    return `₹${formattedMin} - ${formattedMax}`;
  }

  // Handle values beginning with $
  if (budgetStr.startsWith('$')) {
    const amount = budgetStr.substring(1);
    const numericAmount = Number(amount.replace(/[^\d.]/g, ''));
    if (!isNaN(numericAmount)) {
      return '₹' + numericAmount.toLocaleString('en-IN');
    }
    return '₹' + amount;
  }

  // Normalize values already containing ₹
  if (/^₹/.test(budgetStr)) {
    const numericAmount = Number(budgetStr.replace(/[₹,\s]/g, ''));
    if (!isNaN(numericAmount)) {
      return '₹' + numericAmount.toLocaleString('en-IN');
    }
    return budgetStr;
  }

  const numericAmount = Number(budgetStr.replace(/[^\d.]/g, ''));
  if (!isNaN(numericAmount)) {
    return '₹' + numericAmount.toLocaleString('en-IN');
  }

  return budgetStr;
};
export default function AvailablePromotionsPage() {
  const [loading, setLoading] = useState(true);
  const [username, setUsername] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    category: "",
    platform: "",
    minBudget: "",
    maxBudget: "",
    sortBy: "newest"
  });
  const [showFilters, setShowFilters] = useState(false);
  const [hoveredPromo, setHoveredPromo] = useState<string | null>(null);
  const [promotions, setPromotions] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [itemsPerPage] = useState(10);
  const [applyingTo, setApplyingTo] = useState<string | null>(null);
  const [showSearchSuggestions, setShowSearchSuggestions] = useState(false);
  const [searchInput, setSearchInput] = useState("");
  const [categories, setCategories] = useState<string[]>(["All Categories"]);
  const [categoriesLoading, setCategoriesLoading] = useState(false);
  const [categoriesError, setCategoriesError] = useState<string | null>(null);
  
  // Use saved promotion store
  const { 
    savedPromotionIds, 
    savePromotion, 
    unsavePromotion, 
    fetchSavedPromotions 
  } = useSavedPromotionStore();

  // Mock data for demonstration
  const platforms = [
    "All Platforms",
    "Instagram",
    "TikTok",
    "YouTube",
    "Twitter",
    "Facebook",
    "Multiple Platforms"
  ];

  const sortOptions = [
    { value: "newest", label: "Newest First" },
    { value: "highest-budget", label: "Highest Budget" },
    { value: "deadline", label: "Deadline (Soonest)" },
    { value: "relevance", label: "Relevance to You" }
  ];

  // Fetch categories from backend
  const fetchCategories = useCallback(async () => {
    try {
      setCategoriesLoading(true);
      setCategoriesError(null);
      const fetchedCategories = await getCategories();
      if (fetchedCategories && fetchedCategories.length > 0) {
        // Extract category names and add "All Categories" option
        const categoryNames = fetchedCategories.map((cat: any) => cat.name);
        console.log('📂 Fetched categories from backend:', categoryNames);
        setCategories(["All Categories", ...categoryNames]);
      } else {
        // Fallback to default categories if none found
        console.log('⚠️ No categories found in backend, using fallback categories');
        setCategories([
          "All Categories",
          "Fashion & Lifestyle",
          "Beauty & Personal Care",
          "Food & Cooking",
          "Travel & Adventure",
          "Tech & Gaming",
          "Fitness & Health",
          "Home & Decor",
          "Business & Finance",
          "Entertainment"
        ]);
      }
      setCategoriesLoading(false);
    } catch (error) {
      console.error('Error fetching categories:', error);
      setCategoriesError('Failed to load categories');
      setCategoriesLoading(false);
      // Fallback to default categories on error
      console.log('❌ Error loading categories, using fallback categories');
      setCategories([
        "All Categories",
        "Fashion & Lifestyle",
        "Beauty & Personal Care",
        "Food & Cooking",
        "Travel & Adventure",
        "Tech & Gaming",
        "Fitness & Health",
        "Home & Decor",
        "Business & Finance",
        "Entertainment"
      ]);
    }
  }, []);

  useEffect(() => {
    // Get username from localStorage on mount only
    const storedUsername = localStorage.getItem('username');
    setUsername(storedUsername);
    
    // Fetch saved promotions on mount
    fetchSavedPromotions();
  }, [fetchSavedPromotions]);

  useEffect(() => {
    // Fetch categories on mount
    fetchCategories();
  }, [fetchCategories]);

  const fetchPromotions = useCallback(async () => {
    try {
      setLoading(true);
      
      const filterParams = {
        category: filters.category,
        platform: filters.platform,
        // Remove budget filters from API call - handle locally instead
        sortBy: filters.sortBy
      };
      
      console.log('Fetching promotions with filters:', filterParams);
      const response = await getPromotions(filterParams, page, 10);
      
      setPromotions(response.data || []);
      setTotalPages(response.pagination?.pages || 1);
      setLoading(false);
    } catch (err: any) {
      console.error('Error fetching promotions:', err);
      setError(err.message || 'Failed to load promotions');
      setLoading(false);
    }
  }, [filters.category, filters.platform, filters.sortBy, page]); // Remove budget dependencies

  // Fetch promotions when filters or page changes (excluding budget filters)
  useEffect(() => {
    fetchPromotions();
  }, [fetchPromotions]);

  const handleFilterChange = (field: string, value: string) => {
    // Reset to page 1 when filters change
    setPage(1);
    
    setFilters(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Filter changes are handled by the useEffect dependency on filters
  };

  // Debounced budget filter handler to prevent page reloads
  const debouncedBudgetFilter = useCallback(
    (() => {
      let timeoutId: NodeJS.Timeout;
      return (field: string, value: string) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
          setPage(1);
          setFilters(prev => ({
            ...prev,
            [field]: value
          }));
        }, 500); // 500ms delay for budget filters
      };
    })(),
    []
  );

  // Handle budget filter changes with debouncing
  const handleBudgetFilterChange = (field: string, value: string) => {
    // Update the input immediately for UI responsiveness
    setFilters(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Apply the filter with debouncing to prevent API calls
    debouncedBudgetFilter(field, value);
  };

  const handleResetFilters = () => {
    setPage(1);
    setSearchQuery("");
    setFilters({
      category: "",
      platform: "",
      minBudget: "",
      maxBudget: "",
      sortBy: "newest"
    });
    
    // Reset triggers a refetch via useEffect
  };

  // Debounced search function
  const debouncedSearch = useCallback(
    (() => {
      let timeoutId: NodeJS.Timeout;
      return (query: string) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
          setSearchQuery(query);
          setPage(1); // Reset to first page when searching
        }, 300);
      };
    })(),
    []
  );

  // Handle search input change
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchInput(value);
    setShowSearchSuggestions(value.length > 0);
    debouncedSearch(value);
  };

  // Clear search
  const clearSearch = () => {
    setSearchQuery("");
    setSearchInput("");
    setShowSearchSuggestions(false);
    setPage(1);
  };

  // Get search suggestions based on available data
  const getSearchSuggestions = useMemo(() => {
    if (!searchInput || searchInput.length < 2) return [];
    
    const suggestions = new Set<string>();
    const input = searchInput.toLowerCase();
    
    promotions.forEach(promo => {
      // Add categories
      if (promo.category && typeof promo.category === 'string' && promo.category.toLowerCase().includes(input)) {
        suggestions.add(promo.category);
      }
      
      // Add platforms
      if (promo.platform && typeof promo.platform === 'string' && promo.platform.toLowerCase().includes(input)) {
        suggestions.add(promo.platform);
      }
      
      // Add tags
      if (promo.tags && Array.isArray(promo.tags)) {
        promo.tags.forEach((tag: any) => {
          if (tag && typeof tag === 'string' && tag.toLowerCase().includes(input)) {
            suggestions.add(tag);
          }
        });
      }
      
      // Add brand names
      if (promo.brandId?.username && typeof promo.brandId.username === 'string' && promo.brandId.username.toLowerCase().includes(input)) {
        suggestions.add(promo.brandId.username);
      }
    });
    
    return Array.from(suggestions).slice(0, 5);
  }, [searchInput, promotions]);

  // Handle suggestion click
  const handleSuggestionClick = (suggestion: string) => {
    setSearchInput(suggestion);
    setSearchQuery(suggestion);
    setShowSearchSuggestions(false);
    setPage(1);
  };

  const toggleSavePromotion = async (promoId: string) => {
    try {
      if (savedPromotionIds.includes(promoId)) {
        await unsavePromotion(promoId);
      } else {
        await savePromotion(promoId);
      }
    } catch (error) {
      console.error('Error toggling saved promotion:', error);
    }
  };

  const handleApply = async (promotionId: string) => {
    try {
      setApplyingTo(promotionId);
      
      // In a real implementation, you would open a modal to collect application details
      // For now, let's just redirect to a detail page
      window.location.href = `/promotion/${promotionId}/apply`;
      
      setApplyingTo(null);
    } catch (err: any) {
      console.error('Error applying to promotion:', err);
      alert('Failed to apply to promotion: ' + (err.message || 'Unknown error'));
      setApplyingTo(null);
    }
  };

  // Comprehensive search function
  const searchInPromotion = (promo: any, query: string): boolean => {
    if (!query.trim()) return true;
    
    const searchTerm = query.toLowerCase().trim();
    
    // Search in title
    if (promo.title && typeof promo.title === 'string' && promo.title.toLowerCase().includes(searchTerm)) {
      return true;
    }
    
    // Search in description
    if (promo.description && typeof promo.description === 'string' && promo.description.toLowerCase().includes(searchTerm)) {
      return true;
    }
    
    // Search in category
    if (promo.category && typeof promo.category === 'string' && promo.category.toLowerCase().includes(searchTerm)) {
      return true;
    }
    
    // Search in platform (social media preferences)
    if (promo.platform && typeof promo.platform === 'string' && promo.platform.toLowerCase().includes(searchTerm)) {
      return true;
    }
    
    // Search in tags
    if (promo.tags && Array.isArray(promo.tags)) {
      const tagMatch = promo.tags.some((tag: any) => 
        tag && typeof tag === 'string' && tag.toLowerCase().includes(searchTerm)
      );
      if (tagMatch) return true;
    }
    
    // Search in brand name
    if (promo.brandId?.username && typeof promo.brandId.username === 'string' && promo.brandId.username.toLowerCase().includes(searchTerm)) {
      return true;
    }
    
    // Search in brand company name if available
    if (promo.brandId?.companyName && typeof promo.brandId.companyName === 'string' && promo.brandId.companyName.toLowerCase().includes(searchTerm)) {
      return true;
    }
    
    // Search in requirements or additional fields if available
    if (promo.requirements && typeof promo.requirements === 'string' && promo.requirements.toLowerCase().includes(searchTerm)) {
      return true;
    }
    
    if (promo.contentType && typeof promo.contentType === 'string' && promo.contentType.toLowerCase().includes(searchTerm)) {
      return true;
    }
    
    if (promo.targetAudience && typeof promo.targetAudience === 'string' && promo.targetAudience.toLowerCase().includes(searchTerm)) {
      return true;
    }
    
    return false;
  };

  // Filter promotions based on user selections and search
  const filteredPromotions = useMemo(() => {
    console.log('🔍 Filtering promotions:', {
      totalPromotions: promotions.length,
      categoryFilter: filters.category,
      searchQuery: searchQuery,
      platformFilter: filters.platform
    });
    
    const filtered = promotions.filter(promo => {
      if (!promo) return false;
      
      // Apply search filter first
      if (searchQuery && !searchInPromotion(promo, searchQuery)) {
        return false;
      }
      
      // Apply category filter with robust comparison
      if (filters.category && filters.category !== "All Categories") {
        // Debug: Show the raw category values first
        console.log(`🔍 Raw category comparison:`);
        console.log(`   Filter category: "${filters.category}" (type: ${typeof filters.category}, length: ${filters.category.length})`);
        console.log(`   Promo category: "${promo?.category}" (type: ${typeof promo?.category}, length: ${(promo?.category || "").length})`);
        
        // Handle different category data types
        let promoCategoryValue = "";
        if (promo?.category) {
          if (typeof promo.category === 'string') {
            promoCategoryValue = promo.category;
          } else if (Array.isArray(promo.category)) {
            // If category is an array, join them or use the first one
            promoCategoryValue = promo.category.join(', ');
          } else if (typeof promo.category === 'object') {
            // If category is an object, try to extract name or convert to string
            promoCategoryValue = promo.category.name || JSON.stringify(promo.category);
          } else {
            // Convert other types to string
            promoCategoryValue = String(promo.category);
          }
        }
        
        console.log(`   Processed promo category: "${promoCategoryValue}"`);
        
        // Normalize both category values for comparison
        const normalizedFilterCategory = filters.category.trim().toLowerCase();
        const normalizedPromoCategory = promoCategoryValue.trim().toLowerCase();
        
        console.log(`   Normalized comparison: "${normalizedPromoCategory}" vs "${normalizedFilterCategory}"`);
        
        // Try exact match first
        let categoryMatch = normalizedPromoCategory === normalizedFilterCategory;
        
        // If no exact match, try partial matching for multiple categories
        if (!categoryMatch && promoCategoryValue.includes(',')) {
          // Split multiple categories and check if any match
          const promoCategories = promoCategoryValue.split(',').map(cat => cat.trim().toLowerCase());
          categoryMatch = promoCategories.some(cat => cat === normalizedFilterCategory);
          console.log(`   Multiple categories detected: [${promoCategories.join(', ')}]`);
          console.log(`   Partial match result: ${categoryMatch}`);
        }
        
        // If still no match, try substring matching
        if (!categoryMatch) {
          categoryMatch = normalizedPromoCategory.includes(normalizedFilterCategory) || 
                         normalizedFilterCategory.includes(normalizedPromoCategory);
          console.log(`   Substring match result: ${categoryMatch}`);
        }
        
        if (!categoryMatch) {
          console.log(`❌ Filtered out: ${promo.title} - category mismatch`);
          return false;
        }
        console.log(`✅ Category match: ${promo.title}`);
      }
      
      // Apply platform filter
      if (filters.platform && filters.platform !== "All Platforms" && promo?.platform !== filters.platform) {
        return false;
      }
      
      // Budget filtering
      if (filters.minBudget && filters.minBudget.trim() !== '') {
        const minBudget = parseInt(filters.minBudget);
        if (!isNaN(minBudget)) {
          // Extract numeric value from budget string
          const budgetValue = promo?.budget 
            ? parseInt(promo.budget.toString().replace(/\D/g, '')) || 0 
            : 0;
          if (budgetValue < minBudget) return false;
        }
      }
      
      if (filters.maxBudget && filters.maxBudget.trim() !== '') {
        const maxBudget = parseInt(filters.maxBudget);
        if (!isNaN(maxBudget)) {
          // Extract numeric value from budget string
          const budgetValue = promo?.budget 
            ? parseInt(promo.budget.toString().replace(/\D/g, '')) || 0 
            : 0;
          if (budgetValue > maxBudget) return false;
        }
      }
      
      return true;
    });
    
    console.log('✅ Filtered results:', {
      filteredCount: filtered.length,
      categoryMatches: filtered.filter(p => p.category === filters.category).length
    });
    
    return filtered;
  }, [promotions, searchQuery, filters]);

  // Sort promotions based on user selection
  const sortedPromotions = [...filteredPromotions].sort((a, b) => {
    // Skip sorting if either item is undefined
    if (!a || !b) return 0;
    
    // Always show featured promotions first
    if (a?.featured && !b?.featured) return -1;
    if (!a?.featured && b?.featured) return 1;
    
    switch (filters.sortBy) {
      case "highest-budget":
        // Handle budget parsing safely
        const budgetA = a?.budget ? parseInt(a.budget.toString().replace(/\D/g, '')) || 0 : 0;
        const budgetB = b?.budget ? parseInt(b.budget.toString().replace(/\D/g, '')) || 0 : 0;
        return budgetB - budgetA;
      case "deadline":
        // Handle deadline dates safely
        const dateA = a?.deadline ? new Date(a.deadline).getTime() : 0;
        const dateB = b?.deadline ? new Date(b.deadline).getTime() : 0;
        return dateA - dateB;
      case "relevance":
        // Handle applications count safely
        const appsA = a?.applicationsCount || 0;
        const appsB = b?.applicationsCount || 0;
        return appsB - appsA;
      case "newest":
      default:
        // Sort by creation date if available
        if (a?.createdAt && b?.createdAt) {
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        }
        // Fallback to safe sorting
        return 0;
    }
  });

  // Paginate the sorted results
  const paginatedPromotions = useMemo(() => {
    const startIndex = (page - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return sortedPromotions.slice(startIndex, endIndex);
  }, [sortedPromotions, page, itemsPerPage]);

  // Calculate total pages based on filtered results
  const totalFilteredPages = useMemo(() => {
    return Math.ceil(sortedPromotions.length / itemsPerPage);
  }, [sortedPromotions.length, itemsPerPage]);

  // Function to estimate match percentage based on creator profile
  const getMatchPercentage = (promo: any) => {
    if (!promo) return 0;
    // In a real app, this would compare the promotion requirements with the creator's profile
    // For now, return a random percentage for demonstration
    return Math.floor(Math.random() * 41) + 60; // Random number between 60-100
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin h-12 w-12 border-4 border-purple-600 rounded-full border-t-transparent"></div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto px-2 sm:px-4 py-4 sm:py-8">
        {/* Header with gradient background */}
        <div className="mb-6 sm:mb-8 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl p-4 sm:p-6 text-white shadow-md">
                     <h1 className="text-base sm:text-3xl font-bold mb-2 sm:mb-3 flex items-center">
             <Megaphone className="w-7 h-7 sm:w-8 sm:h-8 mr-2 sm:mr-3" />
             Available Promotions
             <span className="ml-2 sm:ml-3 text-xs sm:text-sm bg-white text-purple-700 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full font-normal">
               {searchQuery ? `${sortedPromotions.length} Results` : `${promotions.length} Opportunities`}
             </span>
           </h1>
          <p className="text-purple-100 text-sm sm:text-base">
            Discover brand promotion opportunities that match your creator profile. Apply to collaborate with brands that align with your content.
          </p>
        </div>

        {/* Sticky Search and Filters for mobile */}
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur px-2 py-2 rounded-b-xl shadow-md mb-4 sm:static sm:bg-white sm:shadow-none sm:p-0 sm:mb-8 border-b border-gray-100 sm:border-0">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
            {/* Search Bar */}
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search promotions by title, description, category, platform, tags..."
                value={searchInput}
                onChange={handleSearchChange}
                onFocus={() => setShowSearchSuggestions(searchInput.length > 0)}
                onBlur={() => setTimeout(() => setShowSearchSuggestions(false), 200)}
                className="w-full pl-10 pr-10 py-2 sm:py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-gray-50 hover:bg-white transition-colors duration-200 text-sm sm:text-base"
              />
              {searchInput && (
                <button
                  onClick={clearSearch}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
              
              {/* Search Suggestions Dropdown */}
              {showSearchSuggestions && getSearchSuggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto">
                  {getSearchSuggestions.map((suggestion, index) => (
                    <button
                      key={index}
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-700 transition-colors duration-200 flex items-center"
                    >
                      <Search className="w-4 h-4 mr-2 text-gray-400" />
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {/* Filter Button */}
            <button 
              className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-3 border border-purple-200 rounded-lg hover:bg-purple-50 transition-colors duration-200 text-purple-700 text-sm sm:text-base"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter className="w-5 h-5" />
              <span className="font-medium">Filters</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${showFilters ? 'rotate-180' : ''}`} />
            </button>
            {/* Sort Dropdown */}
            <div className="relative">
              <select 
                className="appearance-none pl-4 pr-8 sm:pr-10 py-2 sm:py-3 border border-purple-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-700 hover:bg-purple-50 transition-colors duration-200 text-sm sm:text-base"
                value={filters.sortBy}
                onChange={(e) => handleFilterChange('sortBy', e.target.value)}
              >
                {sortOptions.map(option => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 text-purple-600 w-4 h-4 pointer-events-none" />
            </div>
          </div>
          {/* Expanded Filters */}
          {showFilters && (
            <div className="mt-3 pt-3 border-t border-gray-200 animate-fadeIn">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 sm:gap-4">
                {/* Category Filter */}
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                    Category
                    {categoriesLoading && (
                      <div className="animate-spin h-3 w-3 border-2 border-purple-600 rounded-full border-t-transparent"></div>
                    )}
                    {categoriesError && (
                      <button
                        onClick={fetchCategories}
                        className="text-xs text-red-600 hover:text-red-800 underline"
                        title="Retry loading categories"
                      >
                        Retry
                      </button>
                    )}
                  </label>
                  <select 
                    className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg hover:border-purple-300 transition-colors duration-200 focus:ring-2 focus:ring-purple-500 focus:border-transparent text-xs sm:text-base"
                    value={filters.category}
                    onChange={(e) => handleFilterChange('category', e.target.value)}
                    disabled={categoriesLoading}
                  >
                    {categoriesLoading ? (
                      <option>Loading categories...</option>
                    ) : (
                      categories.map(category => (
                        <option key={category} value={category}>{category}</option>
                      ))
                    )}
                  </select>
                </div>
                {/* Platform Filter */}
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Platform</label>
                  <select 
                    className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg hover:border-purple-300 transition-colors duration-200 focus:ring-2 focus:ring-purple-500 focus:border-transparent text-xs sm:text-base"
                    value={filters.platform}
                    onChange={(e) => handleFilterChange('platform', e.target.value)}
                  >
                    {platforms.map(platform => (
                      <option key={platform} value={platform}>{platform}</option>
                    ))}
                  </select>
                </div>
                {/* Budget Range Filter */}
                <div className="sm:col-span-2">
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Budget Range</label>
                  <div className="flex items-center gap-2">
                    <div className="relative flex-1">
                      <IndianRupee className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-500 w-4 h-4" />
                      <input 
                        type="number" 
                        placeholder="Min"
                        className="w-full pl-8 sm:pl-9 p-2 sm:p-3 border border-gray-300 rounded-lg hover:border-purple-300 transition-colors duration-200 focus:ring-2 focus:ring-purple-500 focus:border-transparent text-xs sm:text-base"
                        value={filters.minBudget}
                        onChange={(e) => handleBudgetFilterChange('minBudget', e.target.value)}
                      />
                    </div>
                    <span className="text-gray-500 text-xs sm:text-base">to</span>
                    <div className="relative flex-1">
                      <IndianRupee className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-500 w-4 h-4" />
                      <input 
                        type="number" 
                        placeholder="Max"
                        className="w-full pl-8 sm:pl-9 p-2 sm:p-3 border border-gray-300 rounded-lg hover:border-purple-300 transition-colors duration-200 focus:ring-2 focus:ring-purple-500 focus:border-transparent text-xs sm:text-base"
                        value={filters.maxBudget}
                        onChange={(e) => handleBudgetFilterChange('maxBudget', e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex justify-end mt-3 sm:mt-4">
                <button 
                  onClick={handleResetFilters}
                  className="px-3 sm:px-4 py-2 text-purple-600 hover:text-purple-800 hover:bg-purple-50 rounded-lg transition-colors duration-200 text-xs sm:text-base"
                >
                  Reset Filters
                </button>
              </div>
            </div>
          )}
        </div>
        {/* Results Stats */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 sm:mb-6 gap-2 sm:gap-0">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
            <p className="text-gray-700 text-sm sm:text-base">
              <span className="font-medium">{sortedPromotions.length}</span> promotions found
              {searchQuery && (
                <span className="text-purple-600 ml-1">
                  for "{searchQuery}"
                </span>
              )}
            </p>
            {searchQuery && (
              <button
                onClick={clearSearch}
                className="text-xs text-purple-600 hover:text-purple-800 underline"
              >
                Clear search
              </button>
            )}
          </div>
          <div className="flex items-center text-xs sm:text-sm bg-gradient-to-r from-purple-50 to-indigo-50 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full border border-purple-100">
            <Sparkles className="w-4 h-4 mr-1 text-purple-600" />
            <span className="text-purple-800">
              {searchQuery ? "Search results" : "Showing opportunities that match your profile"}
            </span>
          </div>
        </div>
        
        {/* Debug Information - Remove this in production */}
        {/* {process.env.NODE_ENV === 'development' && (
          <div className="mb-4 p-3 bg-gray-100 rounded-lg text-xs">
            <div className="font-semibold mb-2">🔍 Debug Info:</div>
            <div className="grid grid-cols-2 gap-2">
              <div>Total Promotions: {promotions.length}</div>
              <div>Filtered: {filteredPromotions.length}</div>
              <div>Sorted: {sortedPromotions.length}</div>
              <div>Paginated: {paginatedPromotions.length}</div>
              <div>Category Filter: {filters.category || 'None'}</div>
              <div>Search Query: {searchQuery || 'None'}</div>
              <div>Search Input: {searchInput || 'None'}</div>
              <div>Page: {page}</div>
            </div>
            <div className="mt-2">
              <div className="font-semibold">Sample Promotion Categories:</div>
              <div className="text-xs text-gray-600">
                {promotions.slice(0, 3).map((promo, index) => (
                  <div key={index}>
                    {promo.title}: "{promo.category}" (type: {typeof promo.category})
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-2 flex gap-2">
              <button
                onClick={() => {
                  console.log('🔍 Testing category filtering...');
                  console.log('Current filters:', filters);
                  console.log('Sample promotions:', promotions.slice(0, 3).map(p => ({ title: p.title, category: p.category, type: typeof p.category })));
                }}
                className="px-2 py-1 bg-blue-500 text-white rounded text-xs"
              >
                Test Filtering
              </button>
              <button
                onClick={() => {
                  console.log('🔍 Analyzing category data structure...');
                  promotions.forEach((promo, index) => {
                    console.log(`Promotion ${index + 1}:`);
                    console.log(`  Title: ${promo.title}`);
                    console.log(`  Category: "${promo.category}"`);
                    console.log(`  Category type: ${typeof promo.category}`);
                    console.log(`  Category length: ${(promo.category || "").length}`);
                    if (promo.category && typeof promo.category === 'object') {
                      console.log(`  Category keys:`, Object.keys(promo.category));
                    }
                    console.log('---');
                  });
                }}
                className="px-2 py-1 bg-green-500 text-white rounded text-xs"
              >
                Analyze Categories
              </button>
              <button
                onClick={() => {
                  console.log('🧹 Clear all filters');
                  setFilters({
                    category: "",
                    platform: "",
                    minBudget: "",
                    maxBudget: "",
                    sortBy: "newest"
                  });
                  setSearchInput("");
                  setSearchQuery("");
                  setPage(1);
                }}
                className="px-2 py-1 bg-red-500 text-white rounded text-xs"
              >
                Clear All
              </button>
            </div>
          </div>
        )}
         */}
        {/* Promotions Feed */}
        <div className="mt-4 sm:mt-6">
          {/* Promotions List */}
          <div className="mt-4 sm:mt-8">
            {loading ? (
              <div className="flex justify-center items-center h-64">
                <div className="animate-spin h-8 w-8 border-4 border-blue-600 rounded-full border-t-transparent"></div>
              </div>
            ) : error ? (
              <div className="bg-red-50 p-6 rounded-xl text-center">
                <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-red-800 mb-2">Error Loading Promotions</h3>
                <p className="text-red-700 mb-4">{error}</p>
                <button 
                  onClick={fetchPromotions}
                  className="px-4 py-2 bg-red-100 hover:bg-red-200 text-red-800 rounded-lg transition"
                >
                  Try Again
                </button>
              </div>
                         ) : sortedPromotions.length === 0 ? (
               <div className="bg-gray-50 p-12 rounded-xl text-center">
                 <Megaphone className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                 <h3 className="text-xl font-medium text-gray-800 mb-2">
                   {searchQuery ? 'No search results found' : 'No promotions available'}
                 </h3>
                 <p className="text-gray-600 mb-6">
                   {searchQuery 
                     ? `No promotions found for "${searchQuery}". Try different keywords or clear your search.`
                     : 'Try adjusting your filters or check back later for new opportunities'
                   }
                 </p>
                 <button 
                   onClick={searchQuery ? clearSearch : handleResetFilters}
                   className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
                 >
                   {searchQuery ? 'Clear Search' : 'Reset Filters'}
                 </button>
               </div>
                         ) : (
               <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
                 {paginatedPromotions.map((promo) => {
                  if (!promo) return null;
                  
                  return (
                    <div 
                      key={promo._id} 
                      className={`bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden transition duration-200 ${
                        hoveredPromo === promo._id ? 'shadow-md transform -translate-y-1' : ''
                      }`}
                      onMouseEnter={() => setHoveredPromo(promo._id)}
                      onMouseLeave={() => setHoveredPromo(null)}
                    >
                      {/* Promotion Card Header with Brand Info */}
                      <div className="p-5 border-b border-gray-100 flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
                            {promo.brandId?.avatar ? (
                              <Image 
                                src={promo.brandId.avatar}
                                alt={promo.brandId?.username || 'Brand'}
                                width={40}
                                height={40}
                                className="object-cover w-full h-full"
                                onError={(e) => {
                                  const target = e.target as HTMLImageElement;
                                  target.src = "https://via.placeholder.com/40x40?text=B";
                                }}
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-gray-600 font-medium">
                                {(promo.brandId?.username || 'B').charAt(0).toUpperCase()}
                              </div>
                            )}
                          </div>
                          <div className="ml-3">
                            <h3 className="font-medium text-gray-900">
                              {promo.brandId?.username || 'Brand'}
                            </h3>
                            <div className="flex items-center text-xs text-gray-500">
                              <Clock className="w-3 h-3 mr-1" />
                              <span>Posted {promo.createdAt ? new Date(promo.createdAt).toLocaleDateString() : 'Recently'}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          {promo.brandId?.verified && (
                            <div className="bg-blue-50 p-1 rounded-full" title="Verified Brand">
                              <BadgeCheck className="w-4 h-4 text-blue-600" />
                            </div>
                          )}
                          {promo.paymentVerified && (
                            <div className="bg-green-50 p-1 rounded-full" title="Payment Verified">
                              <Shield className="w-4 h-4 text-green-600" />
                            </div>
                          )}
                        </div>
                      </div>
                      
                      {/* Promotion Content */}
                      <div className="p-5">
                        <div className="mb-3">
                          {promo.featured && (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800 mb-2">
                              <Sparkles className="w-3 h-3 mr-1" />
                              Featured
                            </span>
                          )}
                          <h2 className="font-semibold text-lg text-gray-900 leading-tight">
                            {promo.title}
                          </h2>
                        </div>
                        
                        <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                          {promo.description}
                        </p>
                        
                        {/* Tags */}
                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {promo.tags && promo.tags.map((tag: string, index: number) => (
                            <span 
                              key={index}
                              className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                            >
                              <Hash className="w-3 h-3 mr-0.5" />
                              {tag}
                            </span>
                          ))}
                        </div>
                        
                        {/* Verification Badges - Add below tags if available */}
                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {promo.brandId?.verified && (
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                              <BadgeCheck className="w-3 h-3 mr-0.5" />
                              Verified Brand
                            </span>
                          )}
                          {promo.paymentVerified && (
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                              <Shield className="w-3 h-3 mr-0.5" />
                              Payment Verified
                            </span>
                          )}
                          {promo.phoneVerified && (
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-teal-100 text-teal-800">
                              <CheckCircle className="w-3 h-3 mr-0.5" />
                              Phone Verified
                            </span>
                          )}
                        </div>
                        
                        {/* Details */}
                        <div className="grid grid-cols-2 gap-3 mb-4">
                          <div className="bg-gray-50 p-2 rounded-lg">
                            <div className="flex items-center text-xs text-gray-500 mb-1">
                              <IndianRupee className="w-3.5 h-3.5 mr-1 text-green-600" />
                              Budget
                            </div>
                            <div className="font-medium text-sm text-gray-900">
                              {formatBudget(promo.budget)}
                            </div>
                          </div>
                          <div className="bg-gray-50 p-2 rounded-lg">
                            <div className="flex items-center text-xs text-gray-500 mb-1">
                              <Calendar className="w-3.5 h-3.5 mr-1 text-blue-600" />
                              Deadline
                            </div>
                            <div className="font-medium text-sm text-gray-900">
                              {new Date(promo.deadline).toLocaleDateString()}
                            </div>
                          </div>
                          <div className="bg-gray-50 p-2 rounded-lg">
                            <div className="flex items-center text-xs text-gray-500 mb-1">
                              <Globe className="w-3.5 h-3.5 mr-1 text-purple-600" />
                              Platform
                            </div>
                            <div className="font-medium text-sm text-gray-900">
                              {promo.platform}
                            </div>
                          </div>
                          <div className="bg-gray-50 p-2 rounded-lg">
                            <div className="flex items-center text-xs text-gray-500 mb-1">
                              <Tag className="w-3.5 h-3.5 mr-1 text-amber-600" />
                              Category
                            </div>
                            <div className="font-medium text-sm text-gray-900">
                              {promo.category}
                            </div>
                          </div>
                        </div>
                        
                        {/* Actions */}
                        <div className="flex justify-between items-center mt-6">
                          <button
                            onClick={() => toggleSavePromotion(promo._id)}
                            className={`flex items-center text-sm px-3 py-1.5 rounded-lg ${
                              savedPromotionIds.includes(promo._id)
                                ? 'bg-green-50 text-green-700'
                                : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                            }`}
                          >
                            {savedPromotionIds.includes(promo._id) ? (
                              <>
                                <Bookmark className="w-4 h-4 mr-1.5" />
                                Saved
                              </>
                            ) : (
                              <>
                                <BookmarkPlus className="w-4 h-4 mr-1.5" />
                                Save
                              </>
                            )}
                          </button>
                          
                          <div className="flex gap-2">
                            <button
                              onClick={() => window.open(`/promotion/${promo._id}`, '_blank', 'noopener,noreferrer')}
                              className="bg-white border border-blue-600 text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-lg text-sm font-medium"
                            >
                              Details
                            </button>
                            
                            <button
                              onClick={() => handleApply(promo._id)}
                              disabled={applyingTo === promo._id}
                              className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg text-sm font-medium flex items-center"
                            >
                              {applyingTo === promo._id ? (
                                <>
                                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                                  Applying...
                                </>
                              ) : (
                                <>Apply</>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
            
                         {/* Pagination */}
             {sortedPromotions.length > 0 && (
              <div className="flex justify-center mt-10">
                <div className="flex space-x-2">
                  <button
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className={`px-4 py-2 rounded-lg text-sm ${
                      page === 1
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    Previous
                  </button>
                  
                                     <div className="flex space-x-1">
                     {Array.from({ length: totalFilteredPages }, (_, i) => i + 1).map(p => (
                       <button
                         key={p}
                         onClick={() => setPage(p)}
                         className={`w-9 h-9 rounded-lg text-sm ${
                           page === p
                             ? 'bg-blue-600 text-white'
                             : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                         }`}
                       >
                         {p}
                       </button>
                     ))}
                   </div>
                   
                                        <button
                       onClick={() => setPage(p => Math.min(totalFilteredPages, p + 1))}
                       disabled={page === totalFilteredPages}
                       className={`px-4 py-2 rounded-lg text-sm ${
                         page === totalFilteredPages
                           ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                           : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                       }`}
                     >
                       Next
                     </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

// Add this to your global styles or inline here
// (In a real app, you would add this to a global CSS file)
const styles = `
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
.animate-fadeIn {
  animation: fadeIn 0.3s ease-in-out;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}
.animate-pulse {
  animation: pulse 1.5s ease-in-out infinite;
}
`; 