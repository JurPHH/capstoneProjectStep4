import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import ActionsCatalog from './pages/ActionsCatalog';
import Leaderboard from './pages/Leaderboard';
import { ToastProvider } from './components/ToastContext';

function App(){ 
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white">
        <nav className="bg-green-600 text-white p-4 flex justify-between items-center">
          <Link to='/' className="font-bold">EcoEcho</Link>
          <div className="space-x-4">
            <Link to="/actions">Actions</Link>
            <Link to="/leaderboard">Leaderboard</Link>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/login">Login</Link>
          </div>
        </nav>
        <div className="p-6">
          <Routes>
            <Route path='/' element={<Home/>} />
            <Route path='/login' element={<Login/>} />
            <Route path='/signup' element={<Signup/>} />
            <Route path='/dashboard' element={<Dashboard/>} />
            <Route path='/actions' element={<ActionsCatalog/>} />
            <Route path='/leaderboard' element={<Leaderboard/>} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')).render(
  <ToastProvider><App /></ToastProvider>
);
