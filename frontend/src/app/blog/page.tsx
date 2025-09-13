"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Calendar, Clock, User, Eye, Heart, Tag, ArrowRight, Search, Filter, TrendingUp, BookOpen, Star, Sparkles, Zap, Globe, Users, MessageSquare } from 'lucide-react';
import { getPublishedBlogPosts, BlogPost } from '../../services/blogApi';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTag, setSelectedTag] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [categories, setCategories] = useState<string[]>(['all']);
  const [allTags, setAllTags] = useState<string[]>([]);

  // Fetch blog posts from API
  const fetchBlogPosts = async (page: number = 1, category?: string, search?: string) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const response = await getPublishedBlogPosts(page, 12, category, search);
      
      if (response.success) {
        setPosts(response.data);
        setFilteredPosts(response.data);
        setTotalPages(response.pagination?.totalPages || 1);
        
        // Extract unique categories and tags
        const uniqueCategories = ['all', ...new Set(response.data.map(post => post.category))];
        const uniqueTags = [...new Set(response.data.flatMap(post => post.tags))];
        
        setCategories(uniqueCategories);
        setAllTags(uniqueTags);
      } else {
        setError('Failed to fetch blog posts');
      }
    } catch (err) {
      console.error('Error fetching blog posts:', err);
      setError('Failed to load blog posts. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogPosts(currentPage, selectedCategory !== 'all' ? selectedCategory : undefined, searchTerm || undefined);
  }, [currentPage, selectedCategory, searchTerm]);

  // Handle search with debouncing
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (searchTerm !== '') {
        setCurrentPage(1);
        fetchBlogPosts(1, selectedCategory !== 'all' ? selectedCategory : undefined, searchTerm);
      } else {
        setCurrentPage(1);
        fetchBlogPosts(1, selectedCategory !== 'all' ? selectedCategory : undefined);
      }
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchTerm]);

  // Handle category change
  useEffect(() => {
    setCurrentPage(1);
    fetchBlogPosts(1, selectedCategory !== 'all' ? selectedCategory : undefined, searchTerm || undefined);
  }, [selectedCategory]);

  // Handle tag filtering (client-side for now)
  useEffect(() => {
    let filtered = posts;

    // Filter by tag
    if (selectedTag !== 'all') {
      filtered = filtered.filter(post => post.tags.includes(selectedTag));
    }

    setFilteredPosts(filtered);
  }, [posts, selectedTag]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (isLoading && posts.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex justify-center items-center min-h-[400px]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading blog posts...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error && posts.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex justify-center items-center min-h-[400px]">
            <div className="text-center">
              <div className="text-6xl mb-4">😞</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Something went wrong</h3>
              <p className="text-gray-600 mb-4">{error}</p>
              <button
                onClick={() => fetchBlogPosts(currentPage, selectedCategory !== 'all' ? selectedCategory : undefined, searchTerm || undefined)}
                className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-indigo-50">
      <Header />
      
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl"></div>
          </div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-8 sm:py-16 lg:py-24">
          <div className="text-center">
            <div className="inline-flex items-center px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-xs sm:text-sm font-medium mb-4 sm:mb-6">
              <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
              Latest Insights & Stories
            </div>
            
            <h1 className="text-2xl sm:text-4xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight">
              Our <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Blog</span>
            </h1>
            
            <p className="text-sm sm:text-lg lg:text-2xl text-white/80 max-w-3xl mx-auto mb-6 sm:mb-8 leading-relaxed">
              Discover insights, tips, and stories from the world of creator marketing and digital innovation.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-lg sm:text-2xl lg:text-3xl font-bold text-white mb-1">{posts.length}+</div>
                <div className="text-xs sm:text-sm text-white/70">Articles</div>
              </div>
              <div className="text-center">
                <div className="text-lg sm:text-2xl lg:text-3xl font-bold text-white mb-1">10K+</div>
                <div className="text-xs sm:text-sm text-white/70">Readers</div>
              </div>
              <div className="text-center">
                <div className="text-lg sm:text-2xl lg:text-3xl font-bold text-white mb-1">50+</div>
                <div className="text-xs sm:text-sm text-white/70">Categories</div>
              </div>
              <div className="text-center">
                <div className="text-lg sm:text-2xl lg:text-3xl font-bold text-white mb-1">4.9</div>
                <div className="text-xs sm:text-sm text-white/70">Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-12">
        {/* Enhanced Search and Filters */}
        <div className="mb-6 sm:mb-12">
          <div className="bg-white/80 backdrop-blur-sm rounded-xl sm:rounded-2xl shadow-xl border border-white/20 p-4 sm:p-8">
            <div className="flex flex-col lg:flex-row gap-3 sm:gap-6">
              {/* Enhanced Search */}
              <div className="flex-1">
                <div className="relative group">
                  <Search className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4 sm:h-5 sm:w-5 group-focus-within:text-purple-500 transition-colors" />
                  <input
                    type="text"
                    placeholder="Search articles, topics, or authors..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 sm:pl-12 pr-4 py-3 sm:py-4 border-2 border-gray-200 rounded-lg sm:rounded-xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all duration-200 text-sm sm:text-base bg-white/50 backdrop-blur-sm"
                  />
                  {searchTerm && (
                    <button
                      onClick={() => setSearchTerm('')}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      ✕
                    </button>
                  )}
                </div>
              </div>

              {/* Enhanced Category Filter */}
              <div className="lg:w-48 sm:lg:w-56">
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-3 w-3 sm:h-4 sm:w-4" />
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full pl-9 sm:pl-10 pr-4 py-3 sm:py-4 border-2 border-gray-200 rounded-lg sm:rounded-xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all duration-200 text-sm sm:text-base bg-white/50 backdrop-blur-sm appearance-none cursor-pointer"
                  >
                    {categories.map((category, index) => (
                      <option key={category || `category-${index}`} value={category}>
                        {category === 'all' ? 'All Categories' : category}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                    <svg className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Enhanced Tag Filter */}
              <div className="lg:w-48 sm:lg:w-56">
                <div className="relative">
                  <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-3 w-3 sm:h-4 sm:w-4" />
                  <select
                    value={selectedTag}
                    onChange={(e) => setSelectedTag(e.target.value)}
                    className="w-full pl-9 sm:pl-10 pr-4 py-3 sm:py-4 border-2 border-gray-200 rounded-lg sm:rounded-xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all duration-200 text-sm sm:text-base bg-white/50 backdrop-blur-sm appearance-none cursor-pointer"
                  >
                    <option value="all">All Tags</option>
                    {allTags.map((tag, index) => (
                      <option key={tag || `tag-${index}`} value={tag}>
                        {tag}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                    <svg className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Quick Filter Tags */}
            <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-gray-200">
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                <span className="text-xs sm:text-sm font-medium text-gray-600 mr-2">Quick filters:</span>
                {['Technology', 'Business', 'Design', 'Marketing'].map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setSelectedCategory(filter)}
                    className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 ${
                      selectedCategory === filter
                        ? 'bg-purple-100 text-purple-700 border-2 border-purple-200'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200 border-2 border-transparent'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Blog Posts */}
        {filteredPosts.length === 0 && !isLoading ? (
          <div className="text-center py-12 sm:py-16">
            <div className="inline-flex items-center justify-center w-16 h-16 sm:w-24 sm:h-24 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full mb-4 sm:mb-6">
              <BookOpen className="w-8 h-8 sm:w-12 sm:h-12 text-purple-600" />
            </div>
            <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-2 sm:mb-3">No articles found</h3>
            <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 max-w-md mx-auto">We couldn't find any articles matching your search criteria. Try adjusting your filters or search terms.</p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
                setSelectedTag('all');
              }}
              className="inline-flex items-center px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg sm:rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-200 font-medium text-sm sm:text-base"
            >
              <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="relative">
            {isLoading && posts.length > 0 && (
              <div className="absolute top-0 left-0 right-0 bg-white/90 backdrop-blur-sm flex justify-center items-center py-4 sm:py-6 z-10 rounded-xl sm:rounded-2xl">
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <div className="animate-spin rounded-full h-4 w-4 sm:h-6 sm:w-6 border-2 border-purple-600 border-t-transparent"></div>
                  <span className="text-gray-700 font-medium text-sm sm:text-base">Loading new articles...</span>
                </div>
              </div>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
              {filteredPosts.map((post, index) => (
                <article
                  key={post.id || `post-${index}`}
                  className="group bg-white/80 backdrop-blur-sm rounded-xl sm:rounded-2xl shadow-lg border border-white/20 overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 sm:hover:-translate-y-2 hover:scale-[1.01] sm:hover:scale-[1.02]"
                >
                  {/* Enhanced Featured Image */}
                  {post.featuredImage && (
                    <div className="relative aspect-video overflow-hidden">
                      <img
                        src={post.featuredImage}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="absolute top-3 sm:top-4 left-3 sm:left-4">
                        <span className="inline-flex items-center px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-xs font-semibold bg-white/90 backdrop-blur-sm text-gray-800 shadow-sm">
                          {post.category}
                        </span>
                      </div>
                      <div className="absolute top-3 sm:top-4 right-3 sm:right-4">
                        <button className="p-1.5 sm:p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-sm hover:bg-white transition-colors">
                          <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-gray-600 hover:text-red-500 transition-colors" />
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="p-4 sm:p-6 lg:p-8">
                    {/* Enhanced Title */}
                    <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 line-clamp-2 group-hover:text-purple-600 transition-colors duration-200">
                      <Link href={`/blog/${post.slug}`} className="hover:underline">
                        {post.title}
                      </Link>
                    </h2>

                    {/* Enhanced Excerpt */}
                    <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>

                    {/* Enhanced Tags */}
                    <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-6">
                      {post.tags.slice(0, 3).map((tag, tagIndex) => (
                        <span
                          key={tag || `tag-${tagIndex}`}
                          className="inline-flex items-center px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-xs font-medium bg-gradient-to-r from-purple-50 to-pink-50 text-purple-700 border border-purple-200"
                        >
                          <Tag className="h-2.5 w-2.5 sm:h-3 sm:w-3 mr-1 sm:mr-1.5" />
                          {tag}
                        </span>
                      ))}
                      {post.tags.length > 3 && (
                        <span className="inline-flex items-center px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                          +{post.tags.length - 3} more
                        </span>
                      )}
                    </div>

                    {/* Enhanced Meta Information */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-xs sm:text-sm text-gray-500 mb-4 sm:mb-6 space-y-2 sm:space-y-0">
                      <div className="flex items-center space-x-3 sm:space-x-4">
                        <div className="flex items-center">
                          <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center mr-1.5 sm:mr-2">
                            <User className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                          </div>
                          <span className="font-medium">{post.author}</span>
                        </div>
                        <div className="flex items-center">
                          <Calendar className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-1.5" />
                          <span className="hidden sm:inline">{formatDate(post.publishedAt)}</span>
                          <span className="sm:hidden">{new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-1.5" />
                        <span className="font-medium">{post.readTime} min</span>
                      </div>
                    </div>

                    {/* Enhanced Stats and CTA */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pt-3 sm:pt-4 border-t border-gray-100 space-y-3 sm:space-y-0">
                      <div className="flex items-center space-x-3 sm:space-x-4 text-xs sm:text-sm text-gray-500">
                        <div className="flex items-center">
                          <Eye className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-1.5" />
                          <span className="font-medium">{post.views}</span>
                        </div>
                        <div className="flex items-center">
                          <Heart className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-1.5" />
                          <span className="font-medium">{post.likes}</span>
                        </div>
                      </div>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center justify-center px-3 sm:px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg sm:rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-200 font-medium text-xs sm:text-sm shadow-lg hover:shadow-xl"
                      >
                        Read Article
                        <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 ml-1.5 sm:ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Enhanced Pagination */}
        {totalPages > 1 && (
          <div className="mt-8 sm:mt-16 flex justify-center">
            <div className="bg-white/80 backdrop-blur-sm rounded-xl sm:rounded-2xl shadow-lg border border-white/20 p-3 sm:p-4">
              <div className="flex items-center space-x-1.5 sm:space-x-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="px-3 sm:px-4 py-2 sm:py-2.5 border-2 border-gray-200 rounded-lg sm:rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 text-xs sm:text-sm font-medium flex items-center"
                >
                  <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-1.5 rotate-180" />
                  <span className="hidden sm:inline">Previous</span>
                  <span className="sm:hidden">Prev</span>
                </button>
                
                {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                  let page;
                  if (totalPages <= 5) {
                    page = i + 1;
                  } else if (currentPage <= 3) {
                    page = i + 1;
                  } else if (currentPage >= totalPages - 2) {
                    page = totalPages - 4 + i;
                  } else {
                    page = currentPage - 2 + i;
                  }
                  
                  return (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg sm:rounded-xl transition-all duration-200 text-xs sm:text-sm font-medium ${
                        currentPage === page
                          ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                          : 'border-2 border-gray-200 hover:bg-gray-50 hover:border-gray-300'
                      }`}
                    >
                      {page}
                    </button>
                  );
                })}
                
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="px-3 sm:px-4 py-2 sm:py-2.5 border-2 border-gray-200 rounded-lg sm:rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 text-xs sm:text-sm font-medium flex items-center"
                >
                  <span className="hidden sm:inline">Next</span>
                  <span className="sm:hidden">Next</span>
                  <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 ml-1 sm:ml-1.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Enhanced Newsletter Signup */}
        <div className="mt-12 sm:mt-20">
          <div className="relative overflow-hidden bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 rounded-2xl sm:rounded-3xl p-6 sm:p-12 lg:p-16 text-white">
            <div className="absolute inset-0">
              <div className="absolute top-0 left-0 w-full h-full">
                <div className="absolute top-5 sm:top-10 left-5 sm:left-10 w-32 h-32 sm:w-64 sm:h-64 bg-purple-500/20 rounded-full blur-3xl"></div>
                <div className="absolute bottom-5 sm:bottom-10 right-5 sm:right-10 w-40 h-40 sm:w-80 sm:h-80 bg-blue-500/20 rounded-full blur-3xl"></div>
              </div>
            </div>
            
            <div className="relative text-center">
              <div className="inline-flex items-center px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-xs sm:text-sm font-medium mb-4 sm:mb-6">
                <Zap className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
                Stay in the Loop
              </div>
              
              <h3 className="text-2xl sm:text-3xl lg:text-5xl font-bold mb-4 sm:mb-6">
                Never Miss an <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Update</span>
              </h3>
              
              <p className="text-sm sm:text-lg lg:text-xl text-white/80 mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed">
                Get the latest blog posts, industry insights, and exclusive content delivered straight to your inbox. Join thousands of creators and marketers who trust our newsletter.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 max-w-lg mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 px-4 sm:px-6 py-3 sm:py-4 rounded-lg sm:rounded-xl text-gray-900 focus:ring-4 focus:ring-white/20 focus:outline-none text-sm sm:text-base bg-white/90 backdrop-blur-sm border-2 border-white/20"
                />
                <button className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg sm:rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-200 text-sm sm:text-base shadow-lg hover:shadow-xl flex items-center justify-center">
                  <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 mr-1.5 sm:mr-2" />
                  Subscribe
                </button>
              </div>
              
              <p className="text-xs sm:text-sm text-white/60 mt-3 sm:mt-4">
                No spam, unsubscribe at any time. We respect your privacy.
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
