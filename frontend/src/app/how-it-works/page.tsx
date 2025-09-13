'use client';

import React, { useState, useEffect } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CategoryCard } from '@/components/category-card';
import { ChevronDown, ChevronUp, ArrowDown, Play, CheckCircle, Users, MessageSquare, CreditCard, Star, Shield, Zap, Target, Heart, TrendingUp, Globe, Award } from 'lucide-react';
import { getCategories } from '@/services/api';
import { useRouter } from 'next/navigation';

// Dummy data for creators (replace with real data as needed)

const steps = [
  {
    icon: <Users className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-8 lg:h-8" />,
    title: 'Discover & Connect',
    description: 'Browse our curated marketplace of verified creators and brands. Use smart filters to find your perfect match based on niche, audience, and budget.',
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-50',
    textColor: 'text-blue-700'
  },
  {
    icon: <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-8 lg:h-8" />,
    title: 'Discuss & Plan',
    description: 'Connect directly through our secure messaging system. Share your vision, discuss requirements, and align on project goals before committing.',
    color: 'from-purple-500 to-pink-500',
    bgColor: 'bg-purple-50',
    textColor: 'text-purple-700'
  },
  {
    icon: <CreditCard className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-8 lg:h-8" />,
    title: 'Secure Payment',
    description: 'Book collaborations with confidence using our secure payment system. Funds are protected until you approve the final deliverables.',
    color: 'from-green-500 to-emerald-500',
    bgColor: 'bg-green-50',
    textColor: 'text-green-700'
  },
  {
    icon: <Star className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-8 lg:h-8" />,
    title: 'Collaborate & Grow',
    description: 'Execute your project with full support. Leave reviews, build lasting relationships, and unlock new opportunities for future growth.',
    color: 'from-orange-500 to-red-500',
    bgColor: 'bg-orange-50',
    textColor: 'text-orange-700'
  }
];

const features = [
  {
    icon: <Shield className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-6 lg:h-6" />,
    title: 'Verified & Secure',
    description: 'All creators and brands are verified with secure payment processing and fraud protection.',
    color: 'text-green-600'
  },
  {
    icon: <Zap className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-6 lg:h-6" />,
    title: 'Lightning Fast',
    description: 'Find and connect with the right people in minutes, not days.',
    color: 'text-yellow-600'
  },
  {
    icon: <Target className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-6 lg:h-6" />,
    title: 'Smart Matching',
    description: 'AI-powered recommendations help you find the perfect collaboration partners.',
    color: 'text-blue-600'
  },
  {
    icon: <Heart className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-6 lg:h-6" />,
    title: 'Community Driven',
    description: 'Join a thriving community of creators and brands building meaningful partnerships.',
    color: 'text-red-600'
  }
];

