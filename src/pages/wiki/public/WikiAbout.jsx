// src/pages/wiki/public/WikiAbout.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import WikiHeader from '../../../components/wiki/WikiHeader';
import WikiFooter from '../../../components/wiki/WikiFooter';
import { 
  GlobalOutlined, BookOutlined, CheckCircleFilled,
  SafetyCertificateOutlined, TeamOutlined, ArrowRightOutlined,
  InfoCircleOutlined, CalendarOutlined, FileTextOutlined
} from '@ant-design/icons';

export default function WikiAbout() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans text-gray-900">
      <WikiHeader />

      <div className="max-w-[1300px] mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* ================= LEFT SIDEBAR ================= */}
          <aside className="lg:col-span-3">
            <div className="sticky top-24 space-y-5">
              
              {/* Quick facts */}
              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <h3 className="text-[13px] font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <InfoCircleOutlined className="text-[#7A1849]" /> Quick facts
                </h3>
                <div className="space-y-2.5 text-[11px]">
                  <div>
                    <p className="text-gray-500 mb-0.5">Founded</p>
                    <p className="font-bold text-gray-900">2024 · Addis Ababa</p>
                  </div>
                  <div>
                    <p className="text-gray-500 mb-0.5">Language</p>
                    <p className="font-bold text-gray-900">Afaan Oromoo</p>
                  </div>
                  <div>
                    <p className="text-gray-500 mb-0.5">Articles</p>
                    <p className="font-bold text-gray-900">1,248</p>
                  </div>
                  <div>
                    <p className="text-gray-500 mb-0.5">Editorial board</p>
                    <p className="font-bold text-gray-900">8 members</p>
                  </div>
                  <div>
                    <p className="text-gray-500 mb-0.5">Licensed under</p>
                    <p className="font-bold text-gray-900">CC BY-SA 4.0</p>
                  </div>
                </div>
              </div>

              {/* On this page */}
              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <h3 className="text-[13px] font-bold text-gray-900 mb-3">On this page</h3>
                <ul className="space-y-1.5 text-[11.5px]">
                  {['Mission & vision', 'Our principles', 'The team', 'Frequently asked'].map((item, i) => (
                    <li key={i}>
                      <a href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} className="text-gray-600 hover:text-[#7A1849] flex items-center gap-1.5">
                        <span className="w-1 h-1 rounded-full bg-[#7A1849]"></span>
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact card */}
              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <h3 className="text-[13px] font-bold text-gray-900 mb-3">Contact us</h3>
                <p className="text-[11px] text-gray-500 leading-relaxed mb-2">
                  Questions about ORA Wiki? Reach out to the editorial team.
                </p>
                <a href="#" className="text-[10.5px] font-bold text-[#7A1849] hover:underline">info@orawiki.org →</a>
              </div>

              {/* CTA */}
              <div className="bg-[#7A1849] rounded-xl p-5 text-white">
                <p className="text-[9px] font-bold text-white/60 uppercase tracking-widest mb-2">Get involved</p>
                <h3 className="text-[13px] font-serif font-bold leading-tight mb-2">
                  Knowledge is a shared inheritance.
                </h3>
                <Link to="/wiki/register" className="inline-flex items-center gap-1 bg-white text-[#7A1849] px-3 py-1.5 rounded-md text-[10.5px] font-bold hover:bg-gray-100 transition-colors mt-2">
                  Start contributing →
                </Link>
              </div>
            </div>
          </aside>

          {/* ================= MAIN CONTENT ================= */}
          <main className="lg:col-span-9 space-y-6">
            
            {/* Hero */}
            <div>
              <p className="text-[10px] font-bold text-[#7A1849] uppercase tracking-widest mb-2">About ORA Wiki</p>
              <h1 className="text-[38px] font-serif font-bold text-gray-900 leading-tight mb-4">
                Free knowledge for Afaan Oromoo, forever.
              </h1>
              <p className="text-[14px] text-gray-600 leading-relaxed">
                ORA Wiki is an open, community-driven encyclopedia dedicated to documenting and preserving knowledge in Afaan Oromoo. Our mission is to make reliable, neutral, and accessible information available to every reader — free of charge, forever.
              </p>
            </div>

            {/* Mission / Vision / Values */}
            <div id="mission-vision" className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { icon: <GlobalOutlined />, title: 'Open access', desc: 'Every article is free to read. No paywalls, no subscriptions, no gatekeeping.' },
                { icon: <BookOutlined />, title: 'Reliable knowledge', desc: 'All content is sourced, reviewed, and written from a neutral point of view.' },
                { icon: <TeamOutlined />, title: 'Community-driven', desc: 'Written and maintained by volunteers, scholars, and contributors across the world.' },
              ].map((v, i) => (
                <div key={i} className="bg-white border border-gray-200 rounded-xl p-5">
                  <div className="w-10 h-10 rounded-lg bg-[#FCF7F9] flex items-center justify-center mb-3">
                    <span className="text-[#7A1849] text-[16px]">{v.icon}</span>
                  </div>
                  <h3 className="text-[15px] font-serif font-bold text-gray-900 mb-1.5">{v.title}</h3>
                  <p className="text-[11.5px] text-gray-600 leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>

            {/* Principles */}
            <div id="our-principles" className="bg-white border border-gray-200 rounded-xl p-6">
              <h2 className="text-[20px] font-serif font-bold text-gray-900 mb-1.5">Our principles</h2>
              <p className="text-[12px] text-gray-500 mb-5">The values that guide every decision we make, from the articles we publish to the tools we build.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {[
                  { title: 'Neutrality', desc: 'We present every subject from a balanced, neutral perspective, representing all significant viewpoints fairly and without bias.' },
                  { title: 'Verifiability', desc: 'Every claim must be backed by a reliable, citable source. Readers should be able to trace information back to its origin.' },
                  { title: 'Cultural preservation', desc: 'We are committed to preserving Afaan Oromoo language, history, and cultural knowledge for future generations.' },
                  { title: 'Editorial transparency', desc: 'All edits are logged and publicly visible. Anyone can see who edited what, and when.' },
                ].map((p, i) => (
                  <div key={i} className="flex gap-3">
                    <CheckCircleFilled className="text-[#059669] text-[14px] mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[13px] font-bold text-gray-900 mb-1">{p.title}</p>
                      <p className="text-[11.5px] text-gray-600 leading-relaxed">{p.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Team */}
            <div id="the-team" className="bg-white border border-gray-200 rounded-xl p-6">
              <h2 className="text-[20px] font-serif font-bold text-gray-900 mb-1.5">The people behind ORA Wiki</h2>
              <p className="text-[12px] text-gray-500 mb-5">Supported by the Oromo Research Association and maintained by an international community of volunteers.</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { role: 'Editorial board', desc: 'A committee of scholars who oversee editorial policy and quality control.' },
                  { role: 'Community moderators', desc: 'Volunteers who help resolve disputes, review new content, and welcome new editors.' },
                  { role: 'Technical team', desc: 'Engineers who maintain the ORA Wiki platform and ensure it remains fast, secure, and accessible.' },
                ].map((t, i) => (
                  <div key={i} className="p-4 border border-gray-100 rounded-lg">
                    <h3 className="text-[13px] font-bold text-gray-900 mb-1.5">{t.role}</h3>
                    <p className="text-[11.5px] text-gray-600 leading-relaxed">{t.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ */}
            <div id="frequently-asked" className="bg-white border border-gray-200 rounded-xl p-6">
              <h2 className="text-[20px] font-serif font-bold text-gray-900 mb-1.5">Frequently asked</h2>
              <p className="text-[12px] text-gray-500 mb-5">Quick answers to common questions about ORA Wiki.</p>
              <div className="space-y-4">
                {[
                  { q: 'Is ORA Wiki really free?', a: 'Yes, always. Every article is free to read, share, and cite. No account is required for reading.' },
                  { q: 'Who writes the articles?', a: 'Volunteers from around the world — scholars, students, native speakers, and curious readers — all contributing their knowledge.' },
                  { q: 'How do I become an editor?', a: 'Create a free account, then start editing. All new editors are welcomed with a brief introduction to our guidelines.' },
                  { q: 'How is accuracy ensured?', a: 'Every article is subject to review by experienced editors. Reliable sourcing is mandatory, and the editorial board oversees quality control.' },
                ].map((f, i) => (
                  <div key={i} className="border-b border-gray-100 pb-3.5 last:border-0 last:pb-0">
                    <p className="text-[13px] font-bold text-gray-900 mb-1">{f.q}</p>
                    <p className="text-[11.5px] text-gray-600 leading-relaxed">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="bg-[#7A1849] rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute -right-16 -bottom-16 w-56 h-56 bg-white/5 rounded-full"></div>
              <div className="relative z-10 max-w-xl">
                <h2 className="text-[24px] font-serif font-bold text-white leading-tight mb-2.5">
                  Knowledge is a shared inheritance.
                </h2>
                <p className="text-[12.5px] text-white/75 leading-relaxed mb-5">
                  Join the ORA Wiki community and help make Afaan Oromoo knowledge freely available to every reader, everywhere.
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <Link to="/wiki/register" className="bg-white text-[#7A1849] px-4 py-2 rounded-md text-[12px] font-bold hover:bg-gray-100 transition-colors">
                    Start contributing →
                  </Link>
                  <Link to="/wiki/community" className="border border-white/40 text-white px-4 py-2 rounded-md text-[12px] font-bold hover:bg-white/10 transition-colors">
                    Explore the community
                  </Link>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>

      <WikiFooter />
    </div>
  );
}