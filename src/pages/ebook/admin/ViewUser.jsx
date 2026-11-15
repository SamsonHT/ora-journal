// src/pages/ebook/admin/ViewUser.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import EbookAdminLayout from '../../../layouts/ebook/EbookAdminLayout';
import { useTheme } from '../../../context/ThemeContext';
import { ArrowLeftOutlined } from '@ant-design/icons';

export default function ViewUser() {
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
            <button onClick={() => navigate('/ebook/admin/users')} className={`flex items-center gap-2 text-[11px] font-bold mb-2 ${textMuted} hover:text-[#6B1D3A]`}>
              <ArrowLeftOutlined /> Back to users
            </button>
            <p className={`text-[10px] font-bold uppercase tracking-wider mb-1.5 ${textMuted}`}>Workspace / Administration / Users / View</p>
            <h1 className={`text-[26px] font-bold ${textMain}`}>View / edit user</h1>
            <p className={`text-[13px] mt-1 ${textMuted}`}>Update account details, role and assigned categories.</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => navigate('/ebook/admin/users')} className={`border px-4 py-2 rounded-lg text-[12px] font-bold shadow-sm ${
              isDarkMode ? 'bg-[#2A2A2A] border-[#3D3D3D] text-gray-300 hover:bg-[#333]' : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}>
              Back to users
            </button>
            <button className="bg-[#6B1D3A] text-white px-5 py-2 rounded-lg text-[12px] font-bold shadow-sm hover:bg-[#531324]">
              Save changes
            </button>
          </div>
        </div>

        <div className={`border rounded-xl p-5 shadow-sm flex items-center gap-4 ${bgCard}`}>
          <div className={`w-14 h-14 rounded-full flex items-center justify-center font-bold text-lg border ${
            isDarkMode ? 'bg-[#6B1D3A]/20 text-[#E0C3D0] border-[#6B1D3A]/40' : 'bg-[#FCF7F9] text-[#6B1D3A] border-[#6B1D3A]/20'
          }`}>AM</div>
          <div className="flex-1">
            <h2 className={`text-[18px] font-bold ${textMain}`}>Ava Morgan</h2>
            <p className={`text-[12px] ${textMuted}`}>ava.morgan@ora.org · eBook Admin</p>
          </div>
          <div className="text-right">
            <span className="inline-block px-3 py-1 bg-[#ECFDF5] text-[#059669] text-[11px] font-bold rounded-md mb-1">Active</span>
            <p className={`text-[10.5px] ${textMuted}`}>Last active 18 min ago</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-5">
            <div className={`border rounded-xl p-6 shadow-sm ${bgCard}`}>
              <h3 className={`text-[15px] font-bold mb-5 ${textMain}`}>Personal details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className={labelCls}>First name</label>
                  <input type="text" defaultValue="Ava" className={`w-full border rounded-lg p-2.5 text-[13px] outline-none ${inputBg}`} />
                </div>
                <div>
                  <label className={labelCls}>Last name</label>
                  <input type="text" defaultValue="Morgan" className={`w-full border rounded-lg p-2.5 text-[13px] outline-none ${inputBg}`} />
                </div>
              </div>
              <div className="mb-4">
                <label className={labelCls}>Email address</label>
                <input type="email" defaultValue="ava.morgan@ora.org" className={`w-full border rounded-lg p-2.5 text-[13px] outline-none ${inputBg}`} />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Phone number</label>
                  <input type="text" defaultValue="+251 911 000 000" className={`w-full border rounded-lg p-2.5 text-[13px] outline-none ${inputBg}`} />
                </div>
                <div>
                  <label className={labelCls}>Institution</label>
                  <input type="text" defaultValue="Northstar University" className={`w-full border rounded-lg p-2.5 text-[13px] outline-none ${inputBg}`} />
                </div>
              </div>
            </div>

            <div className={`border rounded-xl p-6 shadow-sm ${bgCard}`}>
              <h3 className={`text-[15px] font-bold mb-5 ${textMain}`}>Role, account status & credentials</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Role</label>
                  <select defaultValue="eBook Admin" className={`w-full border rounded-lg p-2.5 text-[13px] outline-none ${inputBg}`}>
                    <option>eBook Admin</option>
                    <option>Editorial Lead</option>
                    <option>Content Manager</option>
                    <option>Author</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Account status</label>
                  <select defaultValue="Active" className={`w-full border rounded-lg p-2.5 text-[13px] outline-none ${inputBg}`}>
                    <option>Active</option>
                    <option>Invited</option>
                    <option>Suspended</option>
                  </select>
                </div>
              </div>
              <div className={`mt-4 pt-4 border-t flex justify-between items-center ${borderCol}`}>
                <p className={`text-[11px] ${textMuted}`}>Reset the user's password</p>
                <button className="text-[12px] font-bold text-[#6B1D3A] hover:underline">Send reset link</button>
              </div>
            </div>

            <div className={`border rounded-xl p-6 shadow-sm ${bgCard}`}>
              <h3 className={`text-[15px] font-bold mb-5 ${textMain}`}>Category & subject assignments</h3>
              <div className="flex flex-wrap gap-2 mb-2">
                {['Clinical AI', 'Biomedical Data', 'Computer Science'].map(tag => (
                  <span key={tag} className={`px-2.5 py-1 text-[11px] font-bold rounded border ${
                    isDarkMode ? 'bg-[#6B1D3A]/20 text-[#E0C3D0] border-[#6B1D3A]/40' : 'bg-[#FCF7F9] text-[#6B1D3A] border-[#6B1D3A]/20'
                  }`}>{tag}</span>
                ))}
              </div>
              <p className={`text-[10.5px] ${textMuted}`}>This user has oversight for the categories above.</p>
            </div>
          </div>

          <div className="space-y-5">
            <div className={`border rounded-xl p-5 shadow-sm ${bgCard}`}>
              <h3 className={`text-[15px] font-bold mb-4 ${textMain}`}>User preview</h3>
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold border ${
                  isDarkMode ? 'bg-[#6B1D3A]/20 text-[#E0C3D0] border-[#6B1D3A]/40' : 'bg-[#FCF7F9] text-[#6B1D3A] border-[#6B1D3A]/20'
                }`}>AM</div>
                <div>
                  <p className={`text-[13px] font-bold ${textMain}`}>Ava Morgan</p>
                  <p className={`text-[11px] ${textMuted}`}>ava.morgan@ora.org</p>
                </div>
              </div>
              <div className={`space-y-2 pt-3 border-t text-[11px] ${borderCol}`}>
                <div className="flex justify-between"><span className={textMuted}>Role</span><span className={`font-bold ${textMain}`}>eBook Admin</span></div>
                <div className="flex justify-between"><span className={textMuted}>Status</span><span className="font-bold text-[#059669]">Active</span></div>
                <div className="flex justify-between"><span className={textMuted}>Institution</span><span className={`font-bold ${textMain}`}>Northstar U.</span></div>
                <div className="flex justify-between"><span className={textMuted}>Last login</span><span className={`font-bold ${textMain}`}>18 min ago</span></div>
              </div>
            </div>
            <div className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-xl p-4 text-[11px] text-[#065F46] font-bold">
              Secure by default: remember this account is not passwordless and requires an admin reset for credential changes.
            </div>
          </div>
        </div>

        <div className={`flex justify-end gap-3 pt-4 border-t ${isDarkMode ? 'border-[#2D2D2D]' : 'border-gray-200'}`}>
          <button onClick={() => navigate('/ebook/admin/users')} className={`px-5 py-2.5 rounded-lg text-[12px] font-bold border ${
            isDarkMode ? 'text-gray-300 bg-[#2A2A2A] border-[#3D3D3D] hover:bg-[#333]' : 'text-gray-700 bg-white border-gray-300 hover:bg-gray-50'
          }`}>Cancel</button>
          <button className="px-5 py-2.5 rounded-lg text-[12px] font-bold text-white bg-[#6B1D3A] hover:bg-[#531324]">Save changes</button>
        </div>

      </div>
    </EbookAdminLayout>
  );
}