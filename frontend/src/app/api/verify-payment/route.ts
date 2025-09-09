import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

export async function POST(request: NextRequest) {
  try {
    // Check if environment variables are set
    if (!process.env.RAZORPAY_KEY_SECRET) {
      console.error('Razorpay key secret not configured');
      return NextResponse.json(
        { error: 'Payment gateway not configured. Please contact support.' },
        { status: 500 }
      );
    }

    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, paymentMethodData } = await request.json();

    // Validate required fields
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json(
        { error: 'Missing required payment verification fields' },
        { status: 400 }
      );
    }

    // Verify the payment signature
    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest("hex");

    console.log('Payment verification:', {
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
      signatureValid: expectedSignature === razorpay_signature
    });

    if (expectedSignature === razorpay_signature) {
      // Payment is verified
      // Here you would typically:
      // 1. Save the verified payment method to your database
      // 2. Update user's payment verification status
      // 3. Send confirmation email/SMS

      console.log('Payment verified successfully for order:', razorpay_order_id);

      return NextResponse.json({
        verified: true,
        payment_id: razorpay_payment_id,
        order_id: razorpay_order_id,
        message: 'Payment method verified successfully!'
      });
    } else {
      console.error('Invalid payment signature for order:', razorpay_order_id);
      return NextResponse.json(
        { error: 'Invalid payment signature' },
        { status: 400 }
      );
    }
  } catch (error: any) {
    console.error('Payment verification error:', error);
    return NextResponse.json(
      { error: 'Failed to verify payment. Please try again.' },
      { status: 500 }
    );
  }
}
