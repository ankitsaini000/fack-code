# Deployment Configuration Guide

This guide explains how to configure your application for different environments (development, staging, production).

## Environment Variables

### Required Environment Variables

Create a `.env.local` file in the `frontend` directory with the following variables:

```bash
# API Configuration
NEXT_PUBLIC_API_URL=https://rwew.onrender.com/api

# Frontend URL (for redirects, callbacks, etc.)
NEXT_PUBLIC_FRONTEND_URL=https://row-eight-weld.vercel.app

# Firebase Configuration (replace with your actual values)
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key-here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id-here

# Razorpay Configuration (replace with your actual values)
RAZORPAY_KEY_ID=your-razorpay-key-id-here
RAZORPAY_KEY_SECRET=your-razorpay-key-secret-here
NEXT_PUBLIC_RAZORPAY_KEY_ID=your-razorpay-key-id-here
```

### For Local Development

Create a `.env.local` file with:

```bash
# Local Development Configuration
NEXT_PUBLIC_API_URL=http://localhost:5001/api
NEXT_PUBLIC_FRONTEND_URL=http://localhost:3000

# Add your Firebase and Razorpay credentials here
```

## Deployment Steps

### 1. Backend Deployment (Render)

1. Deploy your backend to Render
2. Make sure the stats routes are included in your deployment
3. Your backend URL should be: `https://rwew.onrender.com/api`

### 2. Frontend Deployment (Vercel)

1. Set environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_API_URL` = `https://rwew.onrender.com/api`
   - `NEXT_PUBLIC_FRONTEND_URL` = `https://row-eight-weld.vercel.app`
   - Add all your Firebase and Razorpay credentials

2. Deploy to Vercel
3. Your frontend URL will be: `https://row-eight-weld.vercel.app`

### 3. Environment-Specific Configuration

The application automatically detects the environment and uses the appropriate URLs:

- **Development**: Uses `http://localhost:5001/api` and `http://localhost:3000`
- **Production**: Uses `https://rwew.onrender.com/api` and `https://row-eight-weld.vercel.app`

## URL Configuration

All URLs are centralized in `src/config/urls.ts`. To change URLs:

1. **For all environments**: Update the environment variables
2. **For specific environments**: Modify the `urls.ts` file

## Testing Configuration

To test your configuration:

1. Check the browser console for configuration logs (development only)
2. Verify API calls are going to the correct backend URL
3. Test redirects and callbacks work with the correct frontend URL

## Troubleshooting

### Common Issues

1. **404 errors on API calls**: Check that `NEXT_PUBLIC_API_URL` is correct
2. **Redirect loops**: Verify `NEXT_PUBLIC_FRONTEND_URL` matches your actual domain
3. **CORS errors**: Ensure your backend allows requests from your frontend domain

### Debug Mode

In development, the application logs all configuration values to the console. Check the browser console for:

```
🔧 Configuration loaded:
  API Base URL: https://rwew.onrender.com/api
  Frontend URL: https://row-eight-weld.vercel.app
  Socket URL: https://rwew.onrender.com
  Environment: production
```

## Security Notes

- Never commit `.env.local` to version control
- Use different API keys for development and production
- Regularly rotate your API keys and secrets
- Monitor your API usage and costs
