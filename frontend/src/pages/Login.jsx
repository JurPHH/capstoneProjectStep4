import React, {useState} from 'react';
import axios from 'axios';
export default function Login(){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const handle = async (e)=>{
    e.preventDefault();
    try{
      const API = import.meta.env.VITE_API_URL || 'http://localhost:4000';
      const res = await axios.post(API + '/api/auth/login',{ email, password });
      alert('Logged in: ' + res.data.user.username);
      localStorage.setItem('token', res.data.token);
      window.location.href = '/dashboard';
    }catch(err){ alert('Login failed: ' + (err.response?.data?.error || err.message)); }
  };
  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4">Login</h2>
      <form onSubmit={handle} className="space-y-3">
        <input className="w-full border p-2" placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="w-full border p-2" placeholder="password" value={password} onChange={e=>setPassword(e.target.value)} type="password" />
        <button className="bg-green-600 text-white px-4 py-2 rounded">Login</button>
      </form>
    </div>
  );
}
