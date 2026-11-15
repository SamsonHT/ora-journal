// src/pages/ebook/admin/AddCategory.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import EbookAdminLayout from '../../../layouts/ebook/EbookAdminLayout';
import { useTheme } from '../../../context/ThemeContext';
import { ArrowLeftOutlined, CheckCircleFilled } from '@ant-design/icons';

export default function AddCategory() {
  const navigate = useNavigate();
  const { isDarkMode } = useTheme();
  
  const bgCard = isDarkMode ? 'bg-[#1E1E1E] border-[#2D2D2D]' : 'bg-white border-gray-200';
  const textMain = isDarkMode ? 'text-gray-100' : 'text-gray-900';
  const textMuted = isDarkMode ? 'text-gray-400' : 'text-gray-500';
  const borderCol = isDarkMode ? 'border-[#2D2D2D]' : 'border-gray-100';
  const inputBg = isDarkMode ? 'bg-[#2A2A2A] border-[#3D3D3D] text-white focus:border-[#6B1D3A]' : 'bg-white border-gray-300 text-gray-900 focus:border-[#6B1D3A]';
  const labelCls = `block text-[11px] font-bold mb-1.5 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`;

  return (
    <EbookAdminLayout>
      <div className="space-y-5 pb-10">
        
        <div className="flex justify-between items-start pt-2">
          <div>
            <button onClick={() => navigate('/ebook/admin/categories')} className={`flex items-center gap-2 text-[11px] font-bold mb-2 ${textMuted} hover:text-[#6B1D3A]`}>
              <ArrowLeftOutlined /> Back to categories
            </button>
            <p className={`text-[10px] font-bold uppercase tracking-wider mb-1.5 ${textMuted}`}>Workspace / Administration / Categories / New</p>
            <h1 className={`text-[26px] font-bold ${textMain}`}>Add new category</h1>
            <p className={`text-[13px] mt-1 ${textMuted}`}>Create a new eBook subject area and assign it within the eBooks catalog structure.</p>
          </div>
          <button onClick={() => navigate('/ebook/admin/categories')} className={`border px-4 py-2 rounded-lg text-[12px] font-bold shadow-sm ${
            isDarkMode ? 'bg-[#2A2A2A] border-[#3D3D3D] text-gray-300 hover:bg-[#333]' : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
          }`}>
            Back to categories
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-5">
            <div className={`border rounded-xl p-6 shadow-sm ${bgCard}`}>
              <div className="flex justify-between items-center mb-5">
                <h3 className={`text-[15px] font-bold ${textMain}`}>Category details</h3>
                <span className={`text-[10px] ${textMuted}`}>Required fields marked *</span>
              </div>

              <div className="space-y-4">
                <div>
                  <label className={labelCls}>Category name *</label>
                  <input type="text" placeholder="e.g., Artificial intelligence" className={`w-full border rounded-lg p-2.5 text-[13px] outline-none ${inputBg}`} />
                </div>
                <div>
                  <label className={labelCls}>Category URL slug *</label>
                  <input type="text" placeholder="e.g., artificial-intelligence" className={`w-full border rounded-lg p-2.5 text-[13px] outline-none ${inputBg}`} />
                  <p className={`text-[10px] mt-1 ${textMuted}`}>This is used in the public catalog URL for this category.</p>
                </div>
                <div className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-lg p-3 text-[11px] text-[#065F46] font-bold flex gap-2 items-start">
                  <CheckCircleFilled className="text-[#059669] mt-0.5" />
                  Name and slug are available — no conflict with existing categories.
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>Parent category</label>
                    <select className={`w-full border rounded-lg p-2.5 text-[13px] outline-none ${inputBg}`}>
                      <option>No parent (top-level)</option>
                      <option>Applied computer science</option>
                      <option>Applied health sciences</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelCls}>Category visibility</label>
                    <select className={`w-full border rounded-lg p-2.5 text-[13px] outline-none ${inputBg}`}>
                      <option>Visible in catalog</option>
                      <option>Hidden</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className={labelCls}>Description</label>
                  <textarea rows="3" placeholder="Describe this category's scope and content." className={`w-full border rounded-lg p-2.5 text-[13px] outline-none resize-none ${inputBg}`}></textarea>
                </div>
                <div>
                  <label className={labelCls}>Display order</label>
                  <input type="text" defaultValue="1" className={`w-full border rounded-lg p-2.5 text-[13px] outline-none ${inputBg}`} />
                  <p className={`text-[10px] mt-1 ${textMuted}`}>Set the display order number to control the sort order in the navigation.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <div className={`border rounded-xl p-5 shadow-sm ${bgCard}`}>
              <h3 className={`text-[15px] font-bold mb-4 ${textMain}`}>Category preview</h3>
              <div className="mb-4">
                <p className="text-[12px] font-bold text-[#6B1D3A]">Artificial intelligence</p>
                <p className={`text-[10px] mt-0.5 ${textMuted}`}>artificial-intelligence</p>
              </div>
              <p className={`text-[11px] leading-relaxed mb-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Focuses on artificial intelligence, machine learning and intelligent systems, applications, and society.
              </p>
              <div className={`space-y-2 pt-3 border-t text-[11px] ${borderCol}`}>
                <div className="flex justify-between"><span className={textMuted}>Status</span><span className="font-bold text-[#059669]">Active</span></div>
                <div className="flex justify-between"><span className={textMuted}>Parent</span><span className={`font-bold ${textMain}`}>Applied CS</span></div>
                <div className="flex justify-between"><span className={textMuted}>Books</span><span className={`font-bold ${textMain}`}>0</span></div>
              </div>
            </div>

            <div className={`border rounded-xl p-5 shadow-sm ${bgCard}`}>
              <h3 className={`text-[15px] font-bold mb-3 ${textMain}`}>Category guidelines</h3>
              <ul className={`space-y-2 text-[11px] leading-relaxed ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                <li className="flex gap-2"><span className="text-[#6B1D3A] font-bold">•</span> Choose one category that best fits the book's main subject.</li>
                <li className="flex gap-2"><span className="text-[#6B1D3A] font-bold">•</span> Use a specific subject for the book, then use the broader topic as a parent.</li>
                <li className="flex gap-2"><span className="text-[#6B1D3A] font-bold">•</span> Avoid duplicating an existing category name.</li>
              </ul>
            </div>

            <div className="bg-[#FEF2F2] border border-[#FECACA] rounded-xl p-4 text-[11px] text-[#991B1B] font-bold">
              Deleting a category is only possible if no books are currently linked to it.
            </div>
          </div>
        </div>

        <div className={`flex justify-end gap-3 pt-4 border-t ${isDarkMode ? 'border-[#2D2D2D]' : 'border-gray-200'}`}>
          <button onClick={() => navigate('/ebook/admin/categories')} className={`px-5 py-2.5 rounded-lg text-[12px] font-bold border ${
            isDarkMode ? 'text-gray-300 bg-[#2A2A2A] border-[#3D3D3D] hover:bg-[#333]' : 'text-gray-700 bg-white border-gray-300 hover:bg-gray-50'
          }`}>Cancel</button>
          <button className="px-5 py-2.5 rounded-lg text-[12px] font-bold text-white bg-[#6B1D3A] hover:bg-[#531324]">Create category</button>
        </div>

      </div>
    </EbookAdminLayout>
  );
}