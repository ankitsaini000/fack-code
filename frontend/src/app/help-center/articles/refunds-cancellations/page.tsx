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
  RotateCcw,
  X,
  AlertCircle,
  TrendingUp,
  DollarSign,
  FileText,
  CreditCard,
  Calendar as CalendarIcon,
  Shield
} from "lucide-react";

export default function RefundsCancellationsArticle() {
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
                Refunds and Cancellations
              </h1>
              <p className="text-xs sm:text-lg text-gray-600 leading-relaxed">
                How to request refunds and cancel subscriptions with proper documentation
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
                <span>Updated 5 days ago</span>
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
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Understanding Refunds and Cancellations</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Creator Marketplace provides flexible refund and cancellation policies to ensure customer satisfaction. Whether you need to request a refund for a purchase or cancel a subscription, we've made the process simple and transparent.
                </p>
                <div className="bg-green-50 border-l-4 border-green-400 p-3 sm:p-4 rounded-r-lg">
                  <div className="flex items-start">
                    <Shield className="h-5 w-5 text-green-600 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-semibold text-green-800 mb-1">Customer-First Policy</h3>
                      <p className="text-xs sm:text-sm text-green-700">
                        We offer a 30-day refund window for most purchases and flexible cancellation options for subscriptions.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Refund Policy */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Refund Policy</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Our refund policy covers different types of transactions and services:
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6">
                  <div className="bg-green-50 border border-green-200 p-3 sm:p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                      <h3 className="text-sm sm:text-base font-semibold text-green-800">Eligible for Refund</h3>
                    </div>
                    <ul className="text-xs sm:text-sm text-green-700 space-y-1">
                      <li>• Premium subscriptions (within 30 days)</li>
                      <li>• One-time purchases</li>
                      <li>• Service fees (if service not provided)</li>
                      <li>• Duplicate charges</li>
                      <li>• Technical issues preventing use</li>
                    </ul>
                  </div>

                  <div className="bg-red-50 border border-red-200 p-3 sm:p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <X className="h-5 w-5 text-red-600 mr-2" />
                      <h3 className="text-sm sm:text-base font-semibold text-red-800">Not Eligible</h3>
                    </div>
                    <ul className="text-xs sm:text-sm text-red-700 space-y-1">
                      <li>• Completed campaign payments</li>
                      <li>• Services already delivered</li>
                      <li>• Refunds requested after 30 days</li>
                      <li>• Violation of terms of service</li>
                      <li>• Third-party service charges</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Requesting a Refund */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">How to Request a Refund</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Follow these steps to request a refund for eligible transactions:
                </p>
                
                {/* Step 1 */}
                <div className="mb-4 sm:mb-6">
                  <h3 className="text-sm sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3 flex items-center">
                    <span className="bg-purple-600 text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-xs sm:text-sm font-bold mr-2 sm:mr-3">1</span>
                    Locate Your Transaction
                  </h3>
                  <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-3">
                    Go to your billing dashboard and find the transaction you want to refund.
                  </p>
                  <div className="bg-gray-50 p-3 sm:p-4 rounded-lg">
                    <p className="text-xs sm:text-sm text-gray-600">
                      <strong>Path:</strong> Dashboard → Billing → Transaction History → Select Transaction
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="mb-4 sm:mb-6">
                  <h3 className="text-sm sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3 flex items-center">
                    <span className="bg-purple-600 text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-xs sm:text-sm font-bold mr-2 sm:mr-3">2</span>
                    Click Request Refund
                  </h3>
                  <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-3">
                    Look for the "Request Refund" button on the transaction details page.
                  </p>
                  <div className="bg-blue-50 border border-blue-200 p-3 sm:p-4 rounded-lg">
                    <h4 className="text-xs sm:text-sm font-medium text-blue-800 mb-2">Refund Button Location:</h4>
                    <ul className="text-xs sm:text-sm text-blue-700 space-y-1">
                      <li>• Transaction details page</li>
                      <li>• Invoice view</li>
                      <li>• Billing dashboard</li>
                      <li>• Email receipt</li>
                    </ul>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="mb-4 sm:mb-6">
                  <h3 className="text-sm sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3 flex items-center">
                    <span className="bg-purple-600 text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-xs sm:text-sm font-bold mr-2 sm:mr-3">3</span>
                    Provide Refund Reason
                  </h3>
                  <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-3">
                    Select a reason for your refund request and provide additional details if needed.
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div className="bg-green-50 border border-green-200 p-3 sm:p-4 rounded-lg">
                      <h4 className="text-xs sm:text-sm font-medium text-green-800 mb-2">Common Reasons:</h4>
                      <ul className="text-xs sm:text-sm text-green-700 space-y-1">
                        <li>• Changed mind</li>
                        <li>• Technical issues</li>
                        <li>• Duplicate charge</li>
                        <li>• Service not as described</li>
                      </ul>
                    </div>

                    <div className="bg-purple-50 border border-purple-200 p-3 sm:p-4 rounded-lg">
                      <h4 className="text-xs sm:text-sm font-medium text-purple-800 mb-2">Additional Info:</h4>
                      <ul className="text-xs sm:text-sm text-purple-700 space-y-1">
                        <li>• Describe the issue</li>
                        <li>• Provide screenshots</li>
                        <li>• Include error messages</li>
                        <li>• Explain expected outcome</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="mb-4 sm:mb-6">
                  <h3 className="text-sm sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3 flex items-center">
                    <span className="bg-purple-600 text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-xs sm:text-sm font-bold mr-2 sm:mr-3">4</span>
                    Submit and Wait for Review
                  </h3>
                  <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-3">
                    Submit your refund request and wait for our team to review it.
                  </p>
                  <div className="bg-yellow-50 border border-yellow-200 p-3 sm:p-4 rounded-lg">
                    <div className="flex items-start">
                      <AlertCircle className="h-4 w-4 text-yellow-600 mr-2 mt-0.5" />
                      <div>
                        <h4 className="text-xs sm:text-sm font-medium text-yellow-800 mb-1">Processing Time:</h4>
                        <p className="text-xs sm:text-sm text-yellow-700">
                          Refund requests are typically processed within 3-5 business days. You'll receive email updates throughout the process.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cancelling Subscriptions */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Cancelling Subscriptions</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  You can cancel your subscription at any time. Here's how to do it:
                </p>
                
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-start p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <CalendarIcon className="h-4 w-4 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-1">Access Subscription Settings</h3>
                      <p className="text-xs sm:text-sm text-gray-600">Go to your account settings and navigate to the subscription or billing section.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <X className="h-4 w-4 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-1">Click Cancel Subscription</h3>
                      <p className="text-xs sm:text-sm text-gray-600">Find the "Cancel Subscription" button and click it to start the cancellation process.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <AlertCircle className="h-4 w-4 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-1">Confirm Cancellation</h3>
                      <p className="text-xs sm:text-sm text-gray-600">Confirm your cancellation and choose when you want it to take effect.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-1">Receive Confirmation</h3>
                      <p className="text-xs sm:text-sm text-gray-600">You'll receive an email confirmation of your cancellation with the effective date.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cancellation Options */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Cancellation Options</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  When cancelling a subscription, you have different options for when the cancellation takes effect:
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div className="bg-green-50 border border-green-200 p-3 sm:p-4 rounded-lg">
                    <h3 className="text-sm sm:text-base font-semibold text-green-800 mb-2">Immediate Cancellation</h3>
                    <ul className="text-xs sm:text-sm text-green-700 space-y-1">
                      <li>• Cancels immediately</li>
                      <li>• No further charges</li>
                      <li>• Access ends immediately</li>
                      <li>• No refund for current period</li>
                    </ul>
                  </div>
                  
                  <div className="bg-blue-50 border border-blue-200 p-3 sm:p-4 rounded-lg">
                    <h3 className="text-sm sm:text-base font-semibold text-blue-800 mb-2">End of Billing Period</h3>
                    <ul className="text-xs sm:text-sm text-blue-700 space-y-1">
                      <li>• Cancels at period end</li>
                      <li>• Keep access until then</li>
                      <li>• No additional charges</li>
                      <li>• Best value option</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Refund Processing */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Refund Processing</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Once your refund is approved, here's what happens next:
                </p>
                
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-start p-3 sm:p-4 bg-blue-50 rounded-lg">
                    <CheckCircle className="h-4 w-4 text-blue-500 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-1">Refund Approved</h3>
                      <p className="text-xs sm:text-sm text-gray-600">You'll receive an email notification confirming your refund has been approved.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start p-3 sm:p-4 bg-green-50 rounded-lg">
                    <DollarSign className="h-4 w-4 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-1">Processing Time</h3>
                      <p className="text-xs sm:text-sm text-gray-600">Refunds are typically processed within 3-10 business days, depending on your payment method.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start p-3 sm:p-4 bg-purple-50 rounded-lg">
                    <CreditCard className="h-4 w-4 text-purple-500 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-1">Payment Method</h3>
                      <p className="text-xs sm:text-sm text-gray-600">Refunds are issued to the original payment method used for the transaction.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start p-3 sm:p-4 bg-orange-50 rounded-lg">
                    <FileText className="h-4 w-4 text-orange-500 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-1">Refund Receipt</h3>
                      <p className="text-xs sm:text-sm text-gray-600">You'll receive a refund receipt via email for your records and tax purposes.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Important Notes */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Important Notes</h2>
                
                <div className="space-y-3 sm:space-y-4">
                  <div className="border border-gray-200 rounded-lg p-3 sm:p-4">
                    <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2">30-Day Refund Window</h3>
                    <p className="text-xs sm:text-sm text-gray-600">Most refunds must be requested within 30 days of the original transaction date.</p>
                  </div>
                  
                  <div className="border border-gray-200 rounded-lg p-3 sm:p-4">
                    <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2">Original Payment Method</h3>
                    <p className="text-xs sm:text-sm text-gray-600">Refunds are always issued to the original payment method used for the purchase.</p>
                  </div>
                  
                  <div className="border border-gray-200 rounded-lg p-3 sm:p-4">
                    <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2">Subscription Access</h3>
                    <p className="text-xs sm:text-sm text-gray-600">When you cancel a subscription, you retain access until the end of your current billing period.</p>
                  </div>
                  
                  <div className="border border-gray-200 rounded-lg p-3 sm:p-4">
                    <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2">Contact Support</h3>
                    <p className="text-xs sm:text-sm text-gray-600">If you have questions about refunds or cancellations, contact our support team for assistance.</p>
                  </div>
                </div>
              </div>

              {/* Conclusion */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Need Help with Refunds or Cancellations?</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Our customer support team is here to help with any questions about refunds or subscription cancellations. We're committed to making the process as smooth as possible.
                </p>
                <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 p-3 sm:p-4 rounded-lg">
                  <h3 className="text-sm sm:text-base font-semibold text-purple-800 mb-2">Get Support</h3>
                  <p className="text-xs sm:text-sm text-purple-700 mb-3">
                    Contact our support team if you need help with refunds, cancellations, or have any billing questions.
                  </p>
                  <Link
                    href="/support"
                    className="inline-flex items-center bg-purple-600 text-white px-3 py-2 sm:px-4 sm:py-2 rounded-lg hover:bg-purple-700 transition-colors text-xs sm:text-sm font-medium"
                  >
                    Contact Support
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
