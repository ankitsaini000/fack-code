"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.firebaseAuth = void 0;
const firebase_admin_1 = __importDefault(require("firebase-admin"));
const path_1 = __importDefault(require("path"));
// Firebase Admin configuration
const initializeFirebaseAdmin = () => {
    try {
        // Check if Firebase Admin is already initialized
        if (firebase_admin_1.default.apps.length > 0) {
            console.log('Firebase Admin already initialized');
            return firebase_admin_1.default.app();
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
            firebase_admin_1.default.initializeApp({
                credential: firebase_admin_1.default.credential.cert(serviceAccount),
                projectId: projectId
            });
            console.log('Firebase Admin initialized with service account from environment');
        }
        else {
            // For development, try to use service account file
            const serviceAccountPath = path_1.default.join(__dirname, '../../firebase-service-account.json');
            try {
                firebase_admin_1.default.initializeApp({
                    credential: firebase_admin_1.default.credential.cert(serviceAccountPath),
                    projectId: projectId
                });
                console.log('Firebase Admin initialized with service account file');
            }
            catch (fileError) {
                console.warn('Service account file not found, using application default credentials');
                // Fallback to application default credentials (for Google Cloud environments)
                firebase_admin_1.default.initializeApp({
                    projectId: projectId
                });
            }
        }
        return firebase_admin_1.default.app();
    }
    catch (error) {
        console.error('Error initializing Firebase Admin:', error);
        throw error;
    }
};
// Initialize Firebase Admin
initializeFirebaseAdmin();
// Export Firebase Auth
exports.firebaseAuth = firebase_admin_1.default.auth();
// Export Firebase Admin
exports.default = firebase_admin_1.default;
