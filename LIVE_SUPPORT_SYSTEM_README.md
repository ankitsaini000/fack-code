# Live Support System Implementation

## Overview
A comprehensive live support system that allows users to submit support messages and admins to manage them through a dedicated dashboard. The system includes both backend API endpoints and frontend components for seamless user experience.

## Features

### For Users
- **Live Support Widget**: Floating widget for easy access to support
- **Message Submission**: Submit support requests with categories and priorities
- **User Authentication**: Automatic user info population when logged in
- **Real-time Feedback**: Immediate confirmation of message submission

### For Admins
- **Dashboard Interface**: Complete admin panel for managing support messages
- **Message Management**: View, respond to, and update message status
- **Statistics**: Real-time stats on support message volume and status
- **Filtering & Search**: Advanced filtering by status, priority, category
- **Status Tracking**: Track message lifecycle from pending to resolved

## Backend Implementation

### Database Model
**File**: `backend/src/models/LiveSupportMessage.ts`

```typescript
interface ILiveSupportMessage {
  _id: mongoose.Types.ObjectId;
  userId?: mongoose.Types.ObjectId;
  userName: string;
  userEmail: string;
  userRole: 'client' | 'creator' | 'admin' | 'brand';
  message: string;
  status: 'pending' | 'in_progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  category: 'technical' | 'billing' | 'account' | 'general' | 'feature_request' | 'bug_report';
  adminResponse?: string;
  adminId?: mongoose.Types.ObjectId;
  adminName?: string;
  resolvedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
  isRead: boolean;
  readAt?: Date;
}
```

### API Endpoints

#### Public Endpoints
- `POST /api/live-support/submit` - Submit a new support message

#### Protected Endpoints (Require Authentication)
- `GET /api/live-support/user/:userId` - Get user's support messages
- `GET /api/live-support/admin/all` - Get all support messages (admin)
- `GET /api/live-support/admin/stats` - Get support statistics (admin)
- `GET /api/live-support/admin/:id` - Get specific message (admin)
- `PUT /api/live-support/admin/:id` - Update message (admin)
- `PATCH /api/live-support/admin/:id/read` - Mark as read (admin)
- `DELETE /api/live-support/admin/:id` - Delete message (admin)

### Controller
**File**: `backend/src/controllers/liveSupportController.ts`

Key functions:
- `createSupportMessage` - Create new support message
- `getAllSupportMessages` - Retrieve messages with pagination and filtering
- `updateSupportMessage` - Update message status and add admin response
- `getSupportStats` - Get comprehensive support statistics
- `markMessageAsRead` - Mark message as read
- `deleteSupportMessage` - Delete support message

## Frontend Implementation

### Admin Dashboard
**File**: `admin/src/app/live-support/page.tsx`

Features:
- **Statistics Cards**: Display total, pending, urgent, and unread message counts
- **Message List**: Paginated list with filtering and search capabilities
- **Message Details**: Detailed view with admin response functionality
- **Status Management**: Update message status and priority
- **Real-time Updates**: Automatic refresh of data

### Live Support Widget
**File**: `admin/src/components/LiveSupportWidget.tsx`

Features:
- **Floating Widget**: Always accessible support button
- **Form Interface**: User-friendly message submission form
- **Auto-population**: Pre-fills user information when available
- **Success Feedback**: Confirmation of successful submission

### API Service
**File**: `admin/src/services/liveSupportApi.ts`

Provides:
- Type-safe API calls
- Authentication handling
- Error management
- Response type definitions

## Installation & Setup

### Backend Setup
1. The live support system is already integrated into the existing backend
2. The MongoDB collection will be created automatically when the first message is submitted
3. No additional database setup required

### Frontend Setup
1. The admin dashboard is accessible at `/live-support`
2. The live support widget can be integrated into any page
3. Demo page available at `/support-demo`

### Environment Variables
Ensure your backend has the following environment variables:
```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

## Usage

### For Users
1. Click the floating support button (🎧) on any page
2. Fill out the support form with your issue details
3. Select appropriate category and priority
4. Submit the message
5. Receive confirmation of submission

### For Admins
1. Navigate to the admin dashboard
2. Click on "Live Support" in the sidebar
3. View all support messages with filtering options
4. Click on any message to view details
5. Respond to messages and update status
6. Monitor statistics and message volume

## Testing

### Backend API Testing
Run the test script to verify API functionality:
```bash
node test-live-support.js
```

### Frontend Testing
1. Start the admin development server
2. Navigate to `/support-demo` to test the widget
3. Navigate to `/live-support` to test the admin dashboard

## Database Schema

The system creates a `livesupportmessages` collection in MongoDB with the following structure:

```javascript
{
  _id: ObjectId,
  userId: ObjectId (optional, references User),
  userName: String (required),
  userEmail: String (required),
  userRole: String (enum: ['client', 'creator', 'admin', 'brand']),
  message: String (required, max 5000 chars),
  status: String (enum: ['pending', 'in_progress', 'resolved', 'closed']),
  priority: String (enum: ['low', 'medium', 'high', 'urgent']),
  category: String (enum: ['technical', 'billing', 'account', 'general', 'feature_request', 'bug_report']),
  adminResponse: String (optional),
  adminId: ObjectId (optional, references User),
  adminName: String (optional),
  resolvedAt: Date (optional),
  createdAt: Date,
  updatedAt: Date,
  isRead: Boolean (default: false),
  readAt: Date (optional)
}
```

## Security Features

- **Authentication Required**: Admin endpoints require valid JWT tokens
- **Input Validation**: All inputs are validated using express-validator
- **Rate Limiting**: Can be added to prevent spam
- **Data Sanitization**: User inputs are sanitized before storage

## Future Enhancements

1. **Real-time Notifications**: WebSocket integration for live updates
2. **File Attachments**: Support for file uploads in messages
3. **Email Notifications**: Automatic email alerts for new messages
4. **Chat Interface**: Real-time chat functionality
5. **Knowledge Base**: Integration with FAQ and help articles
6. **Analytics**: Advanced reporting and analytics dashboard
7. **Multi-language Support**: Internationalization support
8. **Mobile App**: Native mobile app integration

## Troubleshooting

### Common Issues

1. **Authentication Errors**: Ensure JWT tokens are valid and not expired
2. **Database Connection**: Verify MongoDB connection string
3. **CORS Issues**: Check CORS configuration for cross-origin requests
4. **Validation Errors**: Ensure all required fields are provided

### Debug Mode
Enable debug logging by setting:
```env
DEBUG=live-support:*
```

## Support

For technical support or questions about the live support system implementation, please refer to the code comments or create a new support message using the system itself! 🎧
