"use client";

import React, { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { 
  ChevronDown, 
  ChevronUp, 
  Lightbulb, 
  Users, 
  MessageCircle, 
  ThumbsUp, 
  Star, 
  CheckCircle,
  Search,
  Filter,
  BookOpen,
  Target,
  Clock,
  Heart,
  Award,
  TrendingUp,
  Shield,
  Zap,
  ArrowRight,
  Share2,
  Bookmark,
  Eye,
  Calendar,
  X,
} from "lucide-react";

const tips = [
  {
    id: 1,
    category: "Planning",
    icon: <Target className="w-8 h-8 text-blue-600" />,
    title: "Set Clear Expectations",
    description: "Discuss deliverables, timelines, and goals upfront to avoid misunderstandings and ensure a smooth collaboration.",
    detailedContent: "Before starting any collaboration, create a detailed brief that includes: specific deliverables, exact deadlines, content requirements, brand guidelines, usage rights, and payment terms. This prevents confusion and sets both parties up for success.",
    difficulty: "Beginner",
    timeToRead: "3 min",
    tags: ["planning", "communication", "briefing"],
    featured: true,
    author: "Sarah Johnson",
    authorRole: "Brand Manager",
    likes: 1247,
    views: 8934,
    publishedDate: "2024-01-15"
  },
  {
    id: 2,
    category: "Research",
    icon: <Users className="w-8 h-8 text-green-600" />,
    title: "Know Your Partner",
    description: "Research your collaborator's background, audience, and style to ensure a good fit for your brand or project.",
    detailedContent: "Spend time analyzing your potential collaborator's content, audience demographics, engagement rates, and brand alignment. Look at their past partnerships to understand their working style and the quality of their deliverables.",
    difficulty: "Beginner",
    timeToRead: "5 min",
    tags: ["research", "audience", "alignment"],
    featured: false,
    author: "Mike Chen",
    authorRole: "Influencer Relations",
    likes: 892,
    views: 5672,
    publishedDate: "2024-01-12"
  },
  {
    id: 3,
    category: "Communication",
    icon: <MessageCircle className="w-8 h-8 text-purple-600" />,
    title: "Communicate Openly",
    description: "Maintain regular, honest communication throughout the partnership to build trust and address issues early.",
    detailedContent: "Establish regular check-ins, use clear communication channels, and be transparent about challenges. Create a shared document for updates and feedback to keep everyone aligned throughout the collaboration.",
    difficulty: "Intermediate",
    timeToRead: "4 min",
    tags: ["communication", "transparency", "feedback"],
    featured: true,
    author: "Emma Rodriguez",
    authorRole: "Content Creator",
    likes: 1156,
    views: 7234,
    publishedDate: "2024-01-10"
  },
  {
    id: 4,
    category: "Creative",
    icon: <ThumbsUp className="w-8 h-8 text-orange-600" />,
    title: "Respect Creative Freedom",
    description: "Allow creators to express their unique voice and creativity for authentic, engaging results.",
    detailedContent: "While providing clear guidelines, give creators space to interpret your brand in their own style. This authenticity resonates better with their audience and creates more engaging content.",
    difficulty: "Intermediate",
    timeToRead: "3 min",
    tags: ["creativity", "authenticity", "brand voice"],
    featured: false,
    author: "David Park",
    authorRole: "Creative Director",
    likes: 934,
    views: 6123,
    publishedDate: "2024-01-08"
  },
  {
    id: 5,
    category: "Feedback",
    icon: <Star className="w-8 h-8 text-yellow-600" />,
    title: "Give Constructive Feedback",
    description: "Share feedback that is specific, actionable, and positive to help your partner improve and feel valued.",
    detailedContent: "Use the 'sandwich method': start with positive feedback, provide specific suggestions for improvement, and end with encouragement. Be clear about what's working and what needs adjustment.",
    difficulty: "Intermediate",
    timeToRead: "4 min",
    tags: ["feedback", "improvement", "relationship"],
    featured: false,
    author: "Lisa Thompson",
    authorRole: "Marketing Manager",
    likes: 1087,
    views: 6789,
    publishedDate: "2024-01-05"
  },
  {
    id: 6,
    category: "Success",
    icon: <CheckCircle className="w-8 h-8 text-emerald-600" />,
    title: "Celebrate Success Together",
    description: "Acknowledge achievements and share results to strengthen your relationship and inspire future collaborations.",
    detailedContent: "Share campaign results, highlight successful content, and publicly acknowledge your collaborator's contribution. This builds long-term relationships and attracts other quality partners.",
    difficulty: "Beginner",
    timeToRead: "2 min",
    tags: ["celebration", "results", "relationship"],
    featured: true,
    author: "Alex Kim",
    authorRole: "Partnership Manager",
    likes: 756,
    views: 4567,
    publishedDate: "2024-01-03"
  },
  {
    id: 7,
    category: "Legal",
    icon: <Shield className="w-8 h-8 text-red-600" />,
    title: "Protect Your Rights",
    description: "Ensure proper contracts and agreements are in place to protect both parties' intellectual property and interests.",
    detailedContent: "Always have written agreements covering content ownership, usage rights, exclusivity clauses, and termination terms. Consider consulting with a legal professional for complex collaborations.",
    difficulty: "Advanced",
    timeToRead: "6 min",
    tags: ["legal", "contracts", "rights"],
    featured: false,
    author: "Jennifer Walsh",
    authorRole: "Legal Counsel",
    likes: 623,
    views: 3456,
    publishedDate: "2024-01-01"
  },
  {
    id: 8,
    category: "Analytics",
    icon: <TrendingUp className="w-8 h-8 text-indigo-600" />,
    title: "Track Performance Metrics",
    description: "Monitor key performance indicators to measure success and optimize future collaborations.",
    detailedContent: "Track engagement rates, reach, conversions, and ROI. Use analytics to understand what content performs best and inform future collaboration strategies.",
    difficulty: "Intermediate",
    timeToRead: "5 min",
    tags: ["analytics", "metrics", "optimization"],
    featured: false,
    author: "Ryan O'Connor",
    authorRole: "Data Analyst",
    likes: 891,
    views: 5234,
    publishedDate: "2023-12-28"
  }
];

const categories = ["All", "Planning", "Research", "Communication", "Creative", "Feedback", "Success", "Legal", "Analytics"];
const difficulties = ["All", "Beginner", "Intermediate", "Advanced"];

const featuredTip = {
  icon: <Lightbulb className="w-10 h-10 text-yellow-400" />,
  title: "Tip of the Day: Be Transparent",
  description: "Transparency about expectations, compensation, and creative process leads to more successful and enjoyable collaborations for everyone involved.",
  author: "Expert Panel",
  readTime: "2 min read"
};

const expertAdvice = [
  {
    name: "Sarah Johnson",
    role: "Brand Partnership Expert",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
    tip: "The key to successful collaborations is mutual respect and clear communication from day one.",
    experience: "8+ years"
  },
  {
    name: "Mike Chen",
    role: "Influencer Relations Specialist",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    tip: "Research your potential partners thoroughly - their audience should align with your target market.",
    experience: "6+ years"
  },
  {
    name: "Emma Rodriguez",
    role: "Content Creator & Strategist",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
    tip: "Authenticity beats perfection every time. Let creators be themselves for better results.",
    experience: "5+ years"
  }
];

const faqData = [
  { 
    question: "How do I find the right collaborator?", 
    answer: "Look for partners whose values, audience, and style align with your goals. Use our platform's filters and recommendations to discover great matches. Consider engagement rates, audience demographics, and past collaboration quality." 
  },
  { 
    question: "What should I include in a collaboration agreement?", 
    answer: "Outline deliverables, deadlines, compensation, content rights, and communication preferences to ensure clarity for both parties. Include usage rights, exclusivity clauses, and termination terms." 
  },
  { 
    question: "How do I handle disagreements?", 
    answer: "Address issues early with open, respectful communication. If needed, use our platform's support team for mediation. Document all communications and refer back to your original agreement." 
  },
  { 
    question: "What's the best way to measure collaboration success?", 
    answer: "Track key metrics like engagement rates, reach, conversions, and ROI. Set clear KPIs before starting and use analytics tools to measure performance throughout the campaign." 
  },
  { 
    question: "How much should I pay for collaborations?", 
    answer: "Pricing varies based on follower count, engagement rate, content quality, and market. Research industry standards and consider the value of the partnership to your brand." 
  }
];

function FAQAccordion({ data }: { data: { question: string; answer: string }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <div className="space-y-4">
      {data.map((item, idx) => (
        <div key={idx} className="border border-gray-200 rounded-xl bg-white shadow-sm">
          <button
            className="w-full flex justify-between items-center p-6 text-left text-gray-900 font-semibold focus:outline-none hover:bg-gray-50 transition-colors"
            onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
          >
            <span className="text-lg">{item.question}</span>
            {openIndex === idx ? <ChevronUp className="h-5 w-5 text-purple-600" /> : <ChevronDown className="h-5 w-5 text-gray-400" />}
          </button>
          {openIndex === idx && (
            <div className="px-6 pb-6 text-gray-700 leading-relaxed">{item.answer}</div>
          )}
        </div>
      ))}
    </div>
  );
}

export default function CollaborationTipsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedTip, setSelectedTip] = useState<any | null>(null);
  const [bookmarkedTips, setBookmarkedTips] = useState<number[]>([]);

  // Filter tips
  const filteredTips = tips.filter(tip => {
    const matchesCategory = selectedCategory === "All" || tip.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === "All" || tip.difficulty === selectedDifficulty;
    const matchesSearch = !searchQuery || 
      tip.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tip.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tip.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCategory && matchesDifficulty && matchesSearch;
  });

  const toggleBookmark = (tipId: number) => {
    setBookmarkedTips(prev => 
      prev.includes(tipId) 
        ? prev.filter(id => id !== tipId)
        : [...prev, tipId]
    );
  };

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-700 text-white py-12 sm:py-16 md:py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/30 to-transparent"></div>
        <div className="relative max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-3 py-1.5 sm:px-4 sm:py-2 mb-4 sm:mb-6">
            <BookOpen className="h-4 w-4 sm:h-5 sm:w-5 mr-1.5 sm:mr-2" />
            <span className="text-xs sm:text-sm font-medium">Expert Guide</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
            Collaboration Tips
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-purple-100 mb-6 sm:mb-8 max-w-3xl mx-auto leading-relaxed">
            Master the art of successful brand-creator partnerships with expert insights, proven strategies, and actionable advice
          </p>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-4 text-xs sm:text-sm">
            <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-3 py-1.5 sm:px-4 sm:py-2">
              <Users className="h-3 w-3 sm:h-4 sm:w-4 mr-1.5 sm:mr-2" />
              <span>Expert Insights</span>
            </div>
            <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-3 py-1.5 sm:px-4 sm:py-2">
              <Target className="h-3 w-3 sm:h-4 sm:w-4 mr-1.5 sm:mr-2" />
              <span>Proven Strategies</span>
            </div>
            <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-3 py-1.5 sm:px-4 sm:py-2">
              <Zap className="h-3 w-3 sm:h-4 sm:w-4 mr-1.5 sm:mr-2" />
              <span>Actionable Tips</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Tip */}
      <section className="max-w-6xl mx-auto w-full px-4 -mt-6 sm:-mt-8 md:-mt-10 relative z-10">
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl sm:rounded-2xl shadow-xl p-4 sm:p-6 md:p-8 text-white">
          <div className="flex items-start gap-3 sm:gap-4">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 sm:w-10 sm:h-10">
                {featuredTip.icon}
              </div>
            </div>
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 mb-2">
                <span className="text-xs sm:text-sm font-medium bg-white/20 px-2 py-1 sm:px-3 sm:py-1 rounded-full">
                  {featuredTip.readTime}
                </span>
                <span className="text-xs sm:text-sm opacity-90">by {featuredTip.author}</span>
              </div>
              <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-2 sm:mb-3">{featuredTip.title}</h2>
              <p className="text-sm sm:text-base md:text-lg opacity-90 leading-relaxed">{featuredTip.description}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="max-w-6xl mx-auto w-full px-4 py-6 sm:py-8">
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg border border-gray-100 p-4 sm:p-6">
          <div className="flex flex-col lg:flex-row gap-3 sm:gap-4">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <Search className="absolute left-2.5 sm:left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search tips, categories, or keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 sm:pl-10 pr-3 sm:pr-4 py-2.5 sm:py-3 border border-gray-200 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm sm:text-base"
              />
            </div>
            
            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2 sm:gap-3">
              <select 
                value={selectedCategory} 
                onChange={e => setSelectedCategory(e.target.value)}
                className="px-3 sm:px-4 py-2 border border-gray-200 rounded-lg sm:rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
              
              <select 
                value={selectedDifficulty} 
                onChange={e => setSelectedDifficulty(e.target.value)}
                className="px-3 sm:px-4 py-2 border border-gray-200 rounded-lg sm:rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                {difficulties.map(diff => <option key={diff} value={diff}>{diff}</option>)}
              </select>
            </div>
          </div>
          
          {/* Active Filters */}
          {(selectedCategory !== "All" || selectedDifficulty !== "All" || searchQuery) && (
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="flex flex-wrap gap-2">
                {selectedCategory !== "All" && (
                  <span className="inline-flex items-center bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                    {selectedCategory}
                    <button onClick={() => setSelectedCategory("All")} className="ml-2 hover:text-blue-600">
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}
                {selectedDifficulty !== "All" && (
                  <span className="inline-flex items-center bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                    {selectedDifficulty}
                    <button onClick={() => setSelectedDifficulty("All")} className="ml-2 hover:text-green-600">
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}
                {searchQuery && (
                  <span className="inline-flex items-center bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">
                    "{searchQuery}"
                    <button onClick={() => setSearchQuery("")} className="ml-2 hover:text-purple-600">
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
      <section className="max-w-6xl mx-auto w-full px-4 pb-4 sm:pb-6">
        <div className="flex items-center justify-between">
          <p className="text-sm sm:text-base text-gray-600">
            Showing <span className="font-semibold text-gray-900">{filteredTips.length}</span> tips
          </p>
          <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500">
            <Filter className="h-3 w-3 sm:h-4 sm:w-4" />
            <span className="hidden sm:inline">Filtered results</span>
            <span className="sm:hidden">Filtered</span>
          </div>
        </div>
      </section>

      {/* Tips Grid */}
      <section className="max-w-6xl mx-auto w-full px-4 pb-8 sm:pb-12">
        {filteredTips.length === 0 ? (
          <div className="text-center py-12 sm:py-20">
            <div className="w-16 h-16 sm:w-24 sm:h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <Search className="h-8 w-8 sm:h-12 sm:w-12 text-gray-400" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">No tips found</h3>
            <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">Try adjusting your filters or search terms</p>
            <button 
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
                setSelectedDifficulty("All");
              }}
              className="px-4 sm:px-6 py-2.5 sm:py-3 bg-purple-600 text-white rounded-lg sm:rounded-xl hover:bg-purple-700 transition-colors text-sm sm:text-base"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {filteredTips.map(tip => (
              <div
                key={tip.id}
                className="bg-white rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer"
                onClick={() => setSelectedTip(tip)}
              >
                {/* Featured Badge */}
                {tip.featured && (
                  <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10">
                    <span className="inline-flex items-center bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-2 py-1 sm:px-3 sm:py-1 rounded-full text-xs font-semibold">
                      <Star className="h-3 w-3 mr-1" />
                      Featured
                    </span>
                  </div>
                )}
                
                {/* Header */}
                <div className="p-4 sm:p-6 pb-3 sm:pb-4">
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="p-1.5 sm:p-2 bg-gray-50 rounded-lg">
                        <div className="w-6 h-6 sm:w-8 sm:h-8">
                          {tip.icon}
                        </div>
                      </div>
                      <div>
                        <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                          {tip.category}
                        </span>
                        <div className="flex items-center gap-1.5 sm:gap-2 mt-1">
                          <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                            {tip.difficulty}
                          </span>
                          <span className="text-xs text-gray-500">{tip.timeToRead}</span>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleBookmark(tip.id);
                      }}
                      className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <Bookmark className={`h-4 w-4 sm:h-5 sm:w-5 ${bookmarkedTips.includes(tip.id) ? 'fill-purple-600 text-purple-600' : 'text-gray-400'}`} />
                    </button>
                  </div>
                  
                  <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 mb-2 sm:mb-3 line-clamp-2">
                    {tip.title}
                  </h3>
                  
                  <p className="text-gray-600 text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-3">
                    {tip.description}
                  </p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-4">
                    {tip.tags.slice(0, 3).map((tag: string, idx: number) => (
                      <span key={idx} className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  {/* Author and Stats */}
                  <div className="flex items-center justify-between pt-3 sm:pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-1.5 sm:gap-2">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"></div>
                      <div className="text-xs text-gray-600">
                        <div className="font-medium">{tip.author}</div>
                        <div className="text-gray-500">{tip.authorRole}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 sm:gap-3 text-xs text-gray-500">
                      <div className="flex items-center gap-1">
                        <Heart className="h-3 w-3" />
                        <span>{tip.likes}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Eye className="h-3 w-3" />
                        <span>{tip.views}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Expert Advice Section */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Expert Insights
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Learn from industry professionals who have mastered the art of successful collaborations
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {expertAdvice.map((expert, idx) => (
              <div key={idx} className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg border border-gray-100">
                <div className="flex items-center gap-4 mb-6">
                  <img 
                    src={expert.avatar} 
                    alt={expert.name}
                    className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-lg"
                  />
                  <div>
                    <h3 className="font-bold text-gray-900">{expert.name}</h3>
                    <p className="text-sm text-gray-600">{expert.role}</p>
                    <p className="text-xs text-purple-600 font-medium">{expert.experience}</p>
                  </div>
                </div>
                <blockquote className="text-gray-700 italic leading-relaxed">
                  "{expert.tip}"
                </blockquote>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Modal */}
      {selectedTip && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4">
          <div className="bg-white rounded-xl sm:rounded-2xl shadow-2xl max-w-4xl w-full max-h-[95vh] sm:max-h-[90vh] overflow-y-auto">
            <div className="relative">
              {/* Close Button */}
              <button 
                className="absolute top-2 right-2 sm:top-4 sm:right-4 z-10 bg-white/90 backdrop-blur-sm rounded-full p-1.5 sm:p-2 hover:bg-white transition-colors"
                onClick={() => setSelectedTip(null)}
              >
                <X className="h-4 w-4 sm:h-6 sm:w-6 text-gray-600" />
              </button>
              
              {/* Header */}
              <div className="p-4 sm:p-6 md:p-8 border-b border-gray-100">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="p-2 sm:p-3 bg-gray-50 rounded-lg sm:rounded-xl">
                    <div className="w-6 h-6 sm:w-8 sm:h-8">
                      {selectedTip.icon}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-2">
                      {selectedTip.featured && (
                        <span className="inline-flex items-center bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-2 py-1 sm:px-3 sm:py-1 rounded-full text-xs font-semibold">
                          <Star className="h-3 w-3 mr-1" />
                          <span className="hidden sm:inline">Featured Tip</span>
                          <span className="sm:hidden">Featured</span>
                        </span>
                      )}
                      <span className="text-xs sm:text-sm bg-purple-100 text-purple-700 px-2 py-1 sm:px-3 sm:py-1 rounded-full">
                        {selectedTip.category}
                      </span>
                      <span className="text-xs sm:text-sm bg-gray-100 text-gray-600 px-2 py-1 sm:px-3 sm:py-1 rounded-full">
                        {selectedTip.difficulty}
                      </span>
                    </div>
                    
                    <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-2 sm:mb-3">
                      {selectedTip.title}
                    </h2>
                    
                    <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4">
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        <Clock className="h-3 w-3 sm:h-4 sm:w-4" />
                        <span>{selectedTip.timeToRead}</span>
                      </div>
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        <Calendar className="h-3 w-3 sm:h-4 sm:w-4" />
                        <span>{selectedTip.publishedDate}</span>
                      </div>
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
                        <span>{selectedTip.views} views</span>
                      </div>
                    </div>
                    
                    <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed">
                      {selectedTip.description}
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-4 sm:p-6 md:p-8">
                <div className="prose prose-sm sm:prose-base md:prose-lg max-w-none mb-6 sm:mb-8">
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">Detailed Guide</h3>
                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4 sm:mb-6">
                    {selectedTip.detailedContent}
                  </p>
                </div>
                
                {/* Tags */}
                <div className="mb-6 sm:mb-8">
                  <h4 className="text-xs sm:text-sm font-semibold text-gray-900 mb-2 sm:mb-3">Related Topics</h4>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {selectedTip.tags.map((tag: string, idx: number) => (
                      <span key={idx} className="text-xs sm:text-sm bg-gray-100 text-gray-600 px-2 py-1 sm:px-3 sm:py-1 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Author Info */}
                <div className="bg-gray-50 rounded-lg sm:rounded-xl p-4 sm:p-6 mb-6 sm:mb-8">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"></div>
                    <div>
                      <h4 className="text-sm sm:text-base font-semibold text-gray-900">{selectedTip.author}</h4>
                      <p className="text-xs sm:text-sm text-gray-600">{selectedTip.authorRole}</p>
                    </div>
                    <div className="ml-auto flex items-center gap-3 sm:gap-4 text-xs sm:text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <Heart className="h-3 w-3 sm:h-4 sm:w-4" />
                        <span>{selectedTip.likes}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
                        <span>{selectedTip.views}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <button className="flex-1 bg-purple-600 text-white px-4 py-2.5 sm:px-6 sm:py-3 rounded-lg sm:rounded-xl font-semibold hover:bg-purple-700 transition-colors flex items-center justify-center gap-2 text-sm sm:text-base">
                    <Bookmark className="h-4 w-4 sm:h-5 sm:w-5" />
                    Save Tip
                  </button>
                  <button className="flex-1 border border-purple-600 text-purple-600 px-4 py-2.5 sm:px-6 sm:py-3 rounded-lg sm:rounded-xl font-semibold hover:bg-purple-50 transition-colors flex items-center justify-center gap-2 text-sm sm:text-base">
                    <Share2 className="h-4 w-4 sm:h-5 sm:w-5" />
                    Share
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto w-full px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600">
            Get answers to common collaboration questions
          </p>
        </div>
        <FAQAccordion data={faqData} />
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-purple-600 to-indigo-600 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Apply These Tips?
          </h2>
          <p className="text-xl text-purple-100 mb-8">
            Start building successful partnerships with our platform's tools and resources
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-purple-600 rounded-xl font-semibold hover:bg-gray-100 transition-colors">
              Start Collaborating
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