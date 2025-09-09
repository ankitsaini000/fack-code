import admin from 'firebase-admin';
import path from 'path';

// Firebase Admin configuration
const initializeFirebaseAdmin = () => {
  try {
    // Check if Firebase Admin is already initialized
    if (admin.apps.length > 0) {
      console.log('Firebase Admin already initialized');
      return admin.app();
    }

    // Set default project ID if not provided
    const projectId = process.env.FIREBASE_PROJECT_ID || 'otp-mobile-15311';
    console.log('Using Firebase project ID:', projectId);

    // Initialize Firebase Admin with service account
    // For production, use service account key file or environment variables
    const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT_KEY 
      ? JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY)
      : null;

    if (serviceAccount) {
      // Initialize with service account from environment variable
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
        projectId: projectId
      });
      console.log('Firebase Admin initialized with service account from environment');
    } else {
      // For development, try to use service account file
      const serviceAccountPath = path.join(__dirname, '../../firebase-service-account.json');
      
      try {
        admin.initializeApp({
          credential: admin.credential.cert(serviceAccountPath),
          projectId: projectId
        });
        console.log('Firebase Admin initialized with service account file');
      } catch (fileError) {
        console.warn('Service account file not found, using application default credentials');
        // Fallback to application default credentials (for Google Cloud environments)
        admin.initializeApp({
          projectId: projectId
        });
      }
    }

    return admin.app();
  } catch (error) {
    console.error('Error initializing Firebase Admin:', error);
    throw error;
  }
};

// Initialize Firebase Admin
initializeFirebaseAdmin();

// Export Firebase Auth
export const firebaseAuth = admin.auth();

// Export Firebase Admin
export default admin;
