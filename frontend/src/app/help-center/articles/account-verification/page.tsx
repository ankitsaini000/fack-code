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
  AlertCircle,
  Info,
  Upload,
  Camera,
  FileText,
  Star,
  TrendingUp
} from "lucide-react";

export default function AccountVerificationArticle() {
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
                  4 min read
                </div>
                <div className="flex items-center text-xs sm:text-sm text-purple-600">
                  <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                  Popular
                </div>
              </div>
              
              <h1 className="text-lg sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2 sm:mb-4">
                Account Verification Process
              </h1>
              <p className="text-xs sm:text-lg text-gray-600 leading-relaxed">
                Complete guide to verifying your account for better opportunities and enhanced security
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
                <span>Updated 3 days ago</span>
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
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Why Verify Your Account?</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Account verification is a crucial step that unlocks premium features, increases your credibility, and helps you connect with high-quality brands and creators. Verified accounts receive priority in search results and have access to exclusive opportunities.
                </p>
                <div className="bg-blue-50 border-l-4 border-blue-400 p-3 sm:p-4 rounded-r-lg">
                  <div className="flex items-start">
                    <Shield className="h-5 w-5 text-blue-600 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-semibold text-blue-800 mb-1">Benefits of Verification</h3>
                      <ul className="text-xs sm:text-sm text-blue-700 space-y-1">
                        <li>• Access to premium campaigns and opportunities</li>
                        <li>• Increased trust and credibility with brands</li>
                        <li>• Priority support and faster response times</li>
                        <li>• Enhanced profile visibility in search results</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Verification Requirements */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">What You'll Need</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Before starting the verification process, make sure you have all the required documents and information ready:
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6">
                  <div className="bg-green-50 border border-green-200 p-3 sm:p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <FileText className="h-5 w-5 text-green-600 mr-2" />
                      <h3 className="text-sm sm:text-base font-semibold text-green-800">Identity Documents</h3>
                    </div>
                    <ul className="text-xs sm:text-sm text-green-700 space-y-1">
                      <li>• Government-issued ID (Driver's license, Passport)</li>
                      <li>• Clear, high-quality photos</li>
                      <li>• All four corners visible</li>
                      <li>• Valid and not expired</li>
                    </ul>
                  </div>

                  <div className="bg-purple-50 border border-purple-200 p-3 sm:p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <Camera className="h-5 w-5 text-purple-600 mr-2" />
                      <h3 className="text-sm sm:text-base font-semibold text-purple-800">Profile Photos</h3>
                    </div>
                    <ul className="text-xs sm:text-sm text-purple-700 space-y-1">
                      <li>• Professional headshot</li>
                      <li>• Clear, well-lit image</li>
                      <li>• Face clearly visible</li>
                      <li>• No filters or heavy editing</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Step-by-Step Process */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Verification Steps</h2>
                
                {/* Step 1 */}
                <div className="mb-4 sm:mb-6">
                  <h3 className="text-sm sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3 flex items-center">
                    <span className="bg-purple-600 text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-xs sm:text-sm font-bold mr-2 sm:mr-3">1</span>
                    Access Verification Settings
                  </h3>
                  <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-3">
                    Go to your account settings and navigate to the "Verification" section.
                  </p>
                  <div className="bg-gray-50 p-3 sm:p-4 rounded-lg">
                    <p className="text-xs sm:text-sm text-gray-600">
                      <strong>Path:</strong> Dashboard → Settings → Account → Verification
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="mb-4 sm:mb-6">
                  <h3 className="text-sm sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3 flex items-center">
                    <span className="bg-purple-600 text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-xs sm:text-sm font-bold mr-2 sm:mr-3">2</span>
                    Upload Identity Documents
                  </h3>
                  <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-3">
                    Upload clear photos of your government-issued ID. Make sure all information is clearly visible.
                  </p>
                  <div className="bg-yellow-50 border border-yellow-200 p-3 sm:p-4 rounded-lg">
                    <div className="flex items-start">
                      <AlertCircle className="h-4 w-4 text-yellow-600 mr-2 mt-0.5" />
                      <div>
                        <h4 className="text-xs sm:text-sm font-medium text-yellow-800 mb-1">Photo Tips:</h4>
                        <ul className="text-xs sm:text-sm text-yellow-700 space-y-1">
                          <li>• Use good lighting (natural light preferred)</li>
                          <li>• Avoid shadows and glare</li>
                          <li>• Keep the document flat and straight</li>
                          <li>• Ensure all text is readable</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="mb-4 sm:mb-6">
                  <h3 className="text-sm sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3 flex items-center">
                    <span className="bg-purple-600 text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-xs sm:text-sm font-bold mr-2 sm:mr-3">3</span>
                    Verify Social Media Accounts
                  </h3>
                  <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-3">
                    Connect and verify your social media accounts to showcase your online presence and audience.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                    <div className="bg-blue-50 p-3 sm:p-4 rounded-lg text-center">
                      <div className="w-8 h-8 bg-blue-500 rounded-full mx-auto mb-2 flex items-center justify-center">
                        <span className="text-white text-xs font-bold">f</span>
                      </div>
                      <h4 className="text-xs sm:text-sm font-medium text-blue-800 mb-1">Facebook</h4>
                      <p className="text-xs text-blue-700">Connect your Facebook page</p>
                    </div>
                    <div className="bg-pink-50 p-3 sm:p-4 rounded-lg text-center">
                      <div className="w-8 h-8 bg-pink-500 rounded-full mx-auto mb-2 flex items-center justify-center">
                        <span className="text-white text-xs font-bold">ig</span>
                      </div>
                      <h4 className="text-xs sm:text-sm font-medium text-pink-800 mb-1">Instagram</h4>
                      <p className="text-xs text-pink-700">Link your Instagram profile</p>
                    </div>
                    <div className="bg-blue-50 p-3 sm:p-4 rounded-lg text-center">
                      <div className="w-8 h-8 bg-blue-400 rounded-full mx-auto mb-2 flex items-center justify-center">
                        <span className="text-white text-xs font-bold">t</span>
                      </div>
                      <h4 className="text-xs sm:text-sm font-medium text-blue-800 mb-1">Twitter</h4>
                      <p className="text-xs text-blue-700">Connect your Twitter account</p>
                    </div>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="mb-4 sm:mb-6">
                  <h3 className="text-sm sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3 flex items-center">
                    <span className="bg-purple-600 text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-xs sm:text-sm font-bold mr-2 sm:mr-3">4</span>
                    Submit for Review
                  </h3>
                  <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-3">
                    Review all your information and submit your verification request. Our team will review your application within 24-48 hours.
                  </p>
                  <div className="bg-green-50 border border-green-200 p-3 sm:p-4 rounded-lg">
                    <div className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5" />
                      <div>
                        <h4 className="text-xs sm:text-sm font-medium text-green-800 mb-1">Review Process</h4>
                        <p className="text-xs sm:text-sm text-green-700">
                          Our verification team will carefully review your documents and social media accounts. You'll receive an email notification once the review is complete.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Verification Status */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Understanding Verification Status</h2>
                
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-start p-3 sm:p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="w-4 h-4 bg-yellow-500 rounded-full mr-3 mt-0.5"></div>
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-yellow-800 mb-1">Pending Review</h3>
                      <p className="text-xs sm:text-sm text-yellow-700">Your verification request is being reviewed by our team. This usually takes 24-48 hours.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start p-3 sm:p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="w-4 h-4 bg-green-500 rounded-full mr-3 mt-0.5"></div>
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-green-800 mb-1">Verified</h3>
                      <p className="text-xs sm:text-sm text-green-700">Congratulations! Your account is verified and you have access to all premium features.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start p-3 sm:p-4 bg-red-50 border border-red-200 rounded-lg">
                    <div className="w-4 h-4 bg-red-500 rounded-full mr-3 mt-0.5"></div>
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-red-800 mb-1">Rejected</h3>
                      <p className="text-xs sm:text-sm text-red-700">Your verification was rejected. Check the reason and resubmit with corrected information.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tips for Success */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Tips for Successful Verification</h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div className="bg-blue-50 p-3 sm:p-4 rounded-lg">
                    <h3 className="text-sm sm:text-base font-semibold text-blue-800 mb-2">Document Quality</h3>
                    <ul className="text-xs sm:text-sm text-blue-700 space-y-1">
                      <li>• Use high-resolution photos</li>
                      <li>• Ensure good lighting</li>
                      <li>• Keep documents flat</li>
                      <li>• Avoid blurry images</li>
                    </ul>
                  </div>
                  
                  <div className="bg-purple-50 p-3 sm:p-4 rounded-lg">
                    <h3 className="text-sm sm:text-base font-semibold text-purple-800 mb-2">Social Media</h3>
                    <ul className="text-xs sm:text-sm text-purple-700 space-y-1">
                      <li>• Use consistent usernames</li>
                      <li>• Maintain active profiles</li>
                      <li>• Show authentic engagement</li>
                      <li>• Keep content appropriate</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Conclusion */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Next Steps</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Once your account is verified, you'll have access to premium features and opportunities. Make sure to keep your profile updated and maintain high-quality content to maximize your success on the platform.
                </p>
                <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 p-3 sm:p-4 rounded-lg">
                  <h3 className="text-sm sm:text-base font-semibold text-purple-800 mb-2">Ready to Get Verified?</h3>
                  <p className="text-xs sm:text-sm text-purple-700 mb-3">
                    Start your verification process today to unlock premium features and connect with top brands and creators.
                  </p>
                  <Link
                    href="/settings"
                    className="inline-flex items-center bg-purple-600 text-white px-3 py-2 sm:px-4 sm:py-2 rounded-lg hover:bg-purple-700 transition-colors text-xs sm:text-sm font-medium"
                  >
                    Start Verification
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
                href="/help-center/articles/account-security"
                className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <h3 className="text-sm sm:text-lg font-semibold text-gray-900 hover:text-purple-600 transition-colors mb-2">
                  Account Security Best Practices
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mb-3">
                  Learn how to keep your account secure with strong passwords and two-factor authentication.
                </p>
                <div className="flex items-center text-xs sm:text-sm text-purple-600">
                  <span>Account & Security</span>
                  <ArrowLeft className="h-3 w-3 sm:h-4 sm:w-4 ml-2 rotate-180" />
                </div>
              </Link>

              <Link
                href="/help-center/articles/profile-optimization"
                className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <h3 className="text-sm sm:text-lg font-semibold text-gray-900 hover:text-purple-600 transition-colors mb-2">
                  Optimizing Your Profile
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mb-3">
                  Tips for creating an attractive and professional profile that stands out to brands.
                </p>
                <div className="flex items-center text-xs sm:text-sm text-purple-600">
                  <span>Getting Started</span>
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
