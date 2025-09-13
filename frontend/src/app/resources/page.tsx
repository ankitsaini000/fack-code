"use client";

import React, { useState, useRef, Suspense } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { 
  ChevronDown, 
  ChevronUp, 
  Search, 
  Filter, 
  Download, 
  Play, 
  FileText, 
  Video, 
  Users, 
  BookOpen, 
  Star, 
  Clock, 
  Eye, 
  Heart, 
  Share2, 
  Bookmark, 
  ExternalLink,
  Award,
  Zap,
  Target,
  TrendingUp,
  ArrowRight,
  Calendar,
  Tag,
  X
} from "lucide-react";
import { useRouter, useSearchParams } from 'next/navigation';

const resourceCategories = [
  { name: "All", icon: <BookOpen className="w-4 h-4" /> },
  { name: "Guides", icon: <FileText className="w-4 h-4" /> },
  { name: "Templates", icon: <Download className="w-4 h-4" /> },
  { name: "Case Studies", icon: <Award className="w-4 h-4" /> },
  { name: "Videos", icon: <Play className="w-4 h-4" /> },
  { name: "Webinars", icon: <Users className="w-4 h-4" /> },
];

const resourceTypes = [
  { name: "All Types", icon: <BookOpen className="w-4 h-4" /> },
  { name: "PDF", icon: <FileText className="w-4 h-4" /> },
  { name: "Video", icon: <Video className="w-4 h-4" /> },
  { name: "Template", icon: <Download className="w-4 h-4" /> },
  { name: "Interactive", icon: <Zap className="w-4 h-4" /> },
];

