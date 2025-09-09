# Firebase OTP Authentication Setup Guide

## Overview
This guide explains how to set up Firebase Phone Authentication to get real OTPs for your creator profile publishing system.

## Prerequisites
1. Firebase project with Phone Authentication enabled
2. Valid phone numbers for testing
3. Firebase service account key
4. Proper domain configuration

## Step 1: Firebase Project Setup

### 1.1 Enable Phone Authentication
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project (`otp-mobile-15311`)
3. Navigate to **Authentication** > **Sign-in method**
4. Enable **Phone** as a sign-in provider
5. Configure test phone numbers (optional for development)

### 1.2 Configure Authorized Domains
1. In Firebase Console, go to **Authentication** > **Settings** > **Authorized domains**
2. Add your domains:
   - `localhost` (for development)
   - `127.0.0.1` (for development)
   - Your production domain (e.g., `yourdomain.com`)

### 1.3 Set up reCAPTCHA Enterprise (Recommended)
1. Go to **Authentication** > **Settings** > **reCAPTCHA Enterprise**
2. Enable reCAPTCHA Enterprise
3. Add your domains to the allowed list
4. Copy the site key and add it to your environment variables

## Step 2: Environment Variables Setup

### Frontend (.env.local)
```bash
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=otp-mobile-15311
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# reCAPTCHA Enterprise (Optional but recommended)
NEXT_PUBLIC_RECAPTCHA_ENTERPRISE_SITE_KEY=your_recaptcha_site_key
```

### Backend (.env)
```bash
# Firebase Admin Configuration
FIREBASE_PROJECT_ID=otp-mobile-15311
FIREBASE_SERVICE_ACCOUNT_KEY={"type":"service_account","project_id":"otp-mobile-15311",...}

# API Configuration
API_BASE_URL=http://localhost:5001/api
```

## Step 3: Getting Real OTPs

### 3.1 Test Phone Numbers (Development)
For development, you can use test phone numbers that Firebase provides:
- `+1 650-555-1234` (US)
- `+44 20 7946 0958` (UK)
- `+91 98765 43210` (India)

These numbers will receive real OTPs during development.

### 3.2 Production Phone Numbers
For production, users will receive real SMS OTPs on their actual phone numbers.

### 3.3 Phone Number Format
- Always include country code (e.g., `+1` for US, `+91` for India)
- Remove any spaces or special characters
- Example: `+1234567890` (not `+1 234 567 890`)

## Step 4: Testing the Implementation

### 4.1 Development Testing
1. Start your development server
2. Navigate to `/creator-setup/publish`
3. Click "Publish Profile"
4. Enter a test phone number (e.g., `+16505551234`)
5. Check the browser console for the OTP code
6. Enter the OTP to complete verification

### 4.2 Production Testing
1. Deploy your application
2. Use a real phone number
3. You'll receive an actual SMS with the OTP
4. Enter the OTP to complete verification

## Step 5: Troubleshooting

### 5.1 Common Issues

#### "reCAPTCHA not set up"
- Ensure reCAPTCHA container is properly initialized
- Check if the domain is authorized in Firebase Console
- Verify reCAPTCHA site key is correct

#### "Invalid phone number"
- Ensure phone number includes country code
- Remove any spaces or special characters
- Use the correct format: `+[country_code][phone_number]`

#### "Failed to send OTP"
- Check Firebase project configuration
- Verify API keys are correct
- Ensure Phone Authentication is enabled
- Check if the phone number is in the correct format

#### "Invalid verification code"
- Ensure you're entering the correct 6-digit code
- Check if the code hasn't expired (usually 10 minutes)
- Try requesting a new code if needed

### 5.2 Debug Mode
Enable debug logging by adding this to your browser console:
```javascript
localStorage.setItem('firebase_debug', 'true');
```

## Step 6: Security Considerations

### 6.1 Rate Limiting
- Firebase automatically implements rate limiting
- Users can only request a limited number of OTPs per hour
- Consider implementing additional rate limiting on your backend

### 6.2 Phone Number Validation
- Always validate phone number format on both frontend and backend
- Consider using a phone number validation library like `libphonenumber-js`

### 6.3 Environment Variables
- Never commit API keys to version control
- Use environment variables for all sensitive configuration
- Rotate API keys regularly

## Step 7: Production Deployment

### 7.1 Firebase Configuration
1. Update authorized domains in Firebase Console
2. Configure production reCAPTCHA settings
3. Set up proper error monitoring

### 7.2 Environment Variables
1. Set production environment variables
2. Ensure Firebase service account key is properly configured
3. Update API endpoints to production URLs

### 7.3 Monitoring
1. Set up Firebase Analytics to track authentication events
2. Monitor OTP success/failure rates
3. Set up alerts for unusual authentication patterns

## Step 8: Advanced Features

### 8.1 Custom SMS Templates
You can customize SMS messages in Firebase Console:
1. Go to **Authentication** > **Templates**
2. Customize the SMS template for your brand
3. Ensure compliance with local regulations

### 8.2 Multi-factor Authentication
Consider implementing MFA for additional security:
1. Enable multiple sign-in methods
2. Require email verification in addition to phone
3. Implement backup authentication methods

## Step 9: Cost Considerations

### 9.1 Firebase Pricing
- First 10,000 verifications per month are free
- Additional verifications cost $0.01 each
- Monitor usage in Firebase Console

### 9.2 Optimization
- Implement proper error handling to avoid unnecessary OTP requests
- Use test phone numbers during development
- Consider implementing a verification cache

## Step 10: Compliance

### 10.1 GDPR Compliance
- Ensure you have proper consent for phone number collection
- Implement data deletion procedures
- Document your data processing activities

### 10.2 Local Regulations
- Check local SMS regulations
- Ensure compliance with anti-spam laws
- Implement proper opt-out mechanisms

## Support

If you encounter issues:
1. Check Firebase Console for error logs
2. Review browser console for client-side errors
3. Check backend logs for server-side errors
4. Consult Firebase documentation for specific error codes
5. Contact Firebase support for account-specific issues

## Additional Resources

- [Firebase Phone Authentication Documentation](https://firebase.google.com/docs/auth/web/phone-auth)
- [Firebase Admin SDK Documentation](https://firebase.google.com/docs/admin/setup)
- [reCAPTCHA Enterprise Documentation](https://cloud.google.com/recaptcha-enterprise/docs)
- [Phone Number Validation Best Practices](https://firebase.google.com/docs/auth/web/phone-auth#best-practices)
