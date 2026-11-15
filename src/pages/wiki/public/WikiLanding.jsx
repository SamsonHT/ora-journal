// src/pages/wiki/public/WikiLanding.jsx
import React from 'react';
import WikiHeader from '../../../components/wiki/WikiHeader';
import WikiFooter from '../../../components/wiki/WikiFooter';
import { 
  SearchOutlined, ArrowRightOutlined,
  LinkOutlined, EnvironmentOutlined, SafetyCertificateOutlined,
  BranchesOutlined, GlobalOutlined, BookOutlined,
  BankOutlined, HeartOutlined
} from '@ant-design/icons';

export default function WikiLanding() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <WikiHeader />

      <div className="max-w-[1300px] mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* ================= LEFT SIDEBAR (4 cols) ================= */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Brand Header */}
          <div>
            <p className="text-[9px] font-bold text-[#7A1849] uppercase tracking-widest mb-1.5">ENSAYYIKILOOPPIIYYAA BILISAA</p>
            <h1 className="text-[36px] font-serif font-bold text-gray-900 leading-none mb-3">
              ORA Wiki
            </h1>
            <p className="text-[14px] text-gray-500 leading-relaxed">
              The free Afaan Oromoo encyclopedia that anyone can edit. Reliable knowledge, neutral point of view, and open access for every reader.
            </p>
          </div>

          {/* Search Block */}
          <div className="bg-white border border-gray-200 rounded-lg p-5">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-[15px] font-bold text-gray-900">Search</h3>
              <a href="#" className="text-[10px] font-bold text-[#7A1849] hover:underline">Advanced search</a>
            </div>
            
            <div className="relative mb-3">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full border-2 border-[#7A1849]"></div>
              <input
                type="text"
                placeholder="Search Afaan Oromoo articles"
                className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-md text-[12.5px] outline-none focus:border-[#7A1849] transition-colors"
              />
            </div>
            
            <div className="flex gap-2 mb-3">
              <button className="bg-[#7A1849] text-white px-4 py-2 rounded-md text-[12px] font-bold hover:bg-[#531324] transition-colors">
                Search
              </button>
              <button className="bg-white text-gray-700 border border-gray-200 px-4 py-2 rounded-md text-[12px] font-bold hover:bg-gray-50 transition-colors">
                Random article
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              <span className="text-[10px] font-bold text-[#7A1849] bg-[#FCF7F9] border border-[#7A1849]/20 px-2.5 py-1 rounded-full">Afaan Oromoo</span>
              <span className="text-[10px] font-bold text-gray-600 bg-white border border-gray-200 px-2.5 py-1 rounded-full">Open access</span>
            </div>
          </div>

          {/* Portal Statistics */}
          <div className="bg-white border border-gray-200 rounded-lg p-5">
            <h3 className="text-[15px] font-bold text-gray-900 mb-4">Portal statistics</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-50 border border-gray-100 p-3 rounded-md">
                <p className="text-[9px] font-bold text-gray-500 uppercase tracking-wider mb-1">Articles</p>
                <p className="text-[22px] font-bold text-[#7A1849] leading-none mb-1">1,248</p>
                <p className="text-[9.5px] text-gray-500 leading-tight">Community reference knowledge</p>
              </div>
              <div className="bg-gray-50 border border-gray-100 p-3 rounded-md">
                <p className="text-[9px] font-bold text-gray-500 uppercase tracking-wider mb-1">Editors</p>
                <p className="text-[22px] font-bold text-[#7A1849] leading-none mb-1">186</p>
                <p className="text-[9.5px] text-gray-500 leading-tight">Collaborative knowledge stewardship</p>
              </div>
              <div className="bg-gray-50 border border-gray-100 p-3 rounded-md">
                <p className="text-[9px] font-bold text-gray-500 uppercase tracking-wider mb-1">Subjects</p>
                <p className="text-[22px] font-bold text-[#7A1849] leading-none mb-1">6</p>
                <p className="text-[9.5px] text-gray-500 leading-tight">Explore knowledge across disciplines</p>
              </div>
              <div className="bg-gray-50 border border-gray-100 p-3 rounded-md">
                <p className="text-[9px] font-bold text-gray-500 uppercase tracking-wider mb-1">Access</p>
                <p className="text-[22px] font-bold text-[#7A1849] leading-none mb-1">Open</p>
                <p className="text-[9.5px] text-gray-500 leading-tight">Free to read and improve</p>
              </div>
            </div>
          </div>

          {/* Featured Portal */}
          <div className="bg-white border border-gray-200 rounded-lg p-5">
            <h3 className="text-[15px] font-bold text-gray-900 mb-4">Featured portal</h3>
            <ul className="space-y-3">
              {[
                { title: 'Seenaa & Aadaa', desc: 'History & culture', icon: <BookOutlined /> },
                { title: 'Afaan & Og-barruu', desc: 'Language & literature', icon: <BranchesOutlined /> },
                { title: "J'ioograafii", desc: 'Geography', icon: <EnvironmentOutlined /> },
              ].map((p, i) => (
                <li key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#FCF7F9] flex items-center justify-center shrink-0">
                      <span className="text-[#7A1849] text-[14px]">{p.icon}</span>
                    </div>
                    <div>
                      <p className="text-[12.5px] font-bold text-gray-900 leading-tight">{p.title}</p>
                      <p className="text-[10.5px] text-gray-500">{p.desc}</p>
                    </div>
                  </div>
                  <button className="text-[11px] font-bold text-[#7A1849] hover:underline">Open</button>
                </li>
              ))}
            </ul>
          </div>

          {/* ✅ NEW: Burgundy CTA card (below featured portals) */}
          <div className="bg-[#7A1849] rounded-lg p-5 text-white">
            <p className="text-[9px] font-bold text-white/60 uppercase tracking-[0.2em] mb-2">Build knowledge together</p>
            <h3 className="text-[15px] font-serif font-bold leading-tight mb-2">
              Every thoughtful contribution makes the encyclopedia better.
            </h3>
            <p className="text-[10.5px] text-white/75 mb-4 leading-relaxed">
              Improve an article, add a reliable source, or help shape our community policies.
            </p>
            <div className="flex gap-2">
              <button className="bg-white text-[#7A1849] px-3 py-1.5 rounded text-[10.5px] font-bold hover:bg-gray-100 transition-colors">
                Start contributing
              </button>
              <button className="border border-white/40 text-white px-3 py-1.5 rounded text-[10.5px] font-bold hover:bg-white/10 transition-colors">
                Editing guidelines
              </button>
            </div>
          </div>
        </div>

        {/* ================= CENTER / RIGHT MAIN (8 cols) ================= */}
        <div className="lg:col-span-8 space-y-5">
          
          {/* Featured Article */}
          <div className="bg-white border border-gray-200 rounded-lg p-5">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-[17px] font-bold text-gray-900">Featured article</h2>
              <button className="text-[12px] font-bold text-[#7A1849] hover:underline">Read more</button>
            </div>
            <div className="flex flex-col md:flex-row gap-5">
              <div className="w-full md:w-[220px] h-[150px] rounded-md shrink-0 relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400&h=300&fit=crop" 
                  alt="Sirna Gadaa" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded text-[#7A1849] text-[9.5px] font-bold">
                  Community article
                </div>
              </div>
              <div className="flex-1">
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">History & Culture</p>
                <h3 className="text-[24px] font-serif font-bold text-gray-900 mb-2 leading-tight">Sirna Gadaa</h3>
                <p className="text-[12px] text-gray-600 leading-relaxed mb-3">
                  Sirni Gadaa sirna bulchiinsaa aadaa Oromoo ti. Inni itti gaafatamummaa, hirimaannaa hawaasaa fi dabarsa aangoo irratti hundaa'a. The Gadaa system follows an eight-year cycle of leadership and responsibility.
                </p>
                <div className="flex flex-wrap gap-x-6 gap-y-3 mb-3">
                  <div>
                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">Language</p>
                    <p className="text-[11px] font-bold text-gray-900">Afaan Oromoo</p>
                  </div>
                  <div>
                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">Knowledge</p>
                    <p className="text-[11px] font-bold text-gray-900">Governance</p>
                  </div>
                  <div>
                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">Access</p>
                    <p className="text-[11px] font-bold text-gray-900">Open</p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <div className="flex items-center gap-1.5 text-[10.5px] font-bold text-[#7A1849]">
                    <div className="w-3 h-2 border-2 border-[#7A1849] rounded-sm"></div> Open access
                  </div>
                  <a href="#" className="text-[11px] font-bold text-[#7A1849] hover:underline">Read article ↗</a>
                </div>
              </div>
            </div>
          </div>

          {/* Did you know... */}
          <div className="bg-white border border-gray-200 rounded-lg p-5">
            <h2 className="text-[17px] font-bold text-gray-900 mb-4">Did you know...</h2>
            <div className="space-y-4">
              {[
                { title: 'Afaan Oromoo', desc: 'Afaan Oromoo belongs to the Cushitic branch of the Afroasiatic language family.', icon: <LinkOutlined /> },
                { title: "J'ioogiraafii", desc: 'Geography articles cover regions, cities, and landscapes in Afaan Oromoo.', icon: <EnvironmentOutlined /> },
              ].map((item, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <div className="w-8 h-8 rounded-full bg-[#FCF7F9] flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-[#7A1849] text-[12px]">{item.icon}</span>
                  </div>
                  <div>
                    <p className="text-[12.5px] font-bold text-gray-900 mb-0.5">{item.title}</p>
                    <p className="text-[11.5px] text-gray-600 leading-snug mb-1">{item.desc}</p>
                    <a href="#" className="text-[10.5px] font-bold text-[#7A1849] hover:underline">Read article</a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* In the news */}
          <div className="bg-white border border-gray-200 rounded-lg p-5">
            <h2 className="text-[17px] font-bold text-gray-900 mb-4">In the news</h2>
            <div className="space-y-4">
              {[
                { title: 'Uumama & Naannoo', desc: 'Nature & environment articles cover conservation, climate, and ecosystems.', icon: <EnvironmentOutlined /> },
                { title: 'Saayinsii & Teknoolojii', desc: 'Science & technology articles cover discovery, innovation, and applied knowledge.', icon: <GlobalOutlined /> },
              ].map((item, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <div className="w-8 h-8 rounded-full bg-[#FCF7F9] flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-[#7A1849] text-[12px]">{item.icon}</span>
                  </div>
                  <div>
                    <p className="text-[12.5px] font-bold text-gray-900 mb-0.5">{item.title}</p>
                    <p className="text-[11.5px] text-gray-600 leading-snug mb-1">{item.desc}</p>
                    <a href="#" className="text-[10.5px] font-bold text-[#7A1849] hover:underline">Read article</a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* On this day */}
          <div className="bg-white border border-gray-200 rounded-lg p-5">
            <h2 className="text-[17px] font-bold text-gray-900 mb-4">On this day</h2>
            <div className="space-y-4">
              {[
                { title: 'Seenaa & Aadaa', desc: 'History & culture articles highlight important dates and cultural heritage.', icon: <SafetyCertificateOutlined /> },
                { title: 'Hawaasa', desc: 'Society articles cover social structures, culture, and community topics.', icon: <BranchesOutlined /> },
              ].map((item, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <div className="w-8 h-8 rounded-full bg-[#FCF7F9] flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-[#7A1849] text-[12px]">{item.icon}</span>
                  </div>
                  <div>
                    <p className="text-[12.5px] font-bold text-gray-900 mb-0.5">{item.title}</p>
                    <p className="text-[11.5px] text-gray-600 leading-snug mb-1">{item.desc}</p>
                    <a href="#" className="text-[10.5px] font-bold text-[#7A1849] hover:underline">Read article</a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ================= ✅ NEW: BROWSE BY SUBJECT ================= */}
      <div className="bg-[#FAF7F9] border-y border-gray-200 mt-2">
        <div className="max-w-[1300px] mx-auto px-6 py-10">
          <div className="flex justify-between items-end mb-6">
            <div>
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Explore by subject</p>
              <h2 className="text-[22px] font-serif font-bold text-gray-900">Browse by subject</h2>
            </div>
            <a href="#" className="text-[12px] font-bold text-[#7A1849] hover:underline flex items-center gap-1">
              All subjects <ArrowRightOutlined className="text-[10px]" />
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { title: 'Seenaa & Aadaa', desc: 'History & culture', icon: <BookOutlined /> },
              { title: 'Afaan & Og-barruu', desc: 'Language & literature', icon: <BranchesOutlined /> },
              { title: "J'ioograafii", desc: 'Geography', icon: <EnvironmentOutlined /> },
              { title: 'Saayinsii & Teknoolojii', desc: 'Science & technology', icon: <GlobalOutlined /> },
              { title: 'Uumama & Naannoo', desc: 'Nature & environment', icon: <EnvironmentOutlined /> },
              { title: 'Hawaasa', desc: 'Society', icon: <HeartOutlined /> },
            ].map((s, i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md hover:border-[#7A1849]/30 transition-all cursor-pointer">
                <div className="w-8 h-8 rounded bg-[#FCF7F9] flex items-center justify-center mb-3">
                  <span className="text-[#7A1849] text-[13px]">{s.icon}</span>
                </div>
                <p className="text-[11px] font-bold text-gray-900 mb-0.5 leading-tight">{s.title}</p>
                <p className="text-[10px] text-gray-500">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ================= ✅ NEW: FULL-WIDTH CTA BANNER ================= */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-[1300px] mx-auto px-6 py-10">
          <div className="bg-[#7A1849] rounded-xl p-8 relative overflow-hidden">
            {/* Decorative circles */}
            <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-white/5 rounded-full"></div>
            <div className="absolute -right-8 -top-12 w-40 h-40 bg-white/5 rounded-full"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="max-w-xl">
                <p className="text-[9px] font-bold text-white/60 uppercase tracking-[0.2em] mb-2">Build knowledge together</p>
                <h2 className="text-[22px] md:text-[26px] font-serif font-bold text-white leading-tight mb-2">
                  Every thoughtful contribution makes the encyclopedia better.
                </h2>
                <p className="text-[12px] text-white/75 leading-relaxed">
                  Improve an article, add a reliable source, or help shape our community policies.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                <button className="bg-white text-[#7A1849] px-4 py-2 rounded-md text-[12px] font-bold hover:bg-gray-100 transition-colors">
                  Start contributing →
                </button>
                <button className="border border-white/40 text-white px-4 py-2 rounded-md text-[12px] font-bold hover:bg-white/10 transition-colors">
                  Editing guidelines
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <WikiFooter />
    </div>
  );
}