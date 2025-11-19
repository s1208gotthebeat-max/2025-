import React from 'react';
import { ArrowDown } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

export const Hero: React.FC = () => {
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-brand-50 to-white -z-20"></div>
      <div className="absolute top-1/4 right-[-10%] w-[600px] h-[600px] bg-brand-200 rounded-full mix-blend-multiply filter blur-[100px] opacity-50 animate-pulse -z-10"></div>
      <div className="absolute bottom-1/4 left-[-10%] w-[500px] h-[500px] bg-cyan-200 rounded-full mix-blend-multiply filter blur-[80px] opacity-50 -z-10"></div>

      <div 
        ref={ref}
        className={`container mx-auto px-6 text-center z-10 transition-all duration-1000 transform ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-brand-200 text-brand-600 text-xs font-bold tracking-widest uppercase mb-6 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-brand-500 animate-ping"></span>
          Bunkyo Gakuin University
        </div>
        
        <h2 className="text-xl md:text-2xl text-brand-600 font-bold mb-4 tracking-wider">
          文京学院大学 経営学部 コミュニケーションデザインゼミ
        </h2>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-8">
          若年層の<span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-cyan-400">健康意識</span>を<br />
          創るデザイン
        </h1>
        
        <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
          感情と行動を想定して情報設計した<br className="md:hidden" />デジタルコンテンツで課題解決。<br />
          ユーザーを動かすデザインの研究/制作を行っています。
        </p>

        <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-500 mb-12">
           <span className="bg-white/80 px-3 py-1 rounded-md border border-brand-100">美濃咲季</span>
           <span className="bg-white/80 px-3 py-1 rounded-md border border-brand-100">後藤周</span>
           <span className="bg-white/80 px-3 py-1 rounded-md border border-brand-100">大塚さくら</span>
           <span className="bg-white/80 px-3 py-1 rounded-md border border-brand-100">田中洋幸</span>
           <span className="bg-white/80 px-3 py-1 rounded-md border border-brand-100">藤井妃菜</span>
           <span className="bg-white/80 px-3 py-1 rounded-md border border-brand-100">石川桜</span>
        </div>

        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <a href="#about" className="px-8 py-4 bg-slate-900 text-white rounded-full font-semibold hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
            ゼミについて知る
          </a>
          <a href="#works" className="px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-full font-semibold hover:bg-slate-50 transition-all shadow-sm hover:shadow-md hover:-translate-y-1">
            作品を見る
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-brand-400">
        <ArrowDown size={32} />
      </div>
    </section>
  );
};