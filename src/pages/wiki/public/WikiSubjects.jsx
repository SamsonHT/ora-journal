// src/pages/wiki/public/WikiSubjects.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import WikiHeader from '../../../components/wiki/WikiHeader';
import WikiFooter from '../../../components/wiki/WikiFooter';
import { 
  BookOutlined, BranchesOutlined, EnvironmentOutlined, 
  GlobalOutlined, HeartOutlined, ArrowRightOutlined,
  FileTextOutlined, TeamOutlined, CheckCircleFilled
} from '@ant-design/icons';

const subjects = [
  { title: 'Seenaa & Aadaa', desc: 'History & culture', count: 312, icon: <BookOutlined />, color: 'bg-amber-50 text-amber-700' },
  { title: 'Afaan & Og-barruu', desc: 'Language & literature', count: 245, icon: <BranchesOutlined />, color: 'bg-blue-50 text-blue-700' },
  { title: "J'ioograafii", desc: 'Geography', count: 186, icon: <EnvironmentOutlined />, color: 'bg-emerald-50 text-emerald-700' },
  { title: 'Saayinsii & Teknoolojii', desc: 'Science & technology', count: 154, icon: <GlobalOutlined />, color: 'bg-purple-50 text-purple-700' },
  { title: 'Uumama & Naannoo', desc: 'Nature & environment', count: 138, icon: <EnvironmentOutlined />, color: 'bg-teal-50 text-teal-700' },
  { title: 'Hawaasa', desc: 'Society', count: 213, icon: <HeartOutlined />, color: 'bg-rose-50 text-rose-700' },
];

export default function WikiSubjects() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans text-gray-900">
      <WikiHeader />

      <div className="max-w-[1300px] mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* ================= LEFT SIDEBAR ================= */}
          <aside className="lg:col-span-3">
            <div className="sticky top-24 space-y-5">
              
              {/* Overview stats */}
              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <h3 className="text-[13px] font-bold text-gray-900 mb-3">Subjects at a glance</h3>
                <div className="space-y-2.5">
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] text-gray-500">Total subjects</span>
                    <span className="text-[12px] font-bold text-[#7A1849]">6</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] text-gray-500">Total articles</span>
                    <span className="text-[12px] font-bold text-[#7A1849]">1,248</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] text-gray-500">Active editors</span>
                    <span className="text-[12px] font-bold text-[#7A1849]">186</span>
                  </div>
                </div>
              </div>

              {/* Popular subjects */}
              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <h3 className="text-[13px] font-bold text-gray-900 mb-3">Popular subjects</h3>
                <ul className="space-y-2">
                  {subjects.slice(0, 3).map((s, i) => (
                    <li key={i} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className={`w-6 h-6 rounded flex items-center justify-center text-[11px] ${s.color}`}>
                          {s.icon}
                        </div>
                        <span className="text-[11.5px] font-medium text-gray-700 truncate">{s.title}</span>
                      </div>
                      <span className="text-[10.5px] text-gray-400 shrink-0">{s.count}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA card */}
              <div className="bg-[#7A1849] rounded-xl p-5 text-white">
                <p className="text-[9px] font-bold text-white/60 uppercase tracking-widest mb-2">Help us grow</p>
                <h3 className="text-[13px] font-serif font-bold leading-tight mb-2">
                  Know a subject we're missing?
                </h3>
                <p className="text-[10.5px] text-white/75 mb-3 leading-relaxed">
                  Suggest a new subject or help expand an existing one.
                </p>
                <Link to="/wiki/register" className="inline-flex items-center gap-1 bg-white text-[#7A1849] px-3 py-1.5 rounded-md text-[10.5px] font-bold hover:bg-gray-100 transition-colors">
                  Get involved →
                </Link>
              </div>
            </div>
          </aside>

          {/* ================= MAIN CONTENT ================= */}
          <main className="lg:col-span-9">
            <div className="mb-6">
              <p className="text-[10px] font-bold text-[#7A1849] uppercase tracking-widest mb-2">Explore by subject</p>
              <h1 className="text-[36px] font-serif font-bold text-gray-900 mb-2">Browse by subject</h1>
              <p className="text-[14px] text-gray-500 max-w-2xl leading-relaxed">
                Afaan Oromoo knowledge organized into six core subject areas. Dive into the disciplines that interest you and discover what the ORA Wiki community has built.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {subjects.map((s, i) => (
                <Link 
                  key={i} 
                  to="/wiki/articles" 
                  className="group bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md hover:border-[#7A1849]/30 transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${s.color} group-hover:scale-110 transition-transform`}>
                      <span className="text-[20px]">{s.icon}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-[15px] font-bold text-gray-900 group-hover:text-[#7A1849] transition-colors leading-tight mb-1">
                        {s.title}
                      </h3>
                      <p className="text-[11.5px] text-gray-500 mb-3">{s.desc}</p>
                      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                        <span className="text-[10.5px] font-bold text-[#7A1849]">{s.count} articles</span>
                        <ArrowRightOutlined className="text-[#7A1849] text-[11px] group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </main>
        </div>
      </div>

      <WikiFooter />
    </div>
  );
}