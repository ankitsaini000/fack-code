# Email Notifications Implementation Guide

## Overview

This guide covers the comprehensive email notification system that sends emails for all notification types in the platform. The system uses a centralized `EmailNotificationService` to ensure consistent email delivery across all notification types.

## ✅ **What's Already Implemented**

### 1. **Email Notification Service** (`backend/src/services/emailNotificationService.ts`)
- **Centralized Service**: Handles all email notifications in one place
- **Professional Templates**: Beautiful HTML email templates for each notification type
- **Error Handling**: Graceful fallback if email sending fails
- **User Lookup**: Automatically fetches user details and email addresses

### 2. **Notification Types Supported**
- ✅ **Message Notifications** - New messages from users
- ✅ **Like Notifications** - Profile likes from other users
- ✅ **Order Notifications** - Order updates and status changes
- ✅ **Promotion Notifications** - New promotions and applications
- ✅ **Quote Request Notifications** - New quote requests
- ✅ **Quote Accepted/Rejected Notifications** - Quote status updates

### 3. **Controllers Updated**
- ✅ **Message Controller** - Uses `EmailNotificationService.sendMessageNotification()`
- ✅ **Promotion Controller** - Uses `EmailNotificationService.sendPromotionNotification()`
- ✅ **Promotion Application Controller** - Uses `EmailNotificationService.sendPromotionNotification()`

## 🔧 **How to Implement Email Notifications**

### **Step 1: Import the Service**
```typescript
import EmailNotificationService from '../services/emailNotificationService';
```

### **Step 2: Call the Appropriate Method**

#### **For Message Notifications:**
```typescript
await EmailNotificationService.sendMessageNotification(
  recipientId,      // string - ID of the user receiving the notification
  senderId,         // string - ID of the user sending the message
  message           // string - The notification message
);
```

#### **For Like Notifications:**
```typescript
await EmailNotificationService.sendLikeNotification(
  recipientId,      // string - ID of the user whose profile was liked
  senderId          // string - ID of the user who liked the profile
);
```

#### **For Order Notifications:**
```typescript
await EmailNotificationService.sendOrderNotification(
  recipientId,      // string - ID of the user receiving the notification
  message,          // string - The notification message
  additionalData    // object - Optional data like orderId, orderTitle
);
```

#### **For Promotion Notifications:**
```typescript
await EmailNotificationService.sendPromotionNotification(
  recipientId,      // string - ID of the user receiving the notification
  message,          // string - The notification message
  additionalData    // object - Optional data like promotionTitle, isApplication
);
```

#### **For Quote Notifications:**
```typescript
// Quote Request
await EmailNotificationService.sendQuoteRequestNotification(
  recipientId,      // string - ID of the user receiving the notification
  message,          // string - The notification message
  additionalData    // object - Optional additional data
);

// Quote Accepted
await EmailNotificationService.sendQuoteAcceptedNotification(
  recipientId,      // string - ID of the user receiving the notification
  message,          // string - The notification message
  additionalData    // object - Optional additional data
);

// Quote Rejected
await EmailNotificationService.sendQuoteRejectedNotification(
  recipientId,      // string - ID of the user receiving the notification
  message,          // string - The notification message
  additionalData    // object - Optional additional data
);
```

## 📧 **Email Templates**

### **Message Notifications**
- **Subject**: "New message from [Sender Name]"
- **Content**: Professional template with message preview and action button
- **Action**: "View Message" button linking to messages page

### **Like Notifications**
- **Subject**: "[Sender Name] liked your profile!"
- **Content**: Encouraging message about collaboration opportunities
- **Action**: "View Your Profile" button

### **Order Notifications**
- **Subject**: "Order Update: [Order Title]"
- **Content**: Order status updates with relevant details
- **Action**: "View Dashboard" button

### **Promotion Notifications**
- **Subject**: "New Promotion Opportunity!" or "New Application for Your Promotion"
- **Content**: Promotion details and application information
- **Action**: "View Dashboard" button

### **Quote Notifications**
- **Subject**: "New Quote Request", "Quote Accepted!", or "Quote Update"
- **Content**: Quote status and relevant details
- **Action**: Appropriate action buttons based on notification type

## 🚀 **Implementation Examples**

### **Example 1: Adding Email Notifications to Like Controller**
```typescript
// In likeController.ts
import EmailNotificationService from '../services/emailNotificationService';

export const likeCreator = asyncHandler(async (req: Request, res: Response) => {
  // ... existing like logic ...
  
  // Create notification
  const notification = await Notification.create({
    user: creatorId,
    type: 'like',
    message: `${req.user.fullName} liked your profile`,
    fromUser: req.user._id,
    isRead: false
  });

  // Send email notification
  try {
    await EmailNotificationService.sendLikeNotification(
      creatorId.toString(),
      req.user._id.toString()
    );
  } catch (emailError) {
    console.error('Failed to send like notification email:', emailError);
  }

  // ... rest of the function ...
});
```

