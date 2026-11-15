// src/pages/wiki/portal/PortalDiscussionDetail.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import WikiLayout from '../../../layouts/wiki/WikiLayout';
import { useTheme } from '../../../context/ThemeContext';
import { 
  ArrowRightOutlined, ExportOutlined 
} from '@ant-design/icons';

export default function PortalDiscussionDetail() {
  const { isDarkMode } = useTheme();
  const [position, setPosition] = useState('Comment');
  const [response, setResponse] = useState(
    'The new source is helpful. I suggest adding the full citation and checking for a second independent source before reaching a conclusion on notability.'
  );

  const bgCard = isDarkMode ? 'bg-[#1E1E1E] border-[#2D2D2D]' : 'bg-white border-gray-200';
  const textMain = isDarkMode ? 'text-gray-100' : 'text-gray-900';
  const textMuted = isDarkMode ? 'text-gray-400' : 'text-gray-500';
  const textBody = isDarkMode ? 'text-gray-300' : 'text-gray-700';
  const borderCol = isDarkMode ? 'border-[#2D2D2D]' : 'border-gray-100';
  const inputBg = isDarkMode ? 'bg-[#2A2A2A] border-[#3D3D3D] text-white focus:border-[#7A1849]' : 'bg-white border-gray-300 text-gray-900 focus:border-[#7A1849]';

  const conversation = [
    {
      initials: 'HB', 
      author: 'Hana Bekele', 
      date: 'Oct 5, 2026 · 2:15 PM', 
      tag: 'Comment', 
      tagColor: 'bg-gray-100 text-gray-600',
      content: 'The current references are the centre\'s own website and an event announcement. Neither establishes significant independent coverage. Could editors locate newspaper or academic sources about the centre itself?'
    },
    {
      initials: 'AH', 
      author: 'Abdi Hussein', 
      date: 'Oct 6, 2026 · 10:30 AM', 
      tag: 'Keep', 
      tagColor: 'bg-[#ECFDF5] text-[#059669]',
      content: 'I found a regional newspaper feature that discusses the centre\'s collections and educational activities in detail. I have added the reference to the article. More independent coverage would strengthen the case for keeping it.'
    },
    {
      initials: 'LA', 
      author: 'Lensa Alemu', 
      date: 'Oct 7, 2026 · 8:45 AM', 
      tag: 'Comment', 
      tagColor: 'bg-gray-100 text-gray-600',
      content: 'Thank you for the source. Please include the author, publication date, and page number so other editors can verify it. We should assess the depth of coverage, not just the number of mentions.'
    },
  ];

  const positions = ['Comment', 'Keep', 'Delete', 'Merge'];

  return (
    <WikiLayout role="Editor">
      <div className="max-w-[1200px] mx-auto pb-10">
        
        {/* ==================== HEADER ==================== */}
        <div className="flex justify-between items-start pt-2 mb-5">
          <div>
            <p className={`text-[10px] font-bold uppercase tracking-wider mb-1.5 ${textMuted}`}>
              WORKSPACE / DISCUSSIONS / AFD
            </p>
            <h1 className={`text-[26px] font-bold ${textMain}`}>Mana Aadaa Bishooftuu</h1>
            <p className={`text-[13px] mt-1 ${textMuted}`}>
              Article-for-deletion discussion · Review the evidence and share your response.
            </p>
          </div>
          <Link 
            to="/wiki/portal/discussions"
            className={`px-4 py-2 rounded-lg text-[12px] font-bold border transition-colors ${
              isDarkMode ? 'border-[#3D3D3D] text-gray-300 hover:bg-[#2A2A2A]' : 'border-gray-300 text-gray-700 hover:bg-gray-50 bg-white'
            }`}
          >
            Back to Discussions
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          
          {/* ==================== LEFT COLUMN ==================== */}
          <div className="lg:col-span-2 space-y-4">
            
            {/* Nomination card */}
            <div className={`p-5 rounded-xl border ${bgCard}`}>
              <div className="flex justify-between items-start mb-3">
                <h2 className={`text-[16px] font-bold ${textMain}`}>Nomination</h2>
                <span className="text-[10px] font-bold text-[#D97706] bg-[#FFFBEB] px-2 py-0.5 rounded">
                  AfD · Open
                </span>
              </div>
              <p className={`text-[12px] font-bold mb-2 ${textMain}`}>Notability and independent sources</p>
              <p className={`text-[12.5px] leading-relaxed mb-3 ${textBody}`}>
                The article describes a cultural centre in Bishooftuu, but the original version relied mainly on self-published sources. Please discuss whether substantial, independent coverage establishes the subject's notability.
              </p>
              <p className={`text-[10.5px] mb-2 ${textMuted}`}>
                Opened by Dawit Gemechu · Oct 5, 2026 · 9:00 AM
              </p>
              <a href="#" className="text-[11.5px] font-bold text-[#7A1849] hover:underline inline-flex items-center gap-1">
                View nominated article <ExportOutlined className="text-[9px]" />
              </a>
            </div>

            {/* Conversation card */}
            <div className={`p-5 rounded-xl border ${bgCard}`}>
              <div className="flex justify-between items-center mb-4">
                <h2 className={`text-[16px] font-bold ${textMain}`}>Conversation</h2>
                <span className={`text-[11px] font-bold ${textMuted}`}>3 responses</span>
              </div>
              
              <div className="space-y-4">
                {conversation.map((c, i) => (
                  <div key={i} className="flex gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
                      isDarkMode ? 'bg-[#7A1849]/20 text-[#E0C3D0]' : 'bg-[#FCF7F9] text-[#7A1849]'
                    }`}>
                      {c.initials}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-1">
                        <div>
                          <p className={`text-[12px] font-bold ${textMain}`}>{c.author}</p>
                          <p className={`text-[10.5px] ${textMuted}`}>{c.date}</p>
                        </div>
                        <span className={`text-[9.5px] font-bold px-1.5 py-0.5 rounded ${c.tagColor}`}>
                          {c.tag}
                        </span>
                      </div>
                      <p className={`text-[12px] leading-relaxed mt-1 ${textBody}`}>{c.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Submit response card */}
            <div className={`p-5 rounded-xl border ${bgCard}`}>
              <h2 className={`text-[16px] font-bold mb-1 ${textMain}`}>Submit a response</h2>
              <p className={`text-[11px] mb-4 ${textMuted}`}>
                Responding as Bontu Tadesse · Registered Editor
              </p>

              {/* Position */}
              <div className="mb-4">
                <label className={`block text-[11.5px] font-bold mb-2 ${textMain}`}>
                  Position <span className="text-red-500">*</span>
                </label>
                <div className="flex gap-1.5 flex-wrap">
                  {positions.map(p => (
                    <button
                      key={p}
                      onClick={() => setPosition(p)}
                      className={`px-3 py-1.5 rounded-md text-[11.5px] font-bold transition-colors ${
                        position === p
                          ? 'bg-[#7A1849] text-white'
                          : isDarkMode 
                          ? 'bg-[#2A2A2A] text-gray-300 border border-[#3D3D3D] hover:bg-[#333]' 
                          : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              {/* Your response */}
              <div className="mb-3">
                <label className={`block text-[11.5px] font-bold mb-1.5 ${textMain}`}>
                  Your response <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows="4"
                  value={response}
                  onChange={(e) => setResponse(e.target.value)}
                  className={`w-full border rounded-lg p-3 text-[12px] outline-none resize-none ${inputBg}`}
                ></textarea>
              </div>

              <p className={`text-[10.5px] mb-4 ${textMuted}`}>
                Explain your reasoning and link to sources or relevant policies.
              </p>

              <div className="flex justify-between items-center">
                <p className={`text-[10px] ${textMuted}`}>
                  Your response will be public. Consensus is based on evidence, not vote counts.
                </p>
                <button className="bg-[#7A1849] text-white px-5 py-2 rounded-lg text-[12px] font-bold hover:bg-[#531324] transition-colors">
                  Submit Response
                </button>
              </div>
            </div>
          </div>

          {/* ==================== RIGHT SIDEBAR ==================== */}
          <div className="space-y-4">
            
            {/* Discussion details */}
            <div className={`p-5 rounded-xl border ${bgCard}`}>
              <h3 className={`text-[15px] font-bold mb-4 ${textMain}`}>Discussion details</h3>

              <div className="mb-4">
                <span className="text-[10px] font-bold text-[#059669] bg-[#ECFDF5] px-2 py-0.5 rounded">
                  Open for responses
                </span>
              </div>

              <div className="space-y-3 text-[11.5px]">
                <div>
                  <p className={`font-bold ${textMuted} mb-0.5`}>Article</p>
                  <p className={`${textMain}`}>Mana Aadaa Bishooftuu</p>
                </div>
                <div>
                  <p className={`font-bold ${textMuted} mb-0.5`}>Type</p>
                  <p className={`${textMain}`}>Articles for Deletion (AfD)</p>
                </div>
                <div>
                  <p className={`font-bold ${textMuted} mb-0.5`}>Opened</p>
                  <p className={`${textMain}`}>October 5, 2026</p>
                </div>
                <div>
                  <p className={`font-bold ${textMuted} mb-0.5`}>Review closes</p>
                  <p className={`${textMain}`}>October 12, 2026</p>
                </div>
                <div>
                  <p className={`font-bold ${textMuted} mb-0.5`}>Participants</p>
                  <p className={`${textMain}`}>4 editors</p>
                </div>
              </div>

              <button className={`w-full mt-4 py-2 rounded-lg text-[11.5px] font-bold border transition-colors ${
                isDarkMode ? 'border-[#3D3D3D] text-gray-300 hover:bg-[#2A2A2A]' : 'border-gray-300 text-gray-700 hover:bg-gray-50 bg-white'
              }`}>
                Following discussion
              </button>
            </div>

            {/* Relevant policies */}
            <div className={`p-5 rounded-xl border ${bgCard}`}>
              <h3 className={`text-[15px] font-bold mb-3 ${textMain}`}>Relevant policies</h3>
              <ul className="space-y-2 mb-3">
                {[
                  'Notability guidelines',
                  'Reliable sources',
                  'Neutral point of view',
                  'Articles for Deletion process',
                ].map((item, i) => (
                  <li key={i}>
                    <a href="#" className="text-[11.5px] text-[#7A1849] hover:underline flex items-center gap-1">
                      {item} <ArrowRightOutlined className="text-[8px]" />
                    </a>
                  </li>
                ))}
              </ul>
              <p className={`text-[10.5px] leading-relaxed pt-3 border-t ${borderCol} ${textMuted}`}>
                Comment on the evidence. Assume good faith and keep the discussion constructive.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className={`text-[10px] mt-5 ${textMuted}`}>
          ORA Wiki · Discussions are community-driven and moderated by editors.
        </div>
      </div>
    </WikiLayout>
  );
}