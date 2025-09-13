"use client";

import React, { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ScheduleCallModal } from '@/components/modals/ScheduleCallModal';
import { ComingSoonModal } from '@/components/modals/ComingSoonModal';
import { 
  Mail, 
  MapPin, 
  Clock, 
  MessageCircle, 
  Send, 
  CheckCircle, 
  AlertCircle,
  HelpCircle,
  Users,
  Shield,
  CreditCard,
  Globe,
  Star,
  ArrowRight,
  ExternalLink,
  Calendar,
  Headphones
} from 'lucide-react';

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  category: string;
  message: string;
  phone?: string;
}

const contactCategories = [
  { value: 'general', label: 'General Inquiry', icon: MessageCircle, color: 'bg-blue-500' },
  { value: 'support', label: 'Technical Support', icon: HelpCircle, color: 'bg-green-500' },
  { value: 'billing', label: 'Billing & Payments', icon: CreditCard, color: 'bg-purple-500' },
  { value: 'partnership', label: 'Partnership', icon: Users, color: 'bg-orange-500' },
  { value: 'security', label: 'Security & Privacy', icon: Shield, color: 'bg-red-500' },
  { value: 'feedback', label: 'Feedback', icon: Star, color: 'bg-yellow-500' }
];

const contactMethods = [
  {
    icon: Mail,
    title: 'Email Support',
    description: 'Get detailed help via email',
    contact: 'support@creatormarketplace.com',
    responseTime: 'Within 24 hours',
    color: 'bg-blue-500',
    href: 'mailto:support@creatormarketplace.com'
  },
  {
    icon: MessageCircle,
    title: 'Live Chat',
    description: 'Chat with our support team',
    contact: 'Available 9 AM - 6 PM EST',
    responseTime: 'Instant response',
    color: 'bg-green-500',
    href: '/chat'
  },
  {
    icon: Calendar,
    title: 'Schedule a Call',
    description: 'Book a personalized consultation',
    contact: 'Book online',
    responseTime: 'Flexible scheduling',
    color: 'bg-orange-500',
    href: '#'
  }
];

const faqData = [
  {
    question: "How quickly will I receive a response?",
    answer: "We typically respond to all inquiries within 24 hours during business days. For urgent technical issues, we have priority support available.",
    category: "Response Time"
  },
  {
    question: "What information should I include in my message?",
    answer: "Please include your account details (if applicable), a clear description of your issue or question, and any relevant screenshots or error messages.",
    category: "General"
  },
  {
    question: "How can I schedule a call?",
    answer: "You can schedule a personalized consultation by clicking the 'Schedule a Call' option above. We'll arrange a time that works best for you.",
    category: "Support"
  },
  {
    question: "How can I report a security issue?",
    answer: "For security-related concerns, please use the 'Security & Privacy' category in our contact form or email security@creatormarketplace.com directly.",
    category: "Security"
  },
  {
    question: "Can I get help with my creator profile?",
    answer: "Absolutely! Our support team can help you optimize your profile, troubleshoot issues, and provide guidance on best practices.",
    category: "Creator Support"
  },
  {
    question: "What if I need help with payments?",
    answer: "For billing and payment issues, select 'Billing & Payments' category for priority handling by our finance team.",
    category: "Billing"
  }
];

const quickHelpLinks = [
  {
    title: 'Help Center',
    description: 'Browse our comprehensive help articles',
    href: '/help-center',
    icon: HelpCircle,
    color: 'bg-blue-500'
  },
  {
    title: 'How It Works',
    description: 'Learn about our platform and processes',
    href: '/how-it-works',
    icon: Globe,
    color: 'bg-green-500'
  },
  {
    title: 'Creator Guidelines',
    description: 'Best practices for creators',
    href: '/creator-guidelines',
    icon: Star,
    color: 'bg-purple-500'
  },
  {
    title: 'Success Stories',
    description: 'See how others have succeeded',
    href: '/success-stories',
    icon: Users,
    color: 'bg-orange-500'
  }
];

