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
  Search,
  Filter,
  Star,
  Users,
  TrendingUp,
  Target,
  Heart,
  MessageCircle,
  Eye
} from "lucide-react";

export default function FindingCollaboratorsArticle() {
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
                  6 min read
                </div>
                <div className="flex items-center text-xs sm:text-sm text-purple-600">
                  <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                  Popular
                </div>
              </div>
              
              <h1 className="text-lg sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2 sm:mb-4">
                Finding the Right Collaborators
              </h1>
              <p className="text-xs sm:text-lg text-gray-600 leading-relaxed">
                Tips and strategies for connecting with the perfect partners for your campaigns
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
                <span>Updated 1 week ago</span>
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
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">The Art of Finding Perfect Collaborators</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Finding the right collaborators is crucial for campaign success. The right partnership can amplify your message, reach new audiences, and create authentic content that resonates with your target market. This guide will help you identify and connect with creators who align with your brand values and campaign goals.
                </p>
                <div className="bg-blue-50 border-l-4 border-blue-400 p-3 sm:p-4 rounded-r-lg">
                  <div className="flex items-start">
                    <Target className="h-5 w-5 text-blue-600 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-semibold text-blue-800 mb-1">Why Collaboration Matters</h3>
                      <p className="text-xs sm:text-sm text-blue-700">
                        Strategic collaborations can increase your reach by 300% and improve engagement rates by 150%. The key is finding creators whose audience overlaps with your target market.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Define Your Ideal Collaborator */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Define Your Ideal Collaborator</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Before you start searching, clearly define what you're looking for in a collaborator. This will help you filter through options more effectively.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6">
                  <div className="bg-green-50 border border-green-200 p-3 sm:p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <Users className="h-5 w-5 text-green-600 mr-2" />
                      <h3 className="text-sm sm:text-base font-semibold text-green-800">Audience Demographics</h3>
                    </div>
                    <ul className="text-xs sm:text-sm text-green-700 space-y-1">
                      <li>• Age range and gender</li>
                      <li>• Geographic location</li>
                      <li>• Interests and hobbies</li>
                      <li>• Income level</li>
                      <li>• Lifestyle preferences</li>
                    </ul>
                  </div>

                  <div className="bg-purple-50 border border-purple-200 p-3 sm:p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <Star className="h-5 w-5 text-purple-600 mr-2" />
                      <h3 className="text-sm sm:text-base font-semibold text-purple-800">Content Quality</h3>
                    </div>
                    <ul className="text-xs sm:text-sm text-purple-700 space-y-1">
                      <li>• Visual style and aesthetics</li>
                      <li>• Content consistency</li>
                      <li>• Engagement quality</li>
                      <li>• Brand alignment</li>
                      <li>• Professional approach</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Search Strategies */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Effective Search Strategies</h2>
                
                {/* Strategy 1 */}
                <div className="mb-4 sm:mb-6">
                  <h3 className="text-sm sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3 flex items-center">
                    <span className="bg-purple-600 text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-xs sm:text-sm font-bold mr-2 sm:mr-3">1</span>
                    Use Advanced Search Filters
                  </h3>
                  <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-3">
                    Leverage our platform's advanced search filters to narrow down your options based on specific criteria.
                  </p>
                  <div className="bg-gray-50 p-3 sm:p-4 rounded-lg">
                    <h4 className="text-xs sm:text-sm font-medium text-gray-800 mb-2">Key Filters to Use:</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <ul className="text-xs sm:text-sm text-gray-600 space-y-1">
                        <li>• Follower count range</li>
                        <li>• Engagement rate</li>
                        <li>• Content categories</li>
                        <li>• Location</li>
                      </ul>
                      <ul className="text-xs sm:text-sm text-gray-600 space-y-1">
                        <li>• Language</li>
                        <li>• Platform presence</li>
                        <li>• Verification status</li>
                        <li>• Previous collaborations</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Strategy 2 */}
                <div className="mb-4 sm:mb-6">
                  <h3 className="text-sm sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3 flex items-center">
                    <span className="bg-purple-600 text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-xs sm:text-sm font-bold mr-2 sm:mr-3">2</span>
                    Analyze Competitor Collaborations
                  </h3>
                  <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-3">
                    Look at who your competitors are working with to identify potential collaborators in your niche.
                  </p>
                  <div className="bg-yellow-50 border border-yellow-200 p-3 sm:p-4 rounded-lg">
                    <div className="flex items-start">
                      <Eye className="h-4 w-4 text-yellow-600 mr-2 mt-0.5" />
                      <div>
                        <h4 className="text-xs sm:text-sm font-medium text-yellow-800 mb-1">Research Process:</h4>
                        <ul className="text-xs sm:text-sm text-yellow-700 space-y-1">
                          <li>• Identify top competitors in your space</li>
                          <li>• Review their recent collaborations</li>
                          <li>• Analyze engagement rates and results</li>
                          <li>• Note creators who align with your brand</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Strategy 3 */}
                <div className="mb-4 sm:mb-6">
                  <h3 className="text-sm sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3 flex items-center">
                    <span className="bg-purple-600 text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-xs sm:text-sm font-bold mr-2 sm:mr-3">3</span>
                    Leverage Hashtag Research
                  </h3>
                  <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-3">
                    Use relevant hashtags to discover creators who are already talking about topics related to your brand.
                  </p>
                  <div className="bg-blue-50 border border-blue-200 p-3 sm:p-4 rounded-lg">
                    <h4 className="text-xs sm:text-sm font-medium text-blue-800 mb-2">Hashtag Strategy:</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <div>
                        <h5 className="text-xs font-medium text-blue-700 mb-1">Industry Hashtags:</h5>
                        <p className="text-xs text-blue-600">#fashion, #beauty, #tech</p>
                      </div>
                      <div>
                        <h5 className="text-xs font-medium text-blue-700 mb-1">Niche Hashtags:</h5>
                        <p className="text-xs text-blue-600">#sustainablefashion, #skincare</p>
                      </div>
                      <div>
                        <h5 className="text-xs font-medium text-blue-700 mb-1">Brand Hashtags:</h5>
                        <p className="text-xs text-blue-600">#yourbrand, #brandname</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Evaluation Criteria */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">How to Evaluate Potential Collaborators</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Once you've found potential collaborators, use these criteria to evaluate their suitability for your campaign:
                </p>
                
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-start p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-1">Engagement Rate Analysis</h3>
                      <p className="text-xs sm:text-sm text-gray-600">Look for creators with engagement rates above 3-5%. High engagement indicates an active, interested audience.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-1">Content Quality Assessment</h3>
                      <p className="text-xs sm:text-sm text-gray-600">Review their recent posts for visual quality, storytelling ability, and brand alignment potential.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-1">Audience Authenticity</h3>
                      <p className="text-xs sm:text-sm text-gray-600">Check for genuine comments and interactions. Avoid creators with fake followers or engagement.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-1">Brand Safety</h3>
                      <p className="text-xs sm:text-sm text-gray-600">Ensure their content aligns with your brand values and won't create any negative associations.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Outreach Best Practices */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Outreach Best Practices</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Once you've identified potential collaborators, follow these best practices for reaching out:
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div className="bg-green-50 border border-green-200 p-3 sm:p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <MessageCircle className="h-5 w-5 text-green-600 mr-2" />
                      <h3 className="text-sm sm:text-base font-semibold text-green-800">Personalized Messages</h3>
                    </div>
                    <ul className="text-xs sm:text-sm text-green-700 space-y-1">
                      <li>• Reference their specific content</li>
                      <li>• Mention why you chose them</li>
                      <li>• Be clear about your goals</li>
                      <li>• Keep it concise and professional</li>
                    </ul>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 p-3 sm:p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <Heart className="h-5 w-5 text-blue-600 mr-2" />
                      <h3 className="text-sm sm:text-base font-semibold text-blue-800">Build Relationships</h3>
                    </div>
                    <ul className="text-xs sm:text-sm text-blue-700 space-y-1">
                      <li>• Engage with their content first</li>
                      <li>• Comment meaningfully on posts</li>
                      <li>• Share their content when relevant</li>
                      <li>• Follow them on social media</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Red Flags to Avoid */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Red Flags to Avoid</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Watch out for these warning signs when evaluating potential collaborators:
                </p>
                
                <div className="bg-red-50 border border-red-200 p-3 sm:p-4 rounded-lg">
                  <h3 className="text-sm sm:text-base font-semibold text-red-800 mb-2">Warning Signs:</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <ul className="text-xs sm:text-sm text-red-700 space-y-1">
                      <li>• Sudden follower spikes</li>
                      <li>• Generic or bot-like comments</li>
                      <li>• Inconsistent posting patterns</li>
                      <li>• Low engagement despite high followers</li>
                    </ul>
                    <ul className="text-xs sm:text-sm text-red-700 space-y-1">
                      <li>• Inappropriate or controversial content</li>
                      <li>• Poor response to messages</li>
                      <li>• Unrealistic pricing demands</li>
                      <li>• Negative reviews from other brands</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Conclusion */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Building Long-term Partnerships</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  The best collaborations often lead to long-term partnerships. Focus on building genuine relationships with creators who share your values and can grow with your brand over time.
                </p>
                <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 p-3 sm:p-4 rounded-lg">
                  <h3 className="text-sm sm:text-base font-semibold text-purple-800 mb-2">Ready to Find Your Perfect Collaborators?</h3>
                  <p className="text-xs sm:text-sm text-purple-700 mb-3">
                    Use our advanced search tools and start building meaningful partnerships that drive real results for your brand.
                  </p>
                  <Link
                    href="/find-creators"
                    className="inline-flex items-center bg-purple-600 text-white px-3 py-2 sm:px-4 sm:py-2 rounded-lg hover:bg-purple-700 transition-colors text-xs sm:text-sm font-medium"
                  >
                    Start Your Search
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
                href="/help-center/articles/first-campaign"
                className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <h3 className="text-sm sm:text-lg font-semibold text-gray-900 hover:text-purple-600 transition-colors mb-2">
                  How to Create Your First Campaign
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mb-3">
                  Step-by-step guide to launching your first successful campaign on Creator Marketplace.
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
                  Learn how to manage and track your campaigns effectively for maximum results.
                </p>
                <div className="flex items-center text-xs sm:text-sm text-purple-600">
                  <span>Campaigns & Collaboration</span>
                  <ArrowLeft className="h-3 w-3 sm:h-4 sm:w-4 ml-2 rotate-180" />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
