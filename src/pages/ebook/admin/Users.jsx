// src/pages/ebook/admin/Users.jsx
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import EbookAdminLayout from '../../../layouts/ebook/EbookAdminLayout';
import { useTheme } from '../../../context/ThemeContext';
import { SearchOutlined, PlusOutlined, ExportOutlined } from '@ant-design/icons';

const mockUsers = [
  { id: 1, name: 'Ava Morgan', email: 'ava.morgan@ora.org', role: 'eBook Admin', status: 'Active', lastActive: '18 min ago' },
  { id: 2, name: 'Dr. L. Hassan', email: 'l.hassan@northstar.edu', role: 'Editorial Lead', status: 'Active', lastActive: '1 hr ago' },
  { id: 3, name: 'Miguel Alvarez', email: 'miguel@press.org', role: 'Editorial Lead', status: 'Invited', lastActive: '—' },
  { id: 4, name: 'Prof. Naomi Brooks', email: 'n.brooks@univ.edu', role: 'Author', status: 'Suspended', lastActive: '5 days ago' },
  { id: 5, name: 'Arif Fadilah', email: 'arif@press.org', role: 'Content Manager', status: 'Active', lastActive: '10 min ago' },
];

export default function Users() {
  const { isDarkMode } = useTheme();
  const [activeTab, setActiveTab] = useState('All');
  const [search, setSearch] = useState('');

  const bgCard = isDarkMode ? 'bg-[#1E1E1E] border-[#2D2D2D]' : 'bg-white border-gray-200';
  const textMain = isDarkMode ? 'text-gray-100' : 'text-gray-900';
  const textMuted = isDarkMode ? 'text-gray-400' : 'text-gray-500';
  const textSoft = isDarkMode ? 'text-gray-300' : 'text-gray-600';
  const borderCol = isDarkMode ? 'border-[#2D2D2D]' : 'border-gray-100';
  const inputBg = isDarkMode ? 'bg-[#2A2A2A] border-[#3D3D3D] text-white' : 'bg-white border-gray-200 text-gray-900';

  const filtered = useMemo(() => mockUsers.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchTab = activeTab === 'All' || u.status === activeTab;
    return matchSearch && matchTab;
  }), [search, activeTab]);

  const tabs = [
    { label: 'All', count: 428 },
    { label: 'Active', count: 186 },
    { label: 'Invited', count: 74 },
    { label: 'Suspended', count: 12 },
  ];

  return (
    <EbookAdminLayout>
      <div className="space-y-5 pb-10">
        
        <div className="flex justify-between items-start pt-2">
          <div>
            <p className={`text-[10px] font-bold uppercase tracking-wider mb-1.5 ${textMuted}`}>Workspace / Administration</p>
            <h1 className={`text-[26px] font-bold ${textMain}`}>User management</h1>
            <p className={`text-[13px] mt-1 ${textMuted}`}>Manage members, permissions, and access across ORA eBook.</p>
          </div>
          <div className="flex gap-2">
            <button className={`border px-4 py-2 rounded-lg text-[12px] font-bold shadow-sm flex items-center gap-2 ${
              isDarkMode ? 'bg-[#2A2A2A] border-[#3D3D3D] text-gray-300 hover:bg-[#333]' : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}>
              <ExportOutlined className="text-[12px]" /> Export users
            </button>
            <Link to="/ebook/admin/users/add" className="bg-[#6B1D3A] text-white px-5 py-2 rounded-lg text-[12px] font-bold shadow-sm hover:bg-[#531324] flex items-center gap-2">
              <PlusOutlined className="text-[12px]" /> Add user
            </Link>
          </div>
        </div>

        {/* KPI cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { label: 'Total users', value: '428' },
            { label: 'Active', value: '186' },
            { label: 'Invited', value: '74' },
            { label: 'Suspended', value: '12' },
          ].map((s, i) => (
            <div key={i} className={`p-5 rounded-xl border shadow-sm ${bgCard}`}>
              <p className={`text-[12px] font-medium mb-2 ${textMuted}`}>{s.label}</p>
              <p className={`text-[24px] font-bold ${textMain}`}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Tabs + Search */}
        <div className={`rounded-xl border shadow-sm ${bgCard}`}>
          <div className={`flex justify-between items-center p-4 border-b ${borderCol}`}>
            <div className="flex gap-2">
              {tabs.map(tab => (
                <button
                  key={tab.label}
                  onClick={() => setActiveTab(tab.label)}
                  className={`px-3 py-1.5 rounded-md text-[12px] font-bold transition-colors flex items-center gap-2 ${
                    activeTab === tab.label 
                      ? 'bg-[#6B1D3A] text-white' 
                      : isDarkMode ? 'bg-[#2A2A2A] text-gray-300 border border-[#3D3D3D] hover:bg-[#333]' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  {tab.label}
                  <span className={`px-1.5 py-0.5 rounded text-[9.5px] ${
                    activeTab === tab.label ? 'bg-white/20' : isDarkMode ? 'bg-[#1A1A1A] text-gray-400' : 'bg-gray-100 text-gray-500'
                  }`}>{tab.count}</span>
                </button>
              ))}
            </div>
            <div className="relative">
              <SearchOutlined className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search by name or email" 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className={`pl-9 pr-4 py-2 border rounded-lg text-[12px] w-[280px] focus:outline-none focus:border-[#6B1D3A] ${inputBg}`} 
              />
            </div>
          </div>

          <table className="w-full text-left border-collapse">
            <thead className="bg-[#6B1D3A] text-[10px] font-bold text-white uppercase tracking-wider">
              <tr>
                <th className="px-6 py-3.5">Member</th>
                <th className="px-6 py-3.5">Role</th>
                <th className="px-6 py-3.5">Status</th>
                <th className="px-6 py-3.5">Last active</th>
                <th className="px-6 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className={`divide-y text-[13px] ${isDarkMode ? 'divide-[#2D2D2D]' : 'divide-gray-100'}`}>
              {filtered.map(u => (
                <tr key={u.id} className={isDarkMode ? 'hover:bg-[#2A2A2A]' : 'hover:bg-gray-50/50'}>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold border ${
                        isDarkMode ? 'bg-[#6B1D3A]/20 text-[#E0C3D0] border-[#6B1D3A]/40' : 'bg-[#FCF7F9] text-[#6B1D3A] border-[#6B1D3A]/20'
                      }`}>
                        {u.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                      </div>
                      <div>
                        <p className={`font-bold ${textMain}`}>{u.name}</p>
                        <p className={`text-[11px] ${textMuted}`}>{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className={`px-6 py-4 text-[12px] ${textSoft}`}>{u.role}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      u.status === 'Active' ? 'bg-[#ECFDF5] text-[#059669]' 
                      : u.status === 'Invited' ? 'bg-[#EFF6FF] text-[#2563EB]' 
                      : 'bg-[#FEF2F2] text-[#DC2626]'
                    }`}>{u.status}</span>
                  </td>
                  <td className={`px-6 py-4 text-[12px] ${textMuted}`}>{u.lastActive}</td>
                  <td className="px-6 py-4 text-right">
                    <Link to={`/ebook/admin/users/${u.id}`} className="text-[#6B1D3A] text-[12px] font-bold hover:underline">View / edit</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className={`flex justify-between items-center px-6 py-3.5 border-t ${borderCol}`}>
            <p className={`text-[11px] ${textMuted}`}>Showing {filtered.length} of 428 members</p>
            <div className="flex gap-2">
              <button className={`px-3 py-1.5 border rounded-md text-[11px] font-bold ${isDarkMode ? 'border-[#3D3D3D] text-gray-300 hover:bg-[#2A2A2A]' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}>Previous</button>
              <button className="px-3 py-1.5 border border-[#6B1D3A] bg-[#FCF7F9] rounded-md text-[11px] font-bold text-[#6B1D3A]">1</button>
              <button className={`px-3 py-1.5 border rounded-md text-[11px] font-bold ${isDarkMode ? 'border-[#3D3D3D] text-gray-300 hover:bg-[#2A2A2A]' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}>Next</button>
            </div>
          </div>
        </div>

      </div>
    </EbookAdminLayout>
  );
}