export default function ContactUsPage() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    category: 'general',
    message: '',
    phone: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Partial<ContactFormData>>({});
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [isComingSoonModalOpen, setIsComingSoonModalOpen] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: Partial<ContactFormData> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Send data to backend
      const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
      const response = await fetch(`${API_URL}/contact-form`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone?.trim(),
          category: formData.category,
          subject: formData.subject.trim(),
          message: formData.message.trim()
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.log('Validation errors:', errorData.errors);
        
        // If there are specific validation errors, show the first one
        if (errorData.errors && errorData.errors.length > 0) {
          throw new Error(errorData.errors[0].msg || 'Validation failed');
        }
        
        throw new Error(errorData.message || 'Failed to submit contact form');
      }

      const result = await response.json();
      console.log('Contact form submitted successfully:', result);
      
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        subject: '',
        category: 'general',
        message: '',
        phone: ''
      });
    } catch (error) {
      console.error('Error submitting contact form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: keyof ContactFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-20">
            <div className="text-center">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-3 sm:mb-4">
                Get in Touch
              </h1>
              <p className="text-base sm:text-lg lg:text-xl text-purple-100 mb-6 sm:mb-8 max-w-3xl mx-auto px-4">
                We're here to help! Reach out to our support team for assistance, questions, or feedback.
              </p>
              
              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-2 sm:gap-4 lg:gap-8 mt-8 sm:mt-12">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2 sm:p-4">
                  <div className="text-lg sm:text-2xl lg:text-3xl font-bold text-white">24h</div>
                  <div className="text-purple-100 text-xs sm:text-sm">Response Time</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2 sm:p-4">
                  <div className="text-lg sm:text-2xl lg:text-3xl font-bold text-white">99%</div>
                  <div className="text-purple-100 text-xs sm:text-sm">Satisfaction Rate</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2 sm:p-4">
                  <div className="text-lg sm:text-2xl lg:text-3xl font-bold text-white">24/7</div>
                  <div className="text-purple-100 text-xs sm:text-sm">Support Available</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          {/* Contact Methods */}
          <div className="mb-12 sm:mb-16">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
                Choose Your Preferred Contact Method
              </h2>
              <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto px-4">
                Multiple ways to reach us - pick what works best for you
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {contactMethods.map((method, index) => (
                <div
                  key={index}
                  onClick={() => {
                    if (method.title === 'Schedule a Call') {
                      setIsScheduleModalOpen(true);
                    } else if (method.title === 'Live Chat') {
                      setIsComingSoonModalOpen(true);
                    } else if (method.href !== '#') {
                      window.open(method.href, '_blank');
                    }
                  }}
                  className="bg-white rounded-xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 group cursor-pointer"
                >
                  <div className="flex items-center mb-3 sm:mb-4">
                    <div className={`p-2 sm:p-3 rounded-lg ${method.color} text-white mr-3 sm:mr-4 group-hover:scale-110 transition-transform duration-300`}>
                      <method.icon className="h-5 w-5 sm:h-6 sm:w-6" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-semibold text-gray-900 group-hover:text-purple-600 transition-colors">
                        {method.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-600">{method.description}</p>
                    </div>
                  </div>
                  <div className="space-y-1 sm:space-y-2">
                    <div className="text-xs sm:text-sm font-medium text-gray-900">{method.contact}</div>
                    <div className="text-xs text-gray-500 flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {method.responseTime}
                    </div>
                  </div>
                  <div className="mt-3 sm:mt-4 flex items-center text-purple-600 font-medium text-xs sm:text-sm group-hover:text-purple-700">
                    <span>Get Started</span>
                    <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4 ml-1 sm:ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 mb-12 sm:mb-16">
            <div>
              <div className="bg-white rounded-2xl p-4 sm:p-6 lg:p-8 shadow-lg border border-gray-100">
                <div className="mb-6 sm:mb-8">
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
                    Send us a Message
                  </h2>
                  <p className="text-sm sm:text-base text-gray-600">
                    Fill out the form below and we'll get back to you as soon as possible.
                  </p>
                </div>

                {submitStatus === 'success' && (
                  <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-green-50 border border-green-200 rounded-lg flex items-center">
                    <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-green-500 mr-2 sm:mr-3" />
                    <div>
                      <h3 className="text-green-800 font-medium text-sm sm:text-base">Message Sent Successfully!</h3>
                      <p className="text-green-600 text-xs sm:text-sm">We'll get back to you within 24 hours.</p>
                    </div>
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-red-50 border border-red-200 rounded-lg flex items-center">
                    <AlertCircle className="h-4 w-4 sm:h-5 sm:w-5 text-red-500 mr-2 sm:mr-3" />
                    <div>
                      <h3 className="text-red-800 font-medium text-sm sm:text-base">Error Sending Message</h3>
                      <p className="text-red-600 text-xs sm:text-sm">Please try again or contact us directly.</p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        className={`w-full px-3 sm:px-4 py-2 sm:py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors text-sm sm:text-base ${
                          errors.name ? 'border-red-300' : 'border-gray-300'
                        }`}
                        placeholder="Enter your full name"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs sm:text-sm text-red-600">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className={`w-full px-3 sm:px-4 py-2 sm:py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors text-sm sm:text-base ${
                          errors.email ? 'border-red-300' : 'border-gray-300'
                        }`}
                        placeholder="Enter your email"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs sm:text-sm text-red-600">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                      Phone Number (Optional)
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors text-sm sm:text-base"
                      placeholder="Enter your phone number"
                    />
                  </div>

                  <div>
                    <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                      Category *
                    </label>
                    <select
                      id="category"
                      value={formData.category}
                      onChange={(e) => handleInputChange('category', e.target.value)}
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors text-sm sm:text-base"
                    >
                      {contactCategories.map((category) => (
                        <option key={category.value} value={category.value}>
                          {category.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      value={formData.subject}
                      onChange={(e) => handleInputChange('subject', e.target.value)}
                      className={`w-full px-3 sm:px-4 py-2 sm:py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors text-sm sm:text-base ${
                        errors.subject ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="Brief description of your inquiry"
                    />
                    {errors.subject && (
                      <p className="mt-1 text-xs sm:text-sm text-red-600">{errors.subject}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      className={`w-full px-3 sm:px-4 py-2 sm:py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors resize-none text-sm sm:text-base ${
                        errors.message ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="Please provide details about your inquiry..."
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs sm:text-sm text-red-600">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-2 sm:py-3 px-4 sm:px-6 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center text-sm sm:text-base"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 sm:h-5 sm:w-5 border-b-2 border-white mr-2"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-6 sm:space-y-8">
              <div className="bg-white rounded-2xl p-4 sm:p-6 lg:p-8 shadow-lg border border-gray-100">
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6">Contact Information</h3>
                
                <div className="space-y-4 sm:space-y-6">
                  <div className="flex items-start">
                    <div className="p-2 sm:p-3 bg-blue-100 rounded-lg mr-3 sm:mr-4">
                      <Mail className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 text-sm sm:text-base">Email</h4>
                      <p className="text-gray-600 text-sm sm:text-base">support@creatormarketplace.com</p>
                      <p className="text-xs sm:text-sm text-gray-500">General inquiries and support</p>
                    </div>
                  </div>


                  <div className="flex items-start">
                    <div className="p-2 sm:p-3 bg-purple-100 rounded-lg mr-3 sm:mr-4">
                      <MapPin className="h-5 w-5 sm:h-6 sm:w-6 text-purple-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 text-sm sm:text-base">Office</h4>
                      <p className="text-gray-600 text-sm sm:text-base">123 Creator Street</p>
                      <p className="text-gray-600 text-sm sm:text-base">San Francisco, CA 94105</p>
                      <p className="text-xs sm:text-sm text-gray-500">United States</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="p-2 sm:p-3 bg-orange-100 rounded-lg mr-3 sm:mr-4">
                      <Clock className="h-5 w-5 sm:h-6 sm:w-6 text-orange-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 text-sm sm:text-base">Business Hours</h4>
                      <p className="text-gray-600 text-sm sm:text-base">Monday - Friday: 9:00 AM - 6:00 PM EST</p>
                      <p className="text-gray-600 text-sm sm:text-base">Saturday: 10:00 AM - 4:00 PM EST</p>
                      <p className="text-xs sm:text-sm text-gray-500">Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Help Links */}
              <div className="bg-white rounded-2xl p-4 sm:p-6 lg:p-8 shadow-lg border border-gray-100">
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6">Quick Help</h3>
                <div className="space-y-3 sm:space-y-4">
                  {quickHelpLinks.map((link, index) => (
                    <a
                      key={index}
                      href={link.href}
                      className="flex items-center p-3 sm:p-4 rounded-lg hover:bg-gray-50 transition-colors group"
                    >
                      <div className={`p-2 rounded-lg ${link.color} text-white mr-3 sm:mr-4 group-hover:scale-110 transition-transform`}>
                        <link.icon className="h-4 w-4 sm:h-5 sm:w-5" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900 group-hover:text-purple-600 transition-colors text-sm sm:text-base">
                          {link.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-gray-600">{link.description}</p>
                      </div>
                      <ExternalLink className="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 group-hover:text-purple-600 transition-colors" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mb-12 sm:mb-16">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto px-4">
                Quick answers to common questions about our support and services
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {faqData.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-4 sm:p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="flex items-start mb-2 sm:mb-3">
                    <div className="p-2 bg-purple-100 rounded-lg mr-3 sm:mr-4">
                      <HelpCircle className="h-4 w-4 sm:h-5 sm:w-5 text-purple-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1 sm:mb-2">
                        {faq.question}
                      </h3>
                      <p className="text-sm sm:text-base text-gray-600 mb-2 sm:mb-3">{faq.answer}</p>
                      <span className="inline-block px-2 sm:px-3 py-1 bg-purple-100 text-purple-600 text-xs sm:text-sm font-medium rounded-full">
                        {faq.category}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-6 sm:p-8 lg:p-12 text-white text-center">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-3 sm:mb-4">
                Still Need Help?
              </h2>
              <p className="text-base sm:text-lg lg:text-xl text-purple-100 mb-6 sm:mb-8 px-4">
                Our dedicated support team is here to help you succeed. Don't hesitate to reach out!
              </p>
              <div className="flex justify-center">
                <a
                  href="mailto:support@creatormarketplace.com"
                  className="bg-white text-purple-600 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center text-base sm:text-lg"
                >
                  <Mail className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                  Email Us Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Schedule Call Modal */}
      <ScheduleCallModal 
        isOpen={isScheduleModalOpen} 
        onClose={() => setIsScheduleModalOpen(false)} 
      />
      
      {/* Coming Soon Modal */}
      <ComingSoonModal 
        isOpen={isComingSoonModalOpen} 
        onClose={() => setIsComingSoonModalOpen(false)}
        feature="Live Chat"
        description="We're working hard to bring you real-time chat support with our team!"
      />
      
      <Footer />
    </>
  );
}
