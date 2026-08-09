'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Home() {
  const [apiStatus, setApiStatus] = useState<string>('Loading...');

  useEffect(() => {
    // Test connection to Laravel backend
    axios.get('/api/')
      .then((response) => {
        setApiStatus(`Backend Status: ${response.data.message}`);
      })
      .catch((error) => {
        setApiStatus('Backend Connection Failed. Make sure Laravel is running on port 8000.');
        console.error('Error connecting to backend:', error);
      });
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex">
        <h1 className="text-4xl font-bold mb-8">Next.js + Laravel</h1>
      </div>
      
      <div className="mt-16 p-8 bg-gray-100 rounded-lg shadow-md">
        <p className="text-lg">{apiStatus}</p>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-6 border rounded-lg">
          <h2 className="text-xl font-semibold mb-2">Frontend</h2>
          <p>Next.js 14 with TypeScript</p>
          <p>Running on port 3000</p>
        </div>
        <div className="p-6 border rounded-lg">
          <h2 className="text-xl font-semibold mb-2">Backend</h2>
          <p>Laravel 10 with MySQL</p>
          <p>Running on port 8000</p>
        </div>
      </div>
    </main>
  );
}
