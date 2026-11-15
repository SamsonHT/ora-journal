// src/pages/wiki/public/WikiLogin.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { EyeOutlined, LockOutlined, ArrowRightOutlined, EditOutlined } from '@ant-design/icons';

export default function WikiLogin() {
  const navigate = useNavigate();
  const [showPw, setShowPw] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/wiki');
  };

  const handleDemoLogin = (role) => {
    if (role === 'Contributor') {
      navigate('/wiki/portal/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 flex flex-col">
      {/* Minimal header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-[1200px] mx-auto px-6 h-14 flex items-center justify-between">
          <Link to="/wiki" className="flex items-center gap-2">
            <img src="/oralogo.png" alt="ORA Wiki" className="h-6 w-auto" onError={(e) => e.target.style.display = 'none'} />
            <span className="font-bold text-[14px] text-gray-900">ORA Wiki</span>
          </Link>
          <Link to="/wiki" className="text-[11.5px] font-bold text-[#7A1849] hover:underline flex items-center gap-1">
            ← Back to encyclopedia
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-6 py-12 bg-white">
        <div className="max-w-[1000px] w-full bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden grid grid-cols-1 md:grid-cols-2">
          
          {/* LEFT PANEL */}
          <div className="bg-white border-r border-gray-100 p-10 flex flex-col justify-between">
            <div>
              <p className="text-[10px] font-bold text-[#7A1849] uppercase tracking-widest mb-3">Knowledge open to everyone</p>
              <h1 className="text-[28px] font-serif font-bold text-gray-900 leading-tight mb-3">
                A world of knowledge.<br />A community of you.
              </h1>
              <p className="text-[12.5px] text-gray-600 leading-relaxed mb-6">
                Return to a community making knowledge in Afaan Oromoo free to read, share, and improve.
              </p>
              
              <div className="rounded-md overflow-hidden mb-2">
                <img src="https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600&h=250&fit=crop" alt="Tree" className="w-full h-[130px] object-cover" />
              </div>
              <div className="flex justify-between text-[9.5px] text-gray-500 mb-4">
                <span>Rooted in nature. Connected by knowledge.</span>
                <span className="font-bold">Afaan Oromoo</span>
              </div>

              <div className="flex gap-6">
                <div>
                  <p className="text-[20px] font-bold text-[#7A1849] leading-none">1,248</p>
                  <p className="text-[9px] text-gray-500 uppercase tracking-wider mt-1">Open articles</p>
                </div>
                <div>
                  <p className="text-[20px] font-bold text-[#7A1849] leading-none">186</p>
                  <p className="text-[9px] text-gray-500 uppercase tracking-wider mt-1">Community editors</p>
                </div>
              </div>
            </div>
            <p className="text-[10px] text-gray-500 flex items-center gap-1.5 mt-6">
              <LockOutlined className="text-[#7A1849]" /> Built by the community. Always free to explore.
            </p>
          </div>

          {/* RIGHT PANEL */}
          <div className="p-10 flex flex-col justify-center">
            <p className="text-[10px] font-bold text-[#7A1849] uppercase tracking-widest mb-2">Your ORA Wiki account</p>
            <h2 className="text-[24px] font-bold text-gray-900 mb-2">Welcome back</h2>
            <p className="text-[12px] text-gray-500 mb-6">Sign in to continue your contribution to open knowledge.</p>

            <form onSubmit={handleLogin} className="space-y-3">
              <div>
                <label className="block text-[10.5px] font-bold text-gray-700 mb-1">Username or email</label>
                <input type="text" placeholder="Enter your username or email" className="w-full border border-gray-300 rounded-md p-2.5 text-[12px] outline-none focus:border-[#7A1849]" />
              </div>
              <div>
                <label className="block text-[10.5px] font-bold text-gray-700 mb-1">Password</label>
                <div className="relative">
                  <input type={showPw ? 'text' : 'password'} placeholder="Enter your password" className="w-full border border-gray-300 rounded-md p-2.5 text-[12px] outline-none focus:border-[#7A1849] pr-10" />
                  <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    <EyeOutlined className="text-[12px]" />
                  </button>
                </div>
              </div>
              <div className="flex justify-between items-center text-[10.5px]">
                <label className="flex items-center gap-1.5 text-gray-600 cursor-pointer">
                  <input type="checkbox" className="accent-[#7A1849]" /> Keep me signed in
                </label>
                <a href="#" className="text-[#7A1849] font-bold hover:underline">Forgot password?</a>
              </div>
              <button type="submit" className="w-full bg-[#7A1849] text-white py-2.5 rounded-md text-[12.5px] font-bold hover:bg-[#531324] transition-colors flex items-center justify-center gap-2">
                Sign in <ArrowRightOutlined className="text-[10px]" />
              </button>
            </form>

            <div className="text-center text-[10.5px] text-gray-500 mt-4">
              New to ORA Wiki? <Link to="/wiki/register" className="text-[#7A1849] font-bold hover:underline">Create an account</Link>
            </div>

            <div className="border-t border-gray-100 my-4"></div>
            <div className="text-center text-[10.5px] text-gray-500">
              You don't need an account to discover something new.
            </div>
            <button onClick={() => navigate('/wiki')} className="w-full mt-2 border border-gray-300 text-gray-700 py-2 rounded-md text-[11.5px] font-bold hover:bg-gray-50 transition-colors">
              Continue reading without signing in
            </button>

            {/* DEMO ACCESS — Contributor only */}
            <div className="mt-6 pt-5 border-t border-gray-100">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center mb-3">Demo Access (Auto-Login)</p>
              <button 
                onClick={() => handleDemoLogin('Contributor')}
                className="w-full bg-[#FCF7F9] border border-[#7A1849]/20 text-[#7A1849] text-[12px] font-bold py-2.5 rounded-md hover:bg-[#f0e6ec] transition-colors flex items-center justify-center gap-2"
              >
                <EditOutlined className="text-[12px]" /> Contributor / Editor
              </button>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-gray-200 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-2 text-[10px] text-gray-500">
          <p>© 2026 ORA Wiki. Open knowledge for Afaan Oromoo.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-[#7A1849]">Help centre</a>
            <a href="#" className="hover:text-[#7A1849]">Privacy</a>
            <a href="#" className="hover:text-[#7A1849]">Terms</a>
            <a href="#" className="hover:text-[#7A1849]">Accessibility</a>
          </div>
        </div>
      </footer>
    </div>
  );
}