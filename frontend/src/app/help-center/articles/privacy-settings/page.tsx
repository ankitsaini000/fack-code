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
  Shield,
  Eye,
  EyeOff,
  Users,
  Lock,
  Globe,
  Settings,
  TrendingUp
} from "lucide-react";

export default function PrivacySettingsArticle() {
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
                <span className="px-2 py-1 bg-green-100 text-green-800 text-xs sm:text-sm font-medium rounded-full">
                  Account & Security
                </span>
                <div className="flex items-center text-xs sm:text-sm text-gray-500">
                  <Clock className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                  3 min read
                </div>
                <div className="flex items-center text-xs sm:text-sm text-purple-600">
                  <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                  Popular
                </div>
              </div>
              
              <h1 className="text-lg sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2 sm:mb-4">
                Privacy Settings
              </h1>
              <p className="text-xs sm:text-lg text-gray-600 leading-relaxed">
                Control who can see your information and content with comprehensive privacy controls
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
                <span>Updated 4 days ago</span>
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
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Take Control of Your Privacy</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Your privacy matters. Creator Marketplace gives you complete control over who can see your information, contact you, and access your content. These settings help you maintain the right balance between visibility for opportunities and personal privacy.
                </p>
                <div className="bg-blue-50 border-l-4 border-blue-400 p-3 sm:p-4 rounded-r-lg">
                  <div className="flex items-start">
                    <Shield className="h-5 w-5 text-blue-600 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-semibold text-blue-800 mb-1">Your Privacy, Your Choice</h3>
                      <p className="text-xs sm:text-sm text-blue-700">
                        You can change your privacy settings at any time. All changes take effect immediately and apply to both new and existing content.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Profile Visibility */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Profile Visibility Settings</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Control how visible your profile is to other users and search engines:
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6">
                  <div className="bg-green-50 border border-green-200 p-3 sm:p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <Globe className="h-5 w-5 text-green-600 mr-2" />
                      <h3 className="text-sm sm:text-base font-semibold text-green-800">Public Profile</h3>
                    </div>
                    <ul className="text-xs sm:text-sm text-green-700 space-y-1">
                      <li>• Visible to everyone</li>
                      <li>• Appears in search results</li>
                      <li>• Maximum visibility for opportunities</li>
                      <li>• Best for networking</li>
                    </ul>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 p-3 sm:p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <Lock className="h-5 w-5 text-blue-600 mr-2" />
                      <h3 className="text-sm sm:text-base font-semibold text-blue-800">Private Profile</h3>
                    </div>
                    <ul className="text-xs sm:text-sm text-blue-700 space-y-1">
                      <li>• Only visible to connections</li>
                      <li>• Hidden from search results</li>
                      <li>• Maximum privacy protection</li>
                      <li>• Selective visibility</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Contact Settings */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Contact and Communication Settings</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Manage who can contact you and how they can reach you:
                </p>
                
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-start p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <Users className="h-4 w-4 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-1">Who Can Contact You</h3>
                      <p className="text-xs sm:text-sm text-gray-600">Choose whether anyone can contact you or only verified users and connections.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <Eye className="h-4 w-4 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-1">Email Visibility</h3>
                      <p className="text-xs sm:text-sm text-gray-600">Control whether your email address is visible to other users or kept private.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <Settings className="h-4 w-4 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-1">Message Filtering</h3>
                      <p className="text-xs sm:text-sm text-gray-600">Set up filters to automatically sort or block certain types of messages.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content Privacy */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Content Privacy Controls</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Control the visibility of your content and portfolio:
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div className="bg-purple-50 border border-purple-200 p-3 sm:p-4 rounded-lg">
                    <h3 className="text-sm sm:text-base font-semibold text-purple-800 mb-2">Portfolio Visibility</h3>
                    <ul className="text-xs sm:text-sm text-purple-700 space-y-1">
                      <li>• Public - visible to everyone</li>
                      <li>• Connections only</li>
                      <li>• Private - only you can see</li>
                      <li>• Custom - specific users</li>
                    </ul>
                  </div>
                  
                  <div className="bg-orange-50 border border-orange-200 p-3 sm:p-4 rounded-lg">
                    <h3 className="text-sm sm:text-base font-semibold text-orange-800 mb-2">Activity Visibility</h3>
                    <ul className="text-xs sm:text-sm text-orange-700 space-y-1">
                      <li>• Show recent activity</li>
                      <li>• Hide activity from others</li>
                      <li>• Custom activity settings</li>
                      <li>• Notification preferences</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Data Sharing */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Data Sharing and Analytics</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Control how your data is used for analytics and platform improvements:
                </p>
                
                <div className="space-y-3 sm:space-y-4">
                  <div className="border border-gray-200 rounded-lg p-3 sm:p-4">
                    <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2">Analytics Participation</h3>
                    <p className="text-xs sm:text-sm text-gray-600 mb-2">Help improve the platform by sharing anonymous usage data:</p>
                    <div className="flex items-center space-x-4">
                      <label className="flex items-center">
                        <input type="radio" name="analytics" className="mr-2" defaultChecked />
                        <span className="text-xs sm:text-sm">Allow anonymous analytics</span>
                      </label>
                      <label className="flex items-center">
                        <input type="radio" name="analytics" className="mr-2" />
                        <span className="text-xs sm:text-sm">Opt out of analytics</span>
                      </label>
                    </div>
                  </div>
                  
                  <div className="border border-gray-200 rounded-lg p-3 sm:p-4">
                    <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2">Marketing Communications</h3>
                    <p className="text-xs sm:text-sm text-gray-600 mb-2">Choose what marketing communications you want to receive:</p>
                    <div className="space-y-2">
                      <label className="flex items-center">
                        <input type="checkbox" className="mr-2" defaultChecked />
                        <span className="text-xs sm:text-sm">Email newsletters and updates</span>
                      </label>
                      <label className="flex items-center">
                        <input type="checkbox" className="mr-2" />
                        <span className="text-xs sm:text-sm">SMS notifications</span>
                      </label>
                      <label className="flex items-center">
                        <input type="checkbox" className="mr-2" defaultChecked />
                        <span className="text-xs sm:text-sm">Platform announcements</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Location and Search */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Location and Search Settings</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Control your location visibility and search appearance:
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div className="bg-blue-50 border border-blue-200 p-3 sm:p-4 rounded-lg">
                    <h3 className="text-sm sm:text-base font-semibold text-blue-800 mb-2">Location Privacy</h3>
                    <ul className="text-xs sm:text-sm text-blue-700 space-y-1">
                      <li>• Show exact location</li>
                      <li>• Show city/region only</li>
                      <li>• Hide location completely</li>
                      <li>• Custom location settings</li>
                    </ul>
                  </div>
                  
                  <div className="bg-green-50 border border-green-200 p-3 sm:p-4 rounded-lg">
                    <h3 className="text-sm sm:text-base font-semibold text-green-800 mb-2">Search Visibility</h3>
                    <ul className="text-xs sm:text-sm text-green-700 space-y-1">
                      <li>• Appear in all searches</li>
                      <li>• Only in specific categories</li>
                      <li>• Hidden from search results</li>
                      <li>• Verified users only</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Quick Privacy Checklist */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Quick Privacy Checklist</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Use this checklist to ensure your privacy settings are configured correctly:
                </p>
                
                <div className="bg-gray-50 p-3 sm:p-4 rounded-lg">
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      <span className="text-xs sm:text-sm text-gray-700">Review your profile visibility settings</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      <span className="text-xs sm:text-sm text-gray-700">Set appropriate contact permissions</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      <span className="text-xs sm:text-sm text-gray-700">Configure content visibility</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      <span className="text-xs sm:text-sm text-gray-700">Review data sharing preferences</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      <span className="text-xs sm:text-sm text-gray-700">Check location and search settings</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      <span className="text-xs sm:text-sm text-gray-700">Update marketing preferences</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Conclusion */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Your Privacy Matters</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Regularly review and update your privacy settings to ensure they align with your current needs and comfort level. Remember, you can always change these settings as your preferences evolve.
                </p>
                <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 p-3 sm:p-4 rounded-lg">
                  <h3 className="text-sm sm:text-base font-semibold text-purple-800 mb-2">Update Your Privacy Settings</h3>
                  <p className="text-xs sm:text-sm text-purple-700 mb-3">
                    Take a few minutes to review and customize your privacy settings to match your preferences.
                  </p>
                  <Link
                    href="/settings"
                    className="inline-flex items-center bg-purple-600 text-white px-3 py-2 sm:px-4 sm:py-2 rounded-lg hover:bg-purple-700 transition-colors text-xs sm:text-sm font-medium"
                  >
                    Manage Privacy Settings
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
                href="/help-center/articles/password-security"
                className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <h3 className="text-sm sm:text-lg font-semibold text-gray-900 hover:text-purple-600 transition-colors mb-2">
                  Password and Security
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mb-3">
                  Learn how to create and maintain a secure password for your Creator Marketplace account.
                </p>
                <div className="flex items-center text-xs sm:text-sm text-purple-600">
                  <span>Account & Security</span>
                  <ArrowLeft className="h-3 w-3 sm:h-4 sm:w-4 ml-2 rotate-180" />
                </div>
              </Link>

              <Link
                href="/help-center/articles/two-factor-authentication"
                className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <h3 className="text-sm sm:text-lg font-semibold text-gray-900 hover:text-purple-600 transition-colors mb-2">
                  Two-Factor Authentication
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mb-3">
                  Set up 2FA for enhanced account security and protection against unauthorized access.
                </p>
                <div className="flex items-center text-xs sm:text-sm text-purple-600">
                  <span>Account & Security</span>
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
