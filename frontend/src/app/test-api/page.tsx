'use client';

import { useState } from 'react';
import { authService } from '@/services/auth';

export default function TestApiPage() {
  const [testResult, setTestResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const testApiConnection = async () => {
    setIsLoading(true);
    setTestResult('Testing API connection...');
    
    try {
      // Test basic connection
      const response = await fetch('http://localhost:5000/api/health', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (response.ok) {
        const data = await response.json();
        setTestResult(`✅ API Connection Success: ${JSON.stringify(data)}`);
      } else {
        setTestResult(`❌ API Connection Failed: ${response.status} - ${response.statusText}`);
      }
    } catch (error: any) {
      setTestResult(`❌ API Connection Error: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const testRegistration = async () => {
    setIsLoading(true);
    setTestResult('Testing registration...');
    
    try {
      const testData = {
        name: 'Test User',
        email: `test${Date.now()}@example.com`,
        password: 'TestPassword123!'
      };
      
      console.log('Sending registration data:', testData);
      const response = await authService.register(testData);
      console.log('Registration response:', response);
      
      setTestResult(`✅ Registration Success: ${JSON.stringify(response)}`);
    } catch (error: any) {
      console.error('Registration error:', error);
      console.error('Error response:', error.response?.data);
      
      setTestResult(`❌ Registration Error: ${error.message}\nResponse: ${JSON.stringify(error.response?.data)}`);
    } finally {
      setIsLoading(false);
    }
  };

  const testLogin = async () => {
    setIsLoading(true);
    setTestResult('Testing login...');
    
    try {
      const response = await authService.login({
        email: 'test@example.com',
        password: 'testpass123'
      });
      
      setTestResult(`✅ Login Success: ${JSON.stringify(response)}`);
    } catch (error: any) {
      setTestResult(`❌ Login Error: ${error.message}\nResponse: ${JSON.stringify(error.response?.data)}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">API Debug Test</h1>
        
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-xl font-semibold mb-4">Test API Endpoints</h2>
          
          <div className="space-y-4 mb-6">
            <button
              onClick={testApiConnection}
              disabled={isLoading}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md disabled:opacity-50"
            >
              Test API Connection
            </button>
            
            <button
              onClick={testRegistration}
              disabled={isLoading}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md disabled:opacity-50"
            >
              Test Registration
            </button>
            
            <button
              onClick={testLogin}
              disabled={isLoading}
              className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-md disabled:opacity-50"
            >
              Test Login
            </button>
          </div>
          
          {testResult && (
            <div className="bg-gray-50 border rounded-lg p-4">
              <h3 className="font-semibold mb-2">Test Result:</h3>
              <pre className="text-sm whitespace-pre-wrap overflow-auto max-h-96">
                {testResult}
              </pre>
            </div>
          )}
        </div>
        
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-xl font-semibold mb-4">Current API Configuration</h2>
          <div className="space-y-2 text-sm">
            <p><strong>API URL:</strong> {process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}</p>
            <p><strong>Environment:</strong> {process.env.NODE_ENV}</p>
            <p><strong>Browser Location:</strong> {typeof window !== 'undefined' ? window.location.origin : 'Server-side'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}