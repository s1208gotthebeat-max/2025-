import React from 'react';
import { CheckCircle, Flag, MapPin, Search } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const PROCESS = [
  {
    step: 'Step 01',
    title: '調査・課題設定',
    icon: <Search size={20} />,
    desc: '若年層の健康意識に関する現状調査を実施。食事・運動・休養・メンタルヘルスの観点から、大学生特有のギャップを発見。'
  },
  {
    step: 'Step 02',
    title: '企画・制作',
    icon: <MapPin size={20} />,
    desc: '3つのチーム（食生活・美容・心）に分かれ、課題解決のためのプロトタイプを制作。AR、アプリ、インスタレーションなど多様な形態を採用。'
  },
  {
    step: 'Step 03',
    title: '企画展示',
    icon: <Flag size={20} />,
    desc: '学園祭にて「中路総合病院」として展示を開催。健康意識を変える病院というコンセプトで、インタラクティブな体験を提供。'
  },
  {
    step: 'Step 04',
    title: '検証・今後',
    icon: <CheckCircle size={20} />,
    desc: 'アンケートによる効果検証を実施。デザインを活用したユーザーの意識変容を確認し、さらなる認知向上のためのデザインについて研究を継続。'
  }
];

export const History: React.FC = () => {
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <section id="history" className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-brand-500 font-bold tracking-widest uppercase mb-3 text-sm">Achievements</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900">活動実績・プロセス</h3>
        </div>

        <div ref={ref} className="relative">
          {/* Vertical Line */}
          <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-px bg-slate-200 -translate-x-1/2"></div>

          <div className="space-y-12">
            {PROCESS.map((item, index) => (
              <div 
                key={index} 
                className={`relative flex flex-col md:flex-row gap-8 md:gap-0 items-start md:items-center group transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {/* Step (Left on desktop) */}
                <div className="md:w-1/2 md:pr-12 md:text-right pl-16 md:pl-0">
                  <span className="font-mono text-brand-500 font-bold text-lg tracking-wider">{item.step}</span>
                </div>

                {/* Dot */}
                <div className="absolute left-[28px] md:left-1/2 w-10 h-10 rounded-full bg-white border-4 border-brand-100 text-brand-500 flex items-center justify-center -translate-x-1/2 z-10 group-hover:scale-110 group-hover:border-brand-500 transition-all shadow-sm">
                  {item.icon}
                </div>

                {/* Content (Right on desktop) */}
                <div className="md:w-1/2 md:pl-12 pl-16 w-full">
                  <div className="bg-slate-50 p-6 rounded-2xl hover:bg-brand-50 transition-colors border border-transparent hover:border-brand-100 shadow-sm">
                    <h4 className="font-bold text-lg text-slate-900 mb-2">{item.title}</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};