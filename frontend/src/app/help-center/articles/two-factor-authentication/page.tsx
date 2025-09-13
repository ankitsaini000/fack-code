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
  Smartphone,
  Key,
  QrCode,
  Lock,
  TrendingUp
} from "lucide-react";

export default function TwoFactorAuthenticationArticle() {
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
                Two-Factor Authentication
              </h1>
              <p className="text-xs sm:text-lg text-gray-600 leading-relaxed">
                Set up 2FA for enhanced account security and protection against unauthorized access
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
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">What is Two-Factor Authentication?</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Two-Factor Authentication (2FA) adds an extra layer of security to your account by requiring two forms of verification when you log in. Even if someone steals your password, they won't be able to access your account without the second verification step.
                </p>
                <div className="bg-green-50 border-l-4 border-green-400 p-3 sm:p-4 rounded-r-lg">
                  <div className="flex items-start">
                    <Shield className="h-5 w-5 text-green-600 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-semibold text-green-800 mb-1">Enhanced Security</h3>
                      <p className="text-xs sm:text-sm text-green-700">
                        2FA can prevent 99.9% of automated attacks and significantly reduces the risk of unauthorized account access.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* How 2FA Works */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">How Two-Factor Authentication Works</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  When you enable 2FA, you'll need to provide two pieces of information to log in:
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6">
                  <div className="bg-blue-50 border border-blue-200 p-3 sm:p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <Key className="h-5 w-5 text-blue-600 mr-2" />
                      <h3 className="text-sm sm:text-base font-semibold text-blue-800">Something You Know</h3>
                    </div>
                    <p className="text-xs sm:text-sm text-blue-700">Your password (first factor)</p>
                  </div>

                  <div className="bg-purple-50 border border-purple-200 p-3 sm:p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <Smartphone className="h-5 w-5 text-purple-600 mr-2" />
                      <h3 className="text-sm sm:text-base font-semibold text-purple-800">Something You Have</h3>
                    </div>
                    <p className="text-xs sm:text-sm text-purple-700">Your phone or authenticator app (second factor)</p>
                  </div>
                </div>
              </div>

              {/* Setting Up 2FA */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Setting Up Two-Factor Authentication</h2>
                
                {/* Step 1 */}
                <div className="mb-4 sm:mb-6">
                  <h3 className="text-sm sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3 flex items-center">
                    <span className="bg-purple-600 text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-xs sm:text-sm font-bold mr-2 sm:mr-3">1</span>
                    Access Security Settings
                  </h3>
                  <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-3">
                    Go to your account settings and navigate to the Security section.
                  </p>
                  <div className="bg-gray-50 p-3 sm:p-4 rounded-lg">
                    <p className="text-xs sm:text-sm text-gray-600">
                      <strong>Path:</strong> Dashboard → Settings → Security → Two-Factor Authentication
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="mb-4 sm:mb-6">
                  <h3 className="text-sm sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3 flex items-center">
                    <span className="bg-purple-600 text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-xs sm:text-sm font-bold mr-2 sm:mr-3">2</span>
                    Choose Your 2FA Method
                  </h3>
                  <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-3">
                    Select your preferred method for receiving verification codes.
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div className="bg-green-50 border border-green-200 p-3 sm:p-4 rounded-lg">
                      <div className="flex items-center mb-2">
                        <Smartphone className="h-5 w-5 text-green-600 mr-2" />
                        <h4 className="text-xs sm:text-sm font-semibold text-green-800">SMS Text Messages</h4>
                      </div>
                      <ul className="text-xs sm:text-sm text-green-700 space-y-1">
                        <li>• Easy to set up</li>
                        <li>• Works on any phone</li>
                        <li>• No app required</li>
                        <li>• Requires phone signal</li>
                      </ul>
                    </div>

                    <div className="bg-blue-50 border border-blue-200 p-3 sm:p-4 rounded-lg">
                      <div className="flex items-center mb-2">
                        <QrCode className="h-5 w-5 text-blue-600 mr-2" />
                        <h4 className="text-xs sm:text-sm font-semibold text-blue-800">Authenticator App</h4>
                      </div>
                      <ul className="text-xs sm:text-sm text-blue-700 space-y-1">
                        <li>• More secure</li>
                        <li>• Works offline</li>
                        <li>• Faster codes</li>
                        <li>• Requires app installation</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="mb-4 sm:mb-6">
                  <h3 className="text-sm sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3 flex items-center">
                    <span className="bg-purple-600 text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-xs sm:text-sm font-bold mr-2 sm:mr-3">3</span>
                    Verify Your Setup
                  </h3>
                  <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-3">
                    Enter the verification code you receive to confirm your 2FA setup is working correctly.
                  </p>
                  <div className="bg-yellow-50 border border-yellow-200 p-3 sm:p-4 rounded-lg">
                    <div className="flex items-start">
                      <AlertCircle className="h-4 w-4 text-yellow-600 mr-2 mt-0.5" />
                      <div>
                        <h4 className="text-xs sm:text-sm font-medium text-yellow-800 mb-1">Important:</h4>
                        <p className="text-xs sm:text-sm text-yellow-700">
                          Make sure to save your backup codes in a secure location. These codes can be used to access your account if you lose your phone.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recommended Apps */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Recommended Authenticator Apps</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  If you choose to use an authenticator app, here are our recommended options:
                </p>
                
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-start p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <div className="w-8 h-8 bg-blue-500 rounded-lg mr-3 flex items-center justify-center">
                      <span className="text-white text-xs font-bold">G</span>
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-1">Google Authenticator</h3>
                      <p className="text-xs sm:text-sm text-gray-600">Free, simple, and widely supported. Works on iOS and Android.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <div className="w-8 h-8 bg-purple-500 rounded-lg mr-3 flex items-center justify-center">
                      <span className="text-white text-xs font-bold">A</span>
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-1">Authy</h3>
                      <p className="text-xs sm:text-sm text-gray-600">Cloud backup, multi-device sync, and user-friendly interface.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <div className="w-8 h-8 bg-green-500 rounded-lg mr-3 flex items-center justify-center">
                      <span className="text-white text-xs font-bold">1</span>
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-1">1Password</h3>
                      <p className="text-xs sm:text-sm text-gray-600">Built-in authenticator with password management features.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Backup Codes */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Backup Codes</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Backup codes are single-use codes that allow you to access your account if you lose your phone or can't receive SMS messages.
                </p>
                
                <div className="bg-red-50 border border-red-200 p-3 sm:p-4 rounded-lg">
                  <div className="flex items-start">
                    <Lock className="h-5 w-5 text-red-600 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-semibold text-red-800 mb-2">Important Security Tips:</h3>
                      <ul className="text-xs sm:text-sm text-red-700 space-y-1">
                        <li>• Store backup codes in a secure location (password manager, safe)</li>
                        <li>• Never share backup codes with anyone</li>
                        <li>• Each code can only be used once</li>
                        <li>• Generate new codes if you suspect they've been compromised</li>
                        <li>• Keep backup codes separate from your phone</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Troubleshooting */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Troubleshooting Common Issues</h2>
                
                <div className="space-y-3 sm:space-y-4">
                  <div className="border border-gray-200 rounded-lg p-3 sm:p-4">
                    <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2">Can't Receive SMS Codes</h3>
                    <ul className="text-xs sm:text-sm text-gray-600 space-y-1 ml-4">
                      <li>• Check your phone's signal and data connection</li>
                      <li>• Verify your phone number is correct</li>
                      <li>• Check if SMS messages are being blocked</li>
                      <li>• Try using backup codes instead</li>
                    </ul>
                  </div>
                  
                  <div className="border border-gray-200 rounded-lg p-3 sm:p-4">
                    <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2">Lost Your Phone</h3>
                    <ul className="text-xs sm:text-sm text-gray-600 space-y-1 ml-4">
                      <li>• Use backup codes to log in</li>
                      <li>• Contact support to disable 2FA temporarily</li>
                      <li>• Set up 2FA on your new device</li>
                      <li>• Generate new backup codes</li>
                    </ul>
                  </div>
                  
                  <div className="border border-gray-200 rounded-lg p-3 sm:p-4">
                    <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2">Authenticator App Not Working</h3>
                    <ul className="text-xs sm:text-sm text-gray-600 space-y-1 ml-4">
                      <li>• Check that your device's time is correct</li>
                      <li>• Make sure the app is up to date</li>
                      <li>• Try removing and re-adding the account</li>
                      <li>• Use backup codes as an alternative</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Conclusion */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Stay Protected</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Two-Factor Authentication is one of the most effective ways to protect your account. Once enabled, you'll have peace of mind knowing that your account is secure even if your password is compromised.
                </p>
                <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 p-3 sm:p-4 rounded-lg">
                  <h3 className="text-sm sm:text-base font-semibold text-purple-800 mb-2">Enable 2FA Today</h3>
                  <p className="text-xs sm:text-sm text-purple-700 mb-3">
                    Take a few minutes to set up two-factor authentication and significantly improve your account security.
                  </p>
                  <Link
                    href="/settings"
                    className="inline-flex items-center bg-purple-600 text-white px-3 py-2 sm:px-4 sm:py-2 rounded-lg hover:bg-purple-700 transition-colors text-xs sm:text-sm font-medium"
                  >
                    Enable 2FA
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
                href="/help-center/articles/privacy-settings"
                className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <h3 className="text-sm sm:text-lg font-semibold text-gray-900 hover:text-purple-600 transition-colors mb-2">
                  Privacy Settings
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mb-3">
                  Control who can see your information and content with comprehensive privacy controls.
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
