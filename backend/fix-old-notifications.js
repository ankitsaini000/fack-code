const mongoose = require('mongoose');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/xond', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const Notification = require('./dist/models/Notification').default;
const CancelRequest = require('./dist/models/CancelRequest').default;
const Order = require('./dist/models/Order').default;

async function fixOldNotifications() {
  try {
    console.log('🔍 Looking for old cancellation request notifications...');
    
    // Find notifications with cancel_request type but no data field
    const oldNotifications = await Notification.find({
      type: 'cancel_request',
      $or: [
        { data: { $exists: false } },
        { 'data.cancelRequestId': { $exists: false } }
      ]
    });

    console.log(`📋 Found ${oldNotifications.length} old notifications to fix`);

    for (const notification of oldNotifications) {
      console.log(`\n🔧 Fixing notification: ${notification._id}`);
      console.log(`📝 Message: ${notification.message}`);
      
      // Extract order number from message
      const orderNumberMatch = notification.message.match(/#([A-Z0-9-]+)/);
      const orderNumber = orderNumberMatch ? orderNumberMatch[1] : null;
      
      if (!orderNumber) {
        console.log('❌ Could not extract order number from message');
        continue;
      }
      
      console.log(`📦 Extracted order number: ${orderNumber}`);
      
      // Find the order by orderID
      const order = await Order.findOne({ orderID: orderNumber });
      if (!order) {
        console.log('❌ Order not found for order number:', orderNumber);
        continue;
      }
      
      console.log(`✅ Found order: ${order._id}`);
      
      // Find the cancel request for this order
      const cancelRequest = await CancelRequest.findOne({ 
        order: order._id,
        status: 'pending'
      });
      
      if (!cancelRequest) {
        console.log('❌ No pending cancel request found for this order');
        continue;
      }
      
      console.log(`✅ Found cancel request: ${cancelRequest._id}`);
      
      // Extract amount and reason from message
      const amountMatch = notification.message.match(/₹(\d+)/);
      const amount = amountMatch ? amountMatch[1] : '0';
      
      const reasonMatch = notification.message.match(/Reason: (\w+)/);
      const reason = reasonMatch ? reasonMatch[1] : 'unknown';
      
      // Update the notification with proper data
      notification.data = {
        cancelRequestId: cancelRequest._id,
        orderId: order._id,
        orderNumber: order.orderID,
        brandName: order.client?.fullName || order.client?.name || 'Brand',
        amount: amount,
        reason: reason
      };
      
      await notification.save();
      console.log(`✅ Updated notification with proper data structure`);
    }
    
    console.log('\n🎉 All old notifications have been fixed!');
    process.exit(0);
    
  } catch (error) {
    console.error('❌ Error fixing notifications:', error);
    process.exit(1);
  }
}

fixOldNotifications();
