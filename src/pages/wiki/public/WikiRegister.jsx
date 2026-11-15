// src/pages/wiki/public/WikiRegister.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { EyeOutlined, LockOutlined, ArrowRightOutlined } from '@ant-design/icons';

export default function WikiRegister() {
  const navigate = useNavigate();
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agree, setAgree] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 flex flex-col">
      {/* Minimal header — no language selector */}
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
          
          {/* LEFT PANEL — white with border */}
          <div className="bg-white border-r border-gray-100 p-10 flex flex-col justify-between">
            <div>
              <p className="text-[10px] font-bold text-[#7A1849] uppercase tracking-widest mb-3">Knowledge open to everyone</p>
              <h1 className="text-[28px] font-serif font-bold text-gray-900 leading-tight mb-3">
                Knowledge grows<br />when we share it.
              </h1>
              <p className="text-[12.5px] text-gray-600 leading-relaxed mb-6">
                Help build an open encyclopedia in Afaan Oromoo. Every source, edit, and idea brings us closer to shared understanding.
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

          {/* RIGHT PANEL — unchanged from previous version */}
          <div className="p-10">
            <p className="text-[10px] font-bold text-[#7A1849] uppercase tracking-widest mb-2">Join the editing community</p>
            <h2 className="text-[24px] font-bold text-gray-900 mb-2">Create your account</h2>
            <p className="text-[12px] text-gray-500 mb-5">A free account. A meaningful contribution.</p>

            <form onSubmit={(e) => { e.preventDefault(); navigate('/wiki/login'); }} className="space-y-3">
              <div>
                <label className="block text-[10.5px] font-bold text-gray-700 mb-1">Username</label>
                <input type="text" placeholder="Choose a username" className="w-full border border-gray-300 rounded-md p-2.5 text-[12px] outline-none focus:border-[#7A1849]" />
                <p className="text-[9.5px] text-gray-500 mt-0.5">This is how others will recognize you when you edit.</p>
              </div>
              <div>
                <label className="block text-[10.5px] font-bold text-gray-700 mb-1">Email address</label>
                <input type="email" placeholder="you@example.com" className="w-full border border-gray-300 rounded-md p-2.5 text-[12px] outline-none focus:border-[#7A1849]" />
                <p className="text-[9.5px] text-gray-500 mt-0.5">Used for account recovery. Never shared publicly.</p>
              </div>
              <div>
                <label className="block text-[10.5px] font-bold text-gray-700 mb-1">Password</label>
                <div className="relative">
                  <input type={showPw ? 'text' : 'password'} placeholder="Create a strong password" className="w-full border border-gray-300 rounded-md p-2.5 text-[12px] outline-none focus:border-[#7A1849] pr-10" />
                  <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    <EyeOutlined className="text-[12px]" />
                  </button>
                </div>
                <p className="text-[9.5px] text-gray-500 mt-0.5">Use at least 12 characters, with a mix of letters and numbers.</p>
              </div>
              <div>
                <label className="block text-[10.5px] font-bold text-gray-700 mb-1">Confirm password</label>
                <div className="relative">
                  <input type={showConfirm ? 'text' : 'password'} placeholder="Re-enter your password" className="w-full border border-gray-300 rounded-md p-2.5 text-[12px] outline-none focus:border-[#7A1849] pr-10" />
                  <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    <EyeOutlined className="text-[12px]" />
                  </button>
                </div>
              </div>
              <label className="flex items-start gap-1.5 text-[9.5px] text-gray-600 cursor-pointer">
                <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-0.5 accent-[#7A1849]" />
                <span>I agree to the Terms of use and Community guidelines, and acknowledge the Privacy policy.</span>
              </label>
              <button type="submit" disabled={!agree} className="w-full bg-[#7A1849] text-white py-2.5 rounded-md text-[12.5px] font-bold hover:bg-[#531324] transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed mt-1">
                Create account <ArrowRightOutlined className="text-[10px]" />
              </button>
            </form>

            <div className="text-center text-[10.5px] text-gray-500 mt-4">
              Already have an account? <Link to="/wiki/login" className="text-[#7A1849] font-bold hover:underline">Sign in</Link>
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