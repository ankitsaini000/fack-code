"use client";

import React, { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { 
  ChevronDown, 
  ChevronUp, 
  X, 
  Star, 
  TrendingUp, 
  Users, 
  Eye, 
  Heart, 
  MessageCircle,
  Play,
  Filter,
  Search,
  Award,
  Target,
  Zap,
  ArrowRight,
  ExternalLink,
  Calendar,
  MapPin
} from "lucide-react";

const caseStudies = [
  {
    id: 1,
    brand: "Glow Cosmetics",
    brandLogo: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=100&h=100&fit=crop&crop=face",
    creator: "@beautybyjane",
    creatorAvatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
    platform: "Instagram",
    industry: "Beauty",
    brandType: "D2C",
    headline: "10x Sales Growth in 3 Months",
    summary: "A beauty brand partnered with a micro-influencer to launch a viral campaign, resulting in a 10x sales increase.",
    metrics: {
      sales: "+900%",
      reach: "2M",
      engagement: "8.5%",
      followers: "+50K"
    },
    testimonial: "Working with Jane was a game-changer for our brand!",
    images: ["https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&h=600&fit=crop"],
    video: "",
    quote: "Jane's authenticity drove real results!",
    rating: 4.9,
    duration: "3 months",
    budget: "$5,000",
    roi: "900%",
    campaignType: "Product Launch",
    featured: true
  },
  {
    id: 2,
    brand: "FitFuel",
    brandLogo: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100&h=100&fit=crop&crop=face",
    creator: "@fitwithmike",
    creatorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    platform: "YouTube",
    industry: "Fitness",
    brandType: "Startup",
    headline: "Brand Awareness Boosted by 500%",
    summary: "A fitness brand leveraged YouTube content to build trust and awareness, gaining 10k+ new followers.",
    metrics: {
      awareness: "+500%",
      followers: "+10K",
      views: "1.2M",
      engagement: "12%"
    },
    testimonial: "Mike's videos brought our message to life.",
    images: ["https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop"],
    video: "",
    quote: "FitFuel is now a household name!",
    rating: 4.8,
    duration: "6 months",
    budget: "$8,000",
    roi: "500%",
    campaignType: "Brand Awareness",
    featured: true
  },
  {
    id: 3,
    brand: "TechGear Pro",
    brandLogo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop&crop=face",
    creator: "@techreviewer",
    creatorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
    platform: "TikTok",
    industry: "Technology",
    brandType: "Enterprise",
    headline: "Viral Tech Review Hits 5M Views",
    summary: "A tech reviewer's honest product review went viral, driving massive traffic and sales for the brand.",
    metrics: {
      views: "5M",
      sales: "+300%",
      shares: "50K",
      engagement: "15%"
    },
    testimonial: "The authentic review approach worked perfectly for us.",
    images: ["https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=600&fit=crop"],
    video: "",
    quote: "Honesty sells better than hype!",
    rating: 4.9,
    duration: "1 month",
    budget: "$3,000",
    roi: "300%",
    campaignType: "Product Review",
    featured: false
  },
  {
    id: 4,
    brand: "EcoWear",
    brandLogo: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=100&h=100&fit=crop&crop=face",
    creator: "@sustainableliving",
    creatorAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
    platform: "Instagram",
    industry: "Fashion",
    brandType: "D2C",
    headline: "Sustainable Fashion Movement",
    summary: "An eco-conscious influencer helped launch a sustainable fashion line, creating a community of conscious consumers.",
    metrics: {
      community: "+25K",
      sales: "+200%",
      engagement: "10%",
      reach: "500K"
    },
    testimonial: "She perfectly aligned with our brand values.",
    images: ["https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop"],
    video: "",
    quote: "Purpose-driven content creates lasting impact!",
    rating: 4.7,
    duration: "4 months",
    budget: "$6,000",
    roi: "200%",
    campaignType: "Brand Partnership",
    featured: false
  },
  {
    id: 5,
    brand: "FoodieBox",
    brandLogo: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=100&h=100&fit=crop&crop=face",
    creator: "@chefmaster",
    creatorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    platform: "YouTube",
    industry: "Food",
    brandType: "Startup",
    headline: "Recipe Series Drives 300% Subscription Growth",
    summary: "A chef's recipe series featuring the brand's products led to massive subscription growth and brand loyalty.",
    metrics: {
      subscriptions: "+300%",
      views: "2.5M",
      retention: "85%",
      engagement: "18%"
    },
    testimonial: "The recipe content was pure gold for our brand.",
    images: ["https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=800&h=600&fit=crop"],
    video: "",
    quote: "Great content builds great communities!",
    rating: 4.8,
    duration: "5 months",
    budget: "$7,500",
    roi: "300%",
    campaignType: "Content Series",
    featured: true
  },
  {
    id: 6,
    brand: "TravelWise",
    brandLogo: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=100&h=100&fit=crop&crop=face",
    creator: "@wanderlust",
    creatorAvatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
    platform: "Instagram",
    industry: "Travel",
    brandType: "Agency",
    headline: "Travel Guide Series Goes Global",
    summary: "A travel influencer's destination guides helped the brand expand to new markets and increase bookings by 400%.",
    metrics: {
      bookings: "+400%",
      reach: "3M",
      engagement: "12%",
      markets: "+15"
    },
    testimonial: "Her travel expertise opened doors we never imagined.",
    images: ["https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=600&fit=crop"],
    video: "",
    quote: "Authentic travel stories inspire real adventures!",
    rating: 4.9,
    duration: "8 months",
    budget: "$12,000",
    roi: "400%",
    campaignType: "Market Expansion",
    featured: false
  }
];

const platforms = ["Instagram", "YouTube", "TikTok", "Blog", "Podcast"];
const industries = ["Beauty", "Fashion", "Technology", "Fitness", "Food", "Travel"];
const brandTypes = ["Startup", "Enterprise", "D2C", "Agency"];
const campaignTypes = ["Product Launch", "Brand Awareness", "Product Review", "Brand Partnership", "Content Series", "Market Expansion"];

const quotes = [
  { text: "This platform changed our business!", author: "Brand CEO" },
  { text: "I found my dream collaborations here.", author: "Top Creator" },
  { text: "The results speak for themselves.", author: "Marketing Lead" },
];

const logos = [
  "https://stat4.bollywoodhungama.in/wp-content/uploads/2024/09/Bhuvan_Bam_On_BB_Ki_Vines_Crossing_5_Billion_Views.jpg",
  "https://stat4.bollywoodhungama.in/wp-content/uploads/2024/09/Bhuvan_Bam_On_BB_Ki_Vines_Crossing_5_Billion_Views.jpg",
  "https://stat4.bollywoodhungama.in/wp-content/uploads/2024/09/Bhuvan_Bam_On_BB_Ki_Vines_Crossing_5_Billion_Views.jpg",
];

const faqData = [
  { question: "How are case studies selected?", answer: "We feature real collaborations with measurable results and verified testimonials." },
  { question: "Can I submit my case study?", answer: "Yes! Reach out to our team to share your success story." },
];

function FAQAccordion({ data }: { data: { question: string; answer: string }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <div className="space-y-2">
      {data.map((item, idx) => (
        <div key={idx} className="border rounded-lg bg-white">
          <button
            className="w-full flex justify-between items-center p-4 text-left text-purple-700 font-medium focus:outline-none"
            onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
          >
            <span>{item.question}</span>
            {openIndex === idx ? <ChevronUp /> : <ChevronDown />}
          </button>
          {openIndex === idx && (
            <div className="p-4 pt-0 text-gray-700">{item.answer}</div>
          )}
        </div>
      ))}
    </div>
  );
}

export default function CaseStudiesPage() {
  const [selectedPlatform, setSelectedPlatform] = useState<string | null>(null);
  const [selectedIndustry, setSelectedIndustry] = useState<string | null>(null);
  const [selectedBrandType, setSelectedBrandType] = useState<string | null>(null);
  const [selectedCampaignType, setSelectedCampaignType] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [modalStudy, setModalStudy] = useState<any | null>(null);
  const [showFeaturedOnly, setShowFeaturedOnly] = useState<boolean>(false);

  // Filter case studies
  const filteredStudies = caseStudies
    .filter((s) => {
      const matchesPlatform = !selectedPlatform || s.platform === selectedPlatform;
      const matchesIndustry = !selectedIndustry || s.industry === selectedIndustry;
      const matchesBrandType = !selectedBrandType || s.brandType === selectedBrandType;
      const matchesCampaignType = !selectedCampaignType || s.campaignType === selectedCampaignType;
      const matchesSearch = !searchQuery || 
        s.headline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.creator.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFeatured = !showFeaturedOnly || s.featured;
      
      return matchesPlatform && matchesIndustry && matchesBrandType && matchesCampaignType && matchesSearch && matchesFeatured;
    });

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-purple-900 via-purple-700 to-indigo-800 text-white py-12 sm:py-16 md:py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/30 to-transparent"></div>
        <div className="relative max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-3 py-1.5 sm:px-4 sm:py-2 mb-4 sm:mb-6">
            <Award className="h-4 w-4 sm:h-5 sm:w-5 mr-1.5 sm:mr-2" />
            <span className="text-xs sm:text-sm font-medium">Success Stories</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
            Case Studies
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-purple-100 mb-6 sm:mb-8 max-w-3xl mx-auto leading-relaxed">
            Discover how brands and creators achieved extraordinary results through strategic partnerships
          </p>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-4 text-xs sm:text-sm">
            <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-3 py-1.5 sm:px-4 sm:py-2">
              <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 mr-1.5 sm:mr-2" />
              <span>900% ROI Average</span>
            </div>
            <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-3 py-1.5 sm:px-4 sm:py-2">
              <Users className="h-3 w-3 sm:h-4 sm:w-4 mr-1.5 sm:mr-2" />
              <span>500+ Success Stories</span>
            </div>
            <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-3 py-1.5 sm:px-4 sm:py-2">
              <Zap className="h-3 w-3 sm:h-4 sm:w-4 mr-1.5 sm:mr-2" />
              <span>Real Results</span>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="max-w-6xl mx-auto w-full px-4 -mt-6 sm:-mt-8 md:-mt-10 relative z-10">
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-xl border border-gray-100 p-4 sm:p-6">
          <div className="flex flex-col lg:flex-row gap-3 sm:gap-4">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <Search className="absolute left-2.5 sm:left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search case studies, brands, or creators..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 sm:pl-10 pr-3 sm:pr-4 py-2.5 sm:py-3 border border-gray-200 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm sm:text-base"
              />
            </div>
            
            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2 sm:gap-3">
              <button
                onClick={() => setShowFeaturedOnly(!showFeaturedOnly)}
                className={`flex items-center px-3 sm:px-4 py-2 rounded-lg sm:rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  showFeaturedOnly 
                    ? 'bg-purple-600 text-white shadow-lg' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Star className="h-3 w-3 sm:h-4 sm:w-4 mr-1.5 sm:mr-2" />
                <span className="hidden sm:inline">Featured Only</span>
                <span className="sm:hidden">Featured</span>
              </button>
              
              <select 
                value={selectedPlatform || ""} 
                onChange={e => setSelectedPlatform(e.target.value || null)}
                className="px-3 sm:px-4 py-2 border border-gray-200 rounded-lg sm:rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="">All Platforms</option>
                {platforms.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
              
              <select 
                value={selectedIndustry || ""} 
                onChange={e => setSelectedIndustry(e.target.value || null)}
                className="px-3 sm:px-4 py-2 border border-gray-200 rounded-lg sm:rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="">All Industries</option>
                {industries.map(i => <option key={i} value={i}>{i}</option>)}
              </select>
              
              <select 
                value={selectedCampaignType || ""} 
                onChange={e => setSelectedCampaignType(e.target.value || null)}
                className="px-3 sm:px-4 py-2 border border-gray-200 rounded-lg sm:rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="">All Campaign Types</option>
                {campaignTypes.map(ct => <option key={ct} value={ct}>{ct}</option>)}
              </select>
            </div>
          </div>
          
          {/* Active Filters */}
          {(selectedPlatform || selectedIndustry || selectedCampaignType || showFeaturedOnly) && (
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="flex flex-wrap gap-2">
                {showFeaturedOnly && (
                  <span className="inline-flex items-center bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">
                    Featured Only
                    <button onClick={() => setShowFeaturedOnly(false)} className="ml-2 hover:text-purple-600">
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}
                {selectedPlatform && (
                  <span className="inline-flex items-center bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                    {selectedPlatform}
                    <button onClick={() => setSelectedPlatform(null)} className="ml-2 hover:text-blue-600">
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}
                {selectedIndustry && (
                  <span className="inline-flex items-center bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                    {selectedIndustry}
                    <button onClick={() => setSelectedIndustry(null)} className="ml-2 hover:text-green-600">
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}
                {selectedCampaignType && (
                  <span className="inline-flex items-center bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm">
                    {selectedCampaignType}
                    <button onClick={() => setSelectedCampaignType(null)} className="ml-2 hover:text-orange-600">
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
            Showing <span className="font-semibold text-gray-900">{filteredStudies.length}</span> case studies
          </p>
          <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500">
            <Filter className="h-3 w-3 sm:h-4 sm:w-4" />
            <span className="hidden sm:inline">Filtered results</span>
            <span className="sm:hidden">Filtered</span>
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="max-w-6xl mx-auto w-full px-4 pb-8 sm:pb-12">
        {filteredStudies.length === 0 ? (
          <div className="text-center py-12 sm:py-20">
            <div className="w-16 h-16 sm:w-24 sm:h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <Search className="h-8 w-8 sm:h-12 sm:w-12 text-gray-400" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">No case studies found</h3>
            <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">Try adjusting your filters or search terms</p>
            <button 
              onClick={() => {
                setSearchQuery("");
                setSelectedPlatform(null);
                setSelectedIndustry(null);
                setSelectedCampaignType(null);
                setShowFeaturedOnly(false);
              }}
              className="px-4 sm:px-6 py-2.5 sm:py-3 bg-purple-600 text-white rounded-lg sm:rounded-xl hover:bg-purple-700 transition-colors text-sm sm:text-base"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {filteredStudies.map(study => (
              <div
                key={study.id}
                className="bg-white rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer"
                onClick={() => setModalStudy(study)}
              >
                {/* Featured Badge */}
                {study.featured && (
                  <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10">
                    <span className="inline-flex items-center bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-2 py-1 sm:px-3 sm:py-1 rounded-full text-xs font-semibold">
                      <Star className="h-3 w-3 mr-1" />
                      Featured
                    </span>
                  </div>
                )}
                
                {/* Image */}
                <div className="relative h-36 sm:h-40 md:h-48 overflow-hidden">
                  <img 
                    src={study.images[0]} 
                    alt={study.headline}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4">
                    <div className="flex items-center justify-between text-white">
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        <img src={study.creatorAvatar} alt={study.creator} className="w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 border-white" />
                        <span className="text-xs sm:text-sm font-medium">{study.creator}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 sm:h-4 sm:w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-xs sm:text-sm font-medium">{study.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-4 sm:p-6">
                  <div className="flex items-center justify-between mb-2 sm:mb-3">
                    <div className="flex items-center gap-1.5 sm:gap-2">
                      <img src={study.brandLogo} alt={study.brand} className="w-5 h-5 sm:w-6 sm:h-6 rounded" />
                      <span className="text-xs sm:text-sm font-medium text-gray-600">{study.brand}</span>
                    </div>
                    <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
                      {study.platform}
                    </span>
                  </div>
                  
                  <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 mb-2 line-clamp-2">
                    {study.headline}
                  </h3>
                  
                  <p className="text-gray-600 text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-2">
                    {study.summary}
                  </p>
                  
                  {/* Metrics */}
                  <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-3 sm:mb-4">
                    {Object.entries(study.metrics).slice(0, 4).map(([key, value]) => (
                      <div key={key} className="text-center">
                        <div className="text-sm sm:text-base md:text-lg font-bold text-purple-600">{value}</div>
                        <div className="text-xs text-gray-500 capitalize">{key}</div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-4">
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                      {study.industry}
                    </span>
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                      {study.campaignType}
                    </span>
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                      {study.duration}
                    </span>
                  </div>
                  
                  {/* ROI Highlight */}
                  <div className="flex items-center justify-between pt-3 sm:pt-4 border-t border-gray-100">
                    <div className="text-xs sm:text-sm text-gray-600">
                      <span className="font-medium">ROI:</span> {study.roi}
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

      {/* Enhanced Modal */}
      {modalStudy && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4">
          <div className="bg-white rounded-xl sm:rounded-2xl shadow-2xl max-w-4xl w-full max-h-[95vh] sm:max-h-[90vh] overflow-y-auto">
            <div className="relative">
              {/* Close Button */}
              <button 
                className="absolute top-2 right-2 sm:top-4 sm:right-4 z-10 bg-white/90 backdrop-blur-sm rounded-full p-1.5 sm:p-2 hover:bg-white transition-colors"
                onClick={() => setModalStudy(null)}
              >
                <X className="h-4 w-4 sm:h-6 sm:w-6 text-gray-600" />
              </button>
              
              {/* Hero Image */}
              <div className="relative h-48 sm:h-64 md:h-80 overflow-hidden">
                <img 
                  src={modalStudy.images[0]} 
                  alt={modalStudy.headline}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-6 sm:left-6 sm:right-6">
                  <div className="flex items-center justify-between text-white">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <img src={modalStudy.creatorAvatar} alt={modalStudy.creator} className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full border-2 border-white" />
                      <div>
                        <div className="text-sm sm:text-base font-semibold">{modalStudy.creator}</div>
                        <div className="text-xs sm:text-sm opacity-90">{modalStudy.brand}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 sm:h-5 sm:w-5 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm sm:text-base font-semibold">{modalStudy.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-4 sm:p-6 md:p-8">
                <div className="flex flex-wrap items-center gap-2 mb-3 sm:mb-4">
                  {modalStudy.featured && (
                    <span className="inline-flex items-center bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-2 py-1 sm:px-3 sm:py-1 rounded-full text-xs font-semibold">
                      <Star className="h-3 w-3 mr-1" />
                      <span className="hidden sm:inline">Featured Case Study</span>
                      <span className="sm:hidden">Featured</span>
                    </span>
                  )}
                  <span className="text-xs sm:text-sm bg-purple-100 text-purple-700 px-2 py-1 sm:px-3 sm:py-1 rounded-full">
                    {modalStudy.campaignType}
                  </span>
                </div>
                
                <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
                  {modalStudy.headline}
                </h2>
                
                <p className="text-sm sm:text-base md:text-lg text-gray-600 mb-4 sm:mb-6">
                  {modalStudy.summary}
                </p>
                
                {/* Key Metrics */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 mb-6 sm:mb-8">
                  {Object.entries(modalStudy.metrics).map(([key, value]) => (
                    <div key={key} className="text-center p-2 sm:p-3 md:p-4 bg-gray-50 rounded-lg sm:rounded-xl">
                      <div className="text-lg sm:text-xl md:text-2xl font-bold text-purple-600 mb-1">{String(value)}</div>
                      <div className="text-xs sm:text-sm text-gray-600 capitalize">{key}</div>
                    </div>
                  ))}
                </div>
                
                {/* Campaign Details */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6 mb-6 sm:mb-8">
                  <div className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-blue-50 rounded-lg sm:rounded-xl">
                    <Calendar className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600" />
                    <div>
                      <div className="text-sm sm:text-base font-semibold text-gray-900">Duration</div>
                      <div className="text-xs sm:text-sm text-gray-600">{modalStudy.duration}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-green-50 rounded-lg sm:rounded-xl">
                    <Target className="h-5 w-5 sm:h-6 sm:w-6 text-green-600" />
                    <div>
                      <div className="text-sm sm:text-base font-semibold text-gray-900">Budget</div>
                      <div className="text-xs sm:text-sm text-gray-600">{modalStudy.budget}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-purple-50 rounded-lg sm:rounded-xl">
                    <TrendingUp className="h-5 w-5 sm:h-6 sm:w-6 text-purple-600" />
                    <div>
                      <div className="text-sm sm:text-base font-semibold text-gray-900">ROI</div>
                      <div className="text-xs sm:text-sm text-gray-600">{modalStudy.roi}</div>
                    </div>
                  </div>
                </div>
                
                {/* Testimonial */}
                <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 mb-4 sm:mb-6">
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-purple-600 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-sm sm:text-base md:text-lg">"</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm sm:text-base md:text-lg text-gray-700 italic mb-2">
                        "{modalStudy.quote}"
                      </p>
                      <p className="text-xs sm:text-sm text-gray-600">
                        — {modalStudy.testimonial}
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-6">
                  <span className="text-xs sm:text-sm bg-gray-100 text-gray-600 px-2 py-1 sm:px-3 sm:py-1 rounded-full">
                    {modalStudy.platform}
                  </span>
                  <span className="text-xs sm:text-sm bg-gray-100 text-gray-600 px-2 py-1 sm:px-3 sm:py-1 rounded-full">
                    {modalStudy.industry}
                  </span>
                  <span className="text-xs sm:text-sm bg-gray-100 text-gray-600 px-2 py-1 sm:px-3 sm:py-1 rounded-full">
                    {modalStudy.brandType}
                  </span>
                </div>
                
                {/* CTA */}
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <button className="flex-1 bg-purple-600 text-white px-4 py-2.5 sm:px-6 sm:py-3 rounded-lg sm:rounded-xl font-semibold hover:bg-purple-700 transition-colors text-sm sm:text-base">
                    Start Similar Campaign
                  </button>
                  <button className="flex-1 border border-purple-600 text-purple-600 px-4 py-2.5 sm:px-6 sm:py-3 rounded-lg sm:rounded-xl font-semibold hover:bg-purple-50 transition-colors text-sm sm:text-base">
                    Contact Creator
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Stats Section */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Proven Results Across Industries
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our platform has facilitated thousands of successful partnerships with measurable outcomes
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">500+</div>
              <div className="text-gray-600">Successful Campaigns</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">900%</div>
              <div className="text-gray-600">Average ROI</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">50M+</div>
              <div className="text-gray-600">Total Reach</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">98%</div>
              <div className="text-gray-600">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-purple-600 to-indigo-600 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Create Your Success Story?
          </h2>
          <p className="text-xl text-purple-100 mb-8">
            Join thousands of brands and creators who have achieved extraordinary results on our platform
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-purple-600 rounded-xl font-semibold hover:bg-gray-100 transition-colors">
              Start Your Campaign
            </button>
            <button className="px-8 py-4 border-2 border-white text-white rounded-xl font-semibold hover:bg-white/10 transition-colors">
              Browse Creators
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
} 