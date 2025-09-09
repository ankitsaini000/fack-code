import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ 
    message: 'Frontend API routes are working!',
    timestamp: new Date().toISOString()
  });
}
