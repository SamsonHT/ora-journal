// src/pages/wiki/portal/PortalContributions.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import WikiLayout from '../../../layouts/wiki/WikiLayout';
import { useTheme } from '../../../context/ThemeContext';
import { PlusOutlined, SearchOutlined } from '@ant-design/icons';

export default function PortalContributions() {
  const { isDarkMode } = useTheme();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('All');

  const bgCard = isDarkMode ? 'bg-[#1E1E1E] border-[#2D2D2D]' : 'bg-white border-gray-200';
  const textMain = isDarkMode ? 'text-gray-100' : 'text-gray-900';
  const textMuted = isDarkMode ? 'text-gray-400' : 'text-gray-500';
  const inputBg = isDarkMode ? 'bg-[#2A2A2A] border-[#3D3D3D] text-white' : 'bg-gray-50 border-gray-200 text-gray-900';

  const contributions = [
    { title: 'Sirna Gadaa', type: 'Article', status: 'Published', edits: 5, words: 1245, date: '05 Oct 2026' },
    { title: 'Afaan Oromoo grammar', type: 'Article', status: 'Draft', edits: 3, words: 892, date: '04 Oct 2026' },
    { title: 'Irreecha', type: 'Article', status: 'Under review', edits: 2, words: 650, date: '03 Oct 2026' },
    { title: 'Waaqeffannaa', type: 'Article', status: 'Published', edits: 4, words: 1102, date: '02 Oct 2026' },
    { title: 'Oromo Music', type: 'Article', status: 'Published', edits: 6, words: 1455, date: '01 Oct 2026' },
    { title: "J'ioograafii Oromoo", type: 'Article', status: 'Draft', edits: 1, words: 480, date: '30 Sep 2026' },
    { title: 'Coffee (Buna)', type: 'Article', status: 'Published', edits: 2, words: 720, date: '28 Sep 2026' },
  ];

  const tabs = ['All', 'Published', 'Under review', 'Draft'];

  const counts = {
    All: contributions.length,
    Published: contributions.filter(c => c.status === 'Published').length,
    'Under review': contributions.filter(c => c.status === 'Under review').length,
    Draft: contributions.filter(c => c.status === 'Draft').length,
  };

  const filtered = activeTab === 'All' ? contributions : contributions.filter(c => c.status === activeTab);

  // Slug helper for the article route
  const slugify = (title) =>
    title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-');

  const handleView = (title) => {
    navigate(`/wiki/portal/article/${slugify(title)}`);
  };

  return (
    <WikiLayout role="Editor">
      <div className="space-y-5 pb-10">
        
        <div className="flex justify-between items-start pt-2">
          <div>
            <p className={`text-[10px] font-bold uppercase tracking-wider mb-1.5 ${textMuted}`}>WORKSPACE / MY CONTRIBUTIONS</p>
            <h1 className={`text-[26px] font-bold ${textMain}`}>My contributions</h1>
            <p className={`text-[13px] mt-1 ${textMuted}`}>All articles you have authored or edited on ORA Wiki.</p>
          </div>
          <Link
            to="/wiki/portal/articles/new"
            className="bg-[#7A1849] text-white px-5 py-2.5 rounded-lg text-[12px] font-bold shadow-sm hover:bg-[#531324] transition-colors flex items-center gap-2"
          >
            <PlusOutlined className="text-[12px]" /> New article
          </Link>
        </div>

        <div className={`rounded-xl border shadow-sm ${bgCard}`}>
          {/* Tabs + search */}
          <div className={`flex justify-between items-center p-4 border-b ${isDarkMode ? 'border-[#2D2D2D]' : 'border-gray-100'}`}>
            <div className="flex gap-2 flex-wrap">
              {tabs.map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 py-1.5 rounded-md text-[12px] font-bold transition-colors flex items-center gap-2 ${
                    activeTab === tab
                      ? 'bg-[#7A1849] text-white'
                      : isDarkMode
                      ? 'bg-[#2A2A2A] text-gray-300 border border-[#3D3D3D] hover:bg-[#333]'
                      : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  {tab}
                  <span
                    className={`px-1.5 py-0.5 rounded text-[9.5px] font-bold ${
                      activeTab === tab
                        ? 'bg-white/20 text-white'
                        : isDarkMode
                        ? 'bg-[#1A1A1A] text-gray-400'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {counts[tab]}
                  </span>
                </button>
              ))}
            </div>
            <div className="relative">
              <SearchOutlined className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search your articles..."
                className={`pl-9 pr-4 py-2 border rounded-lg text-[12px] w-[280px] focus:outline-none focus:border-[#7A1849] ${inputBg}`}
              />
            </div>
          </div>

          <table className="w-full text-left border-collapse">
            <thead className="bg-[#7A1849] text-[10px] font-bold text-white uppercase tracking-wider">
              <tr>
                <th className="px-6 py-3.5">Article</th>
                <th className="px-6 py-3.5">Type</th>
                <th className="px-6 py-3.5">Status</th>
                <th className="px-6 py-3.5">Edits</th>
                <th className="px-6 py-3.5">Words</th>
                <th className="px-6 py-3.5">Last edit</th>
                <th className="px-6 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className={`divide-y text-[13px] ${isDarkMode ? 'divide-[#2D2D2D]' : 'divide-gray-100'}`}>
              {filtered.map((c, i) => (
                <tr key={i} className={isDarkMode ? 'hover:bg-[#2A2A2A]' : 'hover:bg-gray-50/50'}>
                  <td className={`px-6 py-4 font-bold ${textMain}`}>
                    <Link
                      to={`/wiki/portal/article/${slugify(c.title)}`}
                      className="hover:text-[#7A1849] transition-colors"
                    >
                      {c.title}
                    </Link>
                  </td>
                  <td className={`px-6 py-4 text-[12px] ${textMuted}`}>{c.type}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        c.status === 'Published'
                          ? 'bg-emerald-100 text-emerald-700'
                          : c.status === 'Under review'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}
                    >
                      {c.status}
                    </span>
                  </td>
                  <td className={`px-6 py-4 text-[12px] ${textMuted}`}>{c.edits}</td>
                  <td className={`px-6 py-4 text-[12px] ${textMuted}`}>{c.words}</td>
                  <td className={`px-6 py-4 text-[12px] ${textMuted}`}>{c.date}</td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleView(c.title)}
                      className="text-[#7A1849] text-[12px] font-bold hover:underline"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="7" className={`px-6 py-10 text-center text-[12px] ${textMuted}`}>
                    No articles in this category.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className={`flex justify-between items-center text-[10px] pt-6 border-t ${isDarkMode ? 'border-[#2D2D2D]' : 'border-gray-200'} ${textMuted}`}>
          <span>ORA Wiki - Editor operations</span>
          <span>All dates in UTC+3</span>
        </div>
      </div>
    </WikiLayout>
  );
}