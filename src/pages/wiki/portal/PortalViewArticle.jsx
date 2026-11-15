// src/pages/wiki/portal/PortalViewArticle.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import WikiLayout from '../../../layouts/wiki/WikiLayout';
import { useTheme } from '../../../context/ThemeContext';
import { 
  EditOutlined, DownOutlined, EyeOutlined, 
  CheckCircleFilled, ExportOutlined
} from '@ant-design/icons';

export default function PortalViewArticle() {
  const { isDarkMode } = useTheme();
  const [activeTab, setActiveTab] = useState('Article');

  const bgCard = isDarkMode ? 'bg-[#1E1E1E] border-[#2D2D2D]' : 'bg-white border-gray-200';
  const textMain = isDarkMode ? 'text-gray-100' : 'text-gray-900';
  const textMuted = isDarkMode ? 'text-gray-400' : 'text-gray-500';
  const textBody = isDarkMode ? 'text-gray-300' : 'text-gray-700';
  const borderCol = isDarkMode ? 'border-[#2D2D2D]' : 'border-gray-200';
  const softBorder = isDarkMode ? 'border-[#2D2D2D]' : 'border-gray-100';

  const editHistory = [
    { editor: 'Bontu Tadesse', role: 'Registered Editor', date: 'Oct 7, 2026', time: '9:12 AM', summary: 'Added scholarly sources on governance', change: '+684', positive: true },
    { editor: 'Bontu Tadesse', role: 'Registered Editor', date: 'Oct 4, 2026', time: '2:25 PM', summary: 'Clarified the eight-year leadership cycle', change: '+216', positive: true },
    { editor: 'Caalaa Daba', role: 'Registered Editor', date: 'Oct 2, 2026', time: '10:40 AM', summary: 'Corrected spelling in the introduction', change: '−18', positive: false },
  ];

  const tabs = [
    { id: 'Article', label: 'Article' },
    { id: 'Discussion', label: 'Discussion', count: 3 },
    { id: 'Edit history', label: 'Edit history', hasIcon: true },
  ];

  return (
    <WikiLayout role="Editor">
      <div className="max-w-[1300px] mx-auto pb-10">
        
        {/* ==================== HEADER ==================== */}
        <div className="flex justify-between items-start pt-2 mb-4">
          <div>
            <p className={`text-[10px] font-bold uppercase tracking-wider mb-1.5 ${textMuted}`}>
              WORKSPACE / MY CONTRIBUTIONS / VIEW ARTICLE
            </p>
            <h1 className={`text-[26px] font-bold ${textMain}`}>Sirna Gadaa</h1>
            <p className={`text-[12px] mt-1 ${textMuted}`}>
              History & culture · Afaan Oromo · Last updated Oct 7, 2026
            </p>
          </div>
          <button className="bg-[#7A1849] text-white px-4 py-2 rounded-lg text-[12px] font-bold shadow-sm hover:bg-[#531324] transition-colors flex items-center gap-2">
            <EditOutlined className="text-[12px]" /> Edit article
          </button>
        </div>

        {/* ==================== TAB BAR ==================== */}
        <div className={`flex justify-between items-center border-b ${borderCol} mb-5`}>
          <div className="flex items-center gap-6">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`pb-3 text-[13px] font-bold flex items-center gap-1.5 transition-colors border-b-2 ${
                  activeTab === tab.id 
                    ? 'text-[#7A1849] border-[#7A1849]' 
                    : `border-transparent ${textMuted} hover:text-gray-800`
                }`}
              >
                {tab.label}
                {tab.count !== undefined && (
                  <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                    activeTab === tab.id ? 'bg-[#FCF7F9] text-[#7A1849]' : isDarkMode ? 'bg-[#2A2A2A] text-gray-400' : 'bg-gray-100 text-gray-500'
                  }`}>{tab.count}</span>
                )}
                {tab.hasIcon && <DownOutlined className="text-[9px]" />}
              </button>
            ))}
          </div>

          {/* Right side actions */}
          <div className="flex items-center gap-2 pb-3">
            <span className="text-[10.5px] font-bold text-[#059669] bg-[#ECFDF5] border border-[#A7F3D0] px-2 py-1 rounded">
              Published
            </span>
            <button className={`border px-3 py-1 rounded-md text-[11.5px] font-bold flex items-center gap-1 ${
              isDarkMode ? 'border-[#3D3D3D] text-gray-300 hover:bg-[#2A2A2A]' : 'border-gray-300 text-gray-700 hover:bg-gray-50 bg-white'
            }`}>
              Afaan Oromoo <DownOutlined className="text-[8px]" />
            </button>
            <button className={`border px-3 py-1 rounded-md text-[11.5px] font-bold flex items-center gap-1.5 ${
              isDarkMode ? 'border-[#3D3D3D] text-gray-300 hover:bg-[#2A2A2A]' : 'border-gray-300 text-gray-700 hover:bg-gray-50 bg-white'
            }`}>
              <EyeOutlined className="text-[11px]" /> Watch article
            </button>
          </div>
        </div>

        {/* ==================== MAIN GRID ==================== */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          
          {/* LEFT: Article body */}
          <div className="lg:col-span-2">
            <div className={`p-6 rounded-xl border ${bgCard}`}>
              <div className={`space-y-4 text-[13px] leading-relaxed ${textBody}`}>
                <p>
                  Sirni Gadaa sirna bulchiinsaa aadaa Oromoo ti. Inni itti gaafatamummaa, hirimaannaa hawaasaa fi dabarsa aangoo irratti hundaa'a. Sirni kun beekumsa, seera fi duudhaa dhalootaa gara dhalootaatti darbasuuf gahee qaba. <sup className="text-[#7A1849] font-bold">[1]</sup>
                </p>

                <h2 className={`text-[15px] font-bold mt-5 mb-2 ${textMain}`}>Bulchiinsaa fi hirimaannaa hawaasaa</h2>
                <p>
                  Gadaan jireenya hawaasaa, siyaasaa fi aadaa Oromoo keessatti iddoo guddaa qaba. Marni hawaasaa fi murtiin wallin kennaamu sirna kana keessatti bar-baachisoo dha. Seerri, araara fi itti gaafatamummaan bulchiinsaa walitti dhufeerya hawaasaa cimsu. <sup className="text-[#7A1849] font-bold">[1]</sup>
                </p>

                <h2 className={`text-[15px] font-bold mt-5 mb-2 ${textMain}`}>Marsaa waggaa saddeettii</h2>
                <p>
                  Aangoon hogganaa waggaa saddeetii saddeetiin gara tokkоо irraa gara garce biraatti darba. Dabarsi aangoo kun itti gaafatamummaa hogganootaa fi hirimaannaa hawaasaa irratti hundaa'a. Sirni Gadaa goodina umurii fi sadarkaailee itti gaafatamummaa qaba. <sup className="text-[#7A1849] font-bold">[1]</sup>
                </p>

                <h2 className={`text-[15px] font-bold mt-5 mb-2 ${textMain}`}>Aadaa fi beekumsa</h2>
                <p>
                  Beekumsi sirna Gadaa afaanii, marii fi barnoota dhalootaa keessatti darba. UNESCO sirna kana bara 2016 tarree hambaa aadaa addunyaa kan hin mul'anne keessatti galmeesse. <sup className="text-[#7A1849] font-bold">[1]</sup>
                </p>

                {/* References */}
                <div className={`mt-6 pt-4 border-t ${softBorder}`}>
                  <h2 className={`text-[15px] font-bold mb-2 ${textMain}`}>Wabii · References</h2>
                  <p className={`text-[11.5px] leading-relaxed ${textMuted}`}>
                    <span className="text-[#7A1849] font-bold">[1]</span> UNESCO. "Gada system, an indigenous democratic socio-political system of the Oromo." Representative List of the Intangible Cultural Heritage of Humanity, 2016.
                    <br />
                    <a href="#" className="text-[#2563EB] hover:underline inline-flex items-center gap-1 mt-0.5">
                      ich.unesco.org/en/RL/01164 <ExportOutlined className="text-[9px]" />
                    </a>
                  </p>
                  <p className={`text-[10.5px] mt-2 italic ${textMuted}`}>
                    Source details for the remaining references have not yet been filled in. Verify each citation before adding it to the article.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Sidebar */}
          <div className="space-y-4">
            
            {/* Hero image card */}
            <div className={`rounded-xl border overflow-hidden ${bgCard}`}>
              <img 
                src="https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500&h=280&fit=crop" 
                alt="Oromo landscape" 
                className="w-full h-[160px] object-cover"
              />
              <div className="p-3">
                <p className={`text-[10px] leading-relaxed ${textMuted}`}>
                  Oromo landscape · Illustration from the featured article.
                </p>
              </div>
            </div>

            {/* Article information */}
            <div className={`p-4 rounded-xl border ${bgCard}`}>
              <h3 className={`text-[14px] font-bold mb-3 ${textMain}`}>Article information</h3>
              <div className="space-y-2.5 text-[11px]">
                <div>
                  <p className={textMuted}>Category</p>
                  <p className={`font-medium ${textMain}`}>History & culture</p>
                </div>
                <div>
                  <p className={textMuted}>Created by</p>
                  <p className={`font-medium ${textMain}`}>Bontu Tadesse</p>
                </div>
                <div>
                  <p className={`${textMuted}`}>9 total edits · 12 reference slots</p>
                </div>
                <div>
                  <p className={textMuted}>Last edit</p>
                  <p className={`font-medium ${textMain}`}>Oct 7, 2026, 9:12 AM</p>
                </div>
                <div className="pt-1">
                  <a href="#" className="text-[11px] font-bold text-[#7A1849] hover:underline inline-flex items-center gap-1">
                    Open public article <ExportOutlined className="text-[9px]" />
                  </a>
                </div>
              </div>
            </div>

            {/* On this page */}
            <div className={`p-4 rounded-xl border ${bgCard}`}>
              <h3 className={`text-[14px] font-bold mb-3 ${textMain}`}>On this page</h3>
              <ul className="space-y-2 text-[11px]">
                {[
                  'Bulchiinsaa fi hirimaannaa hawaasaa',
                  'Marsaa waggaa saddeettii',
                  'Aadaa fi beekumsa',
                  'Wabii · References',
                  'Edit history',
                ].map((item, i) => (
                  <li key={i}>
                    <a href={`#${item}`} className={`hover:text-[#7A1849] transition-colors ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* ==================== EDIT HISTORY SECTION ==================== */}
        <div className={`mt-5 rounded-xl border ${bgCard}`}>
          {/* Header */}
          <div className={`p-5 border-b ${softBorder}`}>
            <div className="flex justify-between items-center mb-1">
              <h2 className={`text-[18px] font-bold ${textMain}`}>Edit history</h2>
              <span className={`text-[11px] font-bold ${textMuted}`}>9 total edits</span>
            </div>
            <p className={`text-[11.5px] ${textMuted}`}>
              Changes to Sirna Gadaa only · Newest first. Compare a revision with the version before it.
            </p>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-[#7A1849] text-[10px] font-bold text-white uppercase tracking-wider">
                <tr>
                  <th className="px-5 py-3">Editor</th>
                  <th className="px-5 py-3">Date & time</th>
                  <th className="px-5 py-3">Edit summary</th>
                  <th className="px-5 py-3 text-center">Change</th>
                  <th className="px-5 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className={`divide-y ${isDarkMode ? 'divide-[#2D2D2D]' : 'divide-gray-100'}`}>
                {editHistory.map((row, i) => (
                  <tr key={i} className={isDarkMode ? 'hover:bg-[#2A2A2A]' : 'hover:bg-gray-50/50'}>
                    <td className="px-5 py-4">
                      <p className={`text-[12px] font-bold ${textMain}`}>{row.editor}</p>
                      <p className={`text-[10.5px] ${textMuted} mt-0.5`}>{row.role}</p>
                    </td>
                    <td className="px-5 py-4">
                      <p className={`text-[12px] ${textMain}`}>{row.date}</p>
                      <p className={`text-[10.5px] ${textMuted} mt-0.5`}>{row.time}</p>
                    </td>
                    <td className={`px-5 py-4 text-[12px] ${textBody}`}>{row.summary}</td>
                    <td className="px-5 py-4 text-center">
                      <span className={`text-[11.5px] font-bold ${
                        row.positive ? 'text-[#059669]' : 'text-[#DC2626]'
                      }`}>
                        {row.change}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button className="text-[#7A1849] text-[11.5px] font-bold hover:underline">
                        View diff
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer with pagination */}
          <div className={`flex justify-between items-center px-5 py-3.5 border-t ${softBorder}`}>
            <p className={`text-[11px] ${textMuted}`}>Showing 1–3 of 9 edits to Sirna Gadaa</p>
            <div className="flex gap-1.5 items-center">
              <button className={`px-3 py-1 border rounded-md text-[11px] font-bold ${
                isDarkMode ? 'border-[#3D3D3D] text-gray-300 hover:bg-[#2A2A2A]' : 'border-gray-200 text-gray-600 hover:bg-gray-50 bg-white'
              }`}>Previous</button>
              <button className="px-3 py-1 border border-[#7A1849] bg-[#FCF7F9] rounded-md text-[11px] font-bold text-[#7A1849]">1</button>
              <button className={`px-3 py-1 border rounded-md text-[11px] font-bold ${
                isDarkMode ? 'border-[#3D3D3D] text-gray-300 hover:bg-[#2A2A2A]' : 'border-gray-200 text-gray-600 hover:bg-gray-50 bg-white'
              }`}>2</button>
              <button className={`px-3 py-1 border rounded-md text-[11px] font-bold ${
                isDarkMode ? 'border-[#3D3D3D] text-gray-300 hover:bg-[#2A2A2A]' : 'border-gray-200 text-gray-600 hover:bg-gray-50 bg-white'
              }`}>3</button>
              <button className={`px-3 py-1 border rounded-md text-[11px] font-bold ${
                isDarkMode ? 'border-[#3D3D3D] text-gray-300 hover:bg-[#2A2A2A]' : 'border-gray-200 text-gray-600 hover:bg-gray-50 bg-white'
              }`}>Next</button>
            </div>
          </div>
        </div>

        {/* Footer note */}
        <div className={`text-[10.5px] mt-5 ${textMuted}`}>
          Text is available under Creative Commons Attribution-ShareAlike. Additional terms may apply.
        </div>
      </div>
    </WikiLayout>
  );
}