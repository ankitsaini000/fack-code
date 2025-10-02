const mongoose = require('mongoose');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/xond', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

async function updateNotification() {
  try {
    console.log('🔍 Looking for the specific notification...');
    
    // Find the specific notification by ID
    const notification = await mongoose.connection.db.collection('notifications').findOne({
      _id: new mongoose.Types.ObjectId('68cd0c848b4956bc008e3a75')
    });
    
    if (!notification) {
      console.log('❌ Notification not found');
      return;
    }
    
    console.log('📋 Found notification:', notification);
    console.log('📝 Message:', notification.message);
    
    // Extract order number from message
    const orderNumberMatch = notification.message.match(/#([A-Z0-9-]+)/);
    const orderNumber = orderNumberMatch ? orderNumberMatch[1] : null;
    
    if (!orderNumber) {
      console.log('❌ Could not extract order number from message');
      return;
    }
    
    console.log(`📦 Extracted order number: ${orderNumber}`);
    
    // Find the order by orderID
    const order = await mongoose.connection.db.collection('orders').findOne({ orderID: orderNumber });
    if (!order) {
      console.log('❌ Order not found for order number:', orderNumber);
      return;
    }
    
    console.log(`✅ Found order: ${order._id}`);
    
    // Find the cancel request for this order
    const cancelRequest = await mongoose.connection.db.collection('cancelrequests').findOne({ 
      order: order._id,
      status: 'pending'
    });
    
    if (!cancelRequest) {
      console.log('❌ No pending cancel request found for this order');
      return;
    }
    
    console.log(`✅ Found cancel request: ${cancelRequest._id}`);
    
    // Extract amount and reason from message
    const amountMatch = notification.message.match(/₹(\d+)/);
    const amount = amountMatch ? amountMatch[1] : '0';
    
    const reasonMatch = notification.message.match(/Reason: (\w+)/);
    const reason = reasonMatch ? reasonMatch[1] : 'unknown';
    
    // Update the notification with proper data
    const updateResult = await mongoose.connection.db.collection('notifications').updateOne(
      { _id: new mongoose.Types.ObjectId('68cd0c848b4956bc008e3a75') },
      {
        $set: {
          data: {
            cancelRequestId: cancelRequest._id,
            orderId: order._id,
            orderNumber: order.orderID,
            brandName: order.client?.fullName || order.client?.name || 'Brand',
            amount: amount,
            reason: reason
          }
        }
      }
    );
    
    console.log(`✅ Update result:`, updateResult);
    console.log('🎉 Notification updated with proper data structure!');
    
    process.exit(0);
    
  } catch (error) {
    console.error('❌ Error updating notification:', error);
    process.exit(1);
  }
}

updateNotification();
