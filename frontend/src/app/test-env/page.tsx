'use client';

export default function TestEnvPage() {
  const razorpayKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
  
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Environment Variables Test</h1>
      
      <div className="space-y-4">
        <div>
          <strong>NEXT_PUBLIC_RAZORPAY_KEY_ID:</strong>
          <span className={`ml-2 ${razorpayKey ? 'text-green-600' : 'text-red-600'}`}>
            {razorpayKey || 'NOT SET'}
          </span>
        </div>
        
        <div>
          <strong>Key Status:</strong>
          <span className={`ml-2 ${razorpayKey ? 'text-green-600' : 'text-red-600'}`}>
            {razorpayKey ? '✅ Loaded' : '❌ Missing'}
          </span>
        </div>
        
        {razorpayKey && (
          <div>
            <strong>Key Format:</strong>
            <span className={`ml-2 ${razorpayKey.startsWith('rzp_test_') ? 'text-green-600' : 'text-red-600'}`}>
              {razorpayKey.startsWith('rzp_test_') ? '✅ Valid Test Key Format' : '❌ Invalid Format'}
            </span>
          </div>
        )}
      </div>
      
      <div className="mt-8 p-4 bg-gray-100 rounded">
        <h2 className="font-semibold mb-2">Instructions:</h2>
        <ol className="list-decimal list-inside space-y-1">
          <li>Check if the key is showing above</li>
          <li>If "NOT SET", restart your dev server</li>
          <li>If key shows but format is invalid, update your .env.local</li>
          <li>Make sure .env.local is in the frontend directory</li>
        </ol>
      </div>
    </div>
  );
} 