// src/pages/ebook/admin/Categories.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import EbookAdminLayout from '../../../layouts/ebook/EbookAdminLayout';
import { useTheme } from '../../../context/ThemeContext';
import { PlusOutlined, SearchOutlined } from '@ant-design/icons';

const mockCategories = [
  { id: 1, name: 'Artificial intelligence', parent: 'Applied computer science', count: 42, status: 'Active', updated: '01 Oct 2026' },
  { id: 2, name: 'Digital humanities', parent: 'Digital humanities', count: 32, status: 'Active', updated: '25 Sep 2026' },
  { id: 3, name: 'Climate and energy', parent: 'Climate and energy', count: 28, status: 'Active', updated: '20 Sep 2026' },
  { id: 4, name: 'Medical & health sciences', parent: 'Applied health sciences', count: 51, status: 'Active', updated: '14 Sep 2026' },
  { id: 5, name: 'Urban policy', parent: 'Urban policy', count: 27, status: 'Draft', updated: '20 Sep 2026' },
  { id: 6, name: 'Quantum science', parent: 'Applied science', count: 19, status: 'Archived', updated: '30 Sep 2026' },
];

export default function Categories() {
  const navigate = useNavigate();
  const { isDarkMode } = useTheme();
  
  const bgCard = isDarkMode ? 'bg-[#1E1E1E] border-[#2D2D2D]' : 'bg-white border-gray-200';
  const textMain = isDarkMode ? 'text-gray-100' : 'text-gray-900';
  const textMuted = isDarkMode ? 'text-gray-400' : 'text-gray-500';
  const textSoft = isDarkMode ? 'text-gray-300' : 'text-gray-600';
  const borderCol = isDarkMode ? 'border-[#2D2D2D]' : 'border-gray-100';
  const inputBg = isDarkMode ? 'bg-[#2A2A2A] border-[#3D3D3D] text-white' : 'bg-white border-gray-200 text-gray-900';

  const tabs = ['All', 'Active', 'Draft', 'Archived'];

  return (
    <EbookAdminLayout>
      <div className="space-y-5 pb-10">
        
        <div className="flex justify-between items-start pt-2">
          <div>
            <p className={`text-[10px] font-bold uppercase tracking-wider mb-1.5 ${textMuted}`}>Workspace / Administration</p>
            <h1 className={`text-[26px] font-bold ${textMain}`}>Categories</h1>
            <p className={`text-[13px] mt-1 ${textMuted}`}>Organize eBook subject areas and manage publishing visibility.</p>
          </div>
          <div className="flex gap-2">
            <button className={`border px-4 py-2 rounded-lg text-[12px] font-bold shadow-sm ${
              isDarkMode ? 'bg-[#2A2A2A] border-[#3D3D3D] text-gray-300 hover:bg-[#333]' : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}>
              Import categories
            </button>
            <button 
              onClick={() => navigate('/ebook/admin/categories/add')}
              className="bg-[#6B1D3A] text-white px-5 py-2 rounded-lg text-[12px] font-bold shadow-sm hover:bg-[#531324] flex items-center gap-2"
            >
              <PlusOutlined className="text-[12px]" /> Add category
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Parent categories', value: '32' },
            { label: 'Child categories', value: '286' },
            { label: 'Sub categories', value: '5' },
          ].map((s, i) => (
            <div key={i} className={`p-5 rounded-xl border shadow-sm ${bgCard}`}>
              <p className={`text-[12px] font-medium mb-2 ${textMuted}`}>{s.label}</p>
              <p className={`text-[24px] font-bold ${textMain}`}>{s.value}</p>
            </div>
          ))}
        </div>

        <div className={`rounded-xl border shadow-sm ${bgCard}`}>
          <div className={`flex justify-between items-center p-4 border-b ${borderCol}`}>
            <div className="flex gap-2">
              {tabs.map(tab => (
                <button
                  key={tab}
                  className={`px-3 py-1.5 rounded-md text-[12px] font-bold transition-colors flex items-center gap-2 ${
                    tab === 'All' 
                      ? 'bg-[#6B1D3A] text-white' 
                      : isDarkMode ? 'bg-[#2A2A2A] text-gray-300 border border-[#3D3D3D] hover:bg-[#333]' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  {tab}
                  <span className={`px-1.5 py-0.5 rounded text-[9.5px] ${
                    tab === 'All' ? 'bg-white/20' : isDarkMode ? 'bg-[#1A1A1A] text-gray-400' : 'bg-gray-100 text-gray-500'
                  }`}>
                    {tab === 'All' ? 48 : tab === 'Active' ? 39 : tab === 'Draft' ? 5 : 4}
                  </span>
                </button>
              ))}
            </div>
            <div className="relative">
              <SearchOutlined className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" placeholder="Search categories..." className={`pl-9 pr-4 py-2 border rounded-lg text-[12px] w-[240px] focus:outline-none focus:border-[#6B1D3A] ${inputBg}`} />
            </div>
          </div>

          <table className="w-full text-left border-collapse">
            <thead className="bg-[#6B1D3A] text-[10px] font-bold text-white uppercase tracking-wider">
              <tr>
                <th className="px-6 py-3.5">Category name</th>
                <th className="px-6 py-3.5">Parent</th>
                <th className="px-6 py-3.5">Books</th>
                <th className="px-6 py-3.5">Status</th>
                <th className="px-6 py-3.5">Updated</th>
                <th className="px-6 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className={`divide-y text-[13px] ${isDarkMode ? 'divide-[#2D2D2D]' : 'divide-gray-100'}`}>
              {mockCategories.map(c => (
                <tr key={c.id} className={isDarkMode ? 'hover:bg-[#2A2A2A]' : 'hover:bg-gray-50/50'}>
                  <td className={`px-6 py-4 font-bold ${textMain}`}>{c.name}</td>
                  <td className={`px-6 py-4 text-[12px] ${textSoft}`}>{c.parent}</td>
                  <td className={`px-6 py-4 text-[12px] ${textSoft}`}>{c.count}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      c.status === 'Active' ? 'bg-[#ECFDF5] text-[#059669]'
                      : c.status === 'Draft' ? 'bg-[#FFFBEB] text-[#D97706]'
                      : isDarkMode ? 'bg-[#2A2A2A] text-gray-400' : 'bg-gray-100 text-gray-600'
                    }`}>{c.status}</span>
                  </td>
                  <td className={`px-6 py-4 text-[12px] ${textMuted}`}>{c.updated}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-[#6B1D3A] text-[12px] font-bold hover:underline">Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </EbookAdminLayout>
  );
}