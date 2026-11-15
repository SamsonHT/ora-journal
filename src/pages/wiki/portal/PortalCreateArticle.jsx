// src/pages/wiki/portal/PortalCreateArticle.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import WikiLayout from '../../../layouts/wiki/WikiLayout';
import { useTheme } from '../../../context/ThemeContext';
import { 
  BoldOutlined, ItalicOutlined, UnderlineOutlined, 
  LinkOutlined, OrderedListOutlined, UnorderedListOutlined,
  PictureOutlined, GlobalOutlined, PlusOutlined,
  DownOutlined, CheckCircleFilled, InfoCircleOutlined,
  SaveOutlined, ExportOutlined
} from '@ant-design/icons';

export default function PortalCreateArticle() {
  const navigate = useNavigate();
  const { isDarkMode } = useTheme();

  const bgCard = isDarkMode ? 'bg-[#1E1E1E] border-[#2D2D2D]' : 'bg-white border-gray-200';
  const textMain = isDarkMode ? 'text-gray-100' : 'text-gray-900';
  const textMuted = isDarkMode ? 'text-gray-400' : 'text-gray-500';
  const borderCol = isDarkMode ? 'border-[#2D2D2D]' : 'border-gray-100';
  const inputBg = isDarkMode ? 'bg-[#2A2A2A] border-[#3D3D3D] text-white focus:border-[#7A1849]' : 'bg-gray-50 border-gray-200 text-gray-900 focus:bg-white focus:border-[#7A1849]';
  const labelCls = `block text-[12px] font-bold mb-1.5 ${textMain}`;

  const [isAcknowledged, setIsAcknowledged] = useState(true);

  // Required badge
  const Required = () => (
    <span className="text-[9px] font-bold text-[#DC2626] bg-[#FEF2F2] px-1.5 py-0.5 rounded border border-[#FECACA]">
      Required
    </span>
  );

  const Optional = () => (
    <span className={`text-[9px] font-bold ${textMuted}`}>Optional</span>
  );

  return (
    <WikiLayout role="Editor">
      <div className="max-w-[1400px] mx-auto pb-10">
        
        {/* Header */}
        <div className="flex justify-between items-start pt-2 mb-5">
          <div>
            <p className={`text-[10px] font-bold uppercase tracking-wider mb-1.5 ${textMuted}`}>
              WORKSPACE / MY CONTRIBUTIONS / CREATE ARTICLE
            </p>
            <h1 className={`text-[26px] font-bold ${textMain}`}>Create Article</h1>
            <p className={`text-[13px] mt-1 ${textMuted}`}>
              Write and share a well-sourced article in Afaan Oromo or English.
            </p>
          </div>
          <span className={`text-[11px] font-bold ${textMuted} px-2 py-1 border rounded ${isDarkMode ? 'border-[#3D3D3D]' : 'border-gray-200'}`}>Draft</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          
          {/* ================= LEFT: MAIN FORM ================= */}
          <div className="lg:col-span-9 space-y-4">
            
            {/* Main Input Fields card */}
            <div className={`p-6 rounded-xl border ${bgCard}`}>
              <h2 className={`text-[15px] font-bold mb-5 pb-3 border-b ${borderCol} ${textMain}`}>Create Article — Main Input Fields</h2>

              <div className="space-y-5">
                
                {/* Article Title */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className={labelCls}>Article Title <span className="text-red-500">*</span></label>
                    <Required />
                  </div>
                  <input 
                    type="text" 
                    defaultValue="Haroo Wancii" 
                    className={`w-full border rounded-lg p-3 text-[13px] outline-none ${inputBg}`} 
                  />
                  <p className={`text-[10.5px] mt-1 ${textMuted}`}>The title must be unique. Use the commonly recognized name of your subject.</p>
                </div>

                {/* Content */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className={labelCls}>Content <span className="text-red-500">*</span></label>
                    <Required />
                  </div>
                  
                  {/* Rich editor */}
                  <div className={`border rounded-lg overflow-hidden ${isDarkMode ? 'border-[#3D3D3D]' : 'border-gray-300'}`}>
                    {/* Toolbar */}
                    <div className={`flex items-center gap-1 px-3 py-2 border-b ${borderCol} ${isDarkMode ? 'bg-[#2A2A2A]' : 'bg-gray-50'}`}>
                      <span className={`text-[11px] font-bold mr-1 ${textMuted}`}>Paragraph ▾</span>
                      <div className={`w-px h-4 mx-1 ${isDarkMode ? 'bg-[#3D3D3D]' : 'bg-gray-300'}`}></div>
                      <button className={`p-1.5 rounded hover:bg-gray-200/50 ${textMuted}`}><BoldOutlined className="text-[12px]" /></button>
                      <button className={`p-1.5 rounded hover:bg-gray-200/50 ${textMuted}`}><ItalicOutlined className="text-[12px]" /></button>
                      <button className={`p-1.5 rounded hover:bg-gray-200/50 ${textMuted}`}><UnderlineOutlined className="text-[12px]" /></button>
                      <button className={`p-1.5 rounded hover:bg-gray-200/50 ${textMuted}`}><UnorderedListOutlined className="text-[12px]" /></button>
                      <button className={`p-1.5 rounded hover:bg-gray-200/50 ${textMuted}`}><OrderedListOutlined className="text-[12px]" /></button>
                      <button className={`p-1.5 rounded hover:bg-gray-200/50 ${textMuted}`}><LinkOutlined className="text-[12px]" /></button>
                      <div className={`w-px h-4 mx-1 ${isDarkMode ? 'bg-[#3D3D3D]' : 'bg-gray-300'}`}></div>
                      <button className={`flex items-center gap-1 p-1.5 px-2 rounded text-[11px] font-bold text-[#7A1849] hover:bg-[#FCF7F9]`}>
                        <PlusOutlined className="text-[10px]" /> Cite source
                      </button>
                    </div>
                    {/* Textarea */}
                    <textarea 
                      rows="14"
                      defaultValue={`Haroo Wancii haroo ummamaa naannoo Oromiyaa, Itoophiyaa keessatti argamtu. Haroon kun naannoo gareen Wancii keessatti argama. Teessoon isaa lafa, bishaan fi biqiltuuwwan naannoo isaa irraa adda waan taʼeef, naannoo kana keessatti hawaasa Oromoo qonnaan bulaa jiraachuuf gargaara.

Teessuma lafa
Naannoon haroo Wancii gaaraa, bosona fi lafa qonnaan martiinaa hammata. Qilleensaa wajjin waliin hawaasa maddota ammaanii irraa waan argatanif dhayyachuu dandaʼa.

Maddoota
[1] Ethiopian Tourism Organization. "Wancii Crater Lake."`}
                      className={`w-full p-4 text-[13px] outline-none resize-none bg-transparent leading-relaxed ${isDarkMode ? 'text-gray-100' : 'text-gray-800'}`}
                    ></textarea>
                    {/* Footer bar */}
                    <div className={`flex justify-between items-center px-3 py-2 border-t text-[10px] ${textMuted} ${borderCol} ${isDarkMode ? 'bg-[#2A2A2A]' : 'bg-gray-50'}`}>
                      <span>Afaan Oromoo ▾</span>
                      <span>Draft · 72 words</span>
                    </div>
                  </div>
                  <p className={`text-[10.5px] mt-1 ${textMuted}`}>Write naturally. Cite reliable sources for facts and claims.</p>
                </div>

                {/* Edit Summary */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className={labelCls}>Edit Summary <span className="text-red-500">*</span></label>
                    <Required />
                  </div>
                  <input 
                    type="text" 
                    defaultValue="Created an introduction to Haroo Wancii and outlined its geography with an initial reference." 
                    className={`w-full border rounded-lg p-3 text-[13px] outline-none ${inputBg}`} 
                  />
                  <p className={`text-[10.5px] mt-1 ${textMuted}`}>Briefly describe what this article introduces or changes.</p>
                </div>

                {/* Image */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className={labelCls}>Image</label>
                    <Optional />
                  </div>
                  <div className={`border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center ${isDarkMode ? 'border-[#3D3D3D]' : 'border-gray-200'}`}>
                    <div className="flex gap-2">
                      <button className={`flex items-center gap-1.5 px-3 py-1.5 rounded border text-[11px] font-bold ${isDarkMode ? 'border-[#3D3D3D] text-gray-300' : 'border-gray-200 text-gray-600 bg-white'}`}>
                        <PictureOutlined /> Upload image
                      </button>
                      <button className={`flex items-center gap-1.5 px-3 py-1.5 rounded border text-[11px] font-bold ${isDarkMode ? 'border-[#3D3D3D] text-gray-300' : 'border-gray-200 text-gray-600 bg-white'}`}>
                        <GlobalOutlined /> Search Wikimedia Commons
                      </button>
                    </div>
                  </div>
                  <p className={`text-[10.5px] mt-1 ${textMuted}`}>Upload a new image or insert one from Wikimedia Commons.</p>
                </div>

                {/* Categories */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className={labelCls}>Categories <span className="text-red-500">*</span></label>
                    <Required />
                  </div>
                  <div className={`flex flex-wrap gap-2 p-3 min-h-[42px] border rounded-lg ${isDarkMode ? 'bg-[#2A2A2A] border-[#3D3D3D]' : 'bg-gray-50 border-gray-200'}`}>
                    <span className="flex items-center gap-1 text-[11px] font-bold text-white bg-[#7A1849] px-2.5 py-1 rounded">Geography <button className="ml-1 text-[10px]">✕</button></span>
                    <span className="flex items-center gap-1 text-[11px] font-bold text-white bg-[#7A1849] px-2.5 py-1 rounded">Lakes of Ethiopia <button className="ml-1 text-[10px]">✕</button></span>
                    <button className={`text-[11px] font-bold ${textMuted} hover:text-[#7A1849]`}>+ Add category...</button>
                  </div>
                  <p className={`text-[10.5px] mt-1 ${textMuted}`}>Choose from pre-defined categories managed by Admins.</p>
                </div>

                {/* Citations */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className={labelCls}>Citations <span className="text-red-500">*</span></label>
                    <Required />
                  </div>
                  <div className="space-y-3">
                    <div>
                      <label className={`block text-[10.5px] font-bold mb-1 ${textMuted}`}>Type</label>
                      <div className="relative">
                        <select className={`w-full border rounded-lg p-2.5 text-[12px] outline-none ${inputBg} appearance-none`}>
                          <option>Web</option>
                          <option>Book</option>
                          <option>Journal</option>
                        </select>
                        <DownOutlined className={`absolute right-3 top-1/2 -translate-y-1/2 text-[10px] ${textMuted}`} />
                      </div>
                    </div>
                    <div>
                      <label className={`block text-[10.5px] font-bold mb-1 ${textMuted}`}>Title</label>
                      <input type="text" defaultValue="Wancii Crater Lake" className={`w-full border rounded-lg p-2.5 text-[12px] outline-none ${inputBg}`} />
                    </div>
                    <div>
                      <label className={`block text-[10.5px] font-bold mb-1 ${textMuted}`}>Author</label>
                      <input type="text" defaultValue="Ethiopian Tourism Organization" className={`w-full border rounded-lg p-2.5 text-[12px] outline-none ${inputBg}`} />
                    </div>
                    <div>
                      <label className={`block text-[10.5px] font-bold mb-1 ${textMuted}`}>URL</label>
                      <input type="text" placeholder="Enter the source URL" className={`w-full border rounded-lg p-2.5 text-[12px] outline-none ${inputBg}`} />
                    </div>
                    <div>
                      <label className={`block text-[10.5px] font-bold mb-1 ${textMuted}`}>Date</label>
                      <input type="text" placeholder="Select source date" className={`w-full border rounded-lg p-2.5 text-[12px] outline-none ${inputBg}`} />
                    </div>
                    <button className={`flex items-center gap-1.5 px-3 py-1.5 rounded border text-[11px] font-bold text-[#7A1849] border-[#7A1849]/20 bg-[#FCF7F9] hover:bg-[#f0e6ec]`}>
                      <PlusOutlined className="text-[10px]" /> Add citation
                    </button>
                    <p className={`text-[10px] ${textMuted}`}>Add sources — Type, Title, Author, URL, Date.</p>
                  </div>
                </div>

                {/* Language */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className={labelCls}>Language <span className="text-red-500">*</span></label>
                    <Required />
                  </div>
                  <div className="relative">
                    <select className={`w-full border rounded-lg p-3 text-[13px] outline-none ${inputBg} appearance-none`}>
                      <option>Afaan Oromo</option>
                      <option>English</option>
                    </select>
                    <DownOutlined className={`absolute right-3 top-1/2 -translate-y-1/2 text-[10px] ${textMuted}`} />
                  </div>
                  <p className={`text-[10.5px] mt-1 ${textMuted}`}>Select Afaan Oromo or English.</p>
                </div>

              </div>
            </div>

            {/* Sticky Footer Bar */}
            <div className={`p-4 rounded-xl border flex items-center justify-between ${bgCard}`}>
              <div className="flex items-start gap-2">
                <input 
                  type="checkbox" 
                  checked={isAcknowledged}
                  onChange={(e) => setIsAcknowledged(e.target.checked)}
                  className="mt-0.5 accent-[#7A1849]" 
                />
                <div>
                  <p className={`text-[11.5px] font-bold ${textMain}`}>
                    I have cited my sources and confirm this text is my own work or compatible with the community's open licence.
                  </p>
                  <p className={`text-[10.5px] mt-0.5 ${textMuted}`}>Last saved Oct 6, 2026, 4:18 PM</p>
                </div>
              </div>
              <div className="flex gap-2 shrink-0 ml-4">
                <button className={`px-4 py-2 rounded-lg text-[12px] font-bold border ${isDarkMode ? 'border-[#3D3D3D] text-gray-300 hover:bg-[#2A2A2A]' : 'border-gray-300 text-gray-700 hover:bg-gray-50 bg-white'}`}>
                  Save Draft
                </button>
                <button className="bg-[#7A1849] text-white px-4 py-2 rounded-lg text-[12px] font-bold hover:bg-[#531324] flex items-center gap-2">
                  Publish Article
                </button>
              </div>
            </div>
          </div>

          {/* ================= RIGHT: SIDEBAR ================= */}
          <div className="lg:col-span-3 space-y-4">
            
            {/* Before you publish */}
            <div className={`p-5 rounded-xl border ${bgCard}`}>
              <h3 className={`text-[14px] font-bold mb-4 ${textMain}`}>Before you publish</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <CheckCircleFilled className="text-[#059669] text-[12px] mt-0.5 shrink-0" />
                  <div>
                    <p className={`text-[11.5px] font-bold ${textMain}`}>Notability</p>
                    <p className={`text-[10.5px] leading-snug mt-0.5 ${textMuted}`}>The subject is covered by independent, reliable sources.</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircleFilled className="text-[#059669] text-[12px] mt-0.5 shrink-0" />
                  <div>
                    <p className={`text-[11.5px] font-bold ${textMain}`}>Verifiability</p>
                    <p className={`text-[10.5px] leading-snug mt-0.5 ${textMuted}`}>Readers can check the facts through your references.</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircleFilled className="text-[#059669] text-[12px] mt-0.5 shrink-0" />
                  <div>
                    <p className={`text-[11.5px] font-bold ${textMain}`}>Neutrality</p>
                    <p className={`text-[10.5px] leading-snug mt-0.5 ${textMuted}`}>Present information fairly, without promotion or personal opinion.</p>
                  </div>
                </div>
              </div>
              <a href="#" className="text-[11px] font-bold text-[#7A1849] hover:underline inline-block mt-3">
                View writing guidelines →
              </a>
            </div>

            {/* Need a hand? */}
            <div className={`p-5 rounded-xl border ${bgCard}`}>
              <h3 className={`text-[14px] font-bold mb-2 ${textMain}`}>Need a hand?</h3>
              <p className={`text-[11px] leading-relaxed mb-3 ${textMuted}`}>
                Ask other editors about sources, terminology, or article structure in Discussions.
              </p>
              <a href="/wiki/portal/discussions" className="text-[11px] font-bold text-[#7A1849] hover:underline">
                Open Discussions →
              </a>
            </div>

            {/* Requirements summary */}
            <div className={`p-4 rounded-lg border flex items-start gap-2 ${isDarkMode ? 'bg-[#2A1C0F] border-[#4A3018]' : 'bg-[#FFF8EB] border-[#FDE6BA]'}`}>
              <InfoCircleOutlined className="text-[#B45309] mt-0.5 text-[12px]" />
              <p className={`text-[10.5px] ${isDarkMode ? 'text-[#FBBF24]' : 'text-[#B45309]'}`}>
                Fields marked <span className="font-bold">Required</span> must be completed before submission.
              </p>
            </div>
          </div>
        </div>
      </div>
    </WikiLayout>
  );
}