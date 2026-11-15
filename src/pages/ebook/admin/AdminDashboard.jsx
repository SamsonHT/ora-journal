// src/pages/ebook/admin/AdminDashboard.jsx
import React from 'react';
import EbookAdminLayout from '../../../layouts/ebook/EbookAdminLayout';
import { useTheme } from '../../../context/ThemeContext';

export default function AdminDashboard() {
  const { isDarkMode } = useTheme();
  const bgCard = isDarkMode ? 'bg-[#1E1E1E] border-[#2D2D2D]' : 'bg-white border-gray-200';
  const textMain = isDarkMode ? 'text-gray-100' : 'text-gray-900';
  const textMuted = isDarkMode ? 'text-gray-400' : 'text-gray-500';
  const textSoft = isDarkMode ? 'text-gray-300' : 'text-gray-600';
  const borderCol = isDarkMode ? 'border-[#2D2D2D]' : 'border-gray-100';
  const barBg = isDarkMode ? 'bg-[#2D2D2D]' : 'bg-gray-100';

  return (
    <EbookAdminLayout>
      <div className="space-y-5 pb-10">
        
        <div className="flex justify-between items-start pt-2">
          <div>
            <p className={`text-[10px] font-bold uppercase tracking-wider mb-1.5 ${textMuted}`}>Workspace / Dashboard</p>
            <h1 className={`text-[26px] font-bold ${textMain}`}>eBook operations</h1>
            <p className={`text-[13px] mt-1 ${textMuted}`}>Monitor the publishing pipeline, approvals and activity across ORA eBooks.</p>
          </div>
          <div className="flex gap-2">
            <div className={`border rounded-lg px-4 py-2 text-[12px] font-bold cursor-pointer ${isDarkMode ? 'border-gray-700 bg-[#2A2A2A] text-gray-300 hover:bg-[#333]' : 'border-gray-200 text-gray-700 bg-white hover:bg-gray-50'}`}>
              Sep 1 – Sep 25, 2026
            </div>
            <button className="bg-[#6B1D3A] text-white px-5 py-2 rounded-lg text-[12px] font-bold shadow-sm hover:bg-[#531324]">
              Export report
            </button>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Active books', value: '286', sub: '+8 this month', color: 'text-[#059669]' },
            { label: 'In production', value: '42', sub: '5 need attention', color: 'text-[#D97706]' },
            { label: 'Awaiting approval', value: '18', sub: '4 overdue', color: 'text-[#DC2626]' },
            { label: 'Published this month', value: '7', sub: '+2 vs prior month', color: 'text-[#059669]' },
          ].map((s, i) => (
            <div key={i} className={`p-5 rounded-xl border shadow-sm ${bgCard}`}>
              <p className={`text-[12px] font-medium mb-2 ${textMuted}`}>{s.label}</p>
              <p className={`text-[28px] font-bold leading-none mb-2 ${textMain}`}>{s.value}</p>
              <p className={`text-[11px] font-bold ${s.color}`}>{s.sub}</p>
            </div>
          ))}
        </div>

        {/* Two-column */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className={`lg:col-span-2 rounded-xl border shadow-sm p-5 ${bgCard}`}>
            <div className="flex justify-between items-center mb-4">
              <h3 className={`text-[15px] font-bold ${textMain}`}>Publishing pipeline</h3>
              <button className="text-[11px] font-bold text-gray-400 hover:text-[#6B1D3A]">Open pipeline</button>
            </div>
            <div className="space-y-4">
              {[
                { label: 'Submitted', val: 24, color: 'bg-[#6B1D3A]', width: 'w-[80%]' },
                { label: 'In review', val: 42, color: 'bg-[#2563EB]', width: 'w-[90%]' },
                { label: 'Production', val: 18, color: 'bg-[#D97706]', width: 'w-[55%]' },
                { label: 'Pending approval', val: 8, color: 'bg-[#DC2626]', width: 'w-[30%]' },
                { label: 'Published', val: 7, color: 'bg-[#059669]', width: 'w-[25%]' },
              ].map((row, i) => (
                <div key={i}>
                  <div className="flex justify-between items-end mb-1.5">
                    <span className={`text-[11.5px] font-medium ${textSoft}`}>{row.label}</span>
                    <span className={`text-[11.5px] font-bold ${textMain}`}>{row.val}</span>
                  </div>
                  <div className={`w-full rounded-full h-1.5 ${barBg}`}>
                    <div className={`h-1.5 rounded-full ${row.color} ${row.width}`}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={`rounded-xl border shadow-sm p-5 ${bgCard}`}>
            <div className="flex justify-between items-center mb-4">
              <h3 className={`text-[15px] font-bold ${textMain}`}>Pending approvals</h3>
              <button className="text-[11px] font-bold text-gray-400 hover:text-[#6B1D3A]">View all</button>
            </div>
            <div className="space-y-3">
              {[
                { title: 'Archives of a Warming World', meta: 'Awaiting editorial · 2 days', badge: 'Urgent', color: 'bg-[#FEF2F2] text-[#DC2626]' },
                { title: 'Digital humanities', meta: 'Author proof · 1 day', badge: 'Soon', color: 'bg-[#FFFBEB] text-[#D97706]' },
                { title: 'The Civic Algorithm', meta: 'Ready to publish', badge: 'Ready', color: 'bg-[#ECFDF5] text-[#059669]' },
              ].map((item, i) => (
                <div key={i} className={`flex justify-between items-start p-3 border rounded-lg transition-colors ${isDarkMode ? 'border-[#2D2D2D] hover:border-[#6B1D3A]/40' : 'border-gray-100 hover:border-[#6B1D3A]/20'}`}>
                  <div>
                    <p className={`text-[12px] font-bold ${textMain}`}>{item.title}</p>
                    <p className={`text-[10.5px] mt-0.5 ${textMuted}`}>{item.meta}</p>
                  </div>
                  <span className={`text-[9.5px] font-bold px-2 py-0.5 rounded ${item.color}`}>{item.badge}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className={`lg:col-span-2 rounded-xl border shadow-sm p-5 ${bgCard}`}>
            <div className="flex justify-between items-center mb-4">
              <h3 className={`text-[15px] font-bold ${textMain}`}>Recent ebook activity</h3>
              <button className="text-[11px] font-bold text-gray-400 hover:text-[#6B1D3A]">Audit log</button>
            </div>
            <div className="space-y-3">
              {[
                { dot: 'bg-[#059669]', title: 'The Civic Algorithm moved to ready to publish', time: '10 mins ago' },
                { dot: 'bg-[#2563EB]', title: 'Reviewer assignment completed for Digital humanities', time: '22 mins ago' },
                { dot: 'bg-[#D97706]', title: 'Proof changes requested for Clinical AI', time: '42 mins ago' },
              ].map((item, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <div className={`mt-1.5 w-2 h-2 rounded-full ${item.dot}`}></div>
                  <div>
                    <p className={`text-[12px] font-bold ${textMain}`}>{item.title}</p>
                    <p className={`text-[10px] mt-0.5 ${textMuted}`}>{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={`rounded-xl border shadow-sm p-5 ${bgCard}`}>
            <h3 className={`text-[15px] font-bold mb-4 ${textMain}`}>Quick actions</h3>
            <div className="space-y-2">
              {['Add user', 'Add category', 'Review approvals', 'eBook settings'].map((action, i) => (
                <button key={i} className={`w-full text-left px-3 py-2 rounded-lg border text-[12px] font-bold transition-colors ${
                  isDarkMode 
                    ? 'border-[#3D3D3D] text-gray-300 hover:bg-[#6B1D3A]/20 hover:border-[#6B1D3A]/50'
                    : 'border-gray-200 text-gray-700 hover:bg-[#FCF7F9] hover:border-[#6B1D3A]/20'
                }`}>
                  {action}
                </button>
              ))}
            </div>
          </div>
        </div>

      </div>
    </EbookAdminLayout>
  );
}