import { NextRequest, NextResponse } from 'next/server';
import Razorpay from 'razorpay';

export async function POST(request: NextRequest) {
  try {
    // Check if environment variables are set
    if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
      console.error('Razorpay environment variables not configured');
      return NextResponse.json(
        { error: 'Payment gateway not configured. Please contact support.' },
        { status: 500 }
      );
    }

    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    const requestData = await request.json();
    const { type, ...data } = requestData;

    console.log('Creating Razorpay order for:', type, data);

    // Handle different verification types
    if (type === 'upi') {
      // UPI verification
      const { name, upiId } = data;
      
      if (!name || !upiId) {
        return NextResponse.json(
          { error: 'Missing required UPI fields: name and upiId' },
          { status: 400 }
        );
      }

      const order = await razorpay.orders.create({
        amount: 100, // 1 rupee in paise
        currency: 'INR',
        receipt: `upi_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        notes: {
          name,
          upiId,
          purpose: 'upi_verification'
        },
      });

      console.log('UPI verification order created:', order.id);

      return NextResponse.json({
        order_id: order.id,
        amount: order.amount,
        currency: order.currency,
        receipt: order.receipt
      });

    } else if (type === 'card') {
      // Card verification
      const { accountHolderName, bankName, accountNumber, expiryDate, ifscOrSwift, branch, accountType } = data;

      // Validate required fields
      if (!accountHolderName || !bankName || !accountNumber || !expiryDate || !ifscOrSwift || !branch || !accountType) {
        return NextResponse.json(
          { error: 'Missing required card fields' },
          { status: 400 }
        );
      }

      // Create a unique order ID
      const orderId = `order_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

      const order = await razorpay.orders.create({
        amount: 100, // 1 rupee in paise
        currency: 'INR',
        receipt: orderId,
        notes: {
          accountHolderName,
          bankName,
          accountNumber: accountNumber.slice(-4), // Only store last 4 digits for security
          expiryDate,
          ifscOrSwift,
          branch,
          accountType,
          purpose: 'card_verification'
        },
      });

      console.log('Card verification order created:', order.id);

      return NextResponse.json({
        order_id: order.id,
        amount: order.amount,
        currency: order.currency,
        receipt: order.receipt
      });
    } else {
      return NextResponse.json(
        { error: 'Invalid verification type. Supported types: upi, card' },
        { status: 400 }
      );
    }
  } catch (error: any) {
    console.error('Razorpay order creation error:', error);
    
    // Provide more specific error messages
    if (error.error && error.error.description) {
      return NextResponse.json(
        { error: `Payment order creation failed: ${error.error.description}` },
        { status: 500 }
      );
    }
    
    if (error.statusCode === 401) {
      return NextResponse.json(
        { error: 'Invalid Razorpay credentials. Please check configuration.' },
        { status: 500 }
      );
    }
    
    return NextResponse.json(
      { error: 'Failed to create payment order. Please try again.' },
      { status: 500 }
    );
  }
}
