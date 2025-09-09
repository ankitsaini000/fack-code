import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    // Check environment variables
    const hasKeyId = !!process.env.RAZORPAY_KEY_ID;
    const hasKeySecret = !!process.env.RAZORPAY_KEY_SECRET;
    const hasPublicKey = !!process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;

    return NextResponse.json({
      status: 'ok',
      environment: {
        hasKeyId,
        hasKeySecret,
        hasPublicKey,
        keyIdPrefix: process.env.RAZORPAY_KEY_ID ? process.env.RAZORPAY_KEY_ID.substring(0, 10) + '...' : 'not set',
        publicKeyPrefix: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ? process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID.substring(0, 10) + '...' : 'not set'
      },
      message: 'Razorpay configuration check completed'
    });
  } catch (error: any) {
    console.error('Test endpoint error:', error);
    return NextResponse.json(
      { error: 'Test failed', details: error.message },
      { status: 500 }
    );
  }
}

