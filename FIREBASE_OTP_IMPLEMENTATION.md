# Firebase OTP Implementation for Creator Profile Publishing

## Overview
Firebase Phone Authentication (OTP) has been integrated into the creator profile publishing process. Users must verify their phone number before publishing their creator profile.

## What's Implemented

### 1. Firebase OTP Verification Component
- **File**: `frontend/src/components/FirebaseOTPVerification.tsx`
- Phone number input with validation
- OTP code input (6-digit)
- reCAPTCHA integration
- Resend functionality with countdown
- Skip option for development

### 2. Creator Publish Integration
- **File**: `frontend/src/components/pages/CreatorPublish.tsx`
- OTP verification before profile publishing
- Integrated with existing Firebase context
- Proper error handling

### 3. Test Page
- **File**: `frontend/src/app/test-firebase-otp/page.tsx`
- Test Firebase OTP independently
- Access via `/test-firebase-otp`

## Getting Real OTPs

### Development
- Use test phone numbers: `+16505551234`, `+442079460958`
- OTP codes appear in browser console
- Use test page for isolated testing

### Production
- Users enter real phone numbers
- Firebase sends actual SMS with OTP
- Users receive and enter SMS code

## Quick Setup

1. **Run setup script**:
   ```bash
   node setup-firebase.js
   ```

2. **Start servers**:
   ```bash
   cd frontend && npm run dev
   cd backend && npm run dev
   ```

3. **Test**: Navigate to `/test-firebase-otp`

## Environment Variables

### Frontend (.env.local)
```bash
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### Backend (.env)
```bash
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_SERVICE_ACCOUNT_KEY={"type":"service_account",...}
```

## Usage

```tsx
import { FirebaseOTPVerification } from '../components/FirebaseOTPVerification';

<FirebaseOTPVerification
  isOpen={showOTP}
  onClose={() => setShowOTP(false)}
  onSuccess={(phoneNumber) => console.log('Verified:', phoneNumber)}
  onSkip={() => console.log('Skipped')}
/>
```

## Troubleshooting

### Common Issues
- **"reCAPTCHA not set up"**: Check domain authorization
- **"Invalid phone number"**: Use format `+[country_code][number]`
- **"Failed to send OTP"**: Check Firebase configuration

### Debug
```javascript
localStorage.setItem('firebase_debug', 'true');
```

## Security
- Environment variables for API keys
- Domain authorization in Firebase Console
- reCAPTCHA integration
- Rate limiting (Firebase built-in)

## Cost
- Free: 10,000 verifications/month
- Paid: $0.01 per additional verification

## Support
- Check Firebase Console logs
- Review browser console errors
- See `FIREBASE_OTP_SETUP_GUIDE.md` for detailed setup
