// src/pages/wiki/portal/PortalDashboard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import WikiLayout from '../../../layouts/wiki/WikiLayout';
import { useTheme } from '../../../context/ThemeContext';
import { 
  PlusOutlined, EditOutlined, CheckCircleFilled, ClockCircleOutlined,
  FileTextOutlined, ArrowRightOutlined, BulbOutlined, StarOutlined
} from '@ant-design/icons';

export default function PortalDashboard() {
  const { isDarkMode } = useTheme();
  const bgCard = isDarkMode ? 'bg-[#1E1E1E] border-[#2D2D2D]' : 'bg-white border-gray-200';
  const textMain = isDarkMode ? 'text-gray-100' : 'text-gray-900';
  const textMuted = isDarkMode ? 'text-gray-400' : 'text-gray-500';
  const borderCol = isDarkMode ? 'border-[#2D2D2D]' : 'border-gray-100';

  const stats = [
    { label: 'Articles edited', value: '6', icon: <EditOutlined />, color: 'text-blue-600' },
    { label: 'Total edits', value: '24', icon: <CheckCircleFilled />, color: 'text-emerald-600' },
    { label: 'Words contributed', value: '3,842', icon: <FileTextOutlined />, color: 'text-purple-600' },
    { label: 'Discussions', value: '4', icon: <ClockCircleOutlined />, color: 'text-amber-600' },
  ];

  return (
    <WikiLayout role="Editor">
      <div className="space-y-5 pb-10">
        
        {/* Header */}
        <div className="flex justify-between items-start pt-2">
          <div>
            <p className={`text-[10px] font-bold uppercase tracking-wider mb-1.5 ${textMuted}`}>WORKSPACE / DASHBOARD</p>
            <h1 className={`text-[26px] font-bold ${textMain}`}>Good morning, Bontu</h1>
            <p className={`text-[13px] mt-1 ${textMuted}`}>Here's a summary of your activity and what needs attention.</p>
          </div>
          <Link to="/wiki/portal/articles/new" className="bg-[#7A1849] text-white px-5 py-2.5 rounded-lg text-[12px] font-bold shadow-sm hover:bg-[#531324] transition-colors flex items-center gap-2">
            <PlusOutlined className="text-[12px]" /> New article
          </Link>
        </div>

        {/* KPI cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <div key={i} className={`p-5 rounded-xl border shadow-sm ${bgCard}`}>
              <div className={`w-9 h-9 rounded-lg bg-[#FCF7F9] flex items-center justify-center mb-3 ${s.color}`}>
                {s.icon}
              </div>
              <p className={`text-[26px] font-bold leading-none mb-1 ${textMain}`}>{s.value}</p>
              <p className={`text-[11px] font-medium ${textMuted}`}>{s.label}</p>
            </div>
          ))}
        </div>

        {/* Two columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Recent activity */}
          <div className={`lg:col-span-2 p-5 rounded-xl border shadow-sm ${bgCard}`}>
            <div className="flex justify-between items-center mb-4">
              <h3 className={`text-[15px] font-bold ${textMain}`}>Recent activity</h3>
              <Link to="/wiki/portal/contributions" className={`text-[11px] font-bold text-[#7A1849] hover:underline`}>View all</Link>
            </div>
            <div className="space-y-3">
              {[
                { action: 'Created article', target: 'Sirna Gadaa', time: '2 hours ago', color: 'bg-emerald-500' },
                { action: 'Edited article', target: 'Afaan Oromoo grammar', time: '5 hours ago', color: 'bg-blue-500' },
                { action: 'Added source to', target: 'Waaqeffannaa', time: 'Yesterday', color: 'bg-purple-500' },
                { action: 'Replied to discussion', target: 'Proposed Afaan Oromoo typography', time: '2 days ago', color: 'bg-amber-500' },
              ].map((a, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className={`mt-1.5 w-2 h-2 rounded-full ${a.color}`}></div>
                  <div className="flex-1">
                    <p className={`text-[12px] font-bold ${textMain}`}>{a.action} <span className="text-[#7A1849]">"{a.target}"</span></p>
                    <p className={`text-[10px] mt-0.5 ${textMuted}`}>{a.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Discussions to follow */}
          <div className={`p-5 rounded-xl border shadow-sm ${bgCard}`}>
            <div className="flex justify-between items-center mb-4">
              <h3 className={`text-[15px] font-bold ${textMain}`}>Discussions to follow</h3>
            </div>
            <div className="space-y-3">
              {[
                { title: 'Proposed Afaan Oromoo typography', author: 'Ava Morgan', replies: 12, tag: 'Afaan Oromoo' },
                { title: 'Standardizing source citations', author: 'Naomi Brooks', replies: 8, tag: 'Community' },
                { title: 'Adding more images to articles', author: 'Miguel Alvarez', replies: 5, tag: 'Guidelines' },
              ].map((d, i) => (
                <div key={i} className={`p-3 rounded-lg border cursor-pointer transition-colors ${isDarkMode ? 'border-[#2D2D2D] hover:bg-[#2A2A2A]' : 'border-gray-100 hover:bg-gray-50'}`}>
                  <p className={`text-[11.5px] font-bold ${textMain} mb-1`}>{d.title}</p>
                  <div className="flex justify-between items-center">
                    <span className={`text-[10px] ${textMuted}`}>{d.author}</span>
                    <span className="text-[9.5px] font-bold text-[#7A1849] bg-[#FCF7F9] px-1.5 py-0.5 rounded">{d.tag}</span>
                  </div>
                  <p className={`text-[9.5px] mt-1 ${textMuted}`}>{d.replies} replies</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className={`lg:col-span-2 p-5 rounded-xl border shadow-sm ${bgCard}`}>
            <div className="flex justify-between items-center mb-4">
              <h3 className={`text-[15px] font-bold ${textMain}`}>Your article collection</h3>
              <Link to="/wiki/portal/contributions" className="text-[11px] font-bold text-[#7A1849] hover:underline">View all</Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                { title: 'Sirna Gadaa', status: 'Published', color: 'bg-emerald-100 text-emerald-700' },
                { title: 'Afaan Oromoo grammar', status: 'Draft', color: 'bg-amber-100 text-amber-700' },
                { title: 'Irreecha', status: 'Under review', color: 'bg-blue-100 text-blue-700' },
              ].map((a, i) => (
                <div key={i} className={`p-3 border rounded-lg ${isDarkMode ? 'border-[#2D2D2D]' : 'border-gray-100'}`}>
                  <p className={`text-[11.5px] font-bold mb-1.5 ${textMain}`}>{a.title}</p>
                  <span className={`text-[9.5px] font-bold px-1.5 py-0.5 rounded ${a.color}`}>{a.status}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={`p-5 rounded-xl border shadow-sm ${isDarkMode ? 'bg-[#FCF7F9]/10 border-[#7A1849]/30' : 'bg-[#FCF7F9] border-[#7A1849]/20'}`}>
            <div className="flex items-start gap-2 mb-3">
              <BulbOutlined className="text-[#7A1849] text-[16px] mt-0.5" />
              <h3 className={`text-[14px] font-bold leading-tight ${textMain}`}>A good edit starts with a source.</h3>
            </div>
            <p className={`text-[11px] leading-relaxed mb-3 ${textMuted}`}>
              Every claim in an article should be supported by a reliable citation. Review our sourcing guidelines before your next edit.
            </p>
            <a href="#" className="text-[11px] font-bold text-[#7A1849] hover:underline flex items-center gap-1">
              Read sourcing guidelines <ArrowRightOutlined className="text-[9px]" />
            </a>
          </div>
        </div>

        {/* Footer */}
        <div className={`flex justify-between items-center text-[10px] pt-6 border-t ${borderCol} ${textMuted}`}>
          <span>ORA Wiki - Editor operations</span>
          <span>All dates in UTC+3</span>
        </div>
      </div>
    </WikiLayout>
  );
}