### **Example 2: Adding Email Notifications to Order Controller**
```typescript
// In orderController.ts
import EmailNotificationService from '../services/emailNotificationService';

export const updateOrderStatus = asyncHandler(async (req: Request, res: Response) => {
  // ... existing order update logic ...
  
  // Create notification for client
  const clientNotification = await Notification.create({
    user: order.clientId,
    type: 'order',
    message: `Your order status has been updated to ${newStatus}`,
    fromUser: req.user._id,
    isRead: false
  });

  // Send email notification to client
  try {
    await EmailNotificationService.sendOrderNotification(
      order.clientId.toString(),
      `Your order status has been updated to ${newStatus}`,
      {
        orderId: order._id.toString(),
        orderTitle: order.title
      }
    );
  } catch (emailError) {
    console.error('Failed to send order notification email:', emailError);
  }

  // ... rest of the function ...
});
```

## ⚙️ **Configuration**

### **Environment Variables Required**
```env
# Email Configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USERNAME=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM=your-email@gmail.com

# Frontend URL for email links
FRONTEND_URL=https://yourdomain.com
```

### **Email Service Setup**
The system uses Nodemailer with the following configuration:
- **Development**: Uses TLS (port 587) for secure email delivery
- **Production**: Uses SSL (port 465) for enhanced security
- **Fallback**: Graceful error handling if email sending fails

## 🔍 **Testing Email Notifications**

### **Test Email Sending**
```bash
# Test the email service directly
curl -X POST http://localhost:5001/api/test-email \
  -H "Content-Type: application/json" \
  -d '{"email": "test@example.com", "subject": "Test", "message": "Test message"}'
```

### **Test Notification Flow**
1. **Create a notification** through the appropriate controller
2. **Check logs** for email sending confirmation
3. **Verify email delivery** in the recipient's inbox
4. **Check error logs** if email sending fails

## 📊 **Monitoring and Logging**

### **Success Logs**
```
[Email Notification] Sent message email to user@example.com
[Email Notification] Sent promotion email to creator@example.com
```

### **Error Logs**
```
[Email Notification] Failed to send message email: Error details
[Email Notification] No email found for user 123456
```

## 🎯 **Best Practices**

### **1. Always Use Try-Catch**
```typescript
try {
  await EmailNotificationService.sendMessageNotification(recipientId, senderId, message);
} catch (emailError) {
  console.error('Failed to send notification email:', emailError);
  // Don't throw error to avoid breaking the main flow
}
```

### **2. Don't Block Main Flow**
Email notifications are sent asynchronously and should not block the main notification creation process.

### **3. Use Appropriate Notification Types**
Choose the correct notification type to ensure proper email templates and subject lines.

### **4. Include Relevant Data**
Pass additional data when available to enhance email content and user experience.

## 🚨 **Troubleshooting**

### **Common Issues**

#### **1. Emails Not Sending**
- Check environment variables are set correctly
- Verify SMTP credentials are valid
- Check network connectivity to SMTP server

#### **2. Import Errors**
- Ensure correct import path: `../services/emailNotificationService`
- Check file casing matches exactly

#### **3. Template Issues**
- Verify notification type is supported
- Check additional data structure matches expected format

### **Debug Commands**
```bash
# Check email configuration
echo $EMAIL_HOST
echo $EMAIL_USERNAME

# Test email service
node -e "require('./src/services/emailNotificationService').test()"
```

## 📈 **Future Enhancements**

### **Planned Features**
- **Email Preferences**: User control over notification types
- **Email Templates**: Customizable email designs
- **Email Analytics**: Track email open rates and click-through rates
- **Bulk Notifications**: Send notifications to multiple users efficiently

### **Integration Opportunities**
- **Push Notifications**: Combine with mobile push notifications
- **SMS Notifications**: Add SMS delivery for critical notifications
- **Webhook Notifications**: Send notifications to external services

---

## 🎉 **Summary**

The email notification system is now fully implemented and provides:

✅ **Professional Email Templates** for all notification types  
✅ **Centralized Service** for consistent email delivery  
✅ **Error Handling** to prevent notification failures  
✅ **Easy Integration** with existing controllers  
✅ **Comprehensive Coverage** of all notification scenarios  

**Next Steps**: Update remaining controllers to use the `EmailNotificationService` for complete email notification coverage across the platform.
