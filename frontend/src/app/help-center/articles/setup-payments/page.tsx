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
  Info,
  Lock,
  Smartphone
} from "lucide-react";

export default function SetupPaymentsArticle() {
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
                  3 min read
                </div>
                <div className="flex items-center text-xs sm:text-sm text-purple-600">
                  <CreditCard className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                  Essential
                </div>
              </div>
              
              <h1 className="text-lg sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2 sm:mb-4">
                Setting Up Payment Methods
              </h1>
              <p className="text-xs sm:text-lg text-gray-600 leading-relaxed">
                Learn how to add and manage your payment options securely on Creator Marketplace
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
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Payment Security First</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  At Creator Marketplace, we prioritize the security of your financial information. All payment methods are encrypted and processed through industry-leading payment processors to ensure your data is always protected.
                </p>
                <div className="bg-green-50 border-l-4 border-green-400 p-3 sm:p-4 rounded-r-lg">
                  <div className="flex items-start">
                    <Shield className="h-5 w-5 text-green-600 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-semibold text-green-800 mb-1">Bank-Level Security</h3>
                      <p className="text-xs sm:text-sm text-green-700">
                        We use 256-bit SSL encryption and are PCI DSS compliant to protect your payment information.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Supported Payment Methods */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Supported Payment Methods</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  We accept a variety of payment methods to make transactions convenient for you:
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6">
                  <div className="bg-blue-50 border border-blue-200 p-3 sm:p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <CreditCard className="h-5 w-5 text-blue-600 mr-2" />
                      <h3 className="text-sm sm:text-base font-semibold text-blue-800">Credit & Debit Cards</h3>
                    </div>
                    <ul className="text-xs sm:text-sm text-blue-700 space-y-1">
                      <li>• Visa</li>
                      <li>• Mastercard</li>
                      <li>• American Express</li>
                      <li>• Discover</li>
                    </ul>
                  </div>

                  <div className="bg-orange-50 border border-orange-200 p-3 sm:p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <Smartphone className="h-5 w-5 text-orange-600 mr-2" />
                      <h3 className="text-sm sm:text-base font-semibold text-orange-800">Digital Wallets</h3>
                    </div>
                    <ul className="text-xs sm:text-sm text-orange-700 space-y-1">
                      <li>• PayPal</li>
                      <li>• Apple Pay</li>
                      <li>• Google Pay</li>
                      <li>• Samsung Pay</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Step-by-Step Setup */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">How to Add a Payment Method</h2>
                
                {/* Step 1 */}
                <div className="mb-4 sm:mb-6">
                  <h3 className="text-sm sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3 flex items-center">
                    <span className="bg-purple-600 text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-xs sm:text-sm font-bold mr-2 sm:mr-3">1</span>
                    Navigate to Payment Settings
                  </h3>
                  <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-3">
                    Go to your account settings and click on "Payment Methods" in the billing section.
                  </p>
                  <div className="bg-gray-50 p-3 sm:p-4 rounded-lg">
                    <p className="text-xs sm:text-sm text-gray-600">
                      <strong>Path:</strong> Dashboard → Settings → Billing → Payment Methods
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="mb-4 sm:mb-6">
                  <h3 className="text-sm sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3 flex items-center">
                    <span className="bg-purple-600 text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-xs sm:text-sm font-bold mr-2 sm:mr-3">2</span>
                    Add New Payment Method
                  </h3>
                  <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-3">
                    Click "Add Payment Method" and select your preferred option from the available choices.
                  </p>
                  <div className="bg-yellow-50 border border-yellow-200 p-3 sm:p-4 rounded-lg">
                    <div className="flex items-start">
                      <AlertCircle className="h-4 w-4 text-yellow-600 mr-2 mt-0.5" />
                      <p className="text-xs sm:text-sm text-yellow-700">
                        <strong>Important:</strong> Make sure you have your card details or digital wallet ready before starting the process.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="mb-4 sm:mb-6">
                  <h3 className="text-sm sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3 flex items-center">
                    <span className="bg-purple-600 text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-xs sm:text-sm font-bold mr-2 sm:mr-3">3</span>
                    Enter Payment Details
                  </h3>
                  <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-3">
                    Fill in the required information for your chosen payment method. All fields are encrypted and secure.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div className="bg-gray-50 p-3 sm:p-4 rounded-lg">
                      <h4 className="text-xs sm:text-sm font-medium text-gray-800 mb-2">For Credit/Debit Cards:</h4>
                      <ul className="text-xs sm:text-sm text-gray-600 space-y-1">
                        <li>• Card number</li>
                        <li>• Expiration date</li>
                        <li>• CVV code</li>
                        <li>• Billing address</li>
                      </ul>
                    </div>
                    <div className="bg-gray-50 p-3 sm:p-4 rounded-lg">
                      <h4 className="text-xs sm:text-sm font-medium text-gray-800 mb-2">For Digital Wallets:</h4>
                      <ul className="text-xs sm:text-sm text-gray-600 space-y-1">
                        <li>• Email address</li>
                        <li>• Phone number</li>
                        <li>• Account verification</li>
                        <li>• Two-factor authentication</li>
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
                    Review your information and click "Save Payment Method". You may be asked to verify your payment method through a small test transaction.
                  </p>
                  <div className="bg-green-50 border border-green-200 p-3 sm:p-4 rounded-lg">
                    <div className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5" />
                      <div>
                        <h4 className="text-xs sm:text-sm font-medium text-green-800 mb-1">Verification Process</h4>
                        <p className="text-xs sm:text-sm text-green-700">
                          We may charge a small amount (usually $1-2) to verify your payment method. This charge is immediately refunded.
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
                  Once you've added payment methods, you can easily manage them from your account settings:
                </p>
                
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-start p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-1">Set Default Payment Method</h3>
                      <p className="text-xs sm:text-sm text-gray-600">Choose which payment method to use for automatic payments and subscriptions.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-1">Update Expired Cards</h3>
                      <p className="text-xs sm:text-sm text-gray-600">We'll notify you when your card is about to expire so you can update it easily.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-1">Remove Old Methods</h3>
                      <p className="text-xs sm:text-sm text-gray-600">Delete payment methods you no longer use to keep your account organized.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Security Tips */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Security Best Practices</h2>
                <div className="bg-red-50 border border-red-200 p-3 sm:p-4 rounded-lg mb-4">
                  <div className="flex items-start">
                    <Lock className="h-5 w-5 text-red-600 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-semibold text-red-800 mb-2">Keep Your Information Secure</h3>
                      <ul className="text-xs sm:text-sm text-red-700 space-y-1">
                        <li>• Never share your payment details with anyone</li>
                        <li>• Always log out of your account on shared devices</li>
                        <li>• Use strong, unique passwords for your account</li>
                        <li>• Enable two-factor authentication when available</li>
                        <li>• Regularly review your payment history for unauthorized transactions</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Troubleshooting */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Common Issues & Solutions</h2>
                
                <div className="space-y-3 sm:space-y-4">
                  <div className="border border-gray-200 rounded-lg p-3 sm:p-4">
                    <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2">Payment Method Declined</h3>
                    <p className="text-xs sm:text-sm text-gray-600 mb-2">If your payment is declined, try these solutions:</p>
                    <ul className="text-xs sm:text-sm text-gray-600 space-y-1 ml-4">
                      <li>• Check that your card details are correct</li>
                      <li>• Ensure you have sufficient funds</li>
                      <li>• Contact your bank to verify the transaction</li>
                      <li>• Try a different payment method</li>
                    </ul>
                  </div>
                  
                  <div className="border border-gray-200 rounded-lg p-3 sm:p-4">
                    <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2">Verification Failed</h3>
                    <p className="text-xs sm:text-sm text-gray-600 mb-2">If payment verification fails:</p>
                    <ul className="text-xs sm:text-sm text-gray-600 space-y-1 ml-4">
                      <li>• Double-check your billing address</li>
                      <li>• Ensure your card supports online transactions</li>
                      <li>• Try using a different card</li>
                      <li>• Contact our support team for assistance</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Conclusion */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Need More Help?</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  If you're still having trouble setting up your payment methods, our support team is here to help. We can guide you through the process or troubleshoot any issues you're experiencing.
                </p>
                <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 p-3 sm:p-4 rounded-lg">
                  <h3 className="text-sm sm:text-base font-semibold text-purple-800 mb-2">Contact Support</h3>
                  <p className="text-xs sm:text-sm text-purple-700 mb-3">
                    Our payment specialists are available 24/7 to help you with any payment-related questions or issues.
                  </p>
                  <Link
                    href="/contact-us"
                    className="inline-flex items-center bg-purple-600 text-white px-3 py-2 sm:px-4 sm:py-2 rounded-lg hover:bg-purple-700 transition-colors text-xs sm:text-sm font-medium"
                  >
                    Get Help Now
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
                  Understanding Billing and Invoices
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mb-3">
                  Learn how to view, download, and manage your billing statements and invoices.
                </p>
                <div className="flex items-center text-xs sm:text-sm text-purple-600">
                  <span>Payments & Billing</span>
                  <ArrowLeft className="h-3 w-3 sm:h-4 sm:w-4 ml-2 rotate-180" />
                </div>
              </Link>

              <Link
                href="/help-center/articles/refunds-cancellations"
                className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <h3 className="text-sm sm:text-lg font-semibold text-gray-900 hover:text-purple-600 transition-colors mb-2">
                  Refunds and Cancellations
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mb-3">
                  Everything you need to know about requesting refunds and canceling subscriptions.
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
