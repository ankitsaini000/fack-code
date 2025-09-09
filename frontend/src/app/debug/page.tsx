'use client';

import { useState } from 'react';

export default function DebugPage() {
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const testEndpoint = async (url: string, description: string) => {
    setLoading(true);
    try {
      const response = await fetch(url);
      const data = await response.json();
      setResults(prev => [...prev, {
        url,
        description,
        status: response.status,
        data,
        timestamp: new Date().toISOString()
      }]);
    } catch (error: any) {
      setResults(prev => [...prev, {
        url,
        description,
        status: 'ERROR',
        error: error.message,
        timestamp: new Date().toISOString()
      }]);
    } finally {
      setLoading(false);
    }
  };

  const runAllTests = async () => {
    setResults([]);
    
    // Test frontend API routes
    await testEndpoint('/api/test', 'Frontend Test API Route');
    await testEndpoint('/api/simple-test', 'Frontend Simple Test API Route');
    await testEndpoint('/api/forgot-password/send-otp', 'Frontend Forgot Password API Route');
    
         // Test backend endpoints directly
     await testEndpoint('https://rwew.onrender.com/api/test', 'Backend Test Endpoint (if exists)');
     await testEndpoint('https://rwew.onrender.com/api/forgot-password/send-otp', 'Backend Forgot Password Endpoint');
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">API Debug Page</h1>
        
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Test Controls</h2>
          <button
            onClick={runAllTests}
            disabled={loading}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Running Tests...' : 'Run All Tests'}
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Test Results</h2>
          {results.length === 0 ? (
            <p className="text-gray-500">No tests run yet. Click &quot;Run All Tests&quot; to start.</p>
          ) : (
            <div className="space-y-4">
              {results.map((result, index) => (
                <div key={index} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-gray-900">{result.description}</h3>
                    <span className={`px-2 py-1 rounded text-sm font-medium ${
                      result.status === 200 ? 'bg-green-100 text-green-800' :
                      result.status === 'ERROR' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {result.status === 'ERROR' ? 'ERROR' : `Status: ${result.status}`}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">URL: {result.url}</p>
                  <p className="text-sm text-gray-600 mb-2">Time: {result.timestamp}</p>
                  {result.error ? (
                    <p className="text-sm text-red-600">Error: {result.error}</p>
                  ) : (
                    <pre className="text-sm bg-gray-100 p-2 rounded overflow-x-auto">
                      {JSON.stringify(result.data, null, 2)}
                    </pre>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mt-6">
          <h2 className="text-xl font-semibold mb-4">Troubleshooting Tips</h2>
                     <ul className="list-disc list-inside space-y-2 text-gray-700">
             <li>Make sure your backend server is running on https://rwew.onrender.com</li>
             <li>Check that your frontend development server is running on port 3000</li>
             <li>Verify that the forgot password routes are properly registered in the backend</li>
             <li>Check the browser console for any JavaScript errors</li>
             <li>Ensure your environment variables are set correctly</li>
           </ul>
        </div>
      </div>
    </div>
  );
}
