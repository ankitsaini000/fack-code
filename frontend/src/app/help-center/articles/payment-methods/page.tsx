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
  CreditCard,
  Shield,
  AlertCircle,
  Smartphone,
  Banknote,
  Lock,
  TrendingUp,
  Plus,
  Settings,
  Eye
} from "lucide-react";

export default function PaymentMethodsArticle() {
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
                <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs sm:text-sm font-medium rounded-full">
                  Payments & Billing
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
                Payment Methods
              </h1>
              <p className="text-xs sm:text-lg text-gray-600 leading-relaxed">
                How to add and manage your payment options for seamless transactions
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
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Secure Payment Options</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Creator Marketplace supports multiple secure payment methods to make transactions convenient and safe. You can add credit cards, debit cards, PayPal accounts, and bank accounts to receive payments and make purchases.
                </p>
                <div className="bg-green-50 border-l-4 border-green-400 p-3 sm:p-4 rounded-r-lg">
                  <div className="flex items-start">
                    <Shield className="h-5 w-5 text-green-600 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-semibold text-green-800 mb-1">Bank-Level Security</h3>
                      <p className="text-xs sm:text-sm text-green-700">
                        All payment methods are encrypted and processed through secure, PCI-compliant payment processors to protect your financial information.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Supported Payment Methods */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Supported Payment Methods</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Choose from a variety of secure payment options that suit your needs:
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6">
                  <div className="bg-blue-50 border border-blue-200 p-3 sm:p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <CreditCard className="h-5 w-5 text-blue-600 mr-2" />
                      <h3 className="text-sm sm:text-base font-semibold text-blue-800">Credit & Debit Cards</h3>
                    </div>
                    <ul className="text-xs sm:text-sm text-blue-700 space-y-1">
                      <li>• Visa, Mastercard, American Express</li>
                      <li>• Instant processing</li>
                      <li>• International cards accepted</li>
                      <li>• 3D Secure authentication</li>
                    </ul>
                  </div>

                  <div className="bg-purple-50 border border-purple-200 p-3 sm:p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <Banknote className="h-5 w-5 text-purple-600 mr-2" />
                      <h3 className="text-sm sm:text-base font-semibold text-purple-800">PayPal</h3>
                    </div>
                    <ul className="text-xs sm:text-sm text-purple-700 space-y-1">
                      <li>• Link your PayPal account</li>
                      <li>• Fast and secure transfers</li>
                      <li>• Buyer protection included</li>
                      <li>• No additional fees</li>
                    </ul>
                  </div>

                  <div className="bg-green-50 border border-green-200 p-3 sm:p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <Smartphone className="h-5 w-5 text-green-600 mr-2" />
                      <h3 className="text-sm sm:text-base font-semibold text-green-800">Digital Wallets</h3>
                    </div>
                    <ul className="text-xs sm:text-sm text-green-700 space-y-1">
                      <li>• Apple Pay</li>
                      <li>• Google Pay</li>
                      <li>• Samsung Pay</li>
                      <li>• One-tap payments</li>
                    </ul>
                  </div>

                  <div className="bg-orange-50 border border-orange-200 p-3 sm:p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <Lock className="h-5 w-5 text-orange-600 mr-2" />
                      <h3 className="text-sm sm:text-base font-semibold text-orange-800">Bank Transfer</h3>
                    </div>
                    <ul className="text-xs sm:text-sm text-orange-700 space-y-1">
                      <li>• Direct bank account linking</li>
                      <li>• Lower processing fees</li>
                      <li>• 1-3 business days</li>
                      <li>• ACH and wire transfers</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Adding Payment Methods */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Adding Payment Methods</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Follow these steps to add a new payment method to your account:
                </p>
                
                {/* Step 1 */}
                <div className="mb-4 sm:mb-6">
                  <h3 className="text-sm sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3 flex items-center">
                    <span className="bg-purple-600 text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-xs sm:text-sm font-bold mr-2 sm:mr-3">1</span>
                    Access Payment Settings
                  </h3>
                  <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-3">
                    Navigate to your account settings and select the "Payment Methods" section.
                  </p>
                  <div className="bg-gray-50 p-3 sm:p-4 rounded-lg">
                    <p className="text-xs sm:text-sm text-gray-600">
                      <strong>Path:</strong> Dashboard → Settings → Payment Methods → Add New Method
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="mb-4 sm:mb-6">
                  <h3 className="text-sm sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3 flex items-center">
                    <span className="bg-purple-600 text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-xs sm:text-sm font-bold mr-2 sm:mr-3">2</span>
                    Choose Payment Type
                  </h3>
                  <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-3">
                    Select the type of payment method you want to add from the available options.
                  </p>
                  <div className="bg-blue-50 border border-blue-200 p-3 sm:p-4 rounded-lg">
                    <h4 className="text-xs sm:text-sm font-medium text-blue-800 mb-2">Available Options:</h4>
                    <ul className="text-xs sm:text-sm text-blue-700 space-y-1">
                      <li>• Credit/Debit Card</li>
                      <li>• PayPal Account</li>
                      <li>• Bank Account</li>
                      <li>• Digital Wallet</li>
                    </ul>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="mb-4 sm:mb-6">
                  <h3 className="text-sm sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3 flex items-center">
                    <span className="bg-purple-600 text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-xs sm:text-sm font-bold mr-2 sm:mr-3">3</span>
                    Enter Payment Details
                  </h3>
                  <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-3">
                    Provide the required information for your chosen payment method.
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div className="bg-green-50 border border-green-200 p-3 sm:p-4 rounded-lg">
                      <h4 className="text-xs sm:text-sm font-medium text-green-800 mb-2">For Credit Cards:</h4>
                      <ul className="text-xs sm:text-sm text-green-700 space-y-1">
                        <li>• Card number</li>
                        <li>• Expiration date</li>
                        <li>• CVV code</li>
                        <li>• Billing address</li>
                      </ul>
                    </div>

                    <div className="bg-purple-50 border border-purple-200 p-3 sm:p-4 rounded-lg">
                      <h4 className="text-xs sm:text-sm font-medium text-purple-800 mb-2">For Bank Accounts:</h4>
                      <ul className="text-xs sm:text-sm text-purple-700 space-y-1">
                        <li>• Account number</li>
                        <li>• Routing number</li>
                        <li>• Account holder name</li>
                        <li>• Bank name</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="mb-4 sm:mb-6">
                  <h3 className="text-sm sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3 flex items-center">
                    <span className="bg-purple-600 text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-xs sm:text-sm font-bold mr-2 sm:mr-3">4</span>
                    Verify and Save
                  </h3>
                  <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-3">
                    Complete the verification process and save your payment method.
                  </p>
                  <div className="bg-yellow-50 border border-yellow-200 p-3 sm:p-4 rounded-lg">
                    <div className="flex items-start">
                      <AlertCircle className="h-4 w-4 text-yellow-600 mr-2 mt-0.5" />
                      <div>
                        <h4 className="text-xs sm:text-sm font-medium text-yellow-800 mb-1">Verification Required:</h4>
                        <p className="text-xs sm:text-sm text-yellow-700">
                          Some payment methods may require verification through small test transactions or additional authentication steps.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Managing Payment Methods */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Managing Your Payment Methods</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Once added, you can easily manage your payment methods:
                </p>
                
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-start p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <Settings className="h-4 w-4 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-1">Set Default Payment Method</h3>
                      <p className="text-xs sm:text-sm text-gray-600">Choose which payment method to use by default for transactions and subscriptions.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <Eye className="h-4 w-4 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-1">View Payment History</h3>
                      <p className="text-xs sm:text-sm text-gray-600">Track all transactions and payment activities for each method.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <Plus className="h-4 w-4 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-1">Add Multiple Methods</h3>
                      <p className="text-xs sm:text-sm text-gray-600">You can add multiple payment methods and switch between them as needed.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <Lock className="h-4 w-4 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-1">Remove Methods</h3>
                      <p className="text-xs sm:text-sm text-gray-600">Safely remove payment methods you no longer need or use.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Security and Best Practices */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Security and Best Practices</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Keep your payment information secure with these best practices:
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div className="bg-green-50 border border-green-200 p-3 sm:p-4 rounded-lg">
                    <h3 className="text-sm sm:text-base font-semibold text-green-800 mb-2">Security Tips</h3>
                    <ul className="text-xs sm:text-sm text-green-700 space-y-1">
                      <li>• Never share payment details</li>
                      <li>• Use strong account passwords</li>
                      <li>• Enable two-factor authentication</li>
                      <li>• Monitor transaction history</li>
                      <li>• Report suspicious activity</li>
                    </ul>
                  </div>
                  
                  <div className="bg-blue-50 border border-blue-200 p-3 sm:p-4 rounded-lg">
                    <h3 className="text-sm sm:text-base font-semibold text-blue-800 mb-2">Best Practices</h3>
                    <ul className="text-xs sm:text-sm text-blue-700 space-y-1">
                      <li>• Keep payment methods updated</li>
                      <li>• Use verified payment methods</li>
                      <li>• Set up payment notifications</li>
                      <li>• Review billing statements</li>
                      <li>• Keep backup payment methods</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Troubleshooting */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Common Issues and Solutions</h2>
                
                <div className="space-y-3 sm:space-y-4">
                  <div className="border border-gray-200 rounded-lg p-3 sm:p-4">
                    <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2">Payment Method Declined</h3>
                    <ul className="text-xs sm:text-sm text-gray-600 space-y-1 ml-4">
                      <li>• Check card expiration date</li>
                      <li>• Verify sufficient funds</li>
                      <li>• Contact your bank</li>
                      <li>• Try a different payment method</li>
                    </ul>
                  </div>
                  
                  <div className="border border-gray-200 rounded-lg p-3 sm:p-4">
                    <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2">Verification Failed</h3>
                    <ul className="text-xs sm:text-sm text-gray-600 space-y-1 ml-4">
                      <li>• Double-check account details</li>
                      <li>• Ensure account is active</li>
                      <li>• Contact support for assistance</li>
                      <li>• Try alternative verification method</li>
                    </ul>
                  </div>
                  
                  <div className="border border-gray-200 rounded-lg p-3 sm:p-4">
                    <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2">Payment Processing Delays</h3>
                    <ul className="text-xs sm:text-sm text-gray-600 space-y-1 ml-4">
                      <li>• Bank transfers take 1-3 business days</li>
                      <li>• Check for bank holidays</li>
                      <li>• Verify account information</li>
                      <li>• Contact support if delayed beyond expected time</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Conclusion */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Ready to Get Started?</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Adding payment methods to your Creator Marketplace account is quick and secure. With multiple options available, you can choose the method that works best for your needs and preferences.
                </p>
                <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 p-3 sm:p-4 rounded-lg">
                  <h3 className="text-sm sm:text-base font-semibold text-purple-800 mb-2">Add Your Payment Method</h3>
                  <p className="text-xs sm:text-sm text-purple-700 mb-3">
                    Set up your preferred payment method to start receiving payments and making transactions.
                  </p>
                  <Link
                    href="/settings"
                    className="inline-flex items-center bg-purple-600 text-white px-3 py-2 sm:px-4 sm:py-2 rounded-lg hover:bg-purple-700 transition-colors text-xs sm:text-sm font-medium"
                  >
                    Manage Payment Methods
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
                href="/help-center/articles/billing-invoices"
                className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <h3 className="text-sm sm:text-lg font-semibold text-gray-900 hover:text-purple-600 transition-colors mb-2">
                  Billing and Invoices
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mb-3">
                  Understanding your billing statements and invoices for better financial tracking.
                </p>
                <div className="flex items-center text-xs sm:text-sm text-purple-600">
                  <span>Payments & Billing</span>
                  <ArrowLeft className="h-3 w-3 sm:h-4 sm:w-4 ml-2 rotate-180" />
                </div>
              </Link>

              <Link
                href="/help-center/articles/pricing-plans"
                className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <h3 className="text-sm sm:text-lg font-semibold text-gray-900 hover:text-purple-600 transition-colors mb-2">
                  Pricing and Plans
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mb-3">
                  Overview of our pricing structure and available plans for different needs.
                </p>
                <div className="flex items-center text-xs sm:text-sm text-purple-600">
                  <span>Payments & Billing</span>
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
