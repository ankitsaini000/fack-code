"use client";

import { X, Loader2 } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import PhoneAuth from "./PhoneAuth";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialView?: "login" | "register";
  onLogin?: (identifier: string, password: string) => Promise<void>;
  onSignup?: (userData: { email: string; password: string; fullName: string; username?: string; role?: string }) => Promise<void>;
}

type ViewType = "login" | "register" | "phone";

export const AuthModal = ({
  isOpen,
  onClose,
  initialView = "login",
  onLogin,
  onSignup,
}: AuthModalProps) => {
  const router = useRouter();
  const [view, setView] = useState<ViewType>(initialView || "login");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [phoneSuccess, setPhoneSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Get form data
      const formData = new FormData(e.target as HTMLFormElement);
      const email = formData.get('email') as string;
      const password = formData.get('password') as string;
      const fullName = formData.get('fullName') as string;

      if (view === 'login') {
        if (onLogin) {
          await onLogin(email, password);
        } else {
          // Fallback to simulation if no login function provided
          await new Promise((resolve) => setTimeout(resolve, 1500));
        }
      } else {
        if (onSignup) {
          await onSignup({
            email,
            password,
            fullName,
            role: 'brand' // Default role for modal signup
          });
        } else {
          // Fallback to simulation if no signup function provided
          await new Promise((resolve) => setTimeout(resolve, 1500));
        }
      }

      setIsLoading(false);
      setIsSuccess(true);

      // Redirect after success message
      setTimeout(() => {
        onClose();
        setIsSuccess(false);
        router.push("/dashboard"); // Redirect to dashboard
      }, 2000);
    } catch (error) {
      console.error('Authentication error:', error);
      setIsLoading(false);
      // Handle error - you might want to show an error message
    }
  };

  // Show success message
  if (isSuccess) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl w-full max-w-md p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8 text-green-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Success!</h2>
          <p className="text-gray-600">You will be redirected shortly...</p>
        </div>
      </div>
    );
  }

  // Show phone authentication view
  if (view === 'phone') {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl w-full max-w-md relative">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="p-8">
            {/* Back Button */}
            <button
              onClick={() => setView(initialView)}
              className="flex items-center text-gray-600 hover:text-gray-800 mb-4"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to {initialView === 'login' ? 'Sign In' : 'Sign Up'}
            </button>

            {/* Phone Authentication Component */}
            <PhoneAuth
              mode={initialView === 'login' ? 'login' : 'signup'}
              onSuccess={(phoneNumber) => {
                setPhoneSuccess(true);
                setTimeout(() => {
                  onClose();
                  setPhoneSuccess(false);
                  router.push("/dashboard");
                }, 2000);
              }}
              onCancel={() => setView(initialView)}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-md relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-8">
          {/* Title */}
          <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">
            {view === "login" ? "Welcome Back" : "Create Account"}
          </h2>
          <p className="text-gray-600 text-center mb-8">
            {view === "login"
              ? "Sign in to your account to continue"
              : "Join our community of creators"}
          </p>

          {/* Social Login Buttons */}
          <div className="space-y-3 mb-6">
            <button className="w-full flex items-center justify-center gap-3 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <img
                src="https://www.google.com/favicon.ico"
                alt="Google"
                className="w-5 h-5"
              />
              <span className="text-gray-700">Continue with Google</span>
            </button>
            
            {/* Phone Authentication Button */}
            <button 
              onClick={() => setView('phone')}
              className="w-full flex items-center justify-center gap-3 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.948V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="text-gray-700">Continue with Phone</span>
            </button>
          </div>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">
                Or continue with
              </span>
            </div>
          </div>

          {/* Form */}
          <form className="space-y-4" onSubmit={handleSubmit}>
            {view === "register" && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                  placeholder="Enter your name"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                placeholder="Enter your password"
              />
            </div>

            {view === "login" && (
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded text-purple-600" />
                  <span className="text-gray-600">Remember me</span>
                </label>
                <button
                  type="button"
                  className="text-purple-600 hover:text-purple-700"
                >
                  Forgot password?
                </button>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2 px-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Please wait...
                </>
              ) : view === "login" ? (
                "Sign In"
              ) : (
                "Create Account"
              )}
            </button>
          </form>

          {/* Switch View */}
          <p className="mt-6 text-center text-sm text-gray-600">
            {view === "login"
              ? "Don't have an account?"
              : "Already have an account?"}
            <button
              onClick={() => setView(view === "login" ? "register" : "login")}
              className="ml-1 text-purple-600 hover:text-purple-700 font-medium"
            >
              {view === "login" ? "Sign up" : "Sign in"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};
