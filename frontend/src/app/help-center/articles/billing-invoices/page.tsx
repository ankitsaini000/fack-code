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
  FileText,
  Download,
  Eye,
  AlertCircle,
  TrendingUp,
  DollarSign,
  Receipt,
  CreditCard,
  Calendar as CalendarIcon
} from "lucide-react";

export default function BillingInvoicesArticle() {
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
                  <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                  Popular
                </div>
              </div>
              
              <h1 className="text-lg sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2 sm:mb-4">
                Billing and Invoices
              </h1>
              <p className="text-xs sm:text-lg text-gray-600 leading-relaxed">
                Understanding your billing statements and invoices for better financial tracking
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
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Track Your Financial Activity</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  The billing section provides a comprehensive view of all your financial transactions, earnings, and expenses. You can view detailed invoices, download receipts, and track your payment history in one convenient location.
                </p>
                <div className="bg-blue-50 border-l-4 border-blue-400 p-3 sm:p-4 rounded-r-lg">
                  <div className="flex items-start">
                    <FileText className="h-5 w-5 text-blue-600 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-semibold text-blue-800 mb-1">Complete Financial Records</h3>
                      <p className="text-xs sm:text-sm text-blue-700">
                        All your transactions are automatically recorded and organized for easy access and tax preparation.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Understanding Your Billing Dashboard */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Understanding Your Billing Dashboard</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Your billing dashboard provides an overview of your financial activity:
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6">
                  <div className="bg-green-50 border border-green-200 p-3 sm:p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <DollarSign className="h-5 w-5 text-green-600 mr-2" />
                      <h3 className="text-sm sm:text-base font-semibold text-green-800">Earnings Summary</h3>
                    </div>
                    <ul className="text-xs sm:text-sm text-green-700 space-y-1">
                      <li>• Total earnings this month</li>
                      <li>• Pending payments</li>
                      <li>• Completed transactions</li>
                      <li>• Earnings by campaign</li>
                    </ul>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 p-3 sm:p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <Receipt className="h-5 w-5 text-blue-600 mr-2" />
                      <h3 className="text-sm sm:text-base font-semibold text-blue-800">Transaction History</h3>
                    </div>
                    <ul className="text-xs sm:text-sm text-blue-700 space-y-1">
                      <li>• All payment records</li>
                      <li>• Invoice downloads</li>
                      <li>• Payment status tracking</li>
                      <li>• Date and amount details</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Types of Invoices */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Types of Invoices and Statements</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Different types of financial documents are generated based on your activities:
                </p>
                
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-start p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <FileText className="h-4 w-4 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-1">Earnings Invoices</h3>
                      <p className="text-xs sm:text-sm text-gray-600">Generated when you receive payments from campaigns, collaborations, or other earnings.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <CreditCard className="h-4 w-4 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-1">Subscription Invoices</h3>
                      <p className="text-xs sm:text-sm text-gray-600">Monthly or annual billing statements for premium features and services.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <Receipt className="h-4 w-4 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-1">Transaction Receipts</h3>
                      <p className="text-xs sm:text-sm text-gray-600">Individual receipts for specific transactions, purchases, or service fees.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <CalendarIcon className="h-4 w-4 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-1">Monthly Statements</h3>
                      <p className="text-xs sm:text-sm text-gray-600">Comprehensive monthly summaries of all your financial activity and account status.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Accessing Your Invoices */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Accessing Your Invoices</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Follow these steps to view and download your invoices:
                </p>
                
                {/* Step 1 */}
                <div className="mb-4 sm:mb-6">
                  <h3 className="text-sm sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3 flex items-center">
                    <span className="bg-purple-600 text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-xs sm:text-sm font-bold mr-2 sm:mr-3">1</span>
                    Navigate to Billing Section
                  </h3>
                  <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-3">
                    Go to your account dashboard and click on the "Billing" or "Invoices" section.
                  </p>
                  <div className="bg-gray-50 p-3 sm:p-4 rounded-lg">
                    <p className="text-xs sm:text-sm text-gray-600">
                      <strong>Path:</strong> Dashboard → Billing → View Invoices
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="mb-4 sm:mb-6">
                  <h3 className="text-sm sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3 flex items-center">
                    <span className="bg-purple-600 text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-xs sm:text-sm font-bold mr-2 sm:mr-3">2</span>
                    Filter and Search
                  </h3>
                  <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-3">
                    Use filters to find specific invoices by date range, amount, or transaction type.
                  </p>
                  <div className="bg-blue-50 border border-blue-200 p-3 sm:p-4 rounded-lg">
                    <h4 className="text-xs sm:text-sm font-medium text-blue-800 mb-2">Available Filters:</h4>
                    <ul className="text-xs sm:text-sm text-blue-700 space-y-1">
                      <li>• Date range (last 30 days, 3 months, 1 year)</li>
                      <li>• Transaction type (earnings, payments, fees)</li>
                      <li>• Amount range</li>
                      <li>• Payment status (completed, pending, failed)</li>
                    </ul>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="mb-4 sm:mb-6">
                  <h3 className="text-sm sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3 flex items-center">
                    <span className="bg-purple-600 text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-xs sm:text-sm font-bold mr-2 sm:mr-3">3</span>
                    View and Download
                  </h3>
                  <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-3">
                    Click on any invoice to view details or download it as a PDF.
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div className="bg-green-50 border border-green-200 p-3 sm:p-4 rounded-lg">
                      <div className="flex items-center mb-2">
                        <Eye className="h-4 w-4 text-green-600 mr-2" />
                        <h4 className="text-xs sm:text-sm font-medium text-green-800">View Online</h4>
                      </div>
                      <p className="text-xs sm:text-sm text-green-700">Click to view invoice details in your browser</p>
                    </div>

                    <div className="bg-purple-50 border border-purple-200 p-3 sm:p-4 rounded-lg">
                      <div className="flex items-center mb-2">
                        <Download className="h-4 w-4 text-purple-600 mr-2" />
                        <h4 className="text-xs sm:text-sm font-medium text-purple-800">Download PDF</h4>
                      </div>
                      <p className="text-xs sm:text-sm text-purple-700">Save invoice as PDF for your records</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Understanding Invoice Details */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Understanding Invoice Details</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Each invoice contains important information about your transactions:
                </p>
                
                <div className="bg-gray-50 p-3 sm:p-4 rounded-lg mb-4">
                  <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-3">Invoice Information Includes:</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div>
                      <h4 className="text-xs sm:text-sm font-medium text-gray-800 mb-2">Basic Details:</h4>
                      <ul className="text-xs sm:text-sm text-gray-600 space-y-1">
                        <li>• Invoice number and date</li>
                        <li>• Your account information</li>
                        <li>• Transaction description</li>
                        <li>• Payment method used</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-medium text-gray-800 mb-2">Financial Details:</h4>
                      <ul className="text-xs sm:text-sm text-gray-600 space-y-1">
                        <li>• Gross amount earned</li>
                        <li>• Platform fees (if applicable)</li>
                        <li>• Net amount received</li>
                        <li>• Tax information</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Email Notifications */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Email Notifications</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Stay informed about your financial activity with automatic email notifications:
                </p>
                
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-start p-3 sm:p-4 bg-blue-50 rounded-lg">
                    <CheckCircle className="h-4 w-4 text-blue-500 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-1">Payment Received</h3>
                      <p className="text-xs sm:text-sm text-gray-600">Instant notification when payments are deposited to your account.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start p-3 sm:p-4 bg-green-50 rounded-lg">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-1">Invoice Generated</h3>
                      <p className="text-xs sm:text-sm text-gray-600">Email with invoice details and download link for your records.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start p-3 sm:p-4 bg-purple-50 rounded-lg">
                    <CheckCircle className="h-4 w-4 text-purple-500 mr-3 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-1">Monthly Summary</h3>
                      <p className="text-xs sm:text-sm text-gray-600">Monthly overview of your earnings and financial activity.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tax and Record Keeping */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Tax and Record Keeping</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Proper record keeping is essential for tax purposes and financial planning:
                </p>
                
                <div className="bg-yellow-50 border border-yellow-200 p-3 sm:p-4 rounded-lg mb-4">
                  <div className="flex items-start">
                    <AlertCircle className="h-4 w-4 text-yellow-600 mr-2 mt-0.5" />
                    <div>
                      <h3 className="text-sm sm:text-base font-semibold text-yellow-800 mb-2">Important for Tax Purposes:</h3>
                      <ul className="text-xs sm:text-sm text-yellow-700 space-y-1">
                        <li>• Download and save all invoices</li>
                        <li>• Keep records of all earnings and expenses</li>
                        <li>• Track business-related deductions</li>
                        <li>• Maintain organized financial records</li>
                      </ul>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div className="bg-green-50 border border-green-200 p-3 sm:p-4 rounded-lg">
                    <h3 className="text-sm sm:text-base font-semibold text-green-800 mb-2">Record Keeping Tips</h3>
                    <ul className="text-xs sm:text-sm text-green-700 space-y-1">
                      <li>• Download invoices monthly</li>
                      <li>• Organize by date and category</li>
                      <li>• Keep both digital and physical copies</li>
                      <li>• Use accounting software if needed</li>
                    </ul>
                  </div>
                  
                  <div className="bg-blue-50 border border-blue-200 p-3 sm:p-4 rounded-lg">
                    <h3 className="text-sm sm:text-base font-semibold text-blue-800 mb-2">Export Options</h3>
                    <ul className="text-xs sm:text-sm text-blue-700 space-y-1">
                      <li>• PDF downloads for individual invoices</li>
                      <li>• CSV exports for bulk data</li>
                      <li>• Monthly summary reports</li>
                      <li>• Annual tax documents</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Conclusion */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Stay on Top of Your Finances</h2>
                <p className="text-xs sm:text-base text-gray-700 leading-relaxed mb-4">
                  Regular monitoring of your billing statements and invoices helps you track your earnings, manage your finances, and stay prepared for tax season. All your financial records are easily accessible and organized for your convenience.
                </p>
                <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 p-3 sm:p-4 rounded-lg">
                  <h3 className="text-sm sm:text-base font-semibold text-purple-800 mb-2">Access Your Billing Dashboard</h3>
                  <p className="text-xs sm:text-sm text-purple-700 mb-3">
                    View your invoices, download receipts, and track your financial activity in one place.
                  </p>
                  <Link
                    href="/billing"
                    className="inline-flex items-center bg-purple-600 text-white px-3 py-2 sm:px-4 sm:py-2 rounded-lg hover:bg-purple-700 transition-colors text-xs sm:text-sm font-medium"
                  >
                    View Billing Dashboard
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
                href="/help-center/articles/payment-methods"
                className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <h3 className="text-sm sm:text-lg font-semibold text-gray-900 hover:text-purple-600 transition-colors mb-2">
                  Payment Methods
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mb-3">
                  How to add and manage your payment options for seamless transactions.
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
                  How to request refunds and cancel subscriptions with proper documentation.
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
