"use client";

import React, { useEffect, useState, useMemo } from 'react';
import { useSavedPromotionStore } from '@/store/savedPromotionStore';
import { useCreatorStore } from '@/store/creatorStore';
import { SavedPromotionCard } from '@/components/promotion/SavedPromotionCard';
import CreatorCard from '@/components/creator/CreatorCard';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Bookmark, Heart, Search, Users, Megaphone, X } from 'lucide-react';

const LikedCreatorsPage = () => {
  const [activeTab, setActiveTab] = useState<'creators' | 'promotions'>('creators');
  const [searchQuery, setSearchQuery] = useState('');
  const { savedPromotions, fetchSavedPromotions, isLoading: promotionsLoading, error: promotionsError } = useSavedPromotionStore();
  const { likedCreators, fetchLikedCreators, isLoading: creatorsLoading, error: creatorsError } = useCreatorStore();
  const router = useRouter();

  useEffect(() => {
    // Get the token from localStorage to check if user is authenticated
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    
    // Redirect if not authenticated
    if (!token) {
      router.push('/login?callbackUrl=/liked-creators');
      return;
    }

    // Fetch both saved promotions and liked creators when the component mounts
    console.log('Fetching saved promotions and liked creators...');
    Promise.all([
      fetchSavedPromotions(),
      fetchLikedCreators()
    ])
      .then(() => console.log('Data fetched successfully'))
      .catch(err => console.error('Error fetching data:', err));
  }, [fetchSavedPromotions, fetchLikedCreators, router]);

  // Debug: Log the current state
  useEffect(() => {
    console.log('Current state:', { 
      savedPromotionsCount: savedPromotions.length, 
      likedCreatorsCount: likedCreators.length 
    });
  }, [savedPromotions, likedCreators]);

  // Filter creators based on search query
  const filteredCreators = useMemo(() => {
    if (!searchQuery.trim()) return likedCreators;
    
    const query = searchQuery.toLowerCase();
    return likedCreators.filter(creator => 
      creator.name?.toLowerCase().includes(query) ||
      creator.username?.toLowerCase().includes(query) ||
      creator.description?.toLowerCase().includes(query) ||
      creator.category?.toLowerCase().includes(query) ||
      creator.categories?.some(cat => cat.toLowerCase().includes(query))
    );
  }, [likedCreators, searchQuery]);

  // Filter promotions based on search query
  const filteredPromotions = useMemo(() => {
    if (!searchQuery.trim()) return savedPromotions;
    
    const query = searchQuery.toLowerCase();
    return savedPromotions.filter(promotion => 
      promotion.title?.toLowerCase().includes(query) ||
      promotion.description?.toLowerCase().includes(query) ||
      promotion.category?.some(cat => cat.toLowerCase().includes(query)) ||
      promotion.tags?.some(tag => tag.toLowerCase().includes(query)) ||
      promotion.brandId?.username?.toLowerCase().includes(query)
    );
  }, [savedPromotions, searchQuery]);

  const renderLikedCreators = () => {
    if (creatorsLoading) {
      return (
        <div className="animate-pulse flex flex-col">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            {[...Array(6)].map((_, index) => (
              <div key={index} className="bg-gray-100 h-80 rounded-xl"></div>
            ))}
          </div>
        </div>
      );
    }

    if (creatorsError) {
      return (
        <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-6">
          <p className="font-semibold">Error loading liked creators:</p>
          <p>{creatorsError}</p>
          <button 
            className="mt-2 px-4 py-2 bg-red-100 text-red-800 rounded hover:bg-red-200"
            onClick={() => fetchLikedCreators()}
          >
            Try Again
          </button>
        </div>
      );
    }

    if (!likedCreators || likedCreators.length === 0) {
      return (
        <div className="text-center py-12">
          <Heart className="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <h2 className="mt-4 text-lg font-medium text-gray-900">No liked creators yet</h2>
          <p className="mt-2 text-gray-500">
            You haven't liked any creators yet. Explore creators and click the heart icon to add them to your likes.
          </p>
          <Link
            href="/find-creators"
            className="mt-6 inline-block px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Explore Creators
          </Link>
        </div>
      );
    }

    if (searchQuery && filteredCreators.length === 0) {
      return (
        <div className="text-center py-12">
          <Search className="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <h2 className="mt-4 text-lg font-medium text-gray-900">No creators found</h2>
          <p className="mt-2 text-gray-500">
            No liked creators match your search "{searchQuery}". Try a different search term.
          </p>
          <button
            onClick={() => setSearchQuery('')}
            className="mt-6 inline-block px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Clear Search
          </button>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
        {filteredCreators.map((creator) => {
          console.log('Rendering liked creator card:', creator);
          
          return (
            <CreatorCard
              key={creator.id}
              id={creator.id}
              username={creator.username}
              fullName={creator.name}
              avatar={creator.avatar}
              categories={creator.categories || (creator.category ? [creator.category] : [])}
              level={creator.level}
              description={creator.description}
              rating={creator.rating}
              reviewCount={creator.reviews}
              startingPrice={creator.startingPrice}
              isLiked={true}
              socialMedia={creator.socialMedia}
            />
          );
        })}
      </div>
    );
  };

  const renderSavedPromotions = () => {
    if (promotionsLoading) {
      return (
        <div className="animate-pulse flex flex-col">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            {[...Array(6)].map((_, index) => (
              <div key={index} className="bg-gray-100 h-80 rounded-xl"></div>
            ))}
          </div>
        </div>
      );
    }

    if (promotionsError) {
      return (
        <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-6">
          <p className="font-semibold">Error loading saved promotions:</p>
          <p>{promotionsError}</p>
          <button 
            className="mt-2 px-4 py-2 bg-red-100 text-red-800 rounded hover:bg-red-200"
            onClick={() => fetchSavedPromotions()}
          >
            Try Again
          </button>
        </div>
      );
    }

    if (!savedPromotions || savedPromotions.length === 0) {
      return (
        <div className="text-center py-12">
          <Bookmark className="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <h2 className="mt-4 text-lg font-medium text-gray-900">No saved promotions yet</h2>
          <p className="mt-2 text-gray-500">
            You haven't saved any promotions yet. Explore available promotions and click the bookmark icon to save them for later.
          </p>
          <Link
            href="/available-promotions"
            className="mt-6 inline-block px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Explore Promotions
          </Link>
        </div>
      );
    }

    if (searchQuery && filteredPromotions.length === 0) {
      return (
        <div className="text-center py-12">
          <Search className="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <h2 className="mt-4 text-lg font-medium text-gray-900">No promotions found</h2>
          <p className="mt-2 text-gray-500">
            No saved promotions match your search "{searchQuery}". Try a different search term.
          </p>
          <button
            onClick={() => setSearchQuery('')}
            className="mt-6 inline-block px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Clear Search
          </button>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
        {filteredPromotions.map((promotion) => {
          console.log('Rendering saved promotion card:', promotion);
          
          return (
            <SavedPromotionCard
              key={promotion._id}
              promotion={promotion}
            />
          );
        })}
      </div>
    );
  };

  return (
    <DashboardLayout>
      <div className="container mx-auto px-3 sm:px-6 py-4 sm:py-6 max-w-6xl w-full">
        {/* Header with gradient background */}
        <div className="mb-4 sm:mb-6 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl p-4 sm:p-6 text-white shadow-md">
          <h1 className="text-xl sm:text-2xl font-bold mb-2 flex flex-wrap items-center">
            <Heart className="w-6 h-6 sm:w-7 sm:h-7 mr-2 sm:mr-3" />
            <span className="mr-2">Liked Creators & Saved Promotions</span>
            <span className="mt-1 sm:mt-0 ml-0 sm:ml-2 text-xs sm:text-sm bg-white text-purple-700 px-2 sm:px-3 py-1 rounded-full font-normal">
              {likedCreators.length} Creators • {savedPromotions.length} Promotions
            </span>
          </h1>
          <p className="text-purple-100">
            Your favorite creators and bookmarked promotion opportunities in one place.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="mb-4 sm:mb-6">
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg overflow-x-auto">
            <button
              onClick={() => setActiveTab('creators')}
              className={`flex items-center px-2 sm:px-4 py-2 text-sm sm:text-base rounded-md font-medium transition-colors whitespace-nowrap ${
                activeTab === 'creators'
                  ? 'bg-white text-purple-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Users className="w-4 h-4 mr-2" />
              Liked Creators ({likedCreators.length})
            </button>
            <button
              onClick={() => setActiveTab('promotions')}
              className={`flex items-center px-2 sm:px-4 py-2 text-sm sm:text-base rounded-md font-medium transition-colors whitespace-nowrap ${
                activeTab === 'promotions'
                  ? 'bg-white text-purple-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Bookmark className="w-4 h-4 mr-2" />
              Saved Promotions ({savedPromotions.length})
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-4 sm:mb-6">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-400 h-5 w-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${activeTab === 'creators' ? 'liked creators' : 'saved promotions'}...`}
              className="w-full pl-10 pr-10 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-gray-50 hover:bg-white transition-colors duration-200"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          {searchQuery && (
            <div className="mt-2 text-sm text-gray-600">
              Showing {activeTab === 'creators' ? filteredCreators.length : filteredPromotions.length} of {activeTab === 'creators' ? likedCreators.length : savedPromotions.length} {activeTab === 'creators' ? 'creators' : 'promotions'}
            </div>
          )}
        </div>

        {/* Content based on active tab */}
        {activeTab === 'creators' ? renderLikedCreators() : renderSavedPromotions()}
      </div>
    </DashboardLayout>
  );
};

export default LikedCreatorsPage;