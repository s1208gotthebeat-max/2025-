import React from 'react';
import { Github, Instagram, Twitter } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold text-white mb-2">中路ゼミ</h2>
            <p className="text-sm">文京学院大学 経営学部<br />コミュニケーションデザインゼミ</p>
          </div>

          <div className="flex gap-6">
            <a href="#" className="hover:text-brand-400 transition-colors bg-white/5 p-3 rounded-full hover:bg-white/10">
              <Twitter size={20} />
            </a>
            <a href="#" className="hover:text-brand-400 transition-colors bg-white/5 p-3 rounded-full hover:bg-white/10">
              <Instagram size={20} />
            </a>
            <a href="#" className="hover:text-brand-400 transition-colors bg-white/5 p-3 rounded-full hover:bg-white/10">
              <Github size={20} />
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 text-center text-xs text-slate-600">
          <p>&copy; {new Date().getFullYear()} Nakamichi Seminar. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};