import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    console.log('Live support API called');
    const body = await request.json();
    console.log('Request body:', body);
    const { userName, userEmail, userRole, message, category, priority } = body;

    // Validate required fields
    if (!userName || !userEmail || !userRole || !message) {
      return NextResponse.json(
        { 
          success: false, 
          message: 'Missing required fields' 
        },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(userEmail)) {
      return NextResponse.json(
        { 
          success: false, 
          message: 'Invalid email format' 
        },
        { status: 400 }
      );
    }

    // Validate user role
    const validRoles = ['client', 'creator', 'admin', 'brand'];
    if (!validRoles.includes(userRole)) {
      return NextResponse.json(
        { 
          success: false, 
          message: 'Invalid user role' 
        },
        { status: 400 }
      );
    }

    // Prepare the data to send to backend
    const supportMessageData = {
      userName,
      userEmail,
      userRole,
      message,
      category: category || 'general',
      priority: priority || 'medium'
    };

    // Get backend URL from environment variables
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5001';
    console.log('Backend URL:', backendUrl);
    
    // Send to backend
    console.log('Sending to backend:', `${backendUrl}/api/live-support/submit`);
    const backendResponse = await fetch(`${backendUrl}/api/live-support/submit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(supportMessageData),
    });

    console.log('Backend response status:', backendResponse.status);
    
    if (!backendResponse.ok) {
      const errorData = await backendResponse.json();
      console.log('Backend error:', errorData);
      throw new Error(errorData.message || 'Backend request failed');
    }

    const backendData = await backendResponse.json();
    console.log('Backend success:', backendData);

    return NextResponse.json({
      success: true,
      message: 'Support message submitted successfully',
      data: backendData.data
    });

  } catch (error: any) {
    console.error('Error in live support API:', error);
    
    return NextResponse.json(
      { 
        success: false, 
        message: 'Failed to submit support message',
        error: error.message 
      },
      { status: 500 }
    );
  }
}
