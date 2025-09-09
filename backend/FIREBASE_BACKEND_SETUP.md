# Firebase Backend Setup Guide

## Overview

This guide will help you set up Firebase Phone OTP authentication on the backend. The backend uses Firebase Admin SDK to verify tokens sent from the frontend.

## What Has Been Implemented

✅ **Firebase Admin SDK** - Server-side Firebase integration
✅ **Phone Authentication Controller** - Handles token verification and user management
✅ **User Model Updates** - Added Firebase UID and phone number fields
✅ **Authentication Routes** - Complete API endpoints for phone auth
✅ **Middleware** - Firebase token verification middleware

## Files Created/Modified

### New Files:
- `src/config/firebase.ts` - Firebase Admin configuration
- `src/controllers/phoneAuthController.ts` - Phone authentication logic
- `src/routes/phoneAuthRoutes.ts` - API routes
- `src/middleware/firebaseAuth.ts` - Firebase token verification middleware

### Modified Files:
- `src/models/User.ts` - Added Firebase UID and phone number fields
- `src/app.ts` - Added phone auth routes
- `package.json` - Added firebase-admin dependency

## Environment Variables Needed

Add these to your `.env` file:

```bash
# Firebase Configuration (Backend)
FIREBASE_PROJECT_ID=your-firebase-project-id

# Option 1: Service Account Key as JSON string
FIREBASE_SERVICE_ACCOUNT_KEY={"type":"service_account","project_id":"...complete-json..."}

# Option 2: Or place firebase-service-account.json file in backend root directory
```

## Firebase Service Account Setup

### Method 1: Environment Variable (Recommended for Production)

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Go to Project Settings (gear icon) > Service accounts
4. Click "Generate new private key"
5. Download the JSON file
6. Copy the entire JSON content as a string to `FIREBASE_SERVICE_ACCOUNT_KEY`

### Method 2: Service Account File (Good for Development)

1. Download the service account JSON file from Firebase Console
2. Rename it to `firebase-service-account.json`
3. Place it in your backend root directory (same level as package.json)
4. Make sure it's in your .gitignore file

## API Endpoints

The following endpoints are now available:

### 1. Verify Phone Token (Public)
```http
POST /api/auth/phone/verify
Content-Type: application/json

{
  "firebaseToken": "firebase-id-token-from-frontend",
  "phoneNumber": "+1234567890",
  "userData": {
    "fullName": "John Doe",
    "email": "john@example.com",
    "role": "creator"
  }
}
```

**Response:**
```json
{
  "success": true,
  "message": "Phone authentication successful",
  "token": "jwt-token-for-your-app",
  "user": {
    "_id": "user-id",
    "fullName": "John Doe",
    "email": "john@example.com",
    "phoneNumber": "+1234567890",
    "phoneVerified": true,
    "role": "creator"
  }
}
```

### 2. Link Phone to Existing User (Private)
```http
POST /api/auth/phone/link
Authorization: Bearer your-app-jwt-token
Content-Type: application/json

{
  "firebaseToken": "firebase-id-token"
}
```

### 3. Get Phone Status (Private)
```http
GET /api/auth/phone/status
Authorization: Bearer your-app-jwt-token
```

**Response:**
```json
{
  "success": true,
  "phoneLinked": true,
  "phoneVerified": true,
  "phoneNumber": "+1234567890"
}
```

### 4. Unlink Phone (Private)
```http
DELETE /api/auth/phone/unlink
Authorization: Bearer your-app-jwt-token
```

## Integration Flow

### Frontend to Backend Flow:

1. **Frontend** sends OTP via Firebase
2. **Frontend** receives Firebase ID token
3. **Frontend** sends Firebase token to your backend `/api/auth/phone/verify`
4. **Backend** verifies token with Firebase Admin SDK
5. **Backend** creates/updates user in your database
6. **Backend** returns your app's JWT token
7. **Frontend** uses your JWT token for subsequent requests

### Example Frontend Integration:

```typescript
// After Firebase OTP verification in frontend
const handlePhoneVerification = async (firebaseUser: any) => {
  try {
    const firebaseToken = await firebaseUser.getIdToken();
    
    const response = await fetch('/api/auth/phone/verify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        firebaseToken,
        phoneNumber: firebaseUser.phoneNumber,
        userData: {
          fullName: 'User Name',
          role: 'creator'
        }
      })
    });

    const data = await response.json();
    
    if (data.success) {
      // Store your app's JWT token
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      // Redirect to dashboard
    }
  } catch (error) {
    console.error('Phone verification failed:', error);
  }
};
```

## Security Features

- **Firebase Admin SDK** verifies tokens server-side
- **JWT Tokens** for your app's authentication
- **Phone Number Uniqueness** prevents duplicate accounts
- **User Linking** supports adding phone to existing accounts
- **Token Validation** ensures only verified phone numbers

## Testing

### Test the API endpoints:

1. **Start your backend server**
2. **Use Postman or curl to test endpoints**
3. **Frontend integration** - the frontend components will automatically use these endpoints

### Example curl test:
```bash
curl -X POST http://localhost:5000/api/auth/phone/verify \
  -H "Content-Type: application/json" \
  -d '{
    "firebaseToken": "your-firebase-token",
    "phoneNumber": "+1234567890",
    "userData": {
      "fullName": "Test User",
      "role": "creator"
    }
  }'
```

## Database Schema Updates

The User model now includes:

```typescript
interface IUser {
  // ... existing fields
  
  // Firebase Phone Authentication
  firebaseUid?: string;        // Firebase user ID
  phoneNumber?: string;        // Verified phone number
  phoneVerified?: boolean;     // Verification status
  loginMethod?: 'email' | 'facebook' | 'phone'; // Login method
}
```

## Troubleshooting

### Common Issues:

1. **"Firebase Admin not initialized"**
   - Check your Firebase service account setup
   - Verify FIREBASE_PROJECT_ID is set
   - Ensure service account JSON is valid

2. **"Invalid Firebase token"**
   - Check frontend is sending correct token
   - Verify token hasn't expired
   - Ensure project IDs match between frontend and backend

3. **"Phone number already exists"**
   - Phone numbers must be unique
   - Use the link endpoint for existing users

### Debug Mode:

Enable detailed logging by adding to your environment:
```bash
DEBUG=firebase:*
```

## Production Deployment

1. **Environment Variables** - Set all required env vars
2. **Service Account** - Use environment variable method
3. **Security** - Ensure service account JSON is not in version control
4. **CORS** - Update CORS settings for your domain
5. **Rate Limiting** - Consider adding rate limiting to auth endpoints

## Ready for Integration! 🚀

Your backend is now ready to handle Firebase Phone OTP authentication. The system provides:

- ✅ Complete Firebase token verification
- ✅ User creation and management
- ✅ JWT token generation for your app
- ✅ Phone number linking for existing users
- ✅ Secure API endpoints
- ✅ Error handling and validation

Just configure your Firebase service account and you're ready to go!
