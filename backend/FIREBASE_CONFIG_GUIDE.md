# 🔥 Where to Find Firebase Configuration Values

## Overview

This guide shows you exactly where to find all the Firebase configuration values you need for both frontend and backend setup.

## Firebase Console Access

🌐 **Firebase Console**: https://console.firebase.google.com/

## Step-by-Step Configuration Setup

### Step 1: Create/Select Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Create a project"** or select your existing project
3. Follow the setup wizard
4. Note your **Project ID** (you'll need this)

### Step 2: Enable Phone Authentication

1. In your Firebase project, click **"Authentication"** in the left sidebar
2. Click **"Sign-in method"** tab
3. Find **"Phone"** in the list and click on it
4. Toggle the **"Enable"** switch
5. Click **"Save"**

### Step 3: Frontend Configuration (Client-side)

#### Get Web App Configuration

1. In Firebase Console, click the **gear icon** ⚙️ (Project Settings)
2. Scroll down to **"Your apps"** section
3. If you don't have a web app, click **"Add app"** and select **"Web"** (</>)
4. Register your app with a nickname (e.g., "My Influencer App")
5. Copy the configuration object that looks like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "my-project-12345.firebaseapp.com",
  projectId: "my-project-12345",
  storageBucket: "my-project-12345.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdefghijklmnop"
};
```

#### Frontend Environment Variables

Create `frontend/.env.local`:

```bash
# Copy these values from the Firebase config object above
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXX
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=my-project-12345.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=my-project-12345
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=my-project-12345.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789012
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789012:web:abcdefghijklmnop
```

**Where each value comes from:**
- `apiKey` → `NEXT_PUBLIC_FIREBASE_API_KEY`
- `authDomain` → `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `projectId` → `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `storageBucket` → `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `messagingSenderId` → `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `appId` → `NEXT_PUBLIC_FIREBASE_APP_ID`

### Step 4: Backend Configuration (Server-side)

#### Get Service Account Key

1. In Firebase Console, click the **gear icon** ⚙️ (Project Settings)
2. Click **"Service accounts"** tab
3. Click **"Generate new private key"**
4. A JSON file will be downloaded that looks like this:

```json
{
  "type": "service_account",
  "project_id": "my-project-12345",
  "private_key_id": "abcdef123456...",
  "private_key": "-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BA...\n-----END PRIVATE KEY-----\n",
  "client_email": "firebase-adminsdk-xyz@my-project-12345.iam.gserviceaccount.com",
  "client_id": "123456789012345678901",
  "auth_uri": "https://accounts.google.com/o/oauth2/auth",
  "token_uri": "https://oauth2.googleapis.com/token",
  "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
  "client_x509_cert_url": "https://www.googleapis.com/robot/v1/metadata/x509/firebase-adminsdk-xyz%40my-project-12345.iam.gserviceaccount.com"
}
```

#### Backend Environment Variables

Add to your `backend/.env`:

```bash
# Firebase Backend Configuration
FIREBASE_PROJECT_ID=my-project-12345

# Option 1: Service Account as JSON string (Recommended for production)
FIREBASE_SERVICE_ACCOUNT_KEY={"type":"service_account","project_id":"my-project-12345",...entire JSON object as one line...}

# Option 2: Or save the JSON file as firebase-service-account.json in backend root
```

## Visual Guide with Screenshots

### Firebase Console Navigation:

```
Firebase Console Home
├── 🏠 Project Overview
├── 🔥 Authentication
│   ├── Users
│   └── Sign-in method ← Enable Phone here
├── ⚙️ Project Settings ← Get config values here
│   ├── General ← Web app config
│   └── Service accounts ← Backend service account
```

### Getting Frontend Config:

1. **Project Settings** → **General** → **Your apps** → **Web app**
2. Look for the config object
3. Copy each value to your `.env.local`

### Getting Backend Config:

1. **Project Settings** → **Service accounts**
2. **Generate new private key**
3. Download JSON file
4. Either:
   - Save as `firebase-service-account.json` in backend folder, OR
   - Copy entire JSON as string to `FIREBASE_SERVICE_ACCOUNT_KEY`

## Configuration Values Mapping

| Frontend (.env.local) | Backend (.env) | Source |
|---|---|---|
| `NEXT_PUBLIC_FIREBASE_API_KEY` | - | Web app config → `apiKey` |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | - | Web app config → `authDomain` |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | `FIREBASE_PROJECT_ID` | Web app config → `projectId` |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | - | Web app config → `storageBucket` |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | - | Web app config → `messagingSenderId` |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | - | Web app config → `appId` |
| - | `FIREBASE_SERVICE_ACCOUNT_KEY` | Service account JSON file |

## Testing Your Configuration

### Frontend Test:
1. Start frontend: `npm run dev`
2. Visit: `http://localhost:3000/test-phone-auth`
3. Try sending OTP to a test number

### Backend Test:
1. Start backend: `npm run dev`
2. Test endpoint: `POST /api/auth/phone/verify`

### Test Phone Numbers:

Firebase provides test numbers for development:
- **US**: `+1 650-555-1234` (OTP: `123456`)
- **UK**: `+44 20 7946 0958` (OTP: `123456`)
- **India**: `+91 98765 43210` (OTP: `123456`)

## Common Issues & Solutions

### ❌ "Firebase not initialized"
**Solution**: Check your environment variables are loaded correctly

### ❌ "Project ID mismatch"
**Solution**: Ensure `FIREBASE_PROJECT_ID` matches your actual project ID

### ❌ "Invalid service account"
**Solution**: Re-download the service account JSON file

### ❌ "Phone authentication not enabled"
**Solution**: Enable Phone sign-in method in Firebase Console

### ❌ "reCAPTCHA failed"
**Solution**: Ensure your domain is added to authorized domains

## Security Notes

🔒 **Important Security Tips:**

1. **Never commit** `.env.local` or `.env` files to version control
2. **Keep service account keys secure** - they provide admin access
3. **Use different projects** for development and production
4. **Rotate keys periodically** in production
5. **Add authorized domains** in Firebase Console for production

## Environment File Templates

### Frontend `.env.local`:
```bash
# Firebase Configuration (Frontend)
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key-here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id-here
```

### Backend `.env`:
```bash
# Firebase Configuration (Backend)
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_SERVICE_ACCOUNT_KEY={"type":"service_account",...}

# Your existing backend environment variables
MONGODB_URI=your-mongodb-uri
JWT_SECRET=your-jwt-secret
FRONTEND_URL=http://localhost:3000
```

## Ready to Go! 🚀

Once you have all these values configured:

1. ✅ Firebase project created
2. ✅ Phone authentication enabled
3. ✅ Frontend environment variables set
4. ✅ Backend service account configured
5. ✅ Both servers started

Your Firebase Phone OTP authentication will be fully functional!
