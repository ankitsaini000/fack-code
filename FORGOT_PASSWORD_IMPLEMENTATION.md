# Forgot Password System Implementation

This document describes the complete implementation of a forgot password system with OTP verification via email for the influencer marketplace application.

## 🚀 Features

- **Email-based OTP**: 6-digit OTP sent to user's registered email
- **Multi-step Process**: Email → OTP Verification → Password Reset
- **Security Features**: 
  - OTP expiration (10 minutes)
  - Rate limiting (1 minute between resend requests)
  - Secure password reset tokens
  - Automatic cleanup of expired OTPs
- **User Experience**: 
  - Beautiful, responsive UI
  - Step-by-step guidance
  - Error handling and success messages
  - Resend OTP functionality

## 🏗️ Architecture

### Backend Components

1. **ForgotPassword Model** (`backend/src/models/ForgotPassword.ts`)
   - Stores OTP, email, expiration, and usage status
   - TTL index for automatic cleanup
   - Tracks failed attempts

2. **ForgotPassword Controller** (`backend/src/controllers/forgotPasswordController.ts`)
   - `sendForgotPasswordOTP`: Generates and sends OTP
   - `verifyForgotPasswordOTP`: Verifies OTP and generates reset token
   - `resetPassword`: Resets password using reset token
   - `resendOTP`: Resends OTP with rate limiting

3. **ForgotPassword Routes** (`backend/src/routes/forgotPasswordRoutes.ts`)
   - RESTful API endpoints for all forgot password operations

4. **Email Integration** (`backend/src/utils/sendEmail.ts`)
   - Uses Nodemailer for sending HTML emails
   - Professional email templates with OTP display

### Frontend Components

1. **Forgot Password Page** (`frontend/src/app/(auth)/forgot-password/page.tsx`)
   - Multi-step form with smooth transitions
   - Responsive design with glass morphism effects
   - Real-time validation and error handling

2. **API Routes** (`frontend/src/app/api/forgot-password/*`)
   - Frontend API endpoints that proxy to backend
   - Error handling and response formatting

3. **Login Page Integration** (`frontend/src/app/(auth)/login/page.tsx`)
   - Added "Forgot your password?" link
   - Seamless navigation to forgot password flow

## 🔧 API Endpoints

### Backend Endpoints

```
POST /api/forgot-password/send-otp
POST /api/forgot-password/verify-otp
POST /api/forgot-password/reset-password
POST /api/forgot-password/resend-otp
```

### Frontend API Routes

```
POST /api/forgot-password/send-otp
POST /api/forgot-password/verify-otp
POST /api/forgot-password/reset-password
POST /api/forgot-password/resend-otp
```

## 📧 Email Template

The system sends professionally formatted HTML emails containing:
- Personalized greeting with user's name
- Clear OTP display in large, readable format
- Expiration time information
- Security notice for unintended requests
- Professional branding

## 🔒 Security Features

1. **OTP Security**:
   - 6-digit numeric OTP
   - 10-minute expiration
   - Single-use (marked as used after verification)
   - Rate limiting on resend requests

2. **Password Reset Security**:
   - Cryptographically secure reset tokens
   - 15-minute token expiration
   - Automatic cleanup after password reset

3. **Data Protection**:
   - OTPs are automatically deleted after expiration
   - Reset tokens are cleared after use
   - No sensitive data stored in plain text

## 🎨 UI/UX Features

1. **Visual Design**:
   - Glass morphism effects
   - Animated background elements
   - Responsive design for all screen sizes
   - Consistent with existing app design

2. **User Experience**:
   - Clear step indicators
   - Progress feedback
   - Error messages with actionable guidance
   - Success confirmations
   - Smooth transitions between steps

3. **Accessibility**:
   - Proper form labels
   - Keyboard navigation support
   - Screen reader friendly
   - High contrast elements

## 🚀 Getting Started

### Prerequisites

1. **Backend Dependencies**:
   - Node.js and npm
   - MongoDB (for OTP storage)
   - Email service credentials (SMTP)

2. **Frontend Dependencies**:
   - Next.js 13+ with App Router
   - Tailwind CSS
   - React Icons

### Environment Variables

#### Backend (.env)
```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USERNAME=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM=your-email@gmail.com
```

#### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=https://your-backend-url.com
```

### Installation Steps

1. **Backend Setup**:
   ```bash
   cd backend
   npm install
   # Add environment variables
   npm run dev
   ```

2. **Frontend Setup**:
   ```bash
   cd frontend
   npm install
   # Add environment variables
   npm run dev
   ```

3. **Database Setup**:
   - Ensure MongoDB is running
   - The ForgotPassword collection will be created automatically

## 🧪 Testing

### Backend Testing
```bash
cd backend
node test-forgot-password.js
```

### Frontend Testing
1. Navigate to `/login`
2. Click "Forgot your password?"
3. Test the complete flow with a valid email

## 📱 Usage Flow

1. **User clicks "Forgot your password?" on login page**
2. **Email Input Step**:
   - User enters their email address
   - System validates email exists
   - OTP is generated and sent via email
3. **OTP Verification Step**:
   - User enters 6-digit OTP from email
   - System verifies OTP and generates reset token
4. **Password Reset Step**:
   - User enters new password and confirmation
   - System validates and updates password
   - User is redirected to login page

## 🔧 Customization

### Email Template
Modify the HTML template in `forgotPasswordController.ts` to match your brand:
- Update colors and styling
- Add company logo
- Modify messaging and tone

### OTP Configuration
Adjust OTP settings in the controller:
- Change OTP length (currently 6 digits)
- Modify expiration time (currently 10 minutes)
- Adjust rate limiting (currently 1 minute)

### UI Styling
Customize the frontend appearance:
- Update color scheme in Tailwind classes
- Modify glass morphism effects
- Adjust animations and transitions

## 🚨 Error Handling

The system handles various error scenarios:
- Invalid email addresses
- Expired OTPs
- Rate limit violations
- Network failures
- Invalid reset tokens

All errors provide user-friendly messages with actionable guidance.

## 🔄 Maintenance

### Database Cleanup
- Expired OTPs are automatically removed via TTL index
- Used OTPs are marked and can be cleaned up periodically
- Reset tokens are automatically cleared after use

### Monitoring
- Log all OTP generation and verification attempts
- Monitor email delivery success rates
- Track password reset completion rates

## 🛡️ Security Considerations

1. **OTP Brute Force Protection**: Implement attempt tracking
2. **Email Security**: Use secure SMTP connections
3. **Token Security**: Cryptographically secure random generation
4. **Rate Limiting**: Prevent abuse of OTP generation
5. **Data Privacy**: Minimal data retention, automatic cleanup

## 📈 Future Enhancements

1. **SMS OTP**: Add phone number verification option
2. **2FA Integration**: Integrate with existing 2FA systems
3. **Audit Logging**: Enhanced security event tracking
4. **Admin Dashboard**: Password reset request monitoring
5. **Custom Email Providers**: Support for multiple email services

## 🤝 Contributing

When contributing to the forgot password system:
1. Follow existing code patterns
2. Add comprehensive error handling
3. Include proper validation
4. Update documentation
5. Add tests for new functionality

## 📞 Support

For issues or questions about the forgot password system:
1. Check the error logs
2. Verify environment variables
3. Test email service connectivity
4. Review database connections
5. Check API endpoint accessibility

---

**Note**: This system is designed to be secure, user-friendly, and maintainable. Always test thoroughly in development before deploying to production.
