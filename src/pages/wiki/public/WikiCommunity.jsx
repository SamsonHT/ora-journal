// src/pages/wiki/public/WikiCommunity.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import WikiHeader from '../../../components/wiki/WikiHeader';
import WikiFooter from '../../../components/wiki/WikiFooter';
import { 
  TeamOutlined, EditOutlined, CheckCircleFilled, 
  MessageOutlined, ArrowRightOutlined, SafetyCertificateOutlined,
  StarOutlined
} from '@ant-design/icons';

export default function WikiCommunity() {
  const contributors = [
    { name: 'Ava Morgan', role: 'Editor-in-Chief', edits: 2841, avatar: 'AM' },
    { name: 'Dr. Leila Hassan', role: 'Senior Editor', edits: 1926, avatar: 'LH' },
    { name: 'Naomi Brooks', role: 'Cultural Editor', edits: 1482, avatar: 'NB' },
    { name: 'Miguel Alvarez', role: 'Language Specialist', edits: 1245, avatar: 'MA' },
    { name: 'Arif Fadilah', role: 'Technical Editor', edits: 968, avatar: 'AF' },
  ];

  const guidelines = [
    { title: 'Neutral point of view', desc: 'All articles must be written from a neutral point of view, representing all significant perspectives fairly.' },
    { title: 'Reliable sources', desc: 'Every claim should be backed by a reliable, verifiable source. Citations are essential.' },
    { title: 'Respectful collaboration', desc: 'Treat other editors with respect. Disagreements should focus on content, not people.' },
    { title: 'No original research', desc: 'Articles must not contain original research. Only information published elsewhere should be included.' },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans text-gray-900">
      <WikiHeader />

      <div className="max-w-[1300px] mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* ================= LEFT SIDEBAR ================= */}
          <aside className="lg:col-span-3">
            <div className="sticky top-24 space-y-5">
              
              {/* Community stats */}
              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <h3 className="text-[13px] font-bold text-gray-900 mb-3">Community at a glance</h3>
                <div className="space-y-2.5">
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] text-gray-500">Active editors</span>
                    <span className="text-[12px] font-bold text-[#7A1849]">186</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] text-gray-500">Total edits</span>
                    <span className="text-[12px] font-bold text-[#7A1849]">48,392</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] text-gray-500">Discussions</span>
                    <span className="text-[12px] font-bold text-[#7A1849]">324</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] text-gray-500">Articles reviewed</span>
                    <span className="text-[12px] font-bold text-[#7A1849]">1,248</span>
                  </div>
                </div>
              </div>

              {/* How to get involved */}
              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <h3 className="text-[13px] font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <StarOutlined className="text-[#7A1849]" /> Get involved
                </h3>
                <ul className="space-y-2 text-[11.5px]">
                  <li><Link to="/wiki/register" className="text-gray-600 hover:text-[#7A1849] transition-colors flex items-center justify-between">Create an account <ArrowRightOutlined className="text-[9px]" /></Link></li>
                  <li><Link to="/wiki/articles" className="text-gray-600 hover:text-[#7A1849] transition-colors flex items-center justify-between">Edit an article <ArrowRightOutlined className="text-[9px]" /></Link></li>
                  <li><Link to="/wiki/about" className="text-gray-600 hover:text-[#7A1849] transition-colors flex items-center justify-between">Read the guidelines <ArrowRightOutlined className="text-[9px]" /></Link></li>
                  <li><a href="#" className="text-gray-600 hover:text-[#7A1849] transition-colors flex items-center justify-between">Join a discussion <ArrowRightOutlined className="text-[9px]" /></a></li>
                </ul>
              </div>

              {/* Moderation */}
              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <h3 className="text-[13px] font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <SafetyCertificateOutlined className="text-[#7A1849]" /> Moderation
                </h3>
                <p className="text-[11px] text-gray-500 leading-relaxed mb-2">
                  All edits are reviewed by experienced moderators. Report any issues to the editorial board.
                </p>
                <a href="#" className="text-[10.5px] font-bold text-[#7A1849] hover:underline">Contact moderators →</a>
              </div>

              {/* CTA */}
              <div className="bg-[#7A1849] rounded-xl p-5 text-white">
                <p className="text-[9px] font-bold text-white/60 uppercase tracking-widest mb-2">Join us</p>
                <h3 className="text-[13px] font-serif font-bold leading-tight mb-2">
                  Ready to contribute?
                </h3>
                <p className="text-[10.5px] text-white/75 mb-3 leading-relaxed">
                  Join 186 active editors making Afaan Oromoo knowledge freely accessible.
                </p>
                <Link to="/wiki/register" className="inline-flex items-center gap-1 bg-white text-[#7A1849] px-3 py-1.5 rounded-md text-[10.5px] font-bold hover:bg-gray-100 transition-colors">
                  Create account →
                </Link>
              </div>
            </div>
          </aside>

          {/* ================= MAIN CONTENT ================= */}
          <main className="lg:col-span-9 space-y-6">
            
            {/* Hero */}
            <div className="bg-gradient-to-br from-[#7A1849] to-[#4A1229] rounded-2xl p-8 text-white relative overflow-hidden">
              <div className="absolute -right-16 -bottom-16 w-56 h-56 bg-white/5 rounded-full"></div>
              <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/5 rounded-full"></div>
              <div className="relative z-10 max-w-2xl">
                <p className="text-[9.5px] font-bold text-white/60 uppercase tracking-widest mb-2">ORA Wiki Community</p>
                <h1 className="text-[28px] md:text-[32px] font-serif font-bold leading-tight mb-3">
                  Built by volunteers.<br />Shared with the world.
                </h1>
                <p className="text-[12.5px] text-white/75 leading-relaxed mb-5">
                  ORA Wiki is written, edited and maintained by a global community of volunteers, scholars, and curious readers.
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <Link to="/wiki/register" className="bg-white text-[#7A1849] px-4 py-2 rounded-md text-[12px] font-bold hover:bg-gray-100 transition-colors">
                    Join the community →
                  </Link>
                  <Link to="/wiki/about" className="border border-white/40 text-white px-4 py-2 rounded-md text-[12px] font-bold hover:bg-white/10 transition-colors">
                    Learn about ORA Wiki
                  </Link>
                </div>
              </div>
            </div>

            {/* Top contributors */}
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <div className="flex justify-between items-center mb-5">
                <h2 className="text-[18px] font-serif font-bold text-gray-900">Top contributors</h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {contributors.map((c, i) => (
                  <div key={i} className="text-center p-3 border border-gray-100 rounded-lg hover:border-[#7A1849]/20 transition-colors">
                    <div className="w-12 h-12 rounded-full bg-[#FCF7F9] text-[#7A1849] flex items-center justify-center text-[14px] font-bold mx-auto mb-2 border border-[#7A1849]/20">
                      {c.avatar}
                    </div>
                    <p className="text-[11.5px] font-bold text-gray-900 mb-0.5 truncate">{c.name}</p>
                    <p className="text-[9.5px] text-gray-500 mb-1.5 truncate">{c.role}</p>
                    <p className="text-[10px] font-bold text-[#7A1849]">{c.edits.toLocaleString()} edits</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Guidelines */}
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <div className="mb-5">
                <h2 className="text-[18px] font-serif font-bold text-gray-900 mb-1">Community guidelines</h2>
                <p className="text-[11.5px] text-gray-500">The principles that guide every edit on ORA Wiki.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {guidelines.map((g, i) => (
                  <div key={i} className="p-4 border border-gray-100 rounded-lg hover:border-[#7A1849]/20 transition-colors">
                    <div className="flex items-start gap-2.5">
                      <CheckCircleFilled className="text-[#059669] mt-0.5 text-[13px]" />
                      <div>
                        <p className="text-[12.5px] font-bold text-gray-900 mb-0.5">{g.title}</p>
                        <p className="text-[11px] text-gray-600 leading-relaxed">{g.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </main>
        </div>
      </div>

      <WikiFooter />
    </div>
  );
}