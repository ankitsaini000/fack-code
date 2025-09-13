'use client';

import React from 'react';
import { ArrowLeft, FileText, Shield, Users, CreditCard, AlertTriangle } from 'lucide-react';
import Link from 'next/link';

const TermsOfService = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const tableOfContents = [
    { id: 'acceptance', title: 'Acceptance of Terms', icon: FileText },
    { id: 'services', title: 'Description of Services', icon: Users },
    { id: 'user-accounts', title: 'User Accounts', icon: Shield },
    { id: 'user-responsibilities', title: 'User Responsibilities', icon: AlertTriangle },
    { id: 'payment-terms', title: 'Payment Terms', icon: CreditCard },
    { id: 'intellectual-property', title: 'Intellectual Property', icon: FileText },
    { id: 'privacy', title: 'Privacy Policy', icon: Shield },
    { id: 'prohibited-uses', title: 'Prohibited Uses', icon: AlertTriangle },
    { id: 'termination', title: 'Termination', icon: FileText },
    { id: 'disclaimers', title: 'Disclaimers', icon: AlertTriangle },
    { id: 'limitation-liability', title: 'Limitation of Liability', icon: Shield },
    { id: 'governing-law', title: 'Governing Law', icon: FileText },
    { id: 'changes', title: 'Changes to Terms', icon: FileText },
    { id: 'contact', title: 'Contact Information', icon: Users }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center space-x-4">
            <Link 
              href="/"
              className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Home
            </Link>
          </div>
          <div className="mt-6">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Terms of Service
            </h1>
            <p className="mt-2 text-lg text-gray-600">
              Last updated: {new Date().toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Table of Contents - Desktop */}
          <div className="hidden lg:block">
            <div className="sticky top-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Table of Contents</h2>
              <nav className="space-y-2">
                {tableOfContents.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className="flex items-center w-full text-left px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
                    >
                      <Icon className="h-4 w-4 mr-2 flex-shrink-0" />
                      <span className="truncate">{item.title}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sm:p-8">
              
              {/* Introduction */}
              <div className="mb-8">
                <p className="text-gray-700 leading-relaxed">
                  Welcome to our platform. These Terms of Service ("Terms") govern your use of our website, 
                  mobile application, and related services (collectively, the "Service") operated by our company 
                  ("we," "us," or "our").
                </p>
                <p className="text-gray-700 leading-relaxed mt-4">
                  By accessing or using our Service, you agree to be bound by these Terms. If you disagree 
                  with any part of these terms, then you may not access the Service.
                </p>
              </div>

              {/* Section 1: Acceptance of Terms */}
              <section id="acceptance" className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <FileText className="h-6 w-6 mr-3 text-blue-600" />
                  1. Acceptance of Terms
                </h2>
                <div className="prose prose-gray max-w-none">
                  <p className="text-gray-700 leading-relaxed mb-4">
                    By accessing and using this Service, you accept and agree to be bound by the terms and 
                    provision of this agreement. Additionally, when using this Service's particular services, 
                    you shall be subject to any posted guidelines or rules applicable to such services.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    Any participation in this Service will constitute acceptance of this agreement. If you do 
                    not agree to abide by the above, please do not use this Service.
                  </p>
                </div>
              </section>

              {/* Section 2: Description of Services */}
              <section id="services" className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <Users className="h-6 w-6 mr-3 text-blue-600" />
                  2. Description of Services
                </h2>
                <div className="prose prose-gray max-w-none">
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Our Service provides a platform for connecting influencers, brands, and service providers. 
                    We facilitate transactions, communications, and collaborations between users of our platform.
                  </p>
                  <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                    <li>Influencer marketplace and discovery</li>
                    <li>Brand collaboration management</li>
                    <li>Payment processing and escrow services</li>
                    <li>Communication and messaging tools</li>
                    <li>Analytics and reporting features</li>
                    <li>Content management and delivery</li>
                  </ul>
                </div>
              </section>

              {/* Section 3: User Accounts */}
              <section id="user-accounts" className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <Shield className="h-6 w-6 mr-3 text-blue-600" />
                  3. User Accounts
                </h2>
                <div className="prose prose-gray max-w-none">
                  <p className="text-gray-700 leading-relaxed mb-4">
                    To access certain features of the Service, you may be required to create an account. 
                    You are responsible for:
                  </p>
                  <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-4">
                    <li>Providing accurate, current, and complete information</li>
                    <li>Maintaining the security of your password and account</li>
                    <li>All activities that occur under your account</li>
                    <li>Notifying us immediately of any unauthorized use</li>
                  </ul>
                  <p className="text-gray-700 leading-relaxed">
                    We reserve the right to refuse service, terminate accounts, or remove content at our 
                    sole discretion.
                  </p>
                </div>
              </section>

              {/* Section 4: User Responsibilities */}
              <section id="user-responsibilities" className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <AlertTriangle className="h-6 w-6 mr-3 text-blue-600" />
                  4. User Responsibilities
                </h2>
                <div className="prose prose-gray max-w-none">
                  <p className="text-gray-700 leading-relaxed mb-4">
                    As a user of our Service, you agree to:
                  </p>
                  <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-4">
                    <li>Use the Service only for lawful purposes</li>
                    <li>Respect the rights and privacy of other users</li>
                    <li>Provide accurate and truthful information</li>
                    <li>Comply with all applicable laws and regulations</li>
                    <li>Not engage in fraudulent or deceptive practices</li>
                    <li>Not upload or share inappropriate content</li>
                    <li>Not attempt to gain unauthorized access to the Service</li>
                  </ul>
                </div>
              </section>

              {/* Section 5: Payment Terms */}
              <section id="payment-terms" className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <CreditCard className="h-6 w-6 mr-3 text-blue-600" />
                  5. Payment Terms
                </h2>
                <div className="prose prose-gray max-w-none">
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Payment terms for our Service include:
                  </p>
                  <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-4">
                    <li>All fees are non-refundable unless otherwise specified</li>
                    <li>Payment is due upon service delivery or as agreed</li>
                    <li>We may charge processing fees for transactions</li>
                    <li>Disputed charges must be reported within 30 days</li>
                    <li>We reserve the right to change pricing with notice</li>
                  </ul>
                  <p className="text-gray-700 leading-relaxed">
                    By using our payment services, you agree to our payment processing terms and 
                    authorize us to charge your payment method for applicable fees.
                  </p>
                </div>
              </section>

              {/* Section 6: Intellectual Property */}
              <section id="intellectual-property" className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <FileText className="h-6 w-6 mr-3 text-blue-600" />
                  6. Intellectual Property
                </h2>
                <div className="prose prose-gray max-w-none">
                  <p className="text-gray-700 leading-relaxed mb-4">
                    The Service and its original content, features, and functionality are and will remain 
                    the exclusive property of our company and its licensors. The Service is protected by 
                    copyright, trademark, and other laws.
                  </p>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    You retain ownership of content you create and share through the Service, but grant us 
                    a license to use, display, and distribute such content as necessary to provide the Service.
                  </p>
                </div>
              </section>

              {/* Section 7: Privacy Policy */}
              <section id="privacy" className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <Shield className="h-6 w-6 mr-3 text-blue-600" />
                  7. Privacy Policy
                </h2>
                <div className="prose prose-gray max-w-none">
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Your privacy is important to us. Our Privacy Policy explains how we collect, use, 
                    and protect your information when you use our Service.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    By using our Service, you agree to the collection and use of information in accordance 
                    with our Privacy Policy.
                  </p>
                </div>
              </section>

              {/* Section 8: Prohibited Uses */}
              <section id="prohibited-uses" className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <AlertTriangle className="h-6 w-6 mr-3 text-blue-600" />
                  8. Prohibited Uses
                </h2>
                <div className="prose prose-gray max-w-none">
                  <p className="text-gray-700 leading-relaxed mb-4">
                    You may not use our Service:
                  </p>
                  <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-4">
                    <li>For any unlawful purpose or to solicit others to perform unlawful acts</li>
                    <li>To violate any international, federal, provincial, or state regulations, rules, laws, or local ordinances</li>
                    <li>To infringe upon or violate our intellectual property rights or the intellectual property rights of others</li>
                    <li>To harass, abuse, insult, harm, defame, slander, disparage, intimidate, or discriminate</li>
                    <li>To submit false or misleading information</li>
                    <li>To upload or transmit viruses or any other type of malicious code</li>
                    <li>To spam, phish, pharm, pretext, spider, crawl, or scrape</li>
                    <li>For any obscene or immoral purpose</li>
                    <li>To interfere with or circumvent the security features of the Service</li>
                  </ul>
                </div>
              </section>

              {/* Section 9: Termination */}
              <section id="termination" className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <FileText className="h-6 w-6 mr-3 text-blue-600" />
                  9. Termination
                </h2>
                <div className="prose prose-gray max-w-none">
                  <p className="text-gray-700 leading-relaxed mb-4">
                    We may terminate or suspend your account and bar access to the Service immediately, 
                    without prior notice or liability, under our sole discretion, for any reason whatsoever 
                    and without limitation, including but not limited to a breach of the Terms.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    If you wish to terminate your account, you may simply discontinue using the Service 
                    or contact us to request account deletion.
                  </p>
                </div>
              </section>

              {/* Section 10: Disclaimers */}
              <section id="disclaimers" className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <AlertTriangle className="h-6 w-6 mr-3 text-blue-600" />
                  10. Disclaimers
                </h2>
                <div className="prose prose-gray max-w-none">
                  <p className="text-gray-700 leading-relaxed mb-4">
                    The information on this Service is provided on an "as is" basis. To the fullest extent 
                    permitted by law, this Company:
                  </p>
                  <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-4">
                    <li>Excludes all representations and warranties relating to this Service and its contents</li>
                    <li>Excludes all liability for damages arising out of or in connection with your use of this Service</li>
                    <li>Does not guarantee the accuracy, completeness, or timeliness of information</li>
                    <li>Reserves the right to modify or discontinue the Service at any time</li>
                  </ul>
                </div>
              </section>

              {/* Section 11: Limitation of Liability */}
              <section id="limitation-liability" className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <Shield className="h-6 w-6 mr-3 text-blue-600" />
                  11. Limitation of Liability
                </h2>
                <div className="prose prose-gray max-w-none">
                  <p className="text-gray-700 leading-relaxed mb-4">
                    In no event shall our company, nor its directors, employees, partners, agents, suppliers, 
                    or affiliates, be liable for any indirect, incidental, special, consequential, or punitive 
                    damages, including without limitation, loss of profits, data, use, goodwill, or other 
                    intangible losses, resulting from your use of the Service.
                  </p>
                </div>
              </section>

              {/* Section 12: Governing Law */}
              <section id="governing-law" className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <FileText className="h-6 w-6 mr-3 text-blue-600" />
                  12. Governing Law
                </h2>
                <div className="prose prose-gray max-w-none">
                  <p className="text-gray-700 leading-relaxed">
                    These Terms shall be interpreted and governed by the laws of the jurisdiction in which 
                    our company is incorporated, without regard to its conflict of law provisions. Our failure 
                    to enforce any right or provision of these Terms will not be considered a waiver of those rights.
                  </p>
                </div>
              </section>

              {/* Section 13: Changes to Terms */}
              <section id="changes" className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <FileText className="h-6 w-6 mr-3 text-blue-600" />
                  13. Changes to Terms
                </h2>
                <div className="prose prose-gray max-w-none">
                  <p className="text-gray-700 leading-relaxed">
                    We reserve the right, at our sole discretion, to modify or replace these Terms at any time. 
                    If a revision is material, we will provide at least 30 days notice prior to any new terms 
                    taking effect. What constitutes a material change will be determined at our sole discretion.
                  </p>
                </div>
              </section>

              {/* Section 14: Contact Information */}
              <section id="contact" className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <Users className="h-6 w-6 mr-3 text-blue-600" />
                  14. Contact Information
                </h2>
                <div className="prose prose-gray max-w-none">
                  <p className="text-gray-700 leading-relaxed mb-4">
                    If you have any questions about these Terms of Service, please contact us:
                  </p>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-gray-700">
                      <strong>Email:</strong> legal@yourcompany.com<br />
                      <strong>Address:</strong> Your Company Address<br />
                      <strong>Phone:</strong> +1 (555) 123-4567
                    </p>
                  </div>
                </div>
              </section>

              {/* Footer */}
              <div className="mt-12 pt-8 border-t border-gray-200">
                <p className="text-sm text-gray-500 text-center">
                  By using our Service, you acknowledge that you have read and understood these Terms of Service 
                  and agree to be bound by them.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Table of Contents */}
      <div className="lg:hidden bg-white border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <details className="group">
            <summary className="flex items-center justify-between cursor-pointer text-lg font-semibold text-gray-900">
              Table of Contents
              <svg className="w-5 h-5 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </summary>
            <nav className="mt-4 space-y-2">
              {tableOfContents.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="flex items-center w-full text-left px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
                  >
                    <Icon className="h-4 w-4 mr-2 flex-shrink-0" />
                    <span className="truncate">{item.title}</span>
                  </button>
                );
              })}
            </nav>
          </details>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
