import { NextRequest, NextResponse } from 'next/server';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://rwew.onrender.com/api';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate required fields
    if (!body.name || !body.mobileNumber) {
      return NextResponse.json(
        { 
          success: false, 
          message: 'Name and mobile number are required' 
        },
        { status: 400 }
      );
    }

    // Validate mobile number format
    const mobileRegex = /^[\+]?[1-9][\d]{0,15}$/;
    if (!mobileRegex.test(body.mobileNumber.replace(/\s/g, ''))) {
      return NextResponse.json(
        { 
          success: false, 
          message: 'Please enter a valid mobile number' 
        },
        { status: 400 }
      );
    }

    // Validate name length
    if (body.name.trim().length < 2) {
      return NextResponse.json(
        { 
          success: false, 
          message: 'Name must be at least 2 characters long' 
        },
        { status: 400 }
      );
    }

    // Prepare data for backend
    const contactData = {
      name: body.name.trim(),
      mobileNumber: body.mobileNumber.replace(/\s/g, ''),
      email: body.email?.trim() || undefined,
      type: body.type || 'schedule_call',
      message: body.message?.trim() || undefined
    };

    // Send to backend
    const response = await fetch(`${API_URL}/contact-info`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(contactData)
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { 
          success: false, 
          message: data.message || 'Failed to submit contact information' 
        },
        { status: response.status }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Contact information submitted successfully',
      data: data.data
    });

  } catch (error) {
    console.error('Error in contact-info API route:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'Internal server error' 
      },
      { status: 500 }
    );
  }
}
