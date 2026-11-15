// src/pages/wiki/portal/PortalDiscussions.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import WikiLayout from '../../../layouts/wiki/WikiLayout';
import { useTheme } from '../../../context/ThemeContext';
import { 
  SearchOutlined, DownOutlined, InfoCircleOutlined, ArrowRightOutlined
} from '@ant-design/icons';

export default function PortalDiscussions() {
  const { isDarkMode } = useTheme();
  const [activeTab, setActiveTab] = useState('All open');

  const bgCard = isDarkMode ? 'bg-[#1E1E1E] border-[#2D2D2D]' : 'bg-white border-gray-200';
  const textMain = isDarkMode ? 'text-gray-100' : 'text-gray-900';
  const textMuted = isDarkMode ? 'text-gray-400' : 'text-gray-500';
  const borderCol = isDarkMode ? 'border-[#2D2D2D]' : 'border-gray-100';
  const inputBg = isDarkMode ? 'bg-[#2A2A2A] border-[#3D3D3D] text-white' : 'bg-white border-gray-200 text-gray-900';

  const discussions = [
    { 
      id: 1, 
      title: 'Mana Aadaa Bishooftuu', 
      tags: [{ label: 'AfD', color: 'text-[#D97706] bg-[#FFFBEB]' }, { label: 'Open', color: 'text-[#059669] bg-[#ECFDF5]' }, { label: 'Following', color: 'text-gray-500 bg-gray-100' }],
      desc: 'Does the article have enough independent coverage to meet notability guidelines?', 
      author: 'Dawit Gemechu', 
      date: 'Updated Oct 7, 2026', 
      responses: 3, 
      note: 'Review closes Oct 12' 
    },
    { 
      id: 2, 
      title: 'Citing sources in Afaan Oromoo', 
      tags: [{ label: 'Policy', color: 'text-[#7A1849] bg-[#FCF7F9]' }, { label: 'Open', color: 'text-[#059669] bg-[#ECFDF5]' }, { label: 'You responded', color: 'text-gray-500 bg-gray-100' }],
      desc: 'Agree on a consistent format for citations and translated source titles.', 
      author: 'Hana Bekele', 
      date: 'Updated Oct 6, 2026', 
      responses: 8, 
      note: 'Feedback until Oct 15' 
    },
    { 
      id: 3, 
      title: 'Waldaa Dargaggoota Ganda Ifaa', 
      tags: [{ label: 'AfD', color: 'text-[#D97706] bg-[#FFFBEB]' }, { label: 'Open', color: 'text-[#059669] bg-[#ECFDF5]' }],
      desc: 'Assess whether this local association has significant coverage beyond its own publications.', 
      author: 'Abdi Hussein', 
      date: 'Updated Oct 5, 2026', 
      responses: 2, 
      note: 'Review closes Oct 11' 
    },
    { 
      id: 4, 
      title: 'Article naming: places and alternative spellings', 
      tags: [{ label: 'Policy', color: 'text-[#7A1849] bg-[#FCF7F9]' }, { label: 'Open', color: 'text-[#059669] bg-[#ECFDF5]' }],
      desc: 'Discuss common Oromo place names, redirects, and names found in reliable sources.', 
      author: 'Lensa Alemu', 
      date: 'Updated Oct 4, 2026', 
      responses: 5, 
      note: 'Feedback until Oct 18' 
    },
  ];

  const tabs = [
    { label: 'All open', count: 4, id: 'All open' },
    { label: 'AfD', count: 2, id: 'AfD' },
    { label: 'Policy', count: 2, id: 'Policy' },
  ];

  const filtered = activeTab === 'All open' 
    ? discussions 
    : discussions.filter(d => d.tags.some(t => t.label === activeTab));

  return (
    <WikiLayout role="Editor">
      <div className="max-w-[1200px] mx-auto pb-10">
        
        {/* Header */}
        <div className="pt-2 mb-5">
          <p className={`text-[10px] font-bold uppercase tracking-wider mb-1.5 ${textMuted}`}>WORKSPACE / DISCUSSIONS</p>
          <h1 className={`text-[26px] font-bold ${textMain}`}>Discussions</h1>
          <p className={`text-[13px] mt-1 ${textMuted}`}>Join open article-for-deletion and policy conversations in the community.</p>
        </div>

        {/* Warning Banner */}
        <div className={`border rounded-lg p-3 flex items-start gap-2 mb-4 ${
          isDarkMode ? 'bg-[#2A1C0F] border-[#4A3018]' : 'bg-[#FEF2F2] border-[#FECACA]'
        }`}>
          <InfoCircleOutlined className={`mt-0.5 text-[13px] ${isDarkMode ? 'text-[#FBBF24]' : 'text-[#DC2626]'}`} />
          <p className={`text-[12px] leading-snug ${isDarkMode ? 'text-[#FBBF24]' : 'text-[#991B1B]'}`}>
            <strong>AfD</strong> means Articles for Deletion. Decisions are based on evidence and community consensus, not a simple vote.
          </p>
        </div>

        {/* Main card */}
        <div className={`rounded-xl border ${bgCard}`}>
          
          {/* Filter bar */}
          <div className={`flex flex-wrap justify-between items-center gap-3 p-4 border-b ${borderCol}`}>
            <div className="flex gap-2">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-1.5 rounded-md text-[12px] font-bold transition-colors flex items-center gap-1.5 ${
                    activeTab === tab.id
                      ? 'bg-[#7A1849] text-white'
                      : isDarkMode 
                      ? 'bg-[#2A2A2A] text-gray-300 border border-[#3D3D3D] hover:bg-[#333]' 
                      : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  {tab.label}
                  <span className={`text-[10px] px-1.5 py-0.5 rounded ${
                    activeTab === tab.id 
                      ? 'bg-white/20 text-white' 
                      : isDarkMode ? 'bg-[#1A1A1A] text-gray-400' : 'bg-gray-100 text-gray-500'
                  }`}>{tab.count}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <div className="relative">
                <SearchOutlined className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-[12px]" />
                <input 
                  type="text" 
                  placeholder="Search discussions..." 
                  className={`pl-8 pr-3 py-2 border rounded-lg text-[12px] w-[220px] outline-none focus:border-[#7A1849] ${inputBg}`} 
                />
              </div>
              <div className="relative">
                <select 
                  className={`appearance-none border rounded-lg px-3 py-2 pr-8 text-[12px] font-bold outline-none cursor-pointer ${inputBg}`}
                >
                  <option>Recently updated</option>
                  <option>Most responses</option>
                  <option>Newest first</option>
                </select>
                <DownOutlined className={`absolute right-3 top-1/2 -translate-y-1/2 text-[9px] pointer-events-none ${textMuted}`} />
              </div>
            </div>
          </div>

          {/* Discussions list */}
          <div className={`divide-y ${isDarkMode ? 'divide-[#2D2D2D]' : 'divide-gray-100'}`}>
            {filtered.map((d) => (
              <div key={d.id} className={`p-5 flex flex-col md:flex-row md:items-start justify-between gap-4 transition-colors ${
                isDarkMode ? 'hover:bg-[#2A2A2A]' : 'hover:bg-gray-50/50'
              }`}>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                    {d.tags.map((tag, i) => (
                      <span key={i} className={`text-[9.5px] font-bold px-1.5 py-0.5 rounded ${tag.color}`}>
                        {tag.label}
                      </span>
                    ))}
                  </div>
                  <h3 className={`text-[15px] font-bold mb-1 ${textMain}`}>{d.title}</h3>
                  <p className={`text-[12px] leading-relaxed mb-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{d.desc}</p>
                  <p className={`text-[10.5px] ${textMuted}`}>
                    Opened by {d.author} · {d.date}
                  </p>
                </div>

                <div className="flex md:flex-col items-end justify-between md:justify-center gap-2 shrink-0 md:text-right">
                  <div>
                    <p className={`text-[11px] font-bold ${textMain}`}>{d.responses} responses</p>
                    <p className={`text-[10px] ${textMuted}`}>{d.note}</p>
                  </div>
                  <Link 
                    to={`/wiki/portal/discussions/${d.id}`}
                    className={`px-4 py-1.5 rounded-md text-[11.5px] font-bold border transition-colors ${
                      isDarkMode 
                        ? 'border-[#3D3D3D] text-gray-300 hover:bg-[#2A2A2A]' 
                        : 'border-gray-300 text-gray-700 hover:bg-gray-50 bg-white'
                    }`}
                  >
                    View
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className={`px-5 py-3 border-t ${borderCol}`}>
            <p className={`text-[11px] ${textMuted}`}>
              Showing all {filtered.length} open discussions · Last updated October 7, 2026
            </p>
          </div>
        </div>

        {/* Bottom two cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          
          <div className={`p-5 rounded-xl border ${bgCard}`}>
            <h3 className={`text-[14px] font-bold mb-2 ${textMain}`}>Make a useful contribution</h3>
            <p className={`text-[12px] leading-relaxed mb-3 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Refer to reliable sources, explain your reasoning, and focus on the article rather than the editor. Be respectful of differing views.
            </p>
            <a href="#" className="text-[11.5px] font-bold text-[#7A1849] hover:underline flex items-center gap-1">
              Community discussion guidelines <ArrowRightOutlined className="text-[9px]" />
            </a>
          </div>

          <div className={`p-5 rounded-xl border ${bgCard}`}>
            <h3 className={`text-[14px] font-bold mb-2 ${textMain}`}>How discussions close</h3>
            <p className={`text-[12px] leading-relaxed mb-3 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              A community moderator reviews the evidence and summarises the consensus after the discussion period.
            </p>
            <a href="#" className="text-[11.5px] font-bold text-[#7A1849] hover:underline flex items-center gap-1">
              Read the AfD process <ArrowRightOutlined className="text-[9px]" />
            </a>
          </div>
        </div>

        {/* Page footer note */}
        <div className={`text-[10px] mt-5 ${textMuted}`}>
          ORA Wiki · Discussions are community-driven and moderated by editors.
        </div>
      </div>
    </WikiLayout>
  );
}