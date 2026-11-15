// src/pages/wiki/portal/PortalSettings.jsx
import React, { useState } from 'react';
import WikiLayout, { sidebarPresets } from '../../../layouts/wiki/WikiLayout';
import { useTheme } from '../../../context/ThemeContext';
import { 
  SaveOutlined, BgColorsOutlined, CheckCircleFilled, 
  UserOutlined, BellOutlined, LockOutlined, CloseOutlined,
  CameraOutlined, FilePdfOutlined, UploadOutlined
} from '@ant-design/icons';
import { Modal } from 'antd';

export default function PortalSettings() {
  const { isDarkMode, sidebarTheme, setSidebarTheme } = useTheme();
  const [activeTab, setActiveTab] = useState('Profile');
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);

  const bgCard = isDarkMode ? 'bg-[#1E1E1E] border-[#2D2D2D]' : 'bg-white border-gray-200';
  const textMain = isDarkMode ? 'text-gray-100' : 'text-gray-900';
  const textMuted = isDarkMode ? 'text-gray-400' : 'text-gray-500';
  const borderCol = isDarkMode ? 'border-[#2D2D2D]' : 'border-gray-100';
  const inputBg = isDarkMode 
    ? 'bg-[#2A2A2A] border-[#3D3D3D] text-white focus:border-[#7A1849]' 
    : 'bg-gray-50 border-gray-200 text-gray-900 focus:bg-white focus:border-[#7A1849]';
  const labelCls = `block text-[11px] font-bold mb-1.5 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`;
  const sectionTitle = `text-[15px] font-bold mb-1 ${textMain}`;
  const sectionDesc = `text-[12px] mb-4 ${textMuted}`;

  const tabs = [
    { id: 'Profile', icon: <UserOutlined />, label: 'Profile' },
    { id: 'Display', icon: <BgColorsOutlined />, label: 'Display' },
    { id: 'Notifications', icon: <BellOutlined />, label: 'Notifications' },
  ];

  return (
    <WikiLayout role="Editor">
      <div className="max-w-[1200px] mx-auto space-y-5 pb-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 pt-2">
          <div>
            <p className={`text-[10px] font-bold uppercase tracking-wider mb-1.5 ${textMuted}`}>Workspace / Settings</p>
            <h1 className={`text-[26px] font-bold ${textMain}`}>My profile & preferences</h1>
            <p className={`text-[13px] mt-1 ${textMuted}`}>Manage your public editor profile, account security, and appearance.</p>
          </div>
          <button className="bg-[#7A1849] text-white px-5 py-2.5 rounded-lg text-[12px] font-bold hover:bg-[#531324] transition-all shadow-md flex items-center gap-2">
            <SaveOutlined /> Save changes
          </button>
        </div>

        {/* Tabs */}
        <div className={`flex gap-6 border-b ${borderCol}`}>
          {tabs.map(tab => (
            <button 
              key={tab.id} 
              onClick={() => setActiveTab(tab.id)} 
              className={`flex items-center gap-2 pb-3 text-[13px] font-bold border-b-2 transition-colors ${
                activeTab === tab.id ? 'text-[#7A1849] border-[#7A1849]' : `border-transparent ${textMuted} hover:text-gray-800`
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left column — main content */}
          <div className="lg:col-span-2 space-y-5">
            
            {/* ============ PROFILE TAB ============ */}
            {activeTab === 'Profile' && (
              <>
                {/* Personal Information */}
                <div className={`p-6 rounded-xl border shadow-sm ${bgCard}`}>
                  <h3 className={`${sectionTitle} mb-4 pb-3 border-b ${borderCol}`}>Personal Information</h3>

                  {/* Profile photo */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="relative">
                      <div className={`w-16 h-16 rounded-full flex items-center justify-center font-bold text-lg border-2 border-white shadow-sm ${
                        isDarkMode ? 'bg-[#6B1D3A]/20 text-[#E0C3D0]' : 'bg-[#FCF7F9] text-[#7A1849]'
                      }`}>
                        AM
                      </div>
                      <button className="absolute bottom-0 right-0 w-6 h-6 bg-[#7A1849] text-white rounded-full flex items-center justify-center shadow-md hover:bg-[#531324] transition-colors border-2 border-white">
                        <CameraOutlined className="text-[10px]" />
                      </button>
                    </div>
                    <div>
                      <h4 className={`text-[13px] font-bold ${textMain}`}>Profile Photo</h4>
                      <p className={`text-[10.5px] mb-2 ${textMuted}`}>JPG, PNG or GIF. Max size 2MB.</p>
                      <div className="flex gap-2">
                        <button className={`px-3 py-1.5 rounded-md border text-[11px] font-bold transition-colors ${
                          isDarkMode ? 'border-[#3D3D3D] text-gray-300 hover:bg-[#2A2A2A]' : 'border-gray-300 text-gray-700 hover:bg-gray-50 bg-white'
                        }`}>Upload New</button>
                        <button className={`px-3 py-1.5 rounded-md border text-[11px] font-bold text-red-500 transition-colors ${
                          isDarkMode ? 'border-[#3D3D3D] hover:bg-[#2A2A2A]' : 'border-gray-300 hover:bg-red-50 bg-white'
                        }`}>Remove</button>
                      </div>
                    </div>
                  </div>

                  {/* Form fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className={labelCls}>Full Name</label>
                      <input type="text" defaultValue="Ava Morgan" className={`w-full border rounded-lg p-2.5 text-[13px] outline-none transition-all ${inputBg}`} />
                    </div>
                    <div>
                      <label className={labelCls}>Professional Title</label>
                      <input type="text" defaultValue="Associate Professor" className={`w-full border rounded-lg p-2.5 text-[13px] outline-none transition-all ${inputBg}`} />
                    </div>
                    <div>
                      <label className={labelCls}>Email Address <span className="text-[9.5px] font-normal text-gray-400">(Cannot be changed)</span></label>
                      <input type="email" defaultValue="ava.morgan@ora.org" disabled className={`w-full border rounded-lg p-2.5 text-[13px] cursor-not-allowed ${isDarkMode ? 'bg-[#1A1A1A] border-[#3D3D3D] text-gray-500' : 'bg-gray-100 border-gray-200 text-gray-500'}`} />
                    </div>
                    <div>
                      <label className={labelCls}>ORCID iD</label>
                      <input type="text" defaultValue="0000-0000-0000-0000" className={`w-full border rounded-lg p-2.5 text-[13px] outline-none transition-all ${inputBg}`} />
                    </div>
                  </div>
                </div>

                {/* Address & Affiliation */}
                <div className={`p-6 rounded-xl border shadow-sm ${bgCard}`}>
                  <h3 className={`${sectionTitle} mb-4 pb-3 border-b ${borderCol}`}>Address & Affiliation</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className={labelCls}>Institution / University</label>
                      <input type="text" defaultValue="Northstar Labs" className={`w-full border rounded-lg p-2.5 text-[13px] outline-none transition-all ${inputBg}`} />
                    </div>
                    <div>
                      <label className={labelCls}>Department</label>
                      <input type="text" defaultValue="Department of Computer Science" className={`w-full border rounded-lg p-2.5 text-[13px] outline-none transition-all ${inputBg}`} />
                    </div>
                    <div className="md:col-span-2">
                      <label className={labelCls}>Street Address</label>
                      <input type="text" defaultValue="123 Academic Way, Suite 400" className={`w-full border rounded-lg p-2.5 text-[13px] outline-none transition-all ${inputBg}`} />
                    </div>
                    <div>
                      <label className={labelCls}>City</label>
                      <input type="text" defaultValue="Boston" className={`w-full border rounded-lg p-2.5 text-[13px] outline-none transition-all ${inputBg}`} />
                    </div>
                    <div>
                      <label className={labelCls}>Country</label>
                      <select className={`w-full border rounded-lg p-2.5 text-[13px] outline-none transition-all ${inputBg}`}>
                        <option>United States</option>
                        <option>Ethiopia</option>
                        <option>United Kingdom</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Curriculum Vitae */}
                <div className={`p-6 rounded-xl border shadow-sm ${bgCard}`}>
                  <h3 className={sectionTitle}>Curriculum Vitae (CV)</h3>
                  <p className={sectionDesc}>Upload your latest CV for reviewers and editorial board members to view.</p>

                  {/* Existing file */}
                  <div className={`flex items-center justify-between p-3 rounded-lg border mb-4 ${
                    isDarkMode ? 'bg-[#2A2A2A] border-[#3D3D3D]' : 'bg-gray-50 border-gray-200'
                  }`}>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-red-50 text-red-500 flex items-center justify-center">
                        <FilePdfOutlined className="text-[14px]" />
                      </div>
                      <div>
                        <p className={`text-[12.5px] font-bold ${textMain}`}>Ava_Morgan_CV_2026.pdf</p>
                        <p className={`text-[10.5px] ${textMuted}`}>Updated Oct 12, 2026 • 1.2 MB</p>
                      </div>
                    </div>
                    <button className="text-[11.5px] font-bold text-red-500 hover:underline">Remove</button>
                  </div>

                  {/* Upload zone */}
                  <div className={`border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-colors ${
                    isDarkMode ? 'border-[#3D3D3D] hover:bg-[#2A2A2A]' : 'border-gray-200 hover:bg-[#FCF7F9]'
                  }`}>
                    <UploadOutlined className="text-2xl text-[#7A1849] mb-2" />
                    <p className={`text-[12px] font-bold ${textMain}`}>Click to upload new CV</p>
                    <p className={`text-[10px] mt-1 ${textMuted}`}>PDF or DOCX up to 10MB</p>
                  </div>
                </div>
              </>
            )}

            {/* ============ DISPLAY TAB ============ */}
            {activeTab === 'Display' && (
              <div className={`p-6 rounded-xl border shadow-sm ${bgCard}`}>
                <h3 className={sectionTitle}>Sidebar theme</h3>
                <p className={sectionDesc}>Choose a visual theme for the sidebar. Applies in light mode.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {Object.entries(sidebarPresets).map(([key, preset]) => {
                    if (key === 'dark') return null;
                    const isSelected = sidebarTheme === key;
                    return (
                      <button 
                        key={key} 
                        onClick={() => setSidebarTheme(key)} 
                        className={`relative text-left p-4 rounded-xl border-2 transition-all ${
                          isSelected 
                            ? 'border-[#7A1849] bg-[#FCF7F9] shadow-sm' 
                            : isDarkMode ? 'border-[#3D3D3D] hover:border-[#7A1849]/50' : 'border-gray-200 hover:border-[#7A1849]/50'
                        }`}
                      >
                        <div className="flex justify-between items-center mb-2">
                          <span className={`text-[12.5px] font-bold ${textMain}`}>{preset.name}</span>
                          {isSelected && <CheckCircleFilled className="text-[#7A1849]" />}
                        </div>
                        <div className={`w-full h-[50px] rounded-md overflow-hidden ${preset.bg} flex`}>
                          <div className="w-1/3 h-full p-2 flex flex-col gap-1">
                            <div className={`w-4 h-1 rounded bg-white/30`}></div>
                            <div className={`w-full h-1 rounded bg-white/20`}></div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
                <p className={`text-[11px] mt-4 ${textMuted}`}>Dark mode automatically overrides this selection with the Midnight theme.</p>
              </div>
            )}

            {/* ============ NOTIFICATIONS TAB ============ */}
            {activeTab === 'Notifications' && (
              <div className={`p-6 rounded-xl border shadow-sm ${bgCard}`}>
                <h3 className={sectionTitle}>Email notifications</h3>
                <p className={sectionDesc}>Control which alerts you receive in your inbox.</p>
                <div className="space-y-4">
                  {[
                    { label: 'Article approved', desc: 'Notify me when my article is approved for publication.', checked: true },
                    { label: 'Discussion replies', desc: 'Notify me when someone replies to my discussions.', checked: true },
                    { label: 'Article edits by others', desc: 'Notify me when another editor edits one of my articles.', checked: true },
                    { label: 'System updates', desc: 'Receive emails about maintenance and new features.', checked: false },
                  ].map((item, i) => (
                    <div key={i} className={`flex justify-between items-center ${i !== 0 ? `border-t pt-4 ${borderCol}` : ''}`}>
                      <div>
                        <p className={`text-[13px] font-bold ${textMain}`}>{item.label}</p>
                        <p className={`text-[11px] ${textMuted}`}>{item.desc}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer shrink-0 ml-4">
                        <input type="checkbox" defaultChecked={item.checked} className="sr-only peer" />
                        <div className={`w-10 h-5 rounded-full peer transition-colors ${isDarkMode ? 'bg-gray-600 peer-checked:bg-[#7A1849]' : 'bg-gray-200 peer-checked:bg-[#7A1849]'}`}></div>
                        <div className="absolute left-[2px] top-[2px] bg-white rounded-full h-4 w-4 transition-all peer-checked:translate-x-full"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right column — sidebar cards */}
          <div className="space-y-5">
            
            {/* Account security */}
            <div className={`p-5 rounded-xl border shadow-sm ${bgCard}`}>
              <h3 className={`text-[14px] font-bold mb-3 flex items-center gap-2 ${textMain}`}>
                <LockOutlined className="text-[#7A1849]" /> Account security
              </h3>
              <div className={`p-3 rounded-lg border flex justify-between items-center mb-3 ${isDarkMode ? 'bg-[#2A2A2A] border-[#3D3D3D]' : 'bg-gray-50 border-gray-200'}`}>
                <span className={`text-[12px] font-bold ${textMain}`}>Password</span>
                <span className={`text-[12px] tracking-widest ${textMuted}`}>••••••••</span>
              </div>
              <button 
                onClick={() => setIsPasswordModalOpen(true)} 
                className={`w-full py-2.5 rounded-lg border text-[12px] font-bold transition-colors ${
                  isDarkMode ? 'border-[#3D3D3D] text-gray-300 hover:bg-[#2A2A2A]' : 'border-gray-300 text-gray-700 hover:bg-gray-50 bg-white'
                }`}
              >
                Change password
              </button>
            </div>

            {/* Editor stats */}
            <div className={`p-5 rounded-xl border shadow-sm ${bgCard}`}>
              <h3 className={`text-[14px] font-bold mb-3 ${textMain}`}>Editor stats</h3>
              <div className="space-y-2 text-[11.5px]">
                <div className="flex justify-between"><span className={textMuted}>Articles</span><span className={`font-bold ${textMain}`}>6</span></div>
                <div className="flex justify-between"><span className={textMuted}>Total edits</span><span className={`font-bold ${textMain}`}>24</span></div>
                <div className="flex justify-between"><span className={textMuted}>Words contributed</span><span className={`font-bold ${textMain}`}>3,842</span></div>
                <div className="flex justify-between"><span className={textMuted}>Member since</span><span className={`font-bold ${textMain}`}>Jan 2026</span></div>
              </div>
            </div>

            {/* Tip */}
            <div className={`p-4 rounded-lg border flex items-start gap-2 ${isDarkMode ? 'bg-[#2A1C0F] border-[#4A3018]' : 'bg-[#FFF8EB] border-[#FDE6BA]'}`}>
              <CheckCircleFilled className="text-[#B45309] mt-0.5 text-[12px]" />
              <p className={`text-[10.5px] ${isDarkMode ? 'text-[#FBBF24]' : 'text-[#B45309]'}`}>
                A complete profile helps other editors collaborate with you. Add your affiliation and CV.
              </p>
            </div>
          </div>
        </div>

        {/* Change Password Modal */}
        <Modal
          open={isPasswordModalOpen}
          onCancel={() => setIsPasswordModalOpen(false)}
          footer={null}
          width={420}
          centered
          closeIcon={<CloseOutlined className="text-gray-400" />}
          className={isDarkMode ? 'dark-modal' : ''}
        >
          <div className="pt-2 pb-2">
            <h2 className={`text-xl font-serif font-bold mb-2 ${textMain}`}>Change password</h2>
            <p className={`text-[13px] mb-5 ${textMuted}`}>Your new password must be different from previously used passwords.</p>
            <div className="space-y-3 mb-6">
              <div><label className={labelCls}>Current password</label><input type="password" placeholder="Enter current password" className={`w-full border rounded-lg p-2.5 text-[13px] outline-none ${inputBg}`} /></div>
              <div><label className={labelCls}>New password</label><input type="password" placeholder="Enter new password" className={`w-full border rounded-lg p-2.5 text-[13px] outline-none ${inputBg}`} /></div>
              <div><label className={labelCls}>Confirm new password</label><input type="password" placeholder="Confirm new password" className={`w-full border rounded-lg p-2.5 text-[13px] outline-none ${inputBg}`} /></div>
            </div>
            <div className="flex gap-3 justify-end">
              <button onClick={() => setIsPasswordModalOpen(false)} className={`px-4 py-2 rounded-lg text-[12px] font-bold border ${isDarkMode ? 'border-[#3D3D3D] text-gray-300' : 'border-gray-300 text-gray-700'}`}>Cancel</button>
              <button onClick={() => setIsPasswordModalOpen(false)} className="bg-[#7A1849] text-white px-5 py-2 rounded-lg text-[12px] font-bold hover:bg-[#531324]">Update password</button>
            </div>
          </div>
        </Modal>

        <style dangerouslySetInnerHTML={{__html: `.dark-modal .ant-modal-content { background-color: #1E1E1E !important; border: 1px solid #2D2D2D; border-radius: 20px !important; }`}} />
      </div>
    </WikiLayout>
  );
}