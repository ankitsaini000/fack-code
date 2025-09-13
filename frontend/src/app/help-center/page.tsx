"use client";

import Link from "next/link";
import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { 
  Search, 
  MessageCircle, 
  Mail, 
  Phone, 
  ChevronRight, 
  BookOpen, 
  Users, 
  Shield, 
  CreditCard, 
  Globe, 
  Settings, 
  HelpCircle,
  ArrowRight,
  Star,
  Clock,
  TrendingUp,
  Zap,
  Award,
  CheckCircle,
  ExternalLink
} from "lucide-react";

const categories = [
  {
    id: "getting-started",
    name: "Getting Started",
    description: "Learn the basics and set up your account",
    icon: BookOpen,
    color: "bg-blue-500",
    articles: [
      { title: "How to create an account", href: "/help-center/getting-started/create-account" },
      { title: "Setting up your profile", href: "/help-center/getting-started/setup-profile" },
      { title: "Understanding the platform", href: "/help-center/getting-started/platform-overview" },
      { title: "First steps as a creator", href: "/help-center/getting-started/creator-first-steps" }
    ]
  },
  {
    id: "account-security",
    name: "Account & Security",
    description: "Manage your account settings and security",
    icon: Shield,
    color: "bg-green-500",
    articles: [
      { title: "Password and security", href: "/help-center/account-security/password-security" },
      { title: "Two-factor authentication", href: "/help-center/account-security/2fa" },
      { title: "Account verification", href: "/help-center/account-security/verification" },
      { title: "Privacy settings", href: "/help-center/account-security/privacy" }
    ]
  },
  {
    id: "payments-billing",
    name: "Payments & Billing",
    description: "Everything about payments and billing",
    icon: CreditCard,
    color: "bg-purple-500",
    articles: [
      { title: "Payment methods", href: "/help-center/payments-billing/payment-methods" },
      { title: "Billing and invoices", href: "/help-center/payments-billing/billing" },
      { title: "Refunds and cancellations", href: "/help-center/payments-billing/refunds" },
      { title: "Pricing and plans", href: "/help-center/payments-billing/pricing" }
    ]
  },
  {
    id: "campaigns-collaboration",
    name: "Campaigns & Collaboration",
    description: "How to work with brands and campaigns",
    icon: Globe,
    color: "bg-orange-500",
    articles: [
      { title: "Creating campaigns", href: "/help-center/campaigns-collaboration/creating-campaigns" },
      { title: "Finding collaborators", href: "/help-center/campaigns-collaboration/finding-collaborators" },
      { title: "Campaign management", href: "/help-center/campaigns-collaboration/campaign-management" },
      { title: "Best practices", href: "/help-center/campaigns-collaboration/best-practices" }
    ]
  },
  {
    id: "technical-support",
    name: "Technical Support",
    description: "Technical issues and troubleshooting",
    icon: Settings,
    color: "bg-red-500",
    articles: [
      { title: "Common issues", href: "/help-center/technical-support/common-issues" },
      { title: "Browser compatibility", href: "/help-center/technical-support/browser-compatibility" },
      { title: "Mobile app support", href: "/help-center/technical-support/mobile-app" },
      { title: "Performance optimization", href: "/help-center/technical-support/performance" }
    ]
  }
];

const popularArticles = [
  {
    title: "How to create your first campaign",
    description: "Step-by-step guide to launching your first successful campaign",
    category: "Campaigns & Collaboration",
    readTime: "5 min read",
    href: "/help-center/articles/first-campaign"
  },
  {
    title: "Setting up payment methods",
    description: "Learn how to add and manage your payment options",
    category: "Payments & Billing",
    readTime: "3 min read",
    href: "/help-center/articles/setup-payments"
  },
  {
    title: "Account verification process",
    description: "Complete guide to verifying your account for better opportunities",
    category: "Account & Security",
    readTime: "4 min read",
    href: "/help-center/articles/account-verification"
  },
  {
    title: "Finding the right collaborators",
    description: "Tips and strategies for connecting with the perfect partners",
    category: "Campaigns & Collaboration",
    readTime: "6 min read",
    href: "/help-center/articles/finding-collaborators"
  }
];

