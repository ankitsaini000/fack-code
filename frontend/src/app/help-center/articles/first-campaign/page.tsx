"use client";

import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { 
  ArrowLeft, 
  Clock, 
  User, 
  Calendar,
  CheckCircle,
  Star,
  TrendingUp,
  BookOpen,
  Share2,
  Heart
} from "lucide-react";

export default function FirstCampaignArticle() {
  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-4xl mx-auto px-2 sm:px-6 lg:px-8 py-3 sm:py-6">
            <div className="flex items-center mb-2 sm:mb-4">
              <Link
                href="/help-center"
                className="flex items-center text-purple-600 hover:text-purple-700 transition-colors text-xs sm:text-base"
              >
                <ArrowLeft className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                Back to Help Center
              </Link>
            </div>
            
            <div className="mb-4 sm:mb-6">
              <div className="flex items-center gap-2 mb-2 sm:mb-3">
                <span className="px-2 py-1 bg-orange-100 text-orange-800 text-xs sm:text-sm font-medium rounded-full">
                  Campaigns & Collaboration
                </span>
                <div className="flex items-center text-xs sm:text-sm text-gray-500">
                  <Clock className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                  5 min read
                </div>
                <div className="flex items-center text-xs sm:text-sm text-purple-600">
                  <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                  Popular
                </div>
              </div>
              
              <h1 className="text-lg sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2 sm:mb-4">
                How to Create Your First Campaign
              </h1>
              <p className="text-xs sm:text-lg text-gray-600 leading-relaxed">
                A comprehensive step-by-step guide to launching your first successful campaign on Creator Marketplace
              </p>
            </div>

            {/* Article Meta */}
            <div className="flex items-center justify-between text-xs sm:text-sm text-gray-500">
              <div className="flex items-center">
                <User className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                <span>Creator Marketplace Team</span>
              </div>
              <div className="flex items-center">
                <Calendar className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                <span>Updated 2 days ago</span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-2 sm:px-6 lg:px-8 py-4 sm:py-8">
          {/* Article Content */}
          <div className="bg-white rounded-lg sm:rounded-xl shadow-lg p-4 sm:p-8 mb-6 sm:mb-8">
            <div className="prose prose-sm sm:prose-lg max-w-none">
              
              {/* Introduction */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Getting Started</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Creating your first campaign on Creator Marketplace is an exciting step towards connecting with talented creators and growing your brand. This guide will walk you through the entire process, from initial setup to campaign launch.
                </p>
                <div className="bg-blue-50 border-l-4 border-blue-400 p-3 sm:p-4 rounded-r-lg">
                  <p className="text-xs sm:text-sm text-blue-800">
                    <strong>Pro Tip:</strong> Take time to plan your campaign goals and budget before starting. A well-planned campaign leads to better results and stronger creator relationships.
                  </p>
                </div>
              </div>

              {/* Step 1 */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 flex items-center">
                  <span className="bg-purple-600 text-white rounded-full w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center text-xs sm:text-sm font-bold mr-3">1</span>
                  Define Your Campaign Goals
                </h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Before creating your campaign, clearly define what you want to achieve. This will help you choose the right creators and set appropriate expectations.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4">
                  <div className="bg-gray-50 p-3 sm:p-4 rounded-lg">
                    <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2">Common Goals:</h3>
                    <ul className="text-xs sm:text-sm text-gray-700 space-y-1">
                      <li className="flex items-center">
                        <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 text-green-500 mr-2" />
                        Increase brand awareness
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 text-green-500 mr-2" />
                        Drive product sales
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 text-green-500 mr-2" />
                        Generate user-generated content
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 text-green-500 mr-2" />
                        Launch new products
                      </li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-3 sm:p-4 rounded-lg">
                    <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2">Key Metrics:</h3>
                    <ul className="text-xs sm:text-sm text-gray-700 space-y-1">
                      <li className="flex items-center">
                        <Star className="h-3 w-3 sm:h-4 sm:w-4 text-yellow-500 mr-2" />
                        Engagement rate
                      </li>
                      <li className="flex items-center">
                        <Star className="h-3 w-3 sm:h-4 sm:w-4 text-yellow-500 mr-2" />
                        Reach and impressions
                      </li>
                      <li className="flex items-center">
                        <Star className="h-3 w-3 sm:h-4 sm:w-4 text-yellow-500 mr-2" />
                        Click-through rate
                      </li>
                      <li className="flex items-center">
                        <Star className="h-3 w-3 sm:h-4 sm:w-4 text-yellow-500 mr-2" />
                        Conversion rate
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 flex items-center">
                  <span className="bg-purple-600 text-white rounded-full w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center text-xs sm:text-sm font-bold mr-3">2</span>
                  Set Your Budget and Timeline
                </h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Determine how much you're willing to invest and when you need the campaign to be completed. This helps creators understand your expectations and availability.
                </p>
                <div className="bg-green-50 border border-green-200 p-3 sm:p-4 rounded-lg">
                  <h3 className="text-sm sm:text-base font-semibold text-green-800 mb-2">Budget Guidelines:</h3>
                  <ul className="text-xs sm:text-sm text-green-700 space-y-1">
                    <li>• Micro-influencers (1K-10K followers): $50-$500 per post</li>
                    <li>• Mid-tier influencers (10K-100K followers): $500-$5,000 per post</li>
                    <li>• Macro-influencers (100K+ followers): $5,000+ per post</li>
                    <li>• Consider additional costs for content usage rights and exclusivity</li>
                  </ul>
                </div>
              </div>

              {/* Step 3 */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 flex items-center">
                  <span className="bg-purple-600 text-white rounded-full w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center text-xs sm:text-sm font-bold mr-3">3</span>
                  Create Your Campaign Brief
                </h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  A detailed brief helps creators understand your brand, products, and expectations. The more information you provide, the better the results.
                </p>
                <div className="bg-yellow-50 border border-yellow-200 p-3 sm:p-4 rounded-lg">
                  <h3 className="text-sm sm:text-base font-semibold text-yellow-800 mb-2">Essential Brief Elements:</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <h4 className="text-xs sm:text-sm font-medium text-yellow-800 mb-1">Brand Information:</h4>
                      <ul className="text-xs sm:text-sm text-yellow-700 space-y-1">
                        <li>• Brand story and values</li>
                        <li>• Target audience</li>
                        <li>• Brand guidelines</li>
                        <li>• Previous campaign examples</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-medium text-yellow-800 mb-1">Content Requirements:</h4>
                      <ul className="text-xs sm:text-sm text-yellow-700 space-y-1">
                        <li>• Content format (posts, stories, videos)</li>
                        <li>• Key messages to include</li>
                        <li>• Hashtags and mentions</li>
                        <li>• Approval process</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 4 */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 flex items-center">
                  <span className="bg-purple-600 text-white rounded-full w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center text-xs sm:text-sm font-bold mr-3">4</span>
                  Find and Select Creators
                </h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Use our search filters to find creators that align with your brand values and target audience. Review their portfolios and engagement rates before making selections.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                  <div className="bg-purple-50 p-3 sm:p-4 rounded-lg text-center">
                    <BookOpen className="h-6 w-6 sm:h-8 sm:w-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-sm sm:text-base font-semibold text-purple-800 mb-1">Research</h3>
                    <p className="text-xs sm:text-sm text-purple-700">Review creator profiles, previous work, and audience demographics</p>
                  </div>
                  <div className="bg-blue-50 p-3 sm:p-4 rounded-lg text-center">
                    <Star className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-sm sm:text-base font-semibold text-blue-800 mb-1">Evaluate</h3>
                    <p className="text-xs sm:text-sm text-blue-700">Check engagement rates, content quality, and brand alignment</p>
                  </div>
                  <div className="bg-green-50 p-3 sm:p-4 rounded-lg text-center">
                    <CheckCircle className="h-6 w-6 sm:h-8 sm:w-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-sm sm:text-base font-semibold text-green-800 mb-1">Select</h3>
                    <p className="text-xs sm:text-sm text-green-700">Choose creators that best match your campaign goals and budget</p>
                  </div>
                </div>
              </div>

              {/* Step 5 */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 flex items-center">
                  <span className="bg-purple-600 text-white rounded-full w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center text-xs sm:text-sm font-bold mr-3">5</span>
                  Launch and Manage Your Campaign
                </h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Once you've selected your creators, launch your campaign and maintain clear communication throughout the process.
                </p>
                <div className="bg-gray-50 p-3 sm:p-4 rounded-lg">
                  <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-3">Campaign Management Checklist:</h3>
                  <div className="space-y-2">
                    <div className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-xs sm:text-sm text-gray-700">Send detailed briefs to selected creators</span>
                    </div>
                    <div className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-xs sm:text-sm text-gray-700">Set clear deadlines and deliverables</span>
                    </div>
                    <div className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-xs sm:text-sm text-gray-700">Establish communication channels</span>
                    </div>
                    <div className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-xs sm:text-sm text-gray-700">Review and approve content before posting</span>
                    </div>
                    <div className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-xs sm:text-sm text-gray-700">Monitor performance and engagement</span>
                    </div>
                    <div className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-xs sm:text-sm text-gray-700">Provide feedback and maintain relationships</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Conclusion */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Next Steps</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Congratulations! You've learned the fundamentals of creating your first campaign. Remember that successful campaigns require ongoing communication, flexibility, and a willingness to learn from each experience.
                </p>
                <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 p-3 sm:p-4 rounded-lg">
                  <h3 className="text-sm sm:text-base font-semibold text-purple-800 mb-2">Ready to Get Started?</h3>
                  <p className="text-xs sm:text-sm text-purple-700 mb-3">
                    Now that you understand the process, you're ready to create your first campaign. Start with a small budget and a few creators to test the waters.
                  </p>
                  <Link
                    href="/creator-dashboard"
                    className="inline-flex items-center bg-purple-600 text-white px-3 py-2 sm:px-4 sm:py-2 rounded-lg hover:bg-purple-700 transition-colors text-xs sm:text-sm font-medium"
                  >
                    Create Your First Campaign
                    <ArrowLeft className="h-3 w-3 sm:h-4 sm:w-4 ml-2 rotate-180" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Related Articles */}
          <div className="mb-6 sm:mb-8">
            <h2 className="text-lg sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">Related Articles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6">
              <Link
                href="/help-center/articles/finding-collaborators"
                className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <h3 className="text-sm sm:text-lg font-semibold text-gray-900 hover:text-purple-600 transition-colors mb-2">
                  Finding the Right Collaborators
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mb-3">
                  Learn how to identify and connect with creators who align with your brand values and campaign goals.
                </p>
                <div className="flex items-center text-xs sm:text-sm text-purple-600">
                  <span>Campaigns & Collaboration</span>
                  <ArrowLeft className="h-3 w-3 sm:h-4 sm:w-4 ml-2 rotate-180" />
                </div>
              </Link>

              <Link
                href="/help-center/articles/campaign-management"
                className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <h3 className="text-sm sm:text-lg font-semibold text-gray-900 hover:text-purple-600 transition-colors mb-2">
                  Campaign Management Best Practices
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mb-3">
                  Discover proven strategies for managing successful campaigns and building lasting creator relationships.
                </p>
                <div className="flex items-center text-xs sm:text-sm text-purple-600">
                  <span>Campaigns & Collaboration</span>
                  <ArrowLeft className="h-3 w-3 sm:h-4 sm:w-4 ml-2 rotate-180" />
                </div>
              </Link>
            </div>
          </div>

          {/* Article Actions */}
          <div className="bg-white rounded-lg sm:rounded-xl shadow-lg p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <button className="flex items-center gap-2 text-gray-600 hover:text-red-500 transition-colors">
                  <Heart className="h-4 w-4 sm:h-5 sm:w-5" />
                  <span className="text-xs sm:text-sm">Helpful</span>
                </button>
                <button className="flex items-center gap-2 text-gray-600 hover:text-blue-500 transition-colors">
                  <Share2 className="h-4 w-4 sm:h-5 sm:w-5" />
                  <span className="text-xs sm:text-sm">Share</span>
                </button>
              </div>
              <div className="text-xs sm:text-sm text-gray-500">
                Was this article helpful? Let us know how we can improve.
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
