"use client";

import React, { useState } from "react";
import { Shield, Eye, Lock, Users, CreditCard, MessageSquare, FileText, Globe, Mail, Phone } from "lucide-react";
import { Header } from "../layout/Header";
import { Footer } from "../layout/Footer";

const PrivacyPolicyPage = () => {
  const [activeSection, setActiveSection] = useState("overview");

  const sections = [
    { id: "overview", title: "Overview", icon: <Shield className="w-5 h-5" /> },
    { id: "data-collection", title: "Data Collection", icon: <Eye className="w-5 h-5" /> },
    { id: "data-usage", title: "Data Usage", icon: <Users className="w-5 h-5" /> },
    { id: "data-sharing", title: "Data Sharing", icon: <Globe className="w-5 h-5" /> },
    { id: "security", title: "Security", icon: <Lock className="w-5 h-5" /> },
    { id: "payments", title: "Payment Data", icon: <CreditCard className="w-5 h-5" /> },
    { id: "messaging", title: "Messaging", icon: <MessageSquare className="w-5 h-5" /> },
    { id: "rights", title: "Your Rights", icon: <FileText className="w-5 h-5" /> },
    { id: "contact", title: "Contact Us", icon: <Mail className="w-5 h-5" /> },
  ];

  const renderContent = () => {
    switch (activeSection) {
      case "overview":
        return (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-6 rounded-xl border border-purple-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Privacy Policy Overview</h2>
              <p className="text-gray-700 leading-relaxed">
                At XOND, we are committed to protecting your privacy and ensuring the security of your personal information. 
                This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use 
                our platform to connect creators with brands for collaboration opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Last Updated</h3>
                <p className="text-gray-600">December 2024</p>
              </div>
              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Effective Date</h3>
                <p className="text-gray-600">January 1, 2025</p>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
              <h3 className="text-lg font-semibold text-blue-900 mb-3">Key Principles</h3>
              <ul className="space-y-2 text-blue-800">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  We only collect data necessary for platform functionality
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Your data is encrypted and securely stored
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  You have full control over your personal information
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  We never sell your personal data to third parties
                </li>
              </ul>
            </div>
          </div>
        );

      case "data-collection":
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Information We Collect</h2>
            
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Information</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Full name and username</li>
                  <li>• Email address and phone number</li>
                  <li>• Profile picture and bio</li>
                  <li>• Account type (Creator or Brand)</li>
                  <li>• Verification documents (for payment processing)</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Profile & Portfolio Data</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Skills, expertise, and specializations</li>
                  <li>• Portfolio images, videos, and work samples</li>
                  <li>• Service descriptions and pricing</li>
                  <li>• Availability and location information</li>
                  <li>• Reviews and ratings from collaborations</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Communication Data</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Messages between creators and brands</li>
                  <li>• File attachments and media shared</li>
                  <li>• Collaboration proposals and offers</li>
                  <li>• Feedback and review content</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Technical Data</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• IP address and device information</li>
                  <li>• Browser type and version</li>
                  <li>• Usage patterns and platform interactions</li>
                  <li>• Cookies and similar tracking technologies</li>
                </ul>
              </div>
            </div>
          </div>
        );

      case "data-usage":
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">How We Use Your Information</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Platform Operations</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Facilitating creator-brand connections</li>
                  <li>• Processing payments and transactions</li>
                  <li>• Managing user accounts and profiles</li>
                  <li>• Providing customer support</li>
                  <li>• Ensuring platform security</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Communication & Matching</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Enabling messaging between users</li>
                  <li>• Matching creators with relevant brands</li>
                  <li>• Sending collaboration notifications</li>
                  <li>• Providing search and discovery features</li>
                  <li>• Facilitating project management</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Service Improvement</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Analyzing usage patterns</li>
                  <li>• Improving platform features</li>
                  <li>• Personalizing user experience</li>
                  <li>• Conducting research and analytics</li>
                  <li>• Developing new services</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Legal & Compliance</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Complying with legal obligations</li>
                  <li>• Preventing fraud and abuse</li>
                  <li>• Enforcing terms of service</li>
                  <li>• Protecting user rights and safety</li>
                  <li>• Responding to legal requests</li>
                </ul>
              </div>
            </div>
          </div>
        );

      case "data-sharing":
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Information Sharing</h2>
            
            <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-200 mb-6">
              <h3 className="text-lg font-semibold text-yellow-900 mb-3">We Do NOT Sell Your Data</h3>
              <p className="text-yellow-800">
                We never sell, rent, or trade your personal information to third parties for marketing purposes.
              </p>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">With Other Users</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Profile information visible to potential collaborators</li>
                  <li>• Portfolio and work samples for discovery</li>
                  <li>• Messages and files shared during collaborations</li>
                  <li>• Reviews and ratings (with your consent)</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Service Providers</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Payment processors (Razorpay, Stripe)</li>
                  <li>• Cloud hosting and storage providers</li>
                  <li>• Email and communication services</li>
                  <li>• Analytics and monitoring tools</li>
                  <li>• Customer support platforms</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Legal Requirements</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• When required by law or legal process</li>
                  <li>• To protect our rights and property</li>
                  <li>• To prevent fraud or illegal activities</li>
                  <li>• To protect user safety and security</li>
                  <li>• In case of business transfers or mergers</li>
                </ul>
              </div>
            </div>
          </div>
        );

      case "security":
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Data Security</h2>
            
            <div className="bg-green-50 p-6 rounded-lg border border-green-200">
              <h3 className="text-lg font-semibold text-green-900 mb-3">Security Measures</h3>
              <p className="text-green-800 mb-4">
                We implement industry-standard security measures to protect your personal information.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Technical Safeguards</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• End-to-end encryption for sensitive data</li>
                  <li>• Secure HTTPS connections</li>
                  <li>• Regular security audits and updates</li>
                  <li>• Multi-factor authentication options</li>
                  <li>• Secure data centers and infrastructure</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Access Controls</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Limited access to authorized personnel only</li>
                  <li>• Regular access reviews and monitoring</li>
                  <li>• Employee training on data protection</li>
                  <li>• Incident response procedures</li>
                  <li>• Data backup and recovery systems</li>
                </ul>
              </div>
            </div>

            <div className="bg-red-50 p-6 rounded-lg border border-red-200">
              <h3 className="text-lg font-semibold text-red-900 mb-3">Data Breach Response</h3>
              <p className="text-red-800">
                In the unlikely event of a data breach, we will notify affected users within 72 hours 
                and take immediate steps to secure the platform and investigate the incident.
              </p>
            </div>
          </div>
        );

      case "payments":
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Payment Information</h2>
            
            <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
              <h3 className="text-lg font-semibold text-blue-900 mb-3">Secure Payment Processing</h3>
              <p className="text-blue-800">
                We use industry-leading payment processors to ensure your financial information is 
                handled securely and in compliance with PCI DSS standards.
              </p>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Data Collection</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Bank account details (for creators)</li>
                  <li>• UPI IDs and payment methods (for brands)</li>
                  <li>• Transaction history and records</li>
                  <li>• Billing addresses and tax information</li>
                  <li>• Payment verification documents</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Data Usage</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Processing payments and transactions</li>
                  <li>• Facilitating creator payments</li>
                  <li>• Managing subscription and billing</li>
                  <li>• Preventing fraud and chargebacks</li>
                  <li>• Compliance with financial regulations</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Third-Party Payment Processors</h3>
                <p className="text-gray-700 mb-3">
                  We work with trusted payment processors including:
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li>• Razorpay (India)</li>
                  <li>• Stripe (International)</li>
                  <li>• PayPal (Alternative option)</li>
                </ul>
                <p className="text-gray-600 text-sm mt-3">
                  These processors have their own privacy policies and security measures. 
                  We recommend reviewing their policies for complete transparency.
                </p>
              </div>
            </div>
          </div>
        );

      case "messaging":
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Messaging & Communication</h2>
            
            <div className="bg-purple-50 p-6 rounded-lg border border-purple-200">
              <h3 className="text-lg font-semibold text-purple-900 mb-3">Private Communication</h3>
              <p className="text-purple-800">
                All messages between creators and brands are private and encrypted. 
                We do not monitor or read your conversations unless required for legal or safety reasons.
              </p>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Message Data</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Text messages and conversations</li>
                  <li>• File attachments and media</li>
                  <li>• Message timestamps and read status</li>
                  <li>• Collaboration proposals and offers</li>
                  <li>• Feedback and review content</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Message Privacy</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Messages are only visible to participants</li>
                  <li>• End-to-end encryption for sensitive content</li>
                  <li>• No third-party access to conversations</li>
                  <li>• Secure storage and transmission</li>
                  <li>• Option to delete messages and conversations</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Content Moderation</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Automated scanning for spam and abuse</li>
                  <li>• User reporting system for inappropriate content</li>
                  <li>• Manual review when necessary</li>
                  <li>• Compliance with platform guidelines</li>
                  <li>• Protection against harassment and fraud</li>
                </ul>
              </div>
            </div>
          </div>
        );

      case "rights":
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Your Privacy Rights</h2>
            
            <div className="bg-green-50 p-6 rounded-lg border border-green-200">
              <h3 className="text-lg font-semibold text-green-900 mb-3">Control Your Data</h3>
              <p className="text-green-800">
                You have comprehensive rights regarding your personal information. 
                You can exercise these rights at any time through your account settings or by contacting us.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Access & Portability</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• View all your personal data</li>
                  <li>• Download your data in standard formats</li>
                  <li>• Transfer data to other services</li>
                  <li>• Request data processing information</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Correction & Updates</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Update your profile information</li>
                  <li>• Correct inaccurate data</li>
                  <li>• Modify privacy settings</li>
                  <li>• Change communication preferences</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Deletion & Restriction</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Delete your account and data</li>
                  <li>• Remove specific information</li>
                  <li>• Restrict data processing</li>
                  <li>• Object to certain data uses</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Consent & Withdrawal</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Withdraw consent for data processing</li>
                  <li>• Opt-out of marketing communications</li>
                  <li>• Manage cookie preferences</li>
                  <li>• Control data sharing settings</li>
                </ul>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
              <h3 className="text-lg font-semibold text-blue-900 mb-3">How to Exercise Your Rights</h3>
              <p className="text-blue-800 mb-3">
                You can exercise your privacy rights by:
              </p>
              <ul className="space-y-2 text-blue-800">
                <li>• Using the privacy settings in your account</li>
                <li>• Contacting our support team</li>
                <li>• Sending an email to privacy@xond.com</li>
                <li>• Using the data request forms on our platform</li>
              </ul>
            </div>
          </div>
        );

      case "contact":
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Contact Us</h2>
            
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-6 rounded-xl border border-purple-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Privacy Questions & Concerns</h3>
              <p className="text-gray-700 mb-6">
                If you have any questions about this Privacy Policy, want to exercise your privacy rights, 
                or have concerns about how we handle your data, please don't hesitate to contact us.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <div className="flex items-center mb-4">
                  <Mail className="w-6 h-6 text-purple-600 mr-3" />
                  <h3 className="text-lg font-semibold text-gray-900">Email Support</h3>
                </div>
                <p className="text-gray-600 mb-3">For privacy-related inquiries:</p>
                <a href="mailto:privacy@xond.com" className="text-purple-600 hover:underline font-medium">
                  privacy@xond.com
                </a>
                <p className="text-gray-500 text-sm mt-2">Response within 24-48 hours</p>
              </div>

              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <div className="flex items-center mb-4">
                  <Phone className="w-6 h-6 text-purple-600 mr-3" />
                  <h3 className="text-lg font-semibold text-gray-900">General Support</h3>
                </div>
                <p className="text-gray-600 mb-3">For general platform support:</p>
                <a href="mailto:support@xond.com" className="text-purple-600 hover:underline font-medium">
                  support@xond.com
                </a>
                <p className="text-gray-500 text-sm mt-2">Available 24/7</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Data Protection Officer</h3>
              <p className="text-gray-700 mb-4">
                For complex privacy matters or data protection concerns, you can contact our Data Protection Officer:
              </p>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-800 font-medium">Data Protection Officer</p>
                <p className="text-gray-600">XOND Platform</p>
                <a href="mailto:dpo@xond.com" className="text-purple-600 hover:underline">
                  dpo@xond.com
                </a>
              </div>
            </div>

            <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-200">
              <h3 className="text-lg font-semibold text-yellow-900 mb-3">Policy Updates</h3>
              <p className="text-yellow-800">
                We may update this Privacy Policy from time to time. We will notify you of any material changes 
                by email or through a notice on our platform. Your continued use of our services after such 
                changes constitutes acceptance of the updated policy.
              </p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header />

      {/* Page Header */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Privacy Policy
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Your privacy is important to us. Learn how we collect, use, and protect your information 
              on the XOND platform.
            </p>
            <div className="mt-6 flex items-center justify-center space-x-4 text-sm text-gray-500">
              <span>Last updated: December 2024</span>
              <span>•</span>
              <span>Effective: January 1, 2025</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="sticky top-8">
              <nav className="space-y-2">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                      activeSection === section.id
                        ? "bg-purple-100 text-purple-700 border border-purple-200"
                        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                    }`}
                  >
                    {section.icon}
                    {section.title}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8">
              {renderContent()}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export { PrivacyPolicyPage };
