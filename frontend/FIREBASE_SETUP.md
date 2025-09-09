# Firebase Phone OTP Authentication Setup Guide

This guide will help you set up Firebase Phone OTP authentication in your Next.js project.

## Prerequisites

1. A Firebase project (create one at [Firebase Console](https://console.firebase.google.com/))
2. Phone authentication enabled in your Firebase project
3. Node.js and npm installed

## Step 1: Firebase Project Setup

### 1.1 Create a Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project" or select an existing project
3. Follow the setup wizard

### 1.2 Enable Phone Authentication
1. In your Firebase project, go to **Authentication** > **Sign-in method**
2. Click on **Phone** provider
3. Enable it and save

### 1.3 Get Firebase Configuration
1. Go to **Project Settings** (gear icon) > **General**
2. Scroll down to **Your apps** section
3. Click on the web app icon (</>) or create a new web app
4. Copy the configuration object

## Step 2: Environment Variables

Create a `.env.local` file in your `frontend` directory with the following variables:

```bash
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key-here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id-here
```

**Important:** Replace the placeholder values with your actual Firebase project credentials.

## Step 3: Update Firebase Configuration

The Firebase configuration is already set up in `src/config/firebase.ts`. The environment variables will automatically override the placeholder values.

## Step 4: Test the Implementation

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Navigate to `/test-phone-auth` to test the phone authentication functionality

3. Test with different modes:
   - **Sign In**: Use phone number to sign in
   - **Sign Up**: Create a new account with phone number
   - **Link Phone**: Link phone number to existing account

## Step 5: Integration

### Using the PhoneAuth Component

```tsx
import PhoneAuth from '../components/auth/PhoneAuth';

<PhoneAuth
  mode="login" // or "signup" or "link"
  onSuccess={(phoneNumber) => {
    console.log('Phone verified:', phoneNumber);
    // Handle success (redirect, update state, etc.)
  }}
  onCancel={() => {
    // Handle cancellation
  }}
/>
```

### Using the PhoneAuthModal Component

```tsx
import PhoneAuthModal from '../components/modals/PhoneAuthModal';

const [isModalOpen, setIsModalOpen] = useState(false);

<PhoneAuthModal
  isOpen={isModalOpen}
  onClose={() => setIsModalOpen(false)}
  onSuccess={(phoneNumber) => {
    console.log('Phone verified:', phoneNumber);
    setIsModalOpen(false);
  }}
  mode="login"
/>
```

## Features

- ✅ **Phone Number Validation**: Automatic formatting and validation
- ✅ **OTP Verification**: 6-digit code verification
- ✅ **reCAPTCHA Integration**: Invisible reCAPTCHA for security
- ✅ **Resend OTP**: Countdown timer with resend functionality
- ✅ **Multiple Modes**: Login, signup, and link phone number
- ✅ **Error Handling**: Comprehensive error messages
- ✅ **Responsive Design**: Mobile-friendly UI
- ✅ **TypeScript Support**: Full type safety

## Security Features

- **reCAPTCHA**: Prevents automated attacks
- **Rate Limiting**: Built-in Firebase rate limiting
- **Session Management**: Secure verification ID storage
- **Input Validation**: Client-side and server-side validation

## Testing

### Test Phone Numbers
Firebase provides test phone numbers for development:
- US: `+1 650-555-1234`
- UK: `+44 20 7946 0958`
- India: `+91 98765 43210`

### Test OTP Codes
- Use the OTP codes displayed in the Firebase Console
- Or check the console logs for verification codes

## Troubleshooting

### Common Issues

1. **"reCAPTCHA not set up"**
   - Make sure the recaptcha container exists in the DOM
   - Check that Firebase is properly initialized

2. **"Invalid phone number"**
   - Ensure phone number includes country code (e.g., +1 for US)
   - Check Firebase Console for supported countries

3. **"OTP verification failed"**
   - Verify the OTP code is correct
   - Check if the verification session has expired

4. **"Firebase not initialized"**
   - Verify environment variables are set correctly
   - Check Firebase configuration in `src/config/firebase.ts`

### Debug Mode

Enable debug logging by adding this to your browser console:
```javascript
localStorage.setItem('debug', 'firebase:*');
```

## Production Considerations

1. **Phone Number Verification**: Implement additional verification for production
2. **Rate Limiting**: Configure Firebase rate limiting rules
3. **Error Logging**: Set up proper error logging and monitoring
4. **Analytics**: Enable Firebase Analytics for user behavior tracking
5. **Security Rules**: Configure Firebase Security Rules appropriately

## Support

If you encounter issues:
1. Check the Firebase Console for error logs
2. Verify your configuration matches the Firebase project
3. Check the browser console for JavaScript errors
4. Ensure all dependencies are properly installed

## Files Created/Modified

- `src/config/firebase.ts` - Firebase configuration
- `src/context/FirebaseContext.tsx` - Firebase context provider
- `src/components/auth/PhoneAuth.tsx` - Phone authentication component
- `src/components/modals/PhoneAuthModal.tsx` - Modal wrapper
- `src/app/test-phone-auth/page.tsx` - Test page
- `src/components/ClientProviders.tsx` - Updated to include Firebase provider
- `package.json` - Added Firebase dependency

## Next Steps

1. Customize the UI to match your design system
2. Integrate with your existing authentication flow
3. Add phone number to your user model/database
4. Implement phone number verification in your backend
5. Add phone number to user profile management
