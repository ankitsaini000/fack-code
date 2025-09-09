"use client";

import { useState } from 'react';
import { verifyBankAccountWithRazorpay, verifyUpiWithRazorpay } from '@/utils/razorpay';

export default function TestRazorpayPage() {
  const [testResult, setTestResult] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const testEnvironment = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/test-razorpay');
      const data = await response.json();
      setTestResult(JSON.stringify(data, null, 2));
    } catch (error) {
      setTestResult(`Error: ${error}`);
    } finally {
      setLoading(false);
    }
  };

  const testBankVerification = () => {
    setLoading(true);
    verifyBankAccountWithRazorpay(
      {
        accountHolderName: 'Test User',
        bankName: 'Test Bank',
        accountNumber: '1234567890',
        ifscOrSwift: 'TEST0001234',
        branch: 'Test Branch',
        accountType: 'savings'
      },
      (response) => {
        setTestResult(`Bank verification success: ${JSON.stringify(response, null, 2)}`);
        setLoading(false);
      },
      (error) => {
        setTestResult(`Bank verification failed: ${error}`);
        setLoading(false);
      }
    );
  };

  const testUpiVerification = () => {
    setLoading(true);
    verifyUpiWithRazorpay(
      {
        name: 'Test User',
        upiId: 'test@upi'
      },
      (response) => {
        setTestResult(`UPI verification success: ${JSON.stringify(response, null, 2)}`);
        setLoading(false);
      },
      (error) => {
        setTestResult(`UPI verification failed: ${error}`);
        setLoading(false);
      }
    );
  };

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">Razorpay Integration Test</h1>
      
      <div className="space-y-4 mb-8">
        <button
          onClick={testEnvironment}
          disabled={loading}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
        >
          Test Environment Variables
        </button>
        
        <button
          onClick={testBankVerification}
          disabled={loading}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 disabled:opacity-50 ml-4"
        >
          Test Bank Verification
        </button>
        
        <button
          onClick={testUpiVerification}
          disabled={loading}
          className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 disabled:opacity-50 ml-4"
        >
          Test UPI Verification
        </button>
      </div>

      {loading && (
        <div className="mb-4 p-4 bg-yellow-100 border border-yellow-400 rounded">
          Testing... Please wait
        </div>
      )}

      {testResult && (
        <div className="p-4 bg-gray-100 border rounded">
          <h3 className="font-semibold mb-2">Test Result:</h3>
          <pre className="text-sm overflow-auto">{testResult}</pre>
        </div>
      )}

      <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded">
        <h3 className="font-semibold mb-2">Instructions:</h3>
        <ol className="list-decimal list-inside space-y-1 text-sm">
          <li>First, test environment variables to ensure Razorpay is configured</li>
          <li>Then test bank verification or UPI verification</li>
          <li>Check browser console for detailed logs</li>
          <li>If you see errors, check the .env.local file configuration</li>
        </ol>
      </div>
    </div>
  );
}

