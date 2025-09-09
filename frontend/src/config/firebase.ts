import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

// Your Firebase configuration
// Replace these values with your actual Firebase project credentials
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSyCAAW2qWLl0Rj6sIjVRRbDeHALA3AEYcEE",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "otp-mobile-15311.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "otp-mobile-15311",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "otp-mobile-15311.firebasestorage.app",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "464966250467",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "1:464966250467:web:578583d0ffd40799b4bad6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication with reCAPTCHA Enterprise support
export const auth = getAuth(app);

// Configure reCAPTCHA Enterprise if available
if (typeof window !== 'undefined') {
  // Set reCAPTCHA Enterprise site key if available
  const recaptchaSiteKey = process.env.NEXT_PUBLIC_RECAPTCHA_ENTERPRISE_SITE_KEY;
  if (recaptchaSiteKey) {
    // This will be used by Firebase Auth for reCAPTCHA Enterprise
    (window as any).recaptchaEnterpriseSiteKey = recaptchaSiteKey;
  }
}

export default app;
