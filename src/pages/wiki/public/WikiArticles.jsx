// src/pages/wiki/public/WikiArticles.jsx
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import WikiHeader from '../../../components/wiki/WikiHeader';
import WikiFooter from '../../../components/wiki/WikiFooter';
import { 
  SearchOutlined, DownOutlined, CheckOutlined, ArrowRightOutlined,
  FileTextOutlined, FilterOutlined, BookOutlined
} from '@ant-design/icons';

const articles = [
  { id: 1, title: 'Sirna Gadaa', subject: 'Seenaa & Aadaa', excerpt: 'The Gadaa system is an indigenous democratic governance system of the Oromo people in Ethiopia and northern Kenya. It organizes leadership in eight-year cycles with a strong emphasis on community participation.', read: '5 min', date: '05 Oct 2026', author: 'Ava Morgan', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=300&h=200&fit=crop', verified: true },
  { id: 2, title: 'Afaan Oromoo', subject: 'Afaan & Og-barruu', excerpt: 'Afaan Oromoo belongs to the Cushitic branch of the Afroasiatic language family and is widely spoken across Ethiopia and northern Kenya.', read: '4 min', date: '03 Oct 2026', author: 'Dr. Leila Hassan', image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&h=200&fit=crop', verified: true },
  { id: 3, title: "J'ioograafii Oromoo", subject: "J'ioograafii", excerpt: 'Geographic study of Oromo territories: highlands, lowlands, rivers and landscapes across the Horn of Africa.', read: '6 min', date: '01 Oct 2026', author: 'Naomi Brooks', image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=300&h=200&fit=crop', verified: false },
  { id: 4, title: 'Waaqeffannaa', subject: 'Seenaa & Aadaa', excerpt: 'Traditional Oromo belief system centered around Waaqa, the Creator, and reverence for nature and ancestral customs.', read: '7 min', date: '28 Sep 2026', author: 'Miguel Alvarez', image: 'https://images.unsplash.com/photo-1500673922987-e212871fec22?w=300&h=200&fit=crop', verified: true },
  { id: 5, title: 'Irreecha', subject: 'Seenaa & Aadaa', excerpt: 'Annual thanksgiving celebration of the Oromo, held at the end of the rainy season at sacred sites and water bodies.', read: '3 min', date: '25 Sep 2026', author: 'Ava Morgan', image: 'https://images.unsplash.com/photo-1533674306372-3e6f0e8b6a02?w=300&h=200&fit=crop', verified: false },
  { id: 6, title: 'Oromia Region', subject: "J'ioograafii", excerpt: 'Largest regional state in Ethiopia, home to the Oromo people and rich cultural diversity across its highlands and lowlands.', read: '5 min', date: '22 Sep 2026', author: 'Arif Fadilah', image: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=300&h=200&fit=crop', verified: true },
  { id: 7, title: 'Qeerroo Movement', subject: 'Hawaasa', excerpt: 'Youth-led civil movement for equality, justice and democratic rights in Ethiopia, emerging in the 2010s.', read: '8 min', date: '18 Sep 2026', author: 'Naomi Brooks', image: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=300&h=200&fit=crop', verified: true },
  { id: 8, title: 'Oromo Music', subject: 'Afaan & Og-barruu', excerpt: 'Traditional and contemporary music of the Oromo people, from praise songs to modern pop and hip-hop.', read: '4 min', date: '15 Sep 2026', author: 'Miguel Alvarez', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&h=200&fit=crop', verified: false },
  { id: 9, title: 'Coffee (Buna)', subject: 'Uumama & Naannoo', excerpt: 'Ethiopia is the birthplace of coffee, and Buna is central to Oromo hospitality and cultural practices.', read: '3 min', date: '12 Sep 2026', author: 'Ava Morgan', image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=300&h=200&fit=crop', verified: true },
];

const subjects = [
  'All subjects',
  'Seenaa & Aadaa',
  'Afaan & Og-barruu',
  "J'ioograafii",
  'Saayinsii & Teknoolojii',
  'Uumama & Naannoo',
  'Hawaasa',
];

const sortOptions = [
  'Newest first',
  'Oldest first',
  'Most read',
  'Alphabetical',
];

export default function WikiArticles() {
  const [search, setSearch] = useState('');
  const [activeSubject, setActiveSubject] = useState('All subjects');
  const [sortBy, setSortBy] = useState('Newest first');

  const filtered = useMemo(() => {
    let result = articles;
    if (activeSubject !== 'All subjects') {
      result = result.filter(a => a.subject === activeSubject);
    }
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(a => 
        a.title.toLowerCase().includes(q) || 
        a.excerpt.toLowerCase().includes(q) ||
        a.author.toLowerCase().includes(q)
      );
    }
    return result;
  }, [search, activeSubject]);

  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans text-gray-900">
      <WikiHeader />

      <div className="max-w-[1300px] mx-auto px-6 py-10">
        
        {/* Page header */}
        <div className="mb-8">
          <p className="text-[10px] font-bold text-[#7A1849] uppercase tracking-widest mb-2">All articles</p>
          <h1 className="text-[36px] font-serif font-bold text-gray-900 mb-2">Browse articles</h1>
          <p className="text-[14px] text-gray-500 max-w-2xl leading-relaxed">
            {filtered.length} articles across all subjects, written and maintained by the ORA Wiki community.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* ================= LEFT SIDEBAR FILTER ================= */}
          <aside className="lg:col-span-3">
            <div className="sticky top-24 space-y-5">
              
              {/* Search filter */}
              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <FilterOutlined className="text-[#7A1849] text-[12px]" />
                  <h3 className="text-[13px] font-bold text-gray-900">Filter articles</h3>
                </div>
                <div className="relative">
                  <SearchOutlined className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-[12px]" />
                  <input
                    type="text"
                    placeholder="Search articles..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-8 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-md text-[12px] outline-none focus:border-[#7A1849] focus:bg-white transition-colors"
                  />
                </div>
              </div>

              {/* Subject filter */}
              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <BookOutlined className="text-[#7A1849] text-[12px]" />
                  <h3 className="text-[13px] font-bold text-gray-900">Subject</h3>
                </div>
                <ul className="space-y-1">
                  {subjects.map((s) => {
                    const count = s === 'All subjects' ? articles.length : articles.filter(a => a.subject === s).length;
                    const isActive = activeSubject === s;
                    return (
                      <li key={s}>
                        <button
                          onClick={() => setActiveSubject(s)}
                          className={`w-full flex justify-between items-center text-left px-2.5 py-1.5 rounded-md text-[12px] transition-colors ${
                            isActive 
                              ? 'bg-[#FCF7F9] text-[#7A1849] font-bold' 
                              : 'text-gray-600 hover:bg-gray-50'
                          }`}
                        >
                          <span className="flex items-center gap-1.5">
                            {isActive && <CheckOutlined className="text-[9px]" />}
                            {s}
                          </span>
                          <span className={`text-[10px] ${isActive ? 'text-[#7A1849]' : 'text-gray-400'}`}>{count}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Sort */}
              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <DownOutlined className="text-[#7A1849] text-[12px]" />
                  <h3 className="text-[13px] font-bold text-gray-900">Sort by</h3>
                </div>
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full border border-gray-200 bg-gray-50 rounded-md px-3 py-2 text-[12px] text-gray-700 outline-none focus:border-[#7A1849] appearance-none cursor-pointer"
                  >
                    {sortOptions.map(o => <option key={o}>{o}</option>)}
                  </select>
                  <DownOutlined className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-gray-400 pointer-events-none" />
                </div>
              </div>

              {/* Activity card */}
              <div className="bg-[#7A1849] rounded-xl p-5 text-white">
                <p className="text-[9px] font-bold text-white/60 uppercase tracking-widest mb-2">Community</p>
                <h3 className="text-[13px] font-serif font-bold leading-tight mb-2">
                  Want to contribute an article?
                </h3>
                <p className="text-[10.5px] text-white/75 mb-3 leading-relaxed">
                  Share your knowledge with the ORA Wiki community.
                </p>
                <Link 
                  to="/wiki/register" 
                  className="inline-flex items-center gap-1 bg-white text-[#7A1849] px-3 py-1.5 rounded-md text-[10.5px] font-bold hover:bg-gray-100 transition-colors"
                >
                  Start writing →
                </Link>
              </div>
            </div>
          </aside>

          {/* ================= RIGHT — VERTICAL ARTICLE LIST ================= */}
          <main className="lg:col-span-9 space-y-3">
            
            {/* Result bar */}
            <div className="flex justify-between items-center pb-3 border-b border-gray-200">
              <p className="text-[11.5px] text-gray-500">
                Showing <span className="font-bold text-gray-900">{filtered.length}</span> of {articles.length} articles
              </p>
              <div className="flex items-center gap-2">
                <span className="text-[10.5px] text-gray-400">Sort by:</span>
                <span className="text-[11px] font-bold text-[#7A1849]">{sortBy}</span>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
                <FileTextOutlined className="text-4xl text-gray-300 mb-3" />
                <p className="text-[14px] font-bold text-gray-900 mb-1">No articles found</p>
                <p className="text-[12px] text-gray-500 mb-4">Try a different search term or subject filter.</p>
                <button 
                  onClick={() => { setSearch(''); setActiveSubject('All subjects'); }}
                  className="text-[11.5px] font-bold text-[#7A1849] hover:underline"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {filtered.map((a) => (
                  <Link
                    key={a.id}
                    to="/wiki/article/sirna-gadaa"
                    className="group block bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md hover:border-[#7A1849]/30 transition-all"
                  >
                    <div className="flex flex-col sm:flex-row gap-4">
                      {/* Thumbnail */}
                      <div className="w-full sm:w-[130px] h-[100px] rounded-lg overflow-hidden shrink-0 bg-gray-100">
                        <img 
                          src={a.image} 
                          alt={a.title} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                        />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="text-[9.5px] font-bold text-[#7A1849] uppercase tracking-widest">{a.subject}</p>
                          {a.verified && (
                            <span className="text-[8.5px] font-bold text-[#059669] bg-[#ECFDF5] px-1.5 py-0.5 rounded border border-[#A7F3D0]">
                              ✓ Reviewed
                            </span>
                          )}
                        </div>
                        
                        <h3 className="text-[15px] font-serif font-bold text-gray-900 group-hover:text-[#7A1849] transition-colors leading-tight mb-1">
                          {a.title}
                        </h3>
                        
                        <p className="text-[11.5px] text-gray-600 leading-snug mb-2 line-clamp-2">
                          {a.excerpt}
                        </p>

                        <div className="flex flex-wrap items-center gap-3 text-[10px] text-gray-500">
                          <span className="flex items-center gap-1">
                            <span className="w-4 h-4 rounded-full bg-[#FCF7F9] text-[#7A1849] flex items-center justify-center text-[8px] font-bold">
                              {a.author.split(' ').map(n => n[0]).slice(0, 2).join('')}
                            </span>
                            <span className="font-bold text-gray-700">{a.author}</span>
                          </span>
                          <span className="text-gray-300">·</span>
                          <span>{a.date}</span>
                          <span className="text-gray-300">·</span>
                          <span>{a.read} read</span>
                        </div>
                      </div>

                      {/* Arrow */}
                      <div className="flex items-center shrink-0 self-center">
                        <ArrowRightOutlined className="text-[#7A1849] text-[14px] group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {/* Pagination */}
            {filtered.length > 0 && (
              <div className="flex justify-between items-center pt-4">
                <p className="text-[11px] text-gray-500">
                  Page <span className="font-bold text-gray-900">1</span> of {Math.ceil(filtered.length / 9)}
                </p>
                <div className="flex gap-1.5">
                  <button className="px-3 py-1.5 border border-gray-200 rounded-md text-[11px] font-bold text-gray-500 bg-white hover:bg-gray-50 disabled:opacity-50" disabled>Previous</button>
                  <button className="px-3 py-1.5 border border-[#7A1849] bg-[#FCF7F9] rounded-md text-[11px] font-bold text-[#7A1849]">1</button>
                  <button className="px-3 py-1.5 border border-gray-200 rounded-md text-[11px] font-bold text-gray-600 bg-white hover:bg-gray-50">Next</button>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      <WikiFooter />
    </div>
  );
}