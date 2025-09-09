# 🔥 Firebase Phone Authentication Setup Guide

## Issues Fixed

1. ✅ **404 Error**: Phone authentication routes are now properly mounted
2. ✅ **reCAPTCHA Enterprise**: Configuration updated to support Enterprise
3. ✅ **OTP Delivery**: Firebase configuration improved

## Quick Setup Steps

### 1. Frontend Environment Setup

Create `frontend/.env.local`:

```bash
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyCAAW2qWLl0Rj6sIjVRRbDeHALA3AEYcEE
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=otp-mobile-15311.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=otp-mobile-15311
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=otp-mobile-15311.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=464966250467
NEXT_PUBLIC_FIREBASE_APP_ID=1:464966250467:web:578583d0ffd40799b4bad6

# reCAPTCHA Enterprise (Optional - for better security)
NEXT_PUBLIC_RECAPTCHA_ENTERPRISE_SITE_KEY=your-recaptcha-enterprise-site-key

# API Configuration
NEXT_PUBLIC_API_URL=https://rwew.onrender.com/api
```

### 2. Backend Environment Setup

Create `backend/.env`:

```bash
# Firebase Backend Configuration
FIREBASE_PROJECT_ID=otp-mobile-15311
FIREBASE_SERVICE_ACCOUNT_KEY={"type":"service_account","project_id":"otp-mobile-15311",...}

# Or use service account file
# Place firebase-service-account.json in backend/ directory
```

### 3. Firebase Console Setup

1. **Enable Phone Authentication**:
   - Go to Firebase Console → Authentication → Sign-in methods
   - Enable "Phone" provider
   - Add test phone numbers if needed

2. **Configure reCAPTCHA Enterprise** (Optional):
   - Go to Google Cloud Console → reCAPTCHA Enterprise
   - Create a new site key
   - Add it to `NEXT_PUBLIC_RECAPTCHA_ENTERPRISE_SITE_KEY`

3. **Get Service Account Key**:
   - Firebase Console → Project Settings → Service Accounts
   - Generate new private key
   - Save as `backend/firebase-service-account.json`

### 4. Test Phone Numbers

For testing, add these numbers in Firebase Console:
- `+1234567890` (US)
- `+919876543210` (India)
- `+447911123456` (UK)

## Troubleshooting

### OTP Not Received

1. **Check Firebase Console**:
   - Verify phone authentication is enabled
   - Check if test phone numbers are added
   - Look for any error messages

2. **Check Network Tab**:
   - Open browser dev tools
   - Look for failed requests to Firebase
   - Check for CORS errors

3. **Verify reCAPTCHA**:
   - Make sure reCAPTCHA is solving correctly
   - Check console for reCAPTCHA errors

### 404 Error

1. **Backend Routes**: ✅ Fixed - Phone routes are now mounted
2. **API URL**: Verify `NEXT_PUBLIC_API_URL` is correct
3. **Backend Deployment**: Ensure backend is running on Render

### reCAPTCHA Enterprise Issues

1. **Fallback to v2**: This is normal if Enterprise isn't configured
2. **Site Key**: Verify the site key is correct
3. **Domain**: Ensure domain is authorized in Google Cloud Console

## Testing

1. **Start Frontend**:
   ```bash
   cd frontend
   npm run dev
   ```

2. **Start Backend**:
   ```bash
   cd backend
   npm run dev
   ```

3. **Test Phone Auth**:
   - Go to phone authentication page
   - Enter a test phone number
   - Verify OTP is received
   - Complete authentication

## Security Notes

1. **Service Account**: Keep the service account key secure
2. **Environment Variables**: Never commit `.env` files
3. **Test Numbers**: Use test phone numbers for development
4. **Rate Limiting**: Firebase has built-in rate limiting

## Next Steps

1. ✅ Routes mounted
2. ✅ reCAPTCHA configured
3. ✅ Environment variables set up
4. 🔄 Test the authentication flow
5. 🔄 Deploy to production
6. 🔄 Monitor for issues