const stats = [
  { icon: <Users className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 lg:w-6 lg:h-6" />, number: '10,000+', label: 'Active Users', color: 'text-blue-600' },
  { icon: <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 lg:w-6 lg:h-6" />, number: '50,000+', label: 'Successful Collaborations', color: 'text-green-600' },
  { icon: <Globe className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 lg:w-6 lg:h-6" />, number: '100+', label: 'Countries', color: 'text-purple-600' },
  { icon: <Award className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 lg:w-6 lg:h-6" />, number: '4.9/5', label: 'User Rating', color: 'text-yellow-600' },
];

const ctaCards = [
  {
    icon: <Users className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-8 lg:h-8" />,
    heading: 'For Creators',
    subtext: 'Showcase your talent, connect with brands, and monetize your influence.',
    link: '/become-creator',
    color: 'from-purple-500 to-pink-500',
    bgColor: 'bg-purple-50',
    textColor: 'text-purple-700'
  },
  {
    icon: <Target className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-8 lg:h-8" />,
    heading: 'For Brands',
    subtext: 'Find the perfect creators to amplify your message and reach your audience.',
    link: '/find-creators',
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-50',
    textColor: 'text-blue-700'
  },
  {
    icon: <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-8 lg:h-8" />,
    heading: 'Get Started',
    subtext: 'Join thousands of creators and brands already collaborating on XOND.',
    link: '/register',
    color: 'from-green-500 to-emerald-500',
    bgColor: 'bg-green-50',
    textColor: 'text-green-700'
  },
];

const faqs = [
  {
    q: 'How do I find the right creator or brand for my project?',
    a: 'Use our advanced search and filter tools to browse profiles, portfolios, and reviews. Our AI-powered matching system also suggests creators based on your project requirements, audience demographics, and budget.'
  },
  {
    q: 'How secure are payments on the platform?',
    a: 'All payments are processed through secure, encrypted channels using industry-leading payment processors. Funds are held in escrow until you approve the final deliverables, ensuring complete protection for both parties.'
  },
  {
    q: 'Can I communicate with creators before booking?',
    a: 'Absolutely! Our built-in messaging system allows you to discuss project details, share requirements, and negotiate terms before making any commitments. This ensures perfect alignment before starting any collaboration.'
  },
  {
    q: 'What support is available if I need help?',
    a: 'Our dedicated support team is available 24/7 to assist you at every step. We also provide comprehensive guides, video tutorials, and a community forum where you can connect with other users.'
  },
  {
    q: 'How do I ensure quality work from creators?',
    a: 'All creators are verified and rated by previous clients. You can review portfolios, read testimonials, and even request custom samples. Our milestone-based payment system ensures you only pay for approved work.'
  },
  {
    q: 'What types of collaborations are supported?',
    a: 'We support all types of influencer marketing including sponsored posts, product reviews, brand partnerships, event collaborations, and long-term ambassador programs across all major social media platforms.'
  }
];

function FAQAccordion({ faqs }: { faqs: { q: string; a: string }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <div className="space-y-2 sm:space-y-4">
      {faqs.map((faq, idx) => (
        <div key={faq.q} className="border border-gray-200 rounded-lg sm:rounded-xl overflow-hidden bg-white hover:shadow-md transition-shadow duration-300">
          <button
            className="w-full flex justify-between items-center p-3 sm:p-4 lg:p-6 text-left font-semibold text-gray-900 focus:outline-none hover:bg-gray-50 transition-colors duration-300"
            onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
            aria-expanded={openIndex === idx}
            aria-controls={`faq-panel-${idx}`}
          >
            <span className="text-sm sm:text-base lg:text-lg pr-2 sm:pr-4">{faq.q}</span>
            <div className={`flex-shrink-0 transition-transform duration-300 ${openIndex === idx ? 'rotate-180' : ''} flex items-center justify-center`}>
              <ChevronDown className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4 text-purple-600" />
            </div>
          </button>
          {openIndex === idx && (
            <div id={`faq-panel-${idx}`} className="px-3 sm:px-4 lg:px-6 pb-3 sm:pb-4 lg:pb-6 text-xs sm:text-sm lg:text-base text-gray-600 leading-relaxed border-t border-gray-100 bg-gray-50">
              {faq.a}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// Use a demo video URL
const demoVideoUrl = 'https://www.w3schools.com/html/mov_bbb.mp4';

// Emoji mapping for categories
const categoryEmojis: Record<string, string> = {
  "Fashion & Beauty": "👚",
  "Health & Fitness": "💪",
  "Lifestyle": "😊",
  "Travel": "✈️",
  "Food & Beverage": "🍔",
  "Technology & Gadgets": "💻",
  "Gaming": "🎮",
  "Education": "📚",
  "Finance & Business": "💼",
  "Entertainment": "🎬",
  "Parenting & Family": "👨‍👩‍👧‍👦",
  "Automobile": "🚗",
  "Art & Creativity": "🎨",
  "Home & Gardening": "🏡",
  "Pets & Animals": "🐾",
  "Motivation & Spirituality": "🧘",
  "Books": "📖",
  "Books & Literature": "📚",
  "Events & Festivals": "🎉",
  "Environment & Social Causes": "🌱",
  "Others": "🔗",
};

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

export default function HowItWorksPage() {
  // Fetch categories from backend
  const [categories, setCategories] = useState<any[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categoriesError, setCategoriesError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchCategories = async () => {
      setCategoriesLoading(true);
      setCategoriesError(null);
      try {
        const cats = await getCategories();
        setCategories(Array.isArray(cats) ? cats : []);
      } catch (err) {
        setCategoriesError('Failed to load categories');
        setCategories([]);
      } finally {
        setCategoriesLoading(false);
      }
    };
    fetchCategories();
  }, []);

  return (
    <div className="bg-white min-h-screen flex flex-col">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-20">
          <div className="text-center">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold mb-3 sm:mb-6 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
              How XOND Works
            </h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-purple-100 max-w-3xl mx-auto mb-6 sm:mb-8 lg:mb-12 leading-relaxed px-2">
              The world's most trusted platform connecting creators with brands. 
              Discover how easy it is to build meaningful partnerships and grow together.
            </p>
            
            {/* Video Section */}
            <div className="max-w-4xl mx-auto mb-6 sm:mb-8 lg:mb-12 px-2">
              <div className="relative rounded-lg sm:rounded-xl lg:rounded-2xl overflow-hidden shadow-2xl bg-black">
                <video
                  src={demoVideoUrl}
                  controls
                  className="w-full h-auto"
                  poster="/api/placeholder/800/450"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              </div>
              <p className="mt-2 sm:mt-4 text-purple-200 text-xs sm:text-sm">
                Watch our 2-minute demo to see how creators and brands connect on XOND
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 justify-center items-center px-4">
              <button 
                onClick={() => router.push('/register')}
                className="w-full sm:w-auto bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-4 sm:px-6 lg:px-8 py-2 sm:py-3 lg:py-4 rounded-full font-semibold text-sm sm:text-base lg:text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Get Started Free
              </button>
              <button 
                onClick={() => router.push('/find-creators')}
                className="w-full sm:w-auto border-2 border-white/30 hover:border-white/60 text-white px-4 sm:px-6 lg:px-8 py-2 sm:py-3 lg:py-4 rounded-full font-semibold text-sm sm:text-base lg:text-lg transition-all duration-300 backdrop-blur-sm"
              >
                Explore Creators
              </button>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown className="w-4 h-4 sm:w-6 sm:h-6 text-white/60" />
        </div>
      </section>

      {/* Step-by-Step Process Section */}
      <section className="py-8 sm:py-12 lg:py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-2 sm:mb-4">
              How It Works in 4 Simple Steps
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-2">
              From discovery to collaboration, we've streamlined the entire process 
              to make connecting with the right people effortless.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {steps.map((step, idx) => (
              <div key={step.title} className="relative group">
                {/* Connection Line */}
                {idx < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 sm:top-16 left-full w-full h-0.5 bg-gradient-to-r from-gray-300 to-transparent transform translate-x-4"></div>
                )}
                
                <div className={`${step.bgColor} rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 h-full transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-2`}>
                  <div className={`flex items-center justify-center w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-16 lg:h-16 rounded-full bg-gradient-to-r ${step.color} text-white mb-2 sm:mb-3 lg:mb-6 mx-auto`}>
                    {step.icon}
                  </div>
                  <h3 className={`text-base sm:text-lg lg:text-xl font-bold mb-2 sm:mb-3 lg:mb-4 ${step.textColor}`}>
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm lg:text-base text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-8 sm:py-12 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-2 sm:mb-4">
              Why Choose XOND?
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-2">
              We've built the most comprehensive platform for creator-brand collaborations 
              with features that make every interaction seamless and secure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {features.map((feature, idx) => (
              <div key={feature.title} className="group text-center">
                <div className={`flex items-center justify-center w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-16 lg:h-16 rounded-md sm:rounded-lg lg:rounded-2xl ${feature.color} bg-opacity-10 mb-2 sm:mb-3 lg:mb-6 group-hover:scale-110 transition-transform duration-300 mx-auto`}>
                  {feature.icon}
                </div>
                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 mb-2 sm:mb-3 lg:mb-4">
                  {feature.title}
                </h3>
                <p className="text-xs sm:text-sm lg:text-base text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-8 sm:py-12 lg:py-20 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-2 sm:mb-4">
              Trusted by Creators & Brands Worldwide
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-purple-100 max-w-3xl mx-auto px-2">
              Join thousands of successful collaborations happening every day on our platform.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {stats.map((stat, idx) => (
              <div key={stat.label} className="text-center group">
                <div className="flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 lg:w-16 lg:h-16 rounded-full bg-white/10 backdrop-blur-sm mb-1 sm:mb-2 lg:mb-6 group-hover:bg-white/20 transition-all duration-300 mx-auto">
                  {stat.icon}
                </div>
                <div className="text-lg sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-1 sm:mb-2 text-white">
                  {stat.number}
                </div>
                <div className="text-purple-200 text-xs sm:text-sm lg:text-base">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-8 sm:py-12 lg:py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-2 sm:mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-2">
              Whether you're a creator looking to monetize your influence or a brand seeking authentic partnerships, 
              we have the perfect solution for you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {ctaCards.map((card, idx) => (
              <div key={card.heading} className="group">
                <div 
                  onClick={() => router.push(card.link)}
                  className={`${card.bgColor} rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-8 h-full cursor-pointer transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-2`}
                >
                  <div className={`flex items-center justify-center w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-16 lg:h-16 rounded-md sm:rounded-lg lg:rounded-2xl bg-gradient-to-r ${card.color} text-white mb-2 sm:mb-3 lg:mb-6 mx-auto`}>
                    {card.icon}
                  </div>
                  <h3 className={`text-base sm:text-lg lg:text-2xl font-bold mb-1 sm:mb-2 lg:mb-4 ${card.textColor}`}>
                    {card.heading}
                  </h3>
                  <p className="text-xs sm:text-sm lg:text-base text-gray-600 mb-2 sm:mb-3 lg:mb-6 leading-relaxed">
                    {card.subtext}
                  </p>
                  <div className={`flex items-center justify-center ${card.textColor} font-semibold text-sm sm:text-base group-hover:translate-x-2 transition-transform duration-300`}>
                    Get Started
                    <ArrowDown className="w-2.5 h-2.5 sm:w-3 sm:h-3 ml-2 rotate-[-90deg]" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-8 sm:py-12 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-2 sm:mb-4">
              Explore Popular Categories
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-2">
              Discover creators and brands across diverse niches and industries. 
              From fashion to tech, find the perfect match for your next collaboration.
            </p>
          </div>

          {categoriesLoading ? (
            <div className="text-center py-6 sm:py-8 lg:py-12">
              <div className="inline-flex items-center px-3 sm:px-4 py-2 rounded-full bg-gray-100 text-gray-600 text-sm">
                <div className="animate-spin rounded-full h-3 w-3 sm:h-4 sm:w-4 border-b-2 border-purple-600 mr-2 sm:mr-3"></div>
                Loading categories...
              </div>
            </div>
          ) : categoriesError ? (
            <div className="text-center py-6 sm:py-8 lg:py-12">
              <div className="inline-flex items-center px-3 sm:px-4 py-2 rounded-full bg-red-100 text-red-600 text-sm">
                {categoriesError}
              </div>
            </div>
          ) : categories.length === 0 ? (
            <div className="text-center py-6 sm:py-8 lg:py-12">
              <div className="inline-flex items-center px-3 sm:px-4 py-2 rounded-full bg-gray-100 text-gray-600 text-sm">
                No categories found.
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 lg:gap-6">
              {categories.slice(0, 12).map((category: any) => {
                const name = category.name || category.title || "";
                const emoji = categoryEmojis[normalizeCategoryName(name)] || "❓";
                return (
                  <div
                    key={category._id || name}
                    onClick={() => window.open(`/categories/${encodeURIComponent(normalizeCategoryName(name))}`, '_blank', 'noopener,noreferrer')}
                    className="group cursor-pointer"
                  >
                    <div className="bg-gradient-to-br from-gray-50 to-gray-100 hover:from-purple-50 hover:to-purple-100 rounded-lg sm:rounded-xl lg:rounded-2xl p-3 sm:p-4 lg:p-6 text-center transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-1">
                      <div className="text-sm sm:text-lg md:text-xl lg:text-3xl mb-2 sm:mb-3 group-hover:scale-110 transition-transform duration-300 flex justify-center">
                        {emoji}
                      </div>
                      <h3 className="font-semibold text-gray-900 text-xs sm:text-sm group-hover:text-purple-700 transition-colors duration-300">
                        {name}
                      </h3>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          
          {categories.length > 12 && (
            <div className="text-center mt-6 sm:mt-8 lg:mt-12">
              <button 
                onClick={() => router.push('/find-creators')}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-4 sm:px-6 lg:px-8 py-2 sm:py-3 rounded-full font-semibold text-sm sm:text-base transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                View All Categories
              </button>
            </div>
          )}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-8 sm:py-12 lg:py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-2 sm:mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-2">
              Got questions? We've got answers. Here are the most common questions 
              about using XOND for your creator-brand collaborations.
            </p>
          </div>

          <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6 lg:p-8">
            <FAQAccordion faqs={faqs} />
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-8 sm:py-12 lg:py-20 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white">
        <div className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-8 text-center">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4 lg:mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-purple-100 mb-6 sm:mb-8 max-w-2xl mx-auto px-2">
            Join thousands of creators and brands who are already building successful partnerships on XOND.
          </p>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 justify-center items-center px-4">
            <button 
              onClick={() => router.push('/register')}
              className="w-full sm:w-auto bg-white text-purple-900 hover:bg-gray-100 px-4 sm:px-6 lg:px-8 py-2 sm:py-3 lg:py-4 rounded-full font-semibold text-sm sm:text-base lg:text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Create Your Account
            </button>
            <button 
              onClick={() => router.push('/find-creators')}
              className="w-full sm:w-auto border-2 border-white/30 hover:border-white/60 text-white px-4 sm:px-6 lg:px-8 py-2 sm:py-3 lg:py-4 rounded-full font-semibold text-sm sm:text-base lg:text-lg transition-all duration-300 backdrop-blur-sm"
            >
              Browse Creators
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
} 