const faqData = [
  {
    question: "How do I get started as a creator?",
    answer: "Getting started is easy! First, create your account and complete your profile. Then, browse available campaigns or create your own. Make sure to verify your account for better opportunities.",
    category: "Getting Started"
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards, PayPal, and bank transfers. All payments are processed securely through our encrypted payment system.",
    category: "Payments & Billing"
  },
  {
    question: "How do I contact support?",
    answer: "You can reach our support team through the contact form, email, or live chat. We typically respond within 24 hours during business days.",
    category: "Technical Support"
  },
  {
    question: "Is my data secure?",
    answer: "Yes, we take data security seriously. All your information is encrypted and protected according to industry standards. We never share your data with third parties without consent.",
    category: "Account & Security"
  }
];

export default function HelpCenter() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredCategories = selectedCategory 
    ? categories.filter(cat => cat.id === selectedCategory)
    : categories;

  const filteredArticles = popularArticles.filter(article =>
    article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white">
          <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 py-6 sm:py-16">
            <div className="text-center">
              <h1 className="text-xl sm:text-4xl lg:text-5xl font-bold mb-2 sm:mb-4">
                How can we help you?
              </h1>
              <p className="text-xs sm:text-xl text-purple-100 mb-4 sm:mb-8 max-w-2xl mx-auto px-1">
                Find answers, get support, and make the most of your Creator Marketplace experience
              </p>
              
              {/* Search Bar */}
              <div className="max-w-2xl mx-auto relative px-1">
                <div className="relative">
                  <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 h-3 w-3 sm:h-5 sm:w-5" />
                  <input
                    type="text"
                    placeholder="Search for help articles..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-8 sm:pl-12 pr-2 sm:pr-4 py-1.5 sm:py-4 text-xs sm:text-base text-gray-900 rounded-md sm:rounded-xl border-0 shadow-lg focus:ring-2 focus:ring-purple-300 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 py-4 sm:py-12">
          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 sm:gap-6 mb-6 sm:mb-12">
            <Link
              href="/contact-us"
              className="bg-white rounded-md sm:rounded-xl p-3 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
            >
              <div className="flex items-center mb-2 sm:mb-4">
                <div className="p-1.5 sm:p-3 bg-blue-100 rounded-md sm:rounded-lg mr-2 sm:mr-4">
                  <MessageCircle className="h-4 w-4 sm:h-6 sm:w-6 text-blue-600" />
                </div>
                <h3 className="text-sm sm:text-lg font-semibold text-gray-900">Live Chat</h3>
              </div>
              <p className="text-xs sm:text-base text-gray-600 mb-2 sm:mb-4">Get instant help from our support team</p>
              <div className="flex items-center text-blue-600 font-medium text-xs sm:text-base">
                <span>Start chatting</span>
                <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4 ml-1 sm:ml-2" />
              </div>
            </Link>

            <Link
              href="mailto:support@creatormarketplace.com"
              className="bg-white rounded-md sm:rounded-xl p-3 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
            >
              <div className="flex items-center mb-2 sm:mb-4">
                <div className="p-1.5 sm:p-3 bg-green-100 rounded-md sm:rounded-lg mr-2 sm:mr-4">
                  <Mail className="h-4 w-4 sm:h-6 sm:w-6 text-green-600" />
                </div>
                <h3 className="text-sm sm:text-lg font-semibold text-gray-900">Email Support</h3>
              </div>
              <p className="text-xs sm:text-base text-gray-600 mb-2 sm:mb-4">Send us a detailed message</p>
              <div className="flex items-center text-green-600 font-medium text-xs sm:text-base">
                <span>Send email</span>
                <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4 ml-1 sm:ml-2" />
              </div>
            </Link>

            <Link
              href="/contact-us"
              className="bg-white rounded-md sm:rounded-xl p-3 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
            >
              <div className="flex items-center mb-2 sm:mb-4">
                <div className="p-1.5 sm:p-3 bg-purple-100 rounded-md sm:rounded-lg mr-2 sm:mr-4">
                  <Phone className="h-4 w-4 sm:h-6 sm:w-6 text-purple-600" />
                </div>
                <h3 className="text-sm sm:text-lg font-semibold text-gray-900">Phone Support</h3>
              </div>
              <p className="text-xs sm:text-base text-gray-600 mb-2 sm:mb-4">Call us for urgent issues</p>
              <div className="flex items-center text-purple-600 font-medium text-xs sm:text-base">
                <span>Call now</span>
                <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4 ml-1 sm:ml-2" />
              </div>
            </Link>
          </div>

          {/* Popular Articles */}
          {searchQuery && (
            <div className="mb-6 sm:mb-12">
              <h2 className="text-lg sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-6">Search Results</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6">
                {filteredArticles.map((article, index) => (
                  <Link
                    key={index}
                    href={article.href}
                    className="bg-white rounded-md sm:rounded-xl p-3 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
                  >
                    <div className="flex items-start justify-between mb-2 sm:mb-3">
                      <h3 className="text-sm sm:text-lg font-semibold text-gray-900 hover:text-purple-600 transition-colors">
                        {article.title}
                      </h3>
                      <ExternalLink className="h-3 w-3 sm:h-4 sm:w-4 text-gray-400" />
                    </div>
                    <p className="text-xs sm:text-base text-gray-600 mb-2 sm:mb-4">{article.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs sm:text-sm text-purple-600 font-medium">{article.category}</span>
                      <div className="flex items-center text-xs sm:text-sm text-gray-500">
                        <Clock className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                        {article.readTime}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Popular Articles */}
          {!searchQuery && (
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <TrendingUp className="h-6 w-6 text-purple-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Popular Articles</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {popularArticles.map((article, index) => (
                  <Link
                    key={index}
                    href={article.href}
                    className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-lg font-semibold text-gray-900 hover:text-purple-600 transition-colors">
                        {article.title}
                      </h3>
                      <Star className="h-4 w-4 text-yellow-500" />
                    </div>
                    <p className="text-gray-600 mb-4">{article.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-purple-600 font-medium">{article.category}</span>
                      <div className="flex items-center text-sm text-gray-500">
                        <Clock className="h-4 w-4 mr-1" />
                        {article.readTime}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Categories */}
          <div className="mb-12">
            <div className="flex items-center mb-6">
              <BookOpen className="h-6 w-6 text-blue-600 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900">Browse by Category</h2>
            </div>
            
            {/* Category Filter */}
            <div className="flex gap-1 sm:gap-2 mb-4 sm:mb-6 overflow-x-auto pb-2">
              <button
                onClick={() => setSelectedCategory(null)}
                className={`px-2 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap flex-shrink-0 ${
                  selectedCategory === null
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All Categories
              </button>
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-2 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap flex-shrink-0 ${
                    selectedCategory === category.id
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCategories.map((category) => (
                <div
                  key={category.id}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
                >
                  <div className="flex items-center mb-4">
                    <div className={`p-3 rounded-lg ${category.color} text-white mr-4`}>
                      <category.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{category.name}</h3>
                      <p className="text-sm text-gray-600">{category.articles.length} articles</p>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">{category.description}</p>
                  
                  <div className="space-y-2">
                    {category.articles.slice(0, 3).map((article, index) => (
                      <Link
                        key={index}
                        href={article.href}
                        className="flex items-center text-sm text-purple-600 hover:text-purple-700 transition-colors"
                      >
                        <ChevronRight className="h-4 w-4 mr-2" />
                        {article.title}
                      </Link>
                    ))}
                    {category.articles.length > 3 && (
                      <Link
                        href={`/help-center/${category.id}`}
                        className="flex items-center text-sm text-gray-500 hover:text-gray-700 transition-colors"
                      >
                        View all {category.articles.length} articles
                        <ArrowRight className="h-4 w-4 ml-1" />
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mb-12">
            <div className="flex items-center mb-6">
              <HelpCircle className="h-6 w-6 text-green-600 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900">Frequently Asked Questions</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {faqData.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-lg border border-gray-100"
                >
                  <div className="flex items-start mb-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <h3 className="text-lg font-semibold text-gray-900">{faq.question}</h3>
                  </div>
                  <p className="text-gray-600 mb-3">{faq.answer}</p>
                  <span className="text-sm text-purple-600 font-medium">{faq.category}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Contact CTA */}
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white text-center">
            <h2 className="text-2xl font-bold mb-4">Still need help?</h2>
            <p className="text-purple-100 mb-6 max-w-2xl mx-auto">
              Our support team is here to help you succeed. Get in touch and we'll get back to you as soon as possible.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact-us"
                className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Contact Support
              </Link>
              <Link
                href="/contact-us"
                className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition-colors"
              >
                Schedule a Call
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
