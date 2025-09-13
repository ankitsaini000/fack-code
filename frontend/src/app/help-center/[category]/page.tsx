"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { 
  ArrowLeft, 
  Search, 
  Clock, 
  BookOpen, 
  Users, 
  Shield, 
  CreditCard, 
  Globe, 
  Settings,
  ChevronRight,
  Star,
  TrendingUp,
  CheckCircle
} from "lucide-react";

const categoryData = {
  "getting-started": {
    name: "Getting Started",
    description: "Learn the basics and set up your account",
    icon: BookOpen,
    color: "bg-blue-500",
    articles: [
      {
        title: "How to create an account",
        description: "Step-by-step guide to creating your Creator Marketplace account",
        content: "Creating an account is simple and free. Click the 'Sign Up' button, enter your email address, create a secure password, and verify your email. You'll then be able to access all platform features.",
        readTime: "2 min read",
        difficulty: "Beginner",
        href: undefined
      },
      {
        title: "Setting up your profile",
        description: "Complete guide to creating an attractive and professional profile",
        content: "Your profile is your first impression. Upload a professional photo, write a compelling bio, add your social media links, and showcase your best work. A complete profile increases your chances of being selected for campaigns.",
        readTime: "5 min read",
        difficulty: "Beginner",
        href: undefined
      },
      {
        title: "Understanding the platform",
        description: "Learn how Creator Marketplace works and what you can do",
        content: "Creator Marketplace connects brands with content creators. You can browse campaigns, apply for opportunities, create your own campaigns, and build lasting partnerships with brands.",
        readTime: "3 min read",
        difficulty: "Beginner",
        href: undefined
      },
      {
        title: "First steps as a creator",
        description: "Essential actions to take when you're new to the platform",
        content: "Start by completing your profile, exploring available campaigns, and understanding the application process. Consider creating a portfolio to showcase your work and increase your chances of success.",
        readTime: "4 min read",
        difficulty: "Beginner",
        href: undefined
      }
    ]
  },
  "account-security": {
    name: "Account & Security",
    description: "Manage your account settings and security",
    icon: Shield,
    color: "bg-green-500",
    articles: [
      {
        title: "Password and security",
        description: "How to create and maintain a secure password",
        content: "Use a strong, unique password with at least 8 characters, including uppercase, lowercase, numbers, and symbols. Never share your password and consider using a password manager.",
        readTime: "3 min read",
        difficulty: "Beginner",
        href: "/help-center/articles/password-security"
      },
      {
        title: "Two-factor authentication",
        description: "Set up 2FA for enhanced account security",
        content: "Two-factor authentication adds an extra layer of security to your account. You'll need to enter a code from your phone in addition to your password when logging in.",
        readTime: "4 min read",
        difficulty: "Intermediate",
        href: "/help-center/articles/two-factor-authentication"
      },
      {
        title: "Account verification",
        description: "Complete guide to verifying your account",
        content: "Account verification helps build trust with brands and unlocks additional features. You'll need to provide identification documents and verify your social media accounts.",
        readTime: "5 min read",
        difficulty: "Intermediate",
        href: "/help-center/articles/account-verification"
      },
      {
        title: "Privacy settings",
        description: "Control who can see your information and content",
        content: "Adjust your privacy settings to control what information is visible to other users. You can make your profile public or private, and control who can contact you.",
        readTime: "3 min read",
        difficulty: "Beginner",
        href: "/help-center/articles/privacy-settings"
      }
    ]
  },
  "payments-billing": {
    name: "Payments & Billing",
    description: "Everything about payments and billing",
    icon: CreditCard,
    color: "bg-purple-500",
    articles: [
      {
        title: "Payment methods",
        description: "How to add and manage your payment options",
        content: "You can add multiple payment methods including credit cards, PayPal, and bank accounts. All payments are processed securely and you can switch between methods anytime.",
        readTime: "4 min read",
        difficulty: "Beginner",
        href: undefined
      },
      {
        title: "Billing and invoices",
        description: "Understanding your billing statements and invoices",
        content: "View all your transactions, download invoices, and track your earnings in the billing section. You'll receive email notifications for all payment activities.",
        readTime: "3 min read",
        difficulty: "Beginner",
        href: undefined
      },
      {
        title: "Refunds and cancellations",
        description: "How to request refunds and cancel subscriptions",
        content: "You can request refunds for eligible transactions within 30 days. For subscription cancellations, you'll retain access until the end of your billing period.",
        readTime: "4 min read",
        difficulty: "Intermediate",
        href: undefined
      },
      {
        title: "Pricing and plans",
        description: "Overview of our pricing structure and available plans",
        content: "We offer flexible pricing plans to suit different needs. Basic features are free, while premium plans unlock advanced features and priority support.",
        readTime: "5 min read",
        difficulty: "Beginner",
        href: undefined
      }
    ]
  },
  "campaigns-collaboration": {
    name: "Campaigns & Collaboration",
    description: "How to work with brands and campaigns",
    icon: Globe,
    color: "bg-orange-500",
    articles: [
      {
        title: "Creating campaigns",
        description: "Step-by-step guide to launching your first campaign",
        content: "Creating a campaign is easy. Define your goals, set your budget, choose your target audience, and launch. Our platform will help you find the right creators for your campaign.",
        readTime: "6 min read",
        difficulty: "Intermediate",
        href: undefined
      },
      {
        title: "Finding collaborators",
        description: "Tips and strategies for connecting with the perfect partners",
        content: "Use our search filters to find creators that match your brand values and audience. Review their portfolios, engagement rates, and previous work before reaching out.",
        readTime: "5 min read",
        difficulty: "Intermediate",
        href: undefined
      },
      {
        title: "Campaign management",
        description: "How to manage and track your campaigns effectively",
        content: "Track your campaign performance in real-time, communicate with creators, approve content, and monitor results. Our dashboard provides all the tools you need.",
        readTime: "4 min read",
        difficulty: "Intermediate",
        href: undefined
      },
      {
        title: "Best practices",
        description: "Industry best practices for successful campaigns",
        content: "Set clear expectations, provide detailed briefs, maintain open communication, and give creators creative freedom. These practices lead to better results and stronger relationships.",
        readTime: "7 min read",
        difficulty: "Advanced",
        href: undefined
      }
    ]
  },
  "technical-support": {
    name: "Technical Support",
    description: "Technical issues and troubleshooting",
    icon: Settings,
    color: "bg-red-500",
    articles: [
      {
        title: "Common issues",
        description: "Solutions to the most frequently encountered problems",
        content: "Most issues can be resolved by clearing your browser cache, updating your browser, or checking your internet connection. If problems persist, contact our support team.",
        readTime: "3 min read",
        difficulty: "Beginner",
        href: undefined
      },
      {
        title: "Browser compatibility",
        description: "Supported browsers and troubleshooting tips",
        content: "We support all modern browsers including Chrome, Firefox, Safari, and Edge. Make sure you're using the latest version for the best experience.",
        readTime: "2 min read",
        difficulty: "Beginner",
        href: undefined
      },
      {
        title: "Mobile app support",
        description: "Using Creator Marketplace on mobile devices",
        content: "Our mobile app is available for iOS and Android. Download it from the App Store or Google Play for the best mobile experience.",
        readTime: "3 min read",
        difficulty: "Beginner",
        href: undefined
      },
      {
        title: "Performance optimization",
        description: "Tips to improve your platform experience",
        content: "Close unnecessary browser tabs, clear your cache regularly, and ensure you have a stable internet connection for the best performance.",
        readTime: "4 min read",
        difficulty: "Intermediate",
        href: undefined
      }
    ]
  }
};

