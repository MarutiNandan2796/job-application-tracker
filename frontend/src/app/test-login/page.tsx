'use client';

import { useState } from 'react';

export default function TestLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [result, setResult] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setResult('Submitting...');

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      setResult(`Status: ${response.status}, Response: ${JSON.stringify(data, null, 2)}`);
    } catch (error) {
      setResult(`Error: ${error}`);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '500px', margin: '0 auto' }}>
      <h1>Simple Login Test</h1>
      
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ width: '100%', padding: '8px', marginTop: '4px' }}
            placeholder="simple@test.com"
          />
        </div>
        
        <div style={{ marginBottom: '10px' }}>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: '100%', padding: '8px', marginTop: '4px' }}
            placeholder="Password123"
          />
        </div>
        
        <button type="submit" style={{ padding: '10px 20px' }}>
          Test Login
        </button>
      </form>
      
      {result && (
        <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#f5f5f5', whiteSpace: 'pre-wrap' }}>
          <strong>Result:</strong><br />
          {result}
        </div>
      )}

      <div style={{ marginTop: '20px', fontSize: '14px', color: '#666' }}>
        <h3>Test Credentials:</h3>
        <p><strong>Email:</strong> simple@test.com<br />
        <strong>Password:</strong> Password123</p>
        
        <p><strong>Email:</strong> test@example.com<br />
        <strong>Password:</strong> Test123456</p>
        
        <p><strong>Email:</strong> logintest@example.com<br />
        <strong>Password:</strong> Test123456</p>
      </div>
    </div>
  );
}