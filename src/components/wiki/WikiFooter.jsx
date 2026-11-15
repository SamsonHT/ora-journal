// src/components/wiki/WikiFooter.jsx
import React from 'react';
import { 
  TwitterOutlined, FacebookOutlined, LinkedinOutlined, 
  YoutubeOutlined, GlobalOutlined 
} from '@ant-design/icons';

export default function WikiFooter() {
  return (
    <footer className="bg-[#2A0A16] text-white">
      <div className="max-w-[1400px] mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <img src="/oralogo.png" alt="ORA Wiki" className="h-6 w-auto brightness-0 invert" onError={(e) => e.target.style.display = 'none'} />
              <span className="font-bold text-[13px]">ORA Wiki</span>
            </div>
            <p className="text-[10px] text-white/60 leading-relaxed mb-4">
              An open encyclopedia in Afaan Oromoo, written and maintained by a global community of volunteers.
            </p>
            <div className="flex gap-2.5">
              {[TwitterOutlined, FacebookOutlined, LinkedinOutlined, YoutubeOutlined, GlobalOutlined].map((Icon, i) => (
                <a key={i} href="#" className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                  <Icon className="text-[10px]" />
                </a>
              ))}
            </div>
          </div>

          {/* Contribute */}
          <div>
            <p className="text-[9.5px] font-bold uppercase tracking-widest text-white/40 mb-3">Contribute</p>
            <ul className="space-y-2 text-[11px]">
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Create an article</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Edit help</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Style guidelines</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Citing sources</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Community guidelines</a></li>
            </ul>
          </div>

          {/* Browse */}
          <div>
            <p className="text-[9.5px] font-bold uppercase tracking-widest text-white/40 mb-3">Browse</p>
            <ul className="space-y-2 text-[11px]">
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Browse articles</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">All subjects</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Featured articles</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Recent changes</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Help centre</a></li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <p className="text-[9.5px] font-bold uppercase tracking-widest text-white/40 mb-3">Community</p>
            <ul className="space-y-2 text-[11px]">
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Community portal</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Editorial policy</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Recent changes</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Privacy</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Contact us</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[9.5px] font-bold uppercase tracking-widest text-white/40 mb-3">Contact</p>
            <ul className="space-y-2 text-[11px]">
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Community support</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Support centre</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Media enquiries</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Contact us</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-5 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-3 text-[10px] text-white/40">
          <p>© 2026 ORA Wiki. Open knowledge for Afaan Oromoo.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
            <a href="#" className="hover:text-white transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}