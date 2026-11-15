// src/components/wiki/WikiHeader.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function WikiHeader() {
  const location = useLocation();
  const path = location.pathname;

  const navItems = [
    { label: 'Home', path: '/wiki' },
    { label: 'Subjects', path: '/wiki/subjects' },
    { label: 'Browse articles', path: '/wiki/articles' },
    { label: 'Community', path: '/wiki/community' },
    { label: 'About', path: '/wiki/about' },
  ];

  return (
    <header className="bg-white border-b border-gray-200">
      {/* TOP ROW */}
      <div className="max-w-[1400px] mx-auto px-6 h-24 flex items-center justify-between gap-8">
        {/* Brand */}
        <Link to="/wiki" className="flex items-center gap-3 shrink-0">
          <img src="/oralogo.png" alt="ORA Wiki" className="h-12 w-auto" onError={(e) => e.target.style.display = 'none'} />
          <div className="flex flex-col leading-tight">
            <span className="font-serif font-bold text-[22px] text-gray-900">ORA Wiki</span>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.18em]">The free encyclopedia</span>
          </div>
        </Link>

        {/* Search — exact match to image */}
        <div className="flex-1 flex justify-end">
          <div className="w-full max-w-[440px]">
            <div className="relative flex items-center bg-white border border-gray-200 rounded-xl px-4 py-2.5 shadow-sm">
              <div className="w-5 h-5 rounded-full border-[2.5px] border-[#7A1849] shrink-0 mr-3"></div>
              <input
                type="text"
                placeholder="Search Afaan Oromoo articles"
                className="w-full bg-transparent text-[14px] text-gray-700 placeholder-gray-400 outline-none"
              />
            </div>
          </div>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-1.5 shrink-0 text-[13px]">
          <Link to="/wiki/login" className="font-semibold text-gray-700 hover:text-[#7A1849] transition-colors px-2">
            sign in
          </Link>
          <span className="text-gray-300">|</span>
          <Link to="/" className="font-semibold text-gray-700 hover:text-[#7A1849] transition-colors px-2">
            main
          </Link>
        </div>
      </div>

      {/* BOTTOM ROW */}
      <div className="border-t border-gray-200">
        <div className="max-w-[1400px] mx-auto px-6 h-14 flex items-center justify-between">
          <nav className="flex items-center gap-7 text-[13px] font-bold text-gray-600">
            {navItems.map((item) => {
              const isActive = item.path === '/wiki'
                ? path === '/wiki' || path === '/wiki/'
                : path.startsWith(item.path);
              return (
                <Link
                  key={item.label}
                  to={item.path}
                  className={`pb-[14px] pt-[14px] ${
                    isActive ? 'text-[#7A1849] border-b-2 border-[#7A1849]' : 'hover:text-gray-900'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-2">
            <button className="bg-[#FCF7F9] text-[#7A1849] px-4 py-1.5 rounded-full text-[12px] font-bold hover:bg-[#f0e6ec] transition-colors">
              Random article
            </button>
            <button className="bg-white text-gray-700 border border-gray-300 px-4 py-1.5 rounded-full text-[12px] font-bold hover:bg-gray-50 transition-colors">
              Open access
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}