export default function HelpCenterCategory() {
  const params = useParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedArticle, setSelectedArticle] = useState<number | null>(null);
  
  const categoryId = params?.category ? (Array.isArray(params.category) ? params.category[0] : params.category) : null;
  const category = categoryId ? categoryData[categoryId as keyof typeof categoryData] : null;

  if (!category) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Category not found</h1>
            <Link href="/help-center" className="text-purple-600 hover:text-purple-700">
              ← Back to Help Center
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const filteredArticles = category.articles.filter(article =>
    article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleArticleClick = (index: number) => {
    setSelectedArticle(selectedArticle === index ? null : index);
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 py-3 sm:py-6">
            <div className="flex items-center mb-2 sm:mb-4">
              <Link
                href="/help-center"
                className="flex items-center text-purple-600 hover:text-purple-700 transition-colors text-xs sm:text-base"
              >
                <ArrowLeft className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                Back to Help Center
              </Link>
            </div>
            
            <div className="flex items-center mb-3 sm:mb-6">
              <div className={`p-1.5 sm:p-3 rounded-md sm:rounded-lg ${category.color} text-white mr-2 sm:mr-4`}>
                <category.icon className="h-5 w-5 sm:h-8 sm:w-8" />
              </div>
              <div>
                <h1 className="text-lg sm:text-3xl font-bold text-gray-900">{category.name}</h1>
                <p className="text-xs sm:text-base text-gray-600">{category.description}</p>
              </div>
            </div>

            {/* Search */}
            <div className="max-w-md">
              <div className="relative">
                <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 h-3 w-3 sm:h-5 sm:w-5" />
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-7 sm:pl-10 pr-2 sm:pr-4 py-1.5 sm:py-2 text-xs sm:text-base border border-gray-300 rounded-md sm:rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 py-4 sm:py-8">
          {/* Articles Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-8">
            {filteredArticles.map((article, index) => (
              <div
                key={index}
                className="bg-white rounded-md sm:rounded-xl p-3 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className="flex items-start justify-between mb-2 sm:mb-4">
                  <h2 className="text-sm sm:text-xl font-semibold text-gray-900 hover:text-purple-600 transition-colors cursor-pointer">
                      {article.title}
                  </h2>
                  <div className="flex items-center space-x-2">
                    <span className={`px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-full text-xs font-medium ${
                      article.difficulty === 'Beginner' ? 'bg-green-100 text-green-800' :
                      article.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {article.difficulty}
                    </span>
                  </div>
                </div>
                
                <p className="text-xs sm:text-base text-gray-600 mb-2 sm:mb-4">{article.description}</p>
                
                <div className="flex items-center justify-between mb-2 sm:mb-4">
                  <div className="flex items-center text-xs sm:text-sm text-gray-500">
                    <Clock className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                    {article.readTime}
                  </div>
                  <div className="flex items-center text-xs sm:text-sm text-purple-600">
                    <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                    Popular
                  </div>
                </div>

                {/* Article Content - Show/Hide based on selection */}
                {selectedArticle === index ? (
                  <div className="mb-2 sm:mb-4">
                    <div className="bg-gray-50 rounded-md sm:rounded-lg p-2 sm:p-4 mb-3 sm:mb-4">
                      <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2 sm:mb-3">Full Article Content</h3>
                      <div className="prose prose-sm sm:prose-base max-w-none">
                        <p className="text-gray-700 text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4">{article.content}</p>
                        
                        {/* Additional detailed content based on article */}
                        {article.title === "How to create an account" && (
                          <div className="space-y-3 sm:space-y-4">
                            <div className="bg-blue-50 border-l-4 border-blue-400 p-2 sm:p-3 rounded-r-lg">
                              <h4 className="text-xs sm:text-sm font-semibold text-blue-800 mb-1">Step 1: Click Sign Up</h4>
                              <p className="text-xs sm:text-sm text-blue-700">Navigate to the homepage and click the "Sign Up" button in the top right corner.</p>
                            </div>
                            <div className="bg-green-50 border-l-4 border-green-400 p-2 sm:p-3 rounded-r-lg">
                              <h4 className="text-xs sm:text-sm font-semibold text-green-800 mb-1">Step 2: Enter Your Details</h4>
                              <p className="text-xs sm:text-sm text-green-700">Fill in your email address, create a strong password, and provide your basic information.</p>
                            </div>
                            <div className="bg-purple-50 border-l-4 border-purple-400 p-2 sm:p-3 rounded-r-lg">
                              <h4 className="text-xs sm:text-sm font-semibold text-purple-800 mb-1">Step 3: Verify Your Email</h4>
                              <p className="text-xs sm:text-sm text-purple-700">Check your email inbox and click the verification link to activate your account.</p>
                            </div>
                          </div>
                        )}

                        {article.title === "Setting up your profile" && (
                          <div className="space-y-3 sm:space-y-4">
                            <div className="bg-blue-50 border-l-4 border-blue-400 p-2 sm:p-3 rounded-r-lg">
                              <h4 className="text-xs sm:text-sm font-semibold text-blue-800 mb-1">Profile Photo</h4>
                              <p className="text-xs sm:text-sm text-blue-700">Upload a professional, high-quality photo that clearly shows your face. Avoid group photos or heavily filtered images.</p>
                            </div>
                            <div className="bg-green-50 border-l-4 border-green-400 p-2 sm:p-3 rounded-r-lg">
                              <h4 className="text-xs sm:text-sm font-semibold text-green-800 mb-1">Bio Section</h4>
                              <p className="text-xs sm:text-sm text-green-700">Write a compelling bio that describes who you are, what you do, and what makes you unique. Keep it concise but informative.</p>
                            </div>
                            <div className="bg-purple-50 border-l-4 border-purple-400 p-2 sm:p-3 rounded-r-lg">
                              <h4 className="text-xs sm:text-sm font-semibold text-purple-800 mb-1">Social Media Links</h4>
                              <p className="text-xs sm:text-sm text-purple-700">Add links to your social media profiles to showcase your online presence and help brands understand your audience.</p>
                            </div>
                          </div>
                        )}

                        {article.title === "Understanding the platform" && (
                          <div className="space-y-3 sm:space-y-4">
                            <div className="bg-blue-50 border-l-4 border-blue-400 p-2 sm:p-3 rounded-r-lg">
                              <h4 className="text-xs sm:text-sm font-semibold text-blue-800 mb-1">For Creators</h4>
                              <p className="text-xs sm:text-sm text-blue-700">Browse available campaigns, apply for opportunities, and showcase your work to attract brand partnerships.</p>
                            </div>
                            <div className="bg-green-50 border-l-4 border-green-400 p-2 sm:p-3 rounded-r-lg">
                              <h4 className="text-xs sm:text-sm font-semibold text-green-800 mb-1">For Brands</h4>
                              <p className="text-xs sm:text-sm text-green-700">Create campaigns, find the right creators, and manage collaborations to grow your brand reach and engagement.</p>
                            </div>
                            <div className="bg-purple-50 border-l-4 border-purple-400 p-2 sm:p-3 rounded-r-lg">
                              <h4 className="text-xs sm:text-sm font-semibold text-purple-800 mb-1">Key Features</h4>
                              <p className="text-xs sm:text-sm text-purple-700">Advanced search filters, secure payment processing, campaign management tools, and detailed analytics.</p>
                            </div>
                          </div>
                        )}

                        {article.title === "First steps as a creator" && (
                          <div className="space-y-3 sm:space-y-4">
                            <div className="bg-blue-50 border-l-4 border-blue-400 p-2 sm:p-3 rounded-r-lg">
                              <h4 className="text-xs sm:text-sm font-semibold text-blue-800 mb-1">Complete Your Profile</h4>
                              <p className="text-xs sm:text-sm text-blue-700">Fill out all sections of your profile with accurate information and high-quality content to make a great first impression.</p>
                            </div>
                            <div className="bg-green-50 border-l-4 border-green-400 p-2 sm:p-3 rounded-r-lg">
                              <h4 className="text-xs sm:text-sm font-semibold text-green-800 mb-1">Build Your Portfolio</h4>
                              <p className="text-xs sm:text-sm text-green-700">Upload your best work samples to showcase your skills and style to potential brand partners.</p>
                            </div>
                            <div className="bg-purple-50 border-l-4 border-purple-400 p-2 sm:p-3 rounded-r-lg">
                              <h4 className="text-xs sm:text-sm font-semibold text-purple-800 mb-1">Start Applying</h4>
                              <p className="text-xs sm:text-sm text-purple-700">Begin applying for campaigns that match your niche and audience. Quality applications lead to better opportunities.</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-gray-50 rounded-md sm:rounded-lg p-2 sm:p-4 mb-2 sm:mb-4">
                    <p className="text-gray-700 text-xs sm:text-sm leading-relaxed">{article.content}</p>
                  </div>
                )}

                {article.href ? (
                  <Link
                    href={article.href}
                    className="w-full bg-purple-600 text-white py-1.5 sm:py-2 px-2 sm:px-4 rounded-md sm:rounded-lg hover:bg-purple-700 transition-colors font-medium text-xs sm:text-base text-center block"
                  >
                    Read Full Article
                  </Link>
                ) : (
                  <button 
                    onClick={() => handleArticleClick(index)}
                    className="w-full bg-purple-600 text-white py-1.5 sm:py-2 px-2 sm:px-4 rounded-md sm:rounded-lg hover:bg-purple-700 transition-colors font-medium text-xs sm:text-base"
                  >
                    {selectedArticle === index ? 'Hide Full Article' : 'Read Full Article'}
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Related Categories */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Categories</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(categoryData)
                .filter(([key]) => key !== categoryId)
                .slice(0, 3)
                .map(([key, cat]) => (
                  <Link
                    key={key}
                    href={`/help-center/${key}`}
                    className="bg-white rounded-lg p-4 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100"
                  >
                    <div className="flex items-center mb-2">
                      <div className={`p-2 rounded-lg ${cat.color} text-white mr-3`}>
                        <cat.icon className="h-5 w-5" />
              </div>
                      <h3 className="font-semibold text-gray-900">{cat.name}</h3>
              </div>
                    <p className="text-sm text-gray-600">{cat.description}</p>
                    </Link>
                  ))}
                </div>
          </div>

          {/* Contact Support */}
          <div className="mt-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white text-center">
            <h2 className="text-2xl font-bold mb-4">Need more help?</h2>
            <p className="text-purple-100 mb-6 max-w-2xl mx-auto">
              Can't find what you're looking for? Our support team is here to help you with any questions or issues.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact-us"
                className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Contact Support
              </Link>
              <Link
                href="/help-center"
                className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition-colors"
              >
                Browse All Articles
              </Link>
            </div>
            </div>
        </div>
      </div>
      <Footer />
    </>
  );
} 
