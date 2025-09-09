import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ 
    message: 'Simple test route is working!',
    timestamp: new Date().toISOString(),
    route: '/api/simple-test'
  });
}

export async function POST() {
  return NextResponse.json({ 
    message: 'Simple test POST route is working!',
    timestamp: new Date().toISOString(),
    route: '/api/simple-test'
  });
}
