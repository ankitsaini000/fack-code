# Razorpay Integration Fix Guide

## Issues Fixed

1. ✅ **401 Unauthorized Errors**: Removed invalid hardcoded test keys
2. ✅ **Service Worker Warning**: Added proper web app manifest and service worker
3. ✅ **Environment Configuration**: Updated code to require proper environment variables

## Setup Instructions

### 1. Create Frontend Environment File

Create a `.env.local` file in your `frontend` directory with the following content:

```bash
# Razorpay Configuration
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_your_actual_test_key_id_here

# Other configurations...
NEXT_PUBLIC_API_URL=https://rwew.onrender.com/api
```

### 2. Get Your Razorpay Keys

1. Go to [Razorpay Dashboard](https://dashboard.razorpay.com/)
2. Sign in to your account (or create one)
3. Go to **Settings** → **API Keys**
4. Generate a new API key pair
5. Copy the **Key ID** and **Key Secret**

### 3. Update Environment Variables

Replace the placeholder values in your `.env.local` file:

```bash
# Example (replace with your actual keys):
RAZORPAY_KEY_ID=rzp_test_ABC123DEF456
RAZORPAY_KEY_SECRET=abc123def456ghi789
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_ABC123DEF456
```

### 2. Create Backend Environment File

Create a `.env` file in your `backend` directory with the following content:

```bash
# Razorpay Configuration
RAZORPAY_KEY_ID=rzp_test_your_actual_test_key_id_here
RAZORPAY_KEY_SECRET=your_actual_test_key_secret_here

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/your_database_name

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=30d

# Server Configuration
PORT=5000
NODE_ENV=development
```

### 3. Restart Development Server

After creating/updating both environment files:

```bash
# Frontend (stop with Ctrl+C, then restart):
cd frontend
npm run dev

# Backend (stop with Ctrl+C, then restart):
cd backend
npm run dev
```

## What Was Fixed

### Code Changes Made:

1. **Removed Invalid Test Keys**: All hardcoded test keys have been removed
2. **Environment Variable Validation**: Code now properly checks for environment variables
3. **Better Error Messages**: Clear error messages when keys are missing
4. **Web App Manifest**: Added proper manifest.json and service worker
5. **Service Worker Registration**: Fixed the "serviceworker must be a dictionary" warning

### Files Modified:

- `frontend/src/utils/razorpay.ts`
- `frontend/src/components/creator-dashboard/CreatorVerifications.tsx`
- `frontend/src/components/brand-dashboard/BrandVerification.tsx`
- `frontend/src/app/checkout/page.tsx`
- `backend/src/utils/razorpay.ts`
- `backend/src/controllers/paymentController.ts`
- `frontend/src/app/layout.tsx`
- `frontend/public/manifest.json` (new)
- `frontend/public/sw.js` (new)

## Testing

After setup:

1. **Test Razorpay Integration**: Try to make a test payment
2. **Check Console**: No more 401 Unauthorized errors
3. **Service Worker**: No more manifest warnings

## Troubleshooting

### Still Getting 401 Errors?

1. **Check Environment Variables**: Ensure `.env.local` exists and has correct keys
2. **Restart Server**: Environment changes require server restart
3. **Key Format**: Ensure keys start with `rzp_test_` for test mode
4. **Key Validity**: Verify keys are active in Razorpay dashboard

### Service Worker Issues?

1. **Clear Browser Cache**: Hard refresh (Ctrl+Shift+R)
2. **Check Manifest**: Ensure `manifest.json` is accessible at `/manifest.json`
3. **Browser Support**: Some browsers require HTTPS for service workers

## Security Notes

- ✅ **Never commit** `.env.local` to version control
- ✅ **Use test keys** for development, production keys for production
- ✅ **Rotate keys** regularly for security
- ✅ **Monitor usage** in Razorpay dashboard

## Next Steps

1. Create the `.env.local` file with your actual Razorpay keys
2. Restart your development server
3. Test the payment integration
4. Deploy with proper production keys when ready

## Support

If you continue to have issues:

1. Check Razorpay dashboard for key status
2. Verify environment variables are loaded correctly
3. Check browser console for specific error messages
4. Ensure your Razorpay account is active and verified 