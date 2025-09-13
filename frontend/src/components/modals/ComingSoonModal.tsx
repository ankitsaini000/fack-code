"use client";

import React from 'react';
import { X, Clock, Bell, Sparkles } from 'lucide-react';

interface ComingSoonModalProps {
  isOpen: boolean;
  onClose: () => void;
  feature: string;
  description?: string;
}

export const ComingSoonModal: React.FC<ComingSoonModalProps> = ({
  isOpen,
  onClose,
  feature,
  description = "We're working hard to bring you this amazing feature!"
}) => {
  // Add/remove CSS class to body when modal opens/closes
  React.useEffect(() => {
    if (isOpen) {
      document.body.classList.add('coming-soon-modal-open');
    } else {
      document.body.classList.remove('coming-soon-modal-open');
    }
    
    // Cleanup on unmount
    return () => {
      document.body.classList.remove('coming-soon-modal-open');
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-2 sm:p-4">
      <div className="bg-white rounded-xl sm:rounded-2xl max-w-xs sm:max-w-sm w-full mx-2 sm:mx-4 transform transition-all duration-300 scale-100">
        {/* Header */}
        <div className="flex items-center justify-between p-3 sm:p-4 border-b border-gray-100">
          <div className="flex items-center">
            <div className="p-1.5 sm:p-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg mr-2 sm:mr-3">
              <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
            </div>
            <h2 className="text-base sm:text-lg font-bold text-gray-900">Coming Soon!</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-4 w-4 sm:h-5 sm:w-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-3 sm:p-4">
          <div className="text-center mb-4 sm:mb-5">
            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-r from-purple-100 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <Clock className="h-6 w-6 sm:h-7 sm:w-7 text-purple-600" />
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">
              {feature}
            </h3>
            <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4">
              {description}
            </p>
          </div>

          {/* Features Preview */}
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-3 sm:p-4 mb-4 sm:mb-5">
            <h4 className="font-semibold text-gray-900 mb-2 sm:mb-3 flex items-center text-sm sm:text-base">
              <Bell className="h-3 w-3 sm:h-4 sm:w-4 mr-2 text-purple-600" />
              What to Expect
            </h4>
            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-gray-600">
              <li className="flex items-center">
                <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-purple-500 rounded-full mr-2 sm:mr-3"></div>
                Real-time messaging with our support team
              </li>
              <li className="flex items-center">
                <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-purple-500 rounded-full mr-2 sm:mr-3"></div>
                Instant responses to your questions
              </li>
              <li className="flex items-center">
                <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-purple-500 rounded-full mr-2 sm:mr-3"></div>
                File sharing and screen sharing capabilities
              </li>
              <li className="flex items-center">
                <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-purple-500 rounded-full mr-2 sm:mr-3"></div>
                24/7 availability for urgent issues
              </li>
            </ul>
          </div>

          {/* Alternative Options */}
          <div className="space-y-2 sm:space-y-3">
            <p className="text-xs sm:text-sm font-medium text-gray-700 mb-2 sm:mb-3">
              In the meantime, you can:
            </p>
            <div className="space-y-1.5 sm:space-y-2">
              <a
                href="mailto:support@creatormarketplace.com"
                className="flex items-center p-2 sm:p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors group"
              >
                <div className="p-1.5 sm:p-2 bg-blue-500 rounded-lg mr-2 sm:mr-3 group-hover:scale-110 transition-transform">
                  <svg className="h-3 w-3 sm:h-4 sm:w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-blue-900 text-xs sm:text-sm">Email Support</p>
                  <p className="text-xs text-blue-600">Get detailed help via email</p>
                </div>
              </a>
              
              <button
                onClick={() => {
                  onClose();
                  // You can add logic here to open the schedule call modal
                  // For now, we'll just close this modal
                }}
                className="flex items-center p-2 sm:p-3 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors group w-full"
              >
                <div className="p-1.5 sm:p-2 bg-orange-500 rounded-lg mr-2 sm:mr-3 group-hover:scale-110 transition-transform">
                  <svg className="h-3 w-3 sm:h-4 sm:w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-orange-900 text-xs sm:text-sm">Schedule a Call</p>
                  <p className="text-xs text-orange-600">Book a personalized consultation</p>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-3 sm:px-4 py-2 sm:py-3 bg-gray-50 rounded-b-xl sm:rounded-b-2xl">
          <div className="flex items-center justify-center text-xs sm:text-sm text-gray-500">
            <Clock className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
            Expected launch: Q2 2024
          </div>
        </div>
      </div>
    </div>
  );
};
