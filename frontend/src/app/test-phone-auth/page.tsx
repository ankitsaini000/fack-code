'use client';

import React, { useState } from 'react';
import PhoneAuthModal from '../../components/modals/PhoneAuthModal';
import { Phone, Smartphone, Link } from 'lucide-react';

export default function TestPhoneAuthPage() {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isSignupModalOpen, setIsSignupModalOpen] = useState(false);
  const [isLinkModalOpen, setIsLinkModalOpen] = useState(false);
  const [lastSuccess, setLastSuccess] = useState<string>('');

  const handleSuccess = (phoneNumber: string) => {
    setLastSuccess(phoneNumber);
    // You can add additional logic here like redirecting or updating user state
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Firebase Phone OTP Authentication
          </h1>
          <p className="text-xl text-gray-600">
            Test the phone authentication functionality with different modes
          </p>
        </div>

        {lastSuccess && (
          <div className="mb-8 p-4 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-green-800">
              <strong>Success!</strong> Phone number {lastSuccess} was verified successfully.
            </p>
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-6">
          {/* Login Mode */}
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <div className="text-center mb-4">
              <Phone className="w-12 h-12 text-blue-600 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Sign In</h3>
              <p className="text-gray-600 text-sm">
                Use phone number to sign in to your existing account
              </p>
            </div>
            <button
              onClick={() => setIsLoginModalOpen(true)}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
            >
              Sign In with Phone
            </button>
          </div>

          {/* Signup Mode */}
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <div className="text-center mb-4">
              <Smartphone className="w-12 h-12 text-green-600 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Sign Up</h3>
              <p className="text-gray-600 text-sm">
                Create a new account using your phone number
              </p>
            </div>
            <button
              onClick={() => setIsSignupModalOpen(true)}
              className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-green-700 focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors"
            >
              Sign Up with Phone
            </button>
          </div>

          {/* Link Mode */}
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <div className="text-center mb-4">
              <Link className="w-12 h-12 text-purple-600 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Link Phone</h3>
              <p className="text-gray-600 text-sm">
                Link a phone number to your existing account
              </p>
            </div>
            <button
              onClick={() => setIsLinkModalOpen(true)}
              className="w-full bg-purple-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-purple-700 focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-colors"
            >
              Link Phone Number
            </button>
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-12 bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Setup Instructions</h3>
          <div className="space-y-3 text-gray-600">
            <p>1. <strong>Firebase Configuration:</strong> Update the Firebase config in <code className="bg-gray-100 px-2 py-1 rounded">src/config/firebase.ts</code> with your project credentials</p>
            <p>2. <strong>Environment Variables:</strong> Create a <code className="bg-gray-100 px-2 py-1 rounded">.env.local</code> file with your Firebase config</p>
            <p>3. <strong>Phone Numbers:</strong> Use test phone numbers for development (Firebase provides test numbers)</p>
            <p>4. <strong>reCAPTCHA:</strong> The invisible reCAPTCHA will be automatically set up</p>
          </div>
        </div>

        {/* Modals */}
        <PhoneAuthModal
          isOpen={isLoginModalOpen}
          onClose={() => setIsLoginModalOpen(false)}
          onSuccess={handleSuccess}
          mode="login"
          title="Sign In with Phone"
        />

        <PhoneAuthModal
          isOpen={isSignupModalOpen}
          onClose={() => setIsSignupModalOpen(false)}
          onSuccess={handleSuccess}
          mode="signup"
          title="Sign Up with Phone"
        />

        <PhoneAuthModal
          isOpen={isLinkModalOpen}
          onClose={() => setIsLinkModalOpen(false)}
          onSuccess={handleSuccess}
          mode="link"
          title="Link Phone Number"
        />
      </div>
    </div>
  );
}
