import React from 'react';
import { Link } from 'react-router-dom';
import EbookAuthorLayout from '../../../layouts/ebook/EbookAuthorLayout';

export default function Dashboard() {
  return (
    <EbookAuthorLayout>
      <div className="w-full py-3">
        {/* Header */}
        <div className="flex justify-between items-start mb-4 px-3">
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
              WORKSPACE / DASHBOARD
            </p>
            <h1 className="text-[22px] font-bold text-gray-900 leading-tight">Good morning, Ava.</h1>
            <p className="text-[12px] text-gray-500 mt-0.5">
              Your books, next steps, and publishing updates — all in one place.
            </p>
          </div>
          <div className="flex flex-col items-end gap-1.5">
            <Link
              to="/ebook/author/submit"
              className="px-3.5 py-1.5 bg-[#7A1849] text-white rounded-lg text-[12px] font-bold hover:bg-[#531324] inline-flex items-center gap-1"
            >
              <span>+</span> New Submission
            </Link>
            <div className="flex items-center gap-1 text-[10px] text-gray-400">
              <span>📅</span>
              <span>Sep 1 – Sep 25, 2026</span>
              <span>▾</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-5 px-3">
          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
            <div className="flex justify-between items-start mb-1.5">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                Submitted Books
              </p>
              <span className="text-gray-400 text-xs">📖</span>
            </div>
            <div className="flex items-end justify-between">
              <span className="text-[28px] font-bold text-gray-900 leading-none">8</span>
            </div>
            <p className="text-[10px] text-green-600 font-medium mt-2">
              +1 book submitted this month
            </p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
            <div className="flex justify-between items-start mb-1.5">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                Under Review
              </p>
              <span className="text-gray-400 text-xs">📄</span>
            </div>
            <div className="flex items-end justify-between">
              <span className="text-[28px] font-bold text-gray-900 leading-none">1</span>
            </div>
            <p className="text-[10px] text-amber-600 font-medium mt-2">
              2 books require author revisions
            </p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
            <div className="flex justify-between items-start mb-1.5">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                Awaiting Proof
              </p>
              <span className="text-gray-400 text-xs">📑</span>
            </div>
            <div className="flex items-end justify-between">
              <span className="text-[28px] font-bold text-gray-900 leading-none">3</span>
            </div>
            <p className="text-[10px] text-red-500 font-medium mt-2">
              1 book proof due within 2 days
            </p>
          </div>
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-3 gap-4 px-3">
          {/* Left column (2/3) */}
          <div className="col-span-2 space-y-5">
            {/* Ready for your attention */}
            <div>
              <div className="flex justify-between items-center mb-2.5">
                <div>
                  <h3 className="text-[14px] font-bold text-gray-900">
                    Ready for your attention
                  </h3>
                  <p className="text-[11px] text-gray-500">
                    Pick up where your publishing journey needs you.
                  </p>
                </div>
                <span className="text-[#7A1849] text-xs">☰</span>
              </div>

              <div className="space-y-3">
                {/* Author proof card */}
                <div className="bg-[#FDF2F6] border border-pink-100 rounded-xl p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[9px] font-bold text-[#7A1849] uppercase tracking-wider">
                          Author proof
                        </span>
                        <span className="text-[9px] text-gray-400">EB-2026-108</span>
                      </div>
                      <h4 className="text-[14px] font-bold text-gray-900">
                        Clinical AI: Methods and Applications
                      </h4>
                      <p className="text-[10px] text-gray-500 mt-0.5">
                        Medical & Health Sciences
                      </p>
                      <p className="text-[10px] text-gray-500 mt-1.5">
                        Check your typeset pages before publication.
                      </p>
                    </div>
                    <button className="px-3 py-1.5 bg-[#7A1849] text-white rounded-lg text-[11px] font-bold hover:bg-[#531324] flex items-center gap-1 shrink-0">
                      ↗ Review proof
                    </button>
                  </div>
                </div>

                {/* Major revision card */}
                <div className="bg-white border border-gray-200 rounded-xl p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[9px] font-bold text-amber-700 uppercase tracking-wider">
                          Major revision
                        </span>
                        <span className="text-[9px] text-gray-400">EB-2026-096</span>
                      </div>
                      <h4 className="text-[14px] font-bold text-gray-900">
                        Quantum Computing and Cryptography
                      </h4>
                      <p className="text-[10px] text-gray-500 mt-0.5">
                        Computer Science
                      </p>
                      <p className="text-[10px] text-gray-500 mt-1.5">
                        Review editorial feedback and upload your revision.
                      </p>
                    </div>
                    <button className="px-3 py-1.5 border border-gray-200 text-gray-700 rounded-lg text-[11px] font-bold hover:bg-gray-50 flex items-center gap-1 shrink-0">
                      ↗ View revision
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center mt-2.5">
                <p className="text-[10px] text-gray-400">
                  2 books require author revisions
                </p>
                <button className="text-[11px] font-bold text-[#7A1849] hover:underline">
                  All revisions →
                </button>
              </div>
            </div>

            {/* Recent activity */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-[14px] font-bold text-gray-900">Recent activity</h3>
                <button className="text-[11px] font-bold text-[#7A1849] hover:underline">
                  View all →
                </button>
              </div>
              <div className="space-y-3">
                {[
                  {
                    icon: '📄',
                    title: 'Proof Ready',
                    subtitle: 'Clinical AI: Methods and Applications',
                    meta: 'EB-2026-108 · Medical & Health Sciences',
                    time: '2 hours ago',
                  },
                  {
                    icon: '✏️',
                    title: 'Major Revision',
                    subtitle: 'Quantum Computing and Cryptography',
                    meta: 'EB-2026-096 · Computer Science',
                    time: 'Yesterday',
                  },
                  {
                    icon: '🧾',
                    title: 'Invoice Generated',
                    subtitle: '#BPC-2026-108 · 1,850.00 Birr',
                    meta: 'Clinical AI: Methods and Applications',
                    time: '3 days ago',
                  },
                ].map((item, i) => (
                  <div key={i} className="flex items-start justify-between">
                    <div className="flex items-start gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-pink-50 flex items-center justify-center text-xs shrink-0">
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-[11px] font-bold text-[#7A1849]">{item.title}</p>
                        <p className="text-[11px] font-medium text-gray-800">{item.subtitle}</p>
                        <p className="text-[10px] text-gray-400">{item.meta}</p>
                      </div>
                    </div>
                    <span className="text-[10px] text-gray-400 shrink-0">{item.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right column (1/3) */}
          <div className="space-y-4">
            {/* Upcoming deadlines */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-[14px] font-bold text-gray-900">Upcoming deadlines</h3>
                <span className="text-gray-400 text-xs">📅</span>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-2.5">
                  <div className="bg-pink-50 rounded-lg px-2 py-1 text-center shrink-0">
                    <p className="text-[9px] font-bold text-[#7A1849] uppercase">Sep</p>
                    <p className="text-[14px] font-bold text-[#7A1849] leading-none">27</p>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-[#7A1849]">Due in 2 days</p>
                    <p className="text-[10px] text-gray-400">Sep 27, 2026</p>
                    <p className="text-[9px] font-bold text-gray-500 uppercase tracking-wider mt-1.5">
                      Author proof due
                    </p>
                    <p className="text-[11px] font-medium text-gray-800">
                      Clinical AI: Methods and Applications
                    </p>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-3 flex items-start gap-2.5">
                  <div className="bg-gray-50 rounded-lg px-2 py-1 text-center shrink-0">
                    <p className="text-[9px] font-bold text-gray-500 uppercase">Oct</p>
                    <p className="text-[14px] font-bold text-gray-700 leading-none">07</p>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-gray-700">Due in 12 days</p>
                    <p className="text-[10px] text-gray-400">Oct 7, 2026</p>
                    <p className="text-[9px] font-bold text-gray-500 uppercase tracking-wider mt-1.5">
                      Major revision
                    </p>
                    <p className="text-[11px] font-medium text-gray-800">
                      Quantum Computing and Cryptography
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Publishing fee */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
              <div className="flex justify-between items-center mb-1.5">
                <h3 className="text-[14px] font-bold text-gray-900">Publishing fee</h3>
                <span className="text-gray-400 text-xs">🧾</span>
              </div>
              <p className="text-[10px] text-gray-400">Invoice #BPC-2026-108</p>
              <p className="text-[20px] font-bold text-gray-900 mt-0.5">1,850.00 Birr</p>
              <p className="text-[10px] text-gray-500 mt-0.5">
                Clinical AI: Methods and Applications
              </p>
              <button className="text-[11px] font-bold text-[#7A1849] hover:underline mt-2">
                View invoice →
              </button>
            </div>

            {/* Help */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-3.5 flex items-start gap-2.5">
              <span className="text-gray-400 text-xs mt-0.5">❓</span>
              <div>
                <p className="text-[11px] font-bold text-gray-900">
                  A little guidance, when you need it.
                </p>
                <button className="text-[11px] font-bold text-[#7A1849] hover:underline mt-0.5">
                  Author help center →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </EbookAuthorLayout>
  );
}