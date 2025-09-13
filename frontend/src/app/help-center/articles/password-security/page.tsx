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
  Lock,
  Eye,
  EyeOff,
  Key,
  Smartphone,
  TrendingUp
} from "lucide-react";

export default function PasswordSecurityArticle() {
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
                Password and Security
              </h1>
              <p className="text-xs sm:text-lg text-gray-600 leading-relaxed">
                How to create and maintain a secure password for your Creator Marketplace account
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
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Why Strong Passwords Matter</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Your password is the first line of defense against unauthorized access to your account. A strong password protects your personal information, financial data, and creative work from cybercriminals and hackers.
                </p>
                <div className="bg-red-50 border-l-4 border-red-400 p-3 sm:p-4 rounded-r-lg">
                  <div className="flex items-start">
                    <AlertCircle className="h-5 w-5 text-red-600 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-semibold text-red-800 mb-1">Security Risk</h3>
                      <p className="text-xs sm:text-sm text-red-700">
                        Weak passwords are responsible for 81% of data breaches. Don't let your account become a statistic.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Password Requirements */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Password Requirements</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Follow these guidelines to create a strong, secure password for your Creator Marketplace account:
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6">
                  <div className="bg-green-50 border border-green-200 p-3 sm:p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                      <h3 className="text-sm sm:text-base font-semibold text-green-800">Must Include</h3>
                    </div>
                    <ul className="text-xs sm:text-sm text-green-700 space-y-1">
                      <li>• At least 8 characters (12+ recommended)</li>
                      <li>• Uppercase letters (A-Z)</li>
                      <li>• Lowercase letters (a-z)</li>
                      <li>• Numbers (0-9)</li>
                      <li>• Special characters (!@#$%^&*)</li>
                    </ul>
                  </div>

                  <div className="bg-red-50 border border-red-200 p-3 sm:p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <AlertCircle className="h-5 w-5 text-red-600 mr-2" />
                      <h3 className="text-sm sm:text-base font-semibold text-red-800">Avoid These</h3>
                    </div>
                    <ul className="text-xs sm:text-sm text-red-700 space-y-1">
                      <li>• Personal information (name, birthday)</li>
                      <li>• Common words (password, 123456)</li>
                      <li>• Dictionary words</li>
                      <li>• Sequential characters (abc123)</li>
                      <li>• Repeated characters (111111)</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Creating Strong Passwords */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">How to Create a Strong Password</h2>
                
                {/* Method 1 */}
                <div className="mb-4 sm:mb-6">
                  <h3 className="text-sm sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3 flex items-center">
                    <span className="bg-purple-600 text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-xs sm:text-sm font-bold mr-2 sm:mr-3">1</span>
                    Passphrase Method
                  </h3>
                  <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-3">
                    Create a memorable phrase and modify it with numbers and symbols.
                  </p>
                  <div className="bg-blue-50 border border-blue-200 p-3 sm:p-4 rounded-lg">
                    <h4 className="text-xs sm:text-sm font-medium text-blue-800 mb-2">Example:</h4>
                    <p className="text-xs sm:text-sm text-blue-700 font-mono">
                      "I love Creator Marketplace 2024!" → <strong>IL0v3CM2024!</strong>
                    </p>
                  </div>
                </div>

                {/* Method 2 */}
                <div className="mb-4 sm:mb-6">
                  <h3 className="text-sm sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3 flex items-center">
                    <span className="bg-purple-600 text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-xs sm:text-sm font-bold mr-2 sm:mr-3">2</span>
                    Random Character Method
                  </h3>
                  <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-3">
                    Use a password generator to create a completely random password.
                  </p>
                  <div className="bg-green-50 border border-green-200 p-3 sm:p-4 rounded-lg">
                    <h4 className="text-xs sm:text-sm font-medium text-green-800 mb-2">Example:</h4>
                    <p className="text-xs sm:text-sm text-green-700 font-mono">
                      <strong>K9#mP2$vL8@nQ4!</strong>
                    </p>
                  </div>
                </div>

                {/* Method 3 */}
                <div className="mb-4 sm:mb-6">
                  <h3 className="text-sm sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3 flex items-center">
                    <span className="bg-purple-600 text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-xs sm:text-sm font-bold mr-2 sm:mr-3">3</span>
                    Sentence Method
                  </h3>
                  <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-3">
                    Take the first letter of each word in a memorable sentence.
                  </p>
                  <div className="bg-purple-50 border border-purple-200 p-3 sm:p-4 rounded-lg">
                    <h4 className="text-xs sm:text-sm font-medium text-purple-800 mb-2">Example:</h4>
                    <p className="text-xs sm:text-sm text-purple-700">
                      "My dog Max loves to play in the park every Sunday" → <strong className="font-mono">MdMltpitpeS2024!</strong>
                    </p>
                  </div>
                </div>
              </div>

              {/* Password Management */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Password Management Best Practices</h2>
                
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-start p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <Lock className="h-4 w-4 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-1">Use a Password Manager</h3>
                      <p className="text-xs sm:text-sm text-gray-600">Store all your passwords securely in a password manager like 1Password, LastPass, or Bitwarden.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <Key className="h-4 w-4 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-1">Unique Passwords</h3>
                      <p className="text-xs sm:text-sm text-gray-600">Never reuse passwords across different accounts. Each account should have its own unique password.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <Smartphone className="h-4 w-4 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-1">Regular Updates</h3>
                      <p className="text-xs sm:text-sm text-gray-600">Change your passwords regularly, especially if you suspect any security breach.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <Eye className="h-4 w-4 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-1">Never Share Passwords</h3>
                      <p className="text-xs sm:text-sm text-gray-600">Never share your password with anyone, including friends, family, or support staff.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Security Tips */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Additional Security Tips</h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div className="bg-blue-50 p-3 sm:p-4 rounded-lg">
                    <h3 className="text-sm sm:text-base font-semibold text-blue-800 mb-2">Browser Security</h3>
                    <ul className="text-xs sm:text-sm text-blue-700 space-y-1">
                      <li>• Clear browser cache regularly</li>
                      <li>• Use incognito mode on shared computers</li>
                      <li>• Log out when finished</li>
                      <li>• Keep browser updated</li>
                    </ul>
                  </div>
                  
                  <div className="bg-purple-50 p-3 sm:p-4 rounded-lg">
                    <h3 className="text-sm sm:text-base font-semibold text-purple-800 mb-2">Device Security</h3>
                    <ul className="text-xs sm:text-sm text-purple-700 space-y-1">
                      <li>• Use device lock screens</li>
                      <li>• Keep software updated</li>
                      <li>• Use antivirus software</li>
                      <li>• Avoid public Wi-Fi for sensitive tasks</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Conclusion */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Stay Secure</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  A strong password is just the beginning of good security practices. Combine it with two-factor authentication, regular security updates, and safe browsing habits to keep your account fully protected.
                </p>
                <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 p-3 sm:p-4 rounded-lg">
                  <h3 className="text-sm sm:text-base font-semibold text-purple-800 mb-2">Ready to Secure Your Account?</h3>
                  <p className="text-xs sm:text-sm text-purple-700 mb-3">
                    Update your password now and enable two-factor authentication for maximum security.
                  </p>
                  <Link
                    href="/settings"
                    className="inline-flex items-center bg-purple-600 text-white px-3 py-2 sm:px-4 sm:py-2 rounded-lg hover:bg-purple-700 transition-colors text-xs sm:text-sm font-medium"
                  >
                    Update Password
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

              <Link
                href="/help-center/articles/account-verification"
                className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <h3 className="text-sm sm:text-lg font-semibold text-gray-900 hover:text-purple-600 transition-colors mb-2">
                  Account Verification
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mb-3">
                  Complete guide to verifying your account for better opportunities and enhanced security.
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
