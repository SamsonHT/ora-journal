// src/pages/wiki/public/WikiArticleDetail.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import WikiHeader from '../../../components/wiki/WikiHeader';
import WikiFooter from '../../../components/wiki/WikiFooter';
import { 
  PrinterOutlined, LinkOutlined, LockOutlined,
  DownOutlined, EditOutlined
} from '@ant-design/icons';

export default function WikiArticleDetail() {
  const contents = [
    { label: 'Overview', active: true },
    { label: 'Organization and leadership' },
    { label: 'The eight-year cycle' },
    { label: 'Social and cultural roles' },
    { label: 'Cultural heritage' },
    { label: 'See also', top: true },
    { label: 'References' },
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <WikiHeader />

      {/* Breadcrumb */}
      <div className="max-w-[1300px] mx-auto px-6 py-3 text-[11px] text-gray-500">
        Main page / <Link to="/wiki/subjects" className="hover:text-[#7A1849]">Seenaa & Aadaa</Link> / <span className="text-gray-700 font-semibold">Sirna Gadaa</span>
      </div>

      <div className="max-w-[1300px] mx-auto px-6 pb-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT RAIL — Contents + Appearance */}
        <aside className="lg:col-span-2 space-y-4">
          <div className="border border-gray-200 rounded-md bg-white overflow-hidden">
            <div className="px-3 py-2 border-b border-gray-100">
              <p className="text-[11px] font-bold text-gray-900">Contents</p>
            </div>
            <ul className="py-1.5">
              {contents.map((c, i) => (
                <li key={i} className={`text-[11px] ${c.top ? 'mt-2 pt-2 border-t border-gray-100' : ''}`}>
                  <a href="#" className={`block px-3 py-1 hover:text-[#7A1849] ${c.active ? 'text-[#7A1849] font-bold border-l-2 border-[#7A1849] bg-[#FCF7F9]' : 'text-gray-600'}`}>
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-gray-200 rounded-md bg-white px-3 py-3">
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Appearance</p>
            <div className="space-y-2">
              <div>
                <p className="text-[10px] text-gray-500 mb-1">Text</p>
                <div className="flex gap-1 text-[10px]">
                  <span className="border border-gray-200 px-2 py-0.5 rounded">Small</span>
                  <span className="bg-gray-100 border border-gray-200 px-2 py-0.5 rounded font-bold">Standard</span>
                  <span className="border border-gray-200 px-2 py-0.5 rounded">Large</span>
                </div>
              </div>
              <div>
                <p className="text-[10px] text-gray-500 mb-1">Width</p>
                <div className="flex gap-1 text-[10px]">
                  <span className="bg-gray-100 border border-gray-200 px-2 py-0.5 rounded font-bold">Standard</span>
                  <span className="border border-gray-200 px-2 py-0.5 rounded">Wide</span>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* MAIN ARTICLE */}
        <main className="lg:col-span-7 space-y-5">
          <div>
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">History & Culture</p>
            <div className="flex justify-between items-start mb-2">
              <h1 className="text-[32px] font-serif font-bold text-gray-900 leading-tight">Sirna Gadaa</h1>
            </div>
            <p className="text-[12.5px] text-gray-500 mb-3">The Gadaa system · From ORA Wiki, the free encyclopedia</p>

            <div className="flex gap-3 text-[11px] font-bold mb-4">
              <span className="text-[#7A1849] border-b-2 border-[#7A1849] pb-1">Article</span>
              <span className="text-gray-500 cursor-pointer hover:text-gray-800">Discussion</span>
            </div>

            <div className="space-y-4 text-[13.5px] text-gray-800 leading-relaxed">
              <p>
                Sirna Gadaa is an indigenous system of governance and social organization of the Oromo. Leadership and responsibility are organized through successive classes, with a governing class holding office for an eight-year period. The system also encompasses rules and practices relating to conflict resolution, cultural expression and social life. <sup className="text-[#7A1849]">[1]</sup>
              </p>

              {/* Quote box */}
              <div className="bg-[#FAF7F9] border-l-4 border-[#7A1849] p-4 rounded-sm">
                <p className="text-[9px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Afaan Oromoo · Gadaa</p>
                <p className="text-[12.5px] text-gray-700 italic leading-snug mb-1.5">
                  Sirni Gadaa sirna bulchiinsaa aadaa Oromoo ti. Inni itti gaafatamummaa, hirimaannaa hawaasaa fi dabarsa aangoo irratti hundaa'a.
                </p>
                <p className="text-[10.5px] text-gray-500">— From the Oromo language entry</p>
              </div>

              <p>
                Accounts of Gadaa describe it as a living tradition rather than a single, unchanging model. Terminology and practice should be understood in their local and historical contexts. This overview draws on UNESCO's description and Asmarom Legesse's study of Oromo social organization. <sup className="text-[#7A1849]">[1][2]</sup>
              </p>

              <section>
                <h2 className="text-[20px] font-serif font-bold text-gray-900 mb-2 mt-5">Organization and leadership</h2>
                <p>
                  Gadaa organizes people into classes associated with responsibilities and stages of life. The governing class works within a system of assemblies and customary rules. UNESCO describes elected officials, including a leader known as the Abbaa Gadaa, and identifies public participation and the transfer of responsibility as important features of the system. <sup className="text-[#7A1849]">[1]</sup>
                </p>
              </section>

              <section>
                <h2 className="text-[20px] font-serif font-bold text-gray-900 mb-2 mt-5">The eight-year cycle</h2>
                <p>
                  An eight-year term is a central feature of Gadaa leadership. At the end of a term, authority passes to the succeeding class. The cycle connects public office with a longer sequence of learning, service and social responsibility. Legesse works examine the relationship between these generational arrangements and political organization. <sup className="text-[#7A1849]">[1][2]</sup>
                </p>
              </section>

              <section>
                <h2 className="text-[20px] font-serif font-bold text-gray-900 mb-2 mt-5">Social and cultural roles</h2>
                <p>
                  Gadaa is not limited to the selection of leaders. UNESCO's account also describes its role in regulating social, political, economic and religious activities, resolving disputes and safeguarding community cohesion. Oral instruction and participation in community life are important means through which knowledge of the system is transmitted. <sup className="text-[#7A1849]">[1]</sup>
                </p>
              </section>

              <section>
                <h2 className="text-[20px] font-serif font-bold text-gray-900 mb-2 mt-5">Cultural heritage</h2>
                <p>
                  In 2016, UNESCO inscribed "Gada system, an indigenous democratic socio-political system of the Oromo" on the Representative List of the Intangible Cultural Heritage of Humanity. The inscription recognizes the system as cultural heritage. It should not be read as a claim that all Oromo communities practice it in identical ways. <sup className="text-[#7A1849]">[1]</sup>
                </p>
              </section>

              <section>
                <h2 className="text-[20px] font-serif font-bold text-gray-900 mb-2 mt-5">See also</h2>
                <div className="flex flex-wrap gap-3 text-[12.5px]">
                  {['Oromo', 'Afaan Oromoo', 'Oromo cultural heritage', 'Intangible cultural heritage'].map(t => (
                    <a key={t} href="#" className="text-[#7A1849] hover:underline">{t}</a>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="text-[20px] font-serif font-bold text-gray-900 mb-2 mt-5">References</h2>
                <ol className="space-y-2 text-[11.5px] text-gray-600 list-decimal pl-5">
                  <li>UNESCO. "Gada system, an indigenous democratic socio-political system of the Oromo." Representative List of the Intangible Cultural Heritage of Humanity, 2016. Nomination no. 01164.</li>
                  <li>Legesse, Asmarom. <em>Gada: Three Approaches to the Study of African Society</em>. New York: Free Press, 1973.</li>
                </ol>
                <p className="text-[10.5px] text-gray-500 mt-3">Source markers refer to the works listed above. Consult the original sources for the full historical and cultural context.</p>
              </section>

              <div className="pt-4 mt-4 border-t border-gray-200">
                <p className="text-[11px] text-gray-500 mb-2">Categories:</p>
                <div className="flex flex-wrap gap-2">
                  {['Oromo culture', 'Governance', 'Intangible cultural heritage'].map(c => (
                    <a key={c} href="#" className="text-[11px] text-[#7A1849] border border-[#7A1849]/20 bg-[#FCF7F9] px-2 py-0.5 rounded hover:underline">{c}</a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* RIGHT RAIL — Infobox */}
        <aside className="lg:col-span-3 space-y-4">
          <div className="border border-gray-200 rounded-md bg-white overflow-hidden">
            <div className="bg-gray-50 px-4 py-2 border-b border-gray-200">
              <p className="text-[12px] font-bold text-gray-900 text-center">Gadaa system</p>
            </div>
            <div className="p-3">
              <img src="https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400&h=250&fit=crop" alt="Gadaa tree" className="w-full h-[130px] object-cover rounded-sm mb-3" />
              <p className="text-[10px] text-gray-500 leading-relaxed mb-3 text-center">Symbolic tree image from the ORA Wiki Featured Article; not a determined scholarly image.</p>
              
              <div className="space-y-2.5 text-[11px]">
                <div>
                  <p className="font-bold text-gray-500 uppercase text-[9px] tracking-wider mb-0.5">Names</p>
                  <p className="text-gray-800">Gadaa · Gada</p>
                </div>
                <div>
                  <p className="font-bold text-gray-500 uppercase text-[9px] tracking-wider mb-0.5">Category</p>
                  <p className="text-gray-800">Oromo</p>
                </div>
                <div>
                  <p className="font-bold text-gray-500 uppercase text-[9px] tracking-wider mb-0.5">Focus</p>
                  <p className="text-gray-800">Governance and cultural life</p>
                </div>
                <div>
                  <p className="font-bold text-gray-500 uppercase text-[9px] tracking-wider mb-0.5">Leadership cycle</p>
                  <p className="text-gray-800">Eight years <sup className="text-[#7A1849]">[1]</sup></p>
                </div>
                <div>
                  <p className="font-bold text-gray-500 uppercase text-[9px] tracking-wider mb-0.5">UNESCO inscription</p>
                  <p className="text-gray-800">2016 · Representative List <sup className="text-[#7A1849]">[1]</sup></p>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-3 mt-3">
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">Reading tools</p>
                <div className="space-y-1.5">
                  <button className="w-full text-[11px] font-bold text-gray-700 border border-gray-200 rounded-md px-3 py-1.5 flex items-center gap-2 hover:bg-gray-50">
                    <PrinterOutlined className="text-[#7A1849]" /> Print article
                  </button>
                  <button className="w-full text-[11px] font-bold text-gray-700 border border-gray-200 rounded-md px-3 py-1.5 flex items-center gap-2 hover:bg-gray-50">
                    <LinkOutlined className="text-[#7A1849]" /> Cite this article
                  </button>
                  <button className="w-full text-[11px] font-bold text-gray-700 border border-gray-200 rounded-md px-3 py-1.5 flex items-center gap-2 hover:bg-gray-50">
                    <LockOutlined className="text-[#7A1849]" /> Permanent link
                  </button>
                </div>
                <p className="text-[9.5px] text-gray-500 mt-2 leading-snug">Free to read. An account is only needed to participate in the community.</p>
              </div>
            </div>
          </div>
        </aside>
      </div>

      <WikiFooter />
    </div>
  );
}