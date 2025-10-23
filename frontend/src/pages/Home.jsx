import React from 'react';
export default function Home(){ 
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold mb-4">Welcome to EcoEcho</h1>
      <p className="mb-4">Log eco-friendly actions, earn badges, and track your impact.</p>
      <div className="space-x-3">
        <a href="/signup" className="inline-block bg-green-600 text-white px-4 py-2 rounded">Get started</a>
        <a href="/actions" className="inline-block border px-4 py-2 rounded">Browse actions</a>
      </div>
    </div>
  );
}