const featuredResources = [
  {
    id: 1,
    title: "Ultimate Guide to Influencer Marketing",
    description: "A comprehensive 50-page guide covering everything from finding the right creators to measuring campaign success.",
    category: "Guides",
    type: "PDF",
    featured: true,
    downloads: 12500,
    rating: 4.9,
    readTime: "45 min",
    tags: ["marketing", "influencer", "strategy"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
    author: "Marketing Team",
    publishedDate: "2024-01-15"
  },
  {
    id: 2,
    title: "Brand Collaboration Template Pack",
    description: "Complete set of templates for contracts, briefs, and campaign planning.",
    category: "Templates",
    type: "Template",
    featured: true,
    downloads: 8900,
    rating: 4.8,
    readTime: "15 min",
    tags: ["template", "contract", "planning"],
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop",
    author: "Legal Team",
    publishedDate: "2024-01-10"
  },
  {
    id: 3,
    title: "Case Study: 10M Views Campaign",
    description: "Deep dive into how a beauty brand achieved 10M views with micro-influencers.",
    category: "Case Studies",
    type: "PDF",
    featured: true,
    downloads: 6700,
    rating: 4.9,
    readTime: "20 min",
    tags: ["case-study", "beauty", "micro-influencer"],
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=300&fit=crop",
    author: "Analytics Team",
    publishedDate: "2024-01-08"
  },
];

const allResources = [
  ...featuredResources,
  {
    id: 4,
    title: "Content Planning Worksheet",
    description: "Interactive worksheet to plan your next campaign with step-by-step guidance.",
    category: "Templates",
    type: "Interactive",
    featured: false,
    downloads: 4500,
    rating: 4.7,
    readTime: "10 min",
    tags: ["worksheet", "planning", "interactive"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
    author: "Strategy Team",
    publishedDate: "2024-01-05"
  },
  {
    id: 5,
    title: "Webinar: Social Media Trends 2024",
    description: "Watch our expert panel discuss the latest trends and predictions for 2024.",
    category: "Webinars",
    type: "Video",
    featured: false,
    downloads: 3200,
    rating: 4.8,
    readTime: "60 min",
    tags: ["webinar", "trends", "2024"],
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop",
    author: "Expert Panel",
    publishedDate: "2024-01-03"
  },
  {
    id: 6,
    title: "Creator Success Stories",
    description: "Inspiring stories from top creators about their journey and key learnings.",
    category: "Videos",
    type: "Video",
    featured: false,
    downloads: 2800,
    rating: 4.9,
    readTime: "30 min",
    tags: ["success", "stories", "inspiration"],
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=300&fit=crop",
    author: "Creator Team",
    publishedDate: "2024-01-01"
  },
  {
    id: 7,
    title: "ROI Calculator Tool",
    description: "Interactive tool to calculate and optimize your campaign ROI.",
    category: "Templates",
    type: "Interactive",
    featured: false,
    downloads: 5600,
    rating: 4.6,
    readTime: "5 min",
    tags: ["calculator", "roi", "analytics"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
    author: "Analytics Team",
    publishedDate: "2023-12-28"
  },
  {
    id: 8,
    title: "Legal Guide for Creators",
    description: "Essential legal information every creator should know about partnerships.",
    category: "Guides",
    type: "PDF",
    featured: false,
    downloads: 4100,
    rating: 4.8,
    readTime: "25 min",
    tags: ["legal", "creators", "partnerships"],
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&h=300&fit=crop",
    author: "Legal Team",
    publishedDate: "2023-12-25"
  },
  {
    id: 9,
    title: "Video: Platform Walkthrough",
    description: "Complete walkthrough of our platform features and how to maximize your success.",
    category: "Videos",
    type: "Video",
    featured: false,
    downloads: 1900,
    rating: 4.7,
    readTime: "15 min",
    tags: ["tutorial", "platform", "features"],
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop",
    author: "Product Team",
    publishedDate: "2023-12-20"
  }
];

const faqData = [
  {
    question: "How do I access resources?",
    answer: "All resources are available to registered users. Simply browse or search to get started. Most resources are free, with premium content available for pro users."
  },
  {
    question: "Can I download templates and guides?",
    answer: "Yes! Most templates, guides, and PDFs are available for immediate download. Interactive tools can be used directly in your browser."
  },
  {
    question: "How often are new resources added?",
    answer: "We update our resource library weekly with new guides, templates, case studies, and videos. Subscribe to our newsletter for updates."
  },
  {
    question: "Are there any costs for resources?",
    answer: "Most resources are completely free. Premium resources and advanced tools are available with our Pro subscription plan."
  },
  {
    question: "Can I request specific resources?",
    answer: "Absolutely! We welcome suggestions for new resources. Contact our team with your ideas and we'll consider them for future releases."
  }
];

function FAQAccordion({ data }: { data: { question: string; answer: string }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <div className="space-y-2 sm:space-y-3">
      {data.map((item, idx) => (
        <div key={idx} className="border border-gray-200 rounded-lg sm:rounded-xl bg-white shadow-sm">
          <button
            className="w-full flex justify-between items-center p-3 sm:p-4 text-left text-gray-900 font-medium focus:outline-none hover:bg-gray-50 transition-colors"
            onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
          >
            <span className="text-sm sm:text-base">{item.question}</span>
            {openIndex === idx ? <ChevronUp className="h-4 w-4 text-purple-600" /> : <ChevronDown className="h-4 w-4 text-gray-400" />}
          </button>
          {openIndex === idx && (
            <div className="px-3 sm:px-4 pb-3 sm:pb-4 text-gray-700 leading-relaxed text-sm sm:text-base">{item.answer}</div>
          )}
        </div>
      ))}
    </div>
  );
}

function ResourcesContent() {
  const [search, setSearch] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [activeType, setActiveType] = useState<string>("All Types");
  const [bookmarkedResources, setBookmarkedResources] = useState<number[]>([]);
  const searchRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const searchParams = useSearchParams();

  // Filtered resources based on search, category, and type
  const filteredResources = allResources.filter((res) => {
    const matchesCategory = activeCategory === "All" || res.category === activeCategory;
    const matchesType = activeType === "All Types" || res.type === activeType;
    const matchesSearch =
      !search ||
      res.title.toLowerCase().includes(search.toLowerCase()) ||
      res.description.toLowerCase().includes(search.toLowerCase()) ||
      res.category.toLowerCase().includes(search.toLowerCase()) ||
      res.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()));
    return matchesCategory && matchesType && matchesSearch;
  });

  // Suggestions: resource titles and category names that match the search
  const categorySuggestions =
    search.length > 0
      ? resourceCategories.filter(cat => cat.name.toLowerCase().includes(search.toLowerCase()))
      : [];
  const resourceSuggestions =
    search.length > 0
      ? allResources
          .filter((res) =>
            res.title.toLowerCase().includes(search.toLowerCase())
          )
          .map((res) => res.title)
          .slice(0, 5)
      : [];
  const suggestions = [...categorySuggestions.map(c => c.name), ...resourceSuggestions].slice(0, 5);

  const handleSuggestionClick = (suggestion: string) => {
    // If suggestion is a category, set as activeCategory and clear search
    if (resourceCategories.some(cat => cat.name === suggestion)) {
      setActiveCategory(suggestion);
      setSearch("");
      setShowSuggestions(false);
      if (searchRef.current) searchRef.current.blur();
      return;
    }
    // Otherwise, treat as resource title
    setSearch(suggestion);
    setShowSuggestions(false);
    if (searchRef.current) searchRef.current.blur();
  };

  const toggleBookmark = (resourceId: number) => {
    setBookmarkedResources(prev => 
      prev.includes(resourceId) 
        ? prev.filter(id => id !== resourceId)
        : [...prev, resourceId]
    );
  };

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col">
      <Header />
      
      {/* Hero Section - Mobile Optimized */}
      <section className="relative bg-gradient-to-br from-purple-900 via-indigo-800 to-blue-700 text-white py-8 sm:py-12 md:py-16 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/30 to-transparent"></div>
        <div className="relative max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-3 py-1.5 sm:px-4 sm:py-2 mb-4 sm:mb-6">
            <BookOpen className="h-4 w-4 sm:h-5 sm:w-5 mr-1.5 sm:mr-2" />
            <span className="text-xs sm:text-sm font-medium">Resource Library</span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
            Resources
          </h1>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-purple-100 mb-4 sm:mb-6 max-w-3xl mx-auto leading-relaxed">
            Guides, templates, case studies, and tools to help you succeed in brand-creator partnerships
          </p>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 text-xs sm:text-sm">
            <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-3 py-1.5 sm:px-4 sm:py-2">
              <FileText className="h-3 w-3 sm:h-4 sm:w-4 mr-1.5 sm:mr-2" />
              <span>Expert Guides</span>
            </div>
            <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-3 py-1.5 sm:px-4 sm:py-2">
              <Download className="h-3 w-3 sm:h-4 sm:w-4 mr-1.5 sm:mr-2" />
              <span>Free Templates</span>
            </div>
            <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-3 py-1.5 sm:px-4 sm:py-2">
              <Award className="h-3 w-3 sm:h-4 sm:w-4 mr-1.5 sm:mr-2" />
              <span>Success Stories</span>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filter Section - Mobile Optimized */}
      <section className="max-w-6xl mx-auto w-full px-4 -mt-6 sm:-mt-8 md:-mt-10 relative z-10">
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-xl border border-gray-100 p-4 sm:p-6">
          <div className="flex flex-col lg:flex-row gap-3 sm:gap-4">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <Search className="absolute left-2.5 sm:left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
              <input
                ref={searchRef}
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 100)}
                placeholder="Search resources, guides, templates..."
                className="w-full pl-8 sm:pl-10 pr-3 sm:pr-4 py-2.5 sm:py-3 border border-gray-200 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm sm:text-base"
              />
              {showSuggestions && suggestions.length > 0 && (
                <ul className="absolute left-0 right-0 bg-white border border-gray-200 rounded-lg sm:rounded-xl shadow-lg mt-1 z-20 max-h-60 overflow-y-auto">
                  {suggestions.map((s, idx) => (
                    <li
                      key={idx}
                      className="px-3 sm:px-4 py-2 sm:py-3 cursor-pointer hover:bg-purple-50 text-gray-800 text-sm sm:text-base border-b border-gray-100 last:border-b-0"
                      onMouseDown={() => handleSuggestionClick(s)}
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            
            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2 sm:gap-3">
              <select 
                value={activeCategory} 
                onChange={e => setActiveCategory(e.target.value)}
                className="px-3 sm:px-4 py-2 border border-gray-200 rounded-lg sm:rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                {resourceCategories.map(cat => (
                  <option key={cat.name} value={cat.name}>{cat.name}</option>
                ))}
              </select>
              
              <select 
                value={activeType} 
                onChange={e => setActiveType(e.target.value)}
                className="px-3 sm:px-4 py-2 border border-gray-200 rounded-lg sm:rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                {resourceTypes.map(type => (
                  <option key={type.name} value={type.name}>{type.name}</option>
                ))}
              </select>
            </div>
          </div>
          
          {/* Active Filters */}
          {(activeCategory !== "All" || activeType !== "All Types" || search) && (
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="flex flex-wrap gap-2">
                {activeCategory !== "All" && (
                  <span className="inline-flex items-center bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">
                    {activeCategory}
                    <button onClick={() => setActiveCategory("All")} className="ml-2 hover:text-purple-600">
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}
                {activeType !== "All Types" && (
                  <span className="inline-flex items-center bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                    {activeType}
                    <button onClick={() => setActiveType("All Types")} className="ml-2 hover:text-blue-600">
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}
                {search && (
                  <span className="inline-flex items-center bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                    "{search}"
                    <button onClick={() => setSearch("")} className="ml-2 hover:text-green-600">
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Results Count */}
      <section className="max-w-6xl mx-auto w-full px-4 py-4 sm:py-6">
        <div className="flex items-center justify-between">
          <p className="text-sm sm:text-base text-gray-600">
            Showing <span className="font-semibold text-gray-900">{filteredResources.length}</span> resources
          </p>
          <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500">
            <Filter className="h-3 w-3 sm:h-4 sm:w-4" />
            <span className="hidden sm:inline">Filtered results</span>
            <span className="sm:hidden">Filtered</span>
          </div>
        </div>
      </section>

      {/* Featured Resources */}
      <section className="max-w-6xl mx-auto w-full px-4 pb-6 sm:pb-8">
        <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
          <Star className="h-5 w-5 sm:h-6 sm:w-6 text-yellow-500" />
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">Featured Resources</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {featuredResources.map((resource) => (
            <div
              key={resource.id}
              className="bg-white rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer"
              onClick={() => router.push(`/resources/${resource.id}`)}
            >
              {/* Featured Badge */}
              <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10">
                <span className="inline-flex items-center bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-2 py-1 sm:px-3 sm:py-1 rounded-full text-xs font-semibold">
                  <Star className="h-3 w-3 mr-1" />
                  Featured
                </span>
              </div>
              
              {/* Image */}
              <div className="relative h-32 sm:h-36 md:h-40 overflow-hidden">
                <img 
                  src={resource.image} 
                  alt={resource.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-2 left-2 right-2 sm:bottom-3 sm:left-3 sm:right-3">
                  <div className="flex items-center justify-between text-white">
                    <div className="flex items-center gap-1.5 sm:gap-2">
                      <div className="p-1 sm:p-1.5 bg-white/20 backdrop-blur-sm rounded-lg">
                        {resourceCategories.find(cat => cat.name === resource.category)?.icon}
                      </div>
                      <span className="text-xs sm:text-sm font-medium">{resource.category}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 sm:h-4 sm:w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs sm:text-sm font-medium">{resource.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-3 sm:p-4">
                <div className="flex items-center justify-between mb-2 sm:mb-3">
                  <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
                    {resource.type}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleBookmark(resource.id);
                    }}
                    className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <Bookmark className={`h-4 w-4 sm:h-5 sm:w-5 ${bookmarkedResources.includes(resource.id) ? 'fill-purple-600 text-purple-600' : 'text-gray-400'}`} />
                  </button>
                </div>
                
                <h3 className="text-sm sm:text-base md:text-lg font-bold text-gray-900 mb-2 line-clamp-2">
                  {resource.title}
                </h3>
                
                <p className="text-gray-600 text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-2">
                  {resource.description}
                </p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-4">
                  {resource.tags.slice(0, 2).map((tag, idx) => (
                    <span key={idx} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                
                {/* Stats */}
                <div className="flex items-center justify-between pt-2 sm:pt-3 border-t border-gray-100">
                  <div className="flex items-center gap-3 sm:gap-4 text-xs text-gray-500">
                    <div className="flex items-center gap-1">
                      <Download className="h-3 w-3" />
                      <span>{resource.downloads.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      <span>{resource.readTime}</span>
                    </div>
                  </div>
                  <div className="flex items-center text-purple-600 text-xs sm:text-sm font-medium">
                    <span className="hidden sm:inline">View Details</span>
                    <span className="sm:hidden">View</span>
                    <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4 ml-1" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* All Resources */}
      <section className="max-w-6xl mx-auto w-full px-4 pb-8 sm:pb-12">
        <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
          <BookOpen className="h-5 w-5 sm:h-6 sm:w-6 text-purple-600" />
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">All Resources</h2>
        </div>
        {filteredResources.length === 0 ? (
          <div className="text-center py-12 sm:py-20">
            <div className="w-16 h-16 sm:w-24 sm:h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <Search className="h-8 w-8 sm:h-12 sm:w-12 text-gray-400" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">No resources found</h3>
            <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">Try adjusting your filters or search terms</p>
            <button
              onClick={() => {
                setSearch("");
                setActiveCategory("All");
                setActiveType("All Types");
              }}
              className="px-4 sm:px-6 py-2.5 sm:py-3 bg-purple-600 text-white rounded-lg sm:rounded-xl hover:bg-purple-700 transition-colors text-sm sm:text-base"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredResources.map((resource) => (
              <div
                key={resource.id}
                className="bg-white rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer"
                onClick={() => router.push(`/resources/${resource.id}`)}
              >
                {/* Image */}
                <div className="relative h-32 sm:h-36 md:h-40 overflow-hidden">
                  <img 
                    src={resource.image} 
                    alt={resource.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-2 left-2 right-2 sm:bottom-3 sm:left-3 sm:right-3">
                    <div className="flex items-center justify-between text-white">
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        <div className="p-1 sm:p-1.5 bg-white/20 backdrop-blur-sm rounded-lg">
                          {resourceCategories.find(cat => cat.name === resource.category)?.icon}
                        </div>
                        <span className="text-xs sm:text-sm font-medium">{resource.category}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 sm:h-4 sm:w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-xs sm:text-sm font-medium">{resource.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-3 sm:p-4">
                  <div className="flex items-center justify-between mb-2 sm:mb-3">
                    <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
                      {resource.type}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleBookmark(resource.id);
                      }}
                      className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <Bookmark className={`h-4 w-4 sm:h-5 sm:w-5 ${bookmarkedResources.includes(resource.id) ? 'fill-purple-600 text-purple-600' : 'text-gray-400'}`} />
                    </button>
                  </div>
                  
                  <h3 className="text-sm sm:text-base md:text-lg font-bold text-gray-900 mb-2 line-clamp-2">
                    {resource.title}
                  </h3>
                  
                  <p className="text-gray-600 text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-2">
                    {resource.description}
                  </p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-4">
                    {resource.tags.slice(0, 2).map((tag, idx) => (
                      <span key={idx} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  {/* Stats */}
                  <div className="flex items-center justify-between pt-2 sm:pt-3 border-t border-gray-100">
                    <div className="flex items-center gap-3 sm:gap-4 text-xs text-gray-500">
                      <div className="flex items-center gap-1">
                        <Download className="h-3 w-3" />
                        <span>{resource.downloads.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        <span>{resource.readTime}</span>
                      </div>
                    </div>
                    <div className="flex items-center text-purple-600 text-xs sm:text-sm font-medium">
                      <span className="hidden sm:inline">View Details</span>
                      <span className="sm:hidden">View</span>
                      <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4 ml-1" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Newsletter CTA - Mobile Optimized */}
      <section className="bg-gradient-to-r from-purple-600 to-indigo-600 py-8 sm:py-12">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 sm:mb-3">
            Stay Updated with New Resources!
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-purple-100 mb-4 sm:mb-6">
            Get the latest guides, templates, and case studies delivered to your inbox
          </p>
          <form className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-4 py-2.5 sm:py-3 rounded-lg sm:rounded-xl border-0 focus:ring-2 focus:ring-white/50 focus:outline-none text-gray-900 text-sm sm:text-base"
            />
            <button
              type="submit"
              className="px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg sm:rounded-xl bg-white text-purple-600 font-semibold hover:bg-gray-100 transition-colors text-sm sm:text-base"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

      {/* FAQ Section - Mobile Optimized */}
      <section className="max-w-4xl mx-auto w-full px-4 py-8 sm:py-12">
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2 sm:mb-3">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            Quick answers to common questions about our resources
          </p>
        </div>
        <FAQAccordion data={faqData} />
      </section>

      <Footer />
    </div>
  );
}

export default function ResourcesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div></div>}>
      <ResourcesContent />
    </Suspense>
  );
} 