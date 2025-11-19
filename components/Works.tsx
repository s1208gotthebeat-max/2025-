import React from 'react';
import { ExternalLink, Sparkles, Utensils, HeartPulse } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

interface Project {
  id: number;
  title: string;
  category: string;
  subtitle: string;
  icon: React.ReactNode;
  desc: string;
  details: string[];
}

const PROJECTS: Project[] = [
  {
    id: 1,
    title: "食生活のデザイン",
    subtitle: "食の恐ろしさを可視化",
    category: "AR / Game",
    icon: <Utensils className="text-brand-500" />,
    desc: "「カロリーや栄養バランスの知識はあるが、実践できていない」という課題に対し、ARとゲームを用いたアプローチを行いました。",
    details: [
      "AR体験：体に悪い成分と自分を同じ世界に表示し、危機感を演出",
      "カロリー福笑い：一食に必要なカロリーをパズル感覚で楽しく学ぶ",
      "正しい食習慣の定着を目指すインタラクション"
    ]
  },
  {
    id: 2,
    title: "美容のデザイン",
    subtitle: "成分のキャラクター化・診断",
    category: "UI / Character",
    icon: <Sparkles className="text-brand-500" />,
    desc: "情報の真偽判断が難しい美容成分について、収集のハードルを下げ、正しい知識を得やすくするためのデザイン。",
    details: [
      "成分表示：難解な成分名を親しみやすいキャラクターに変換",
      "SNS風UI：普段使い慣れたインターフェースで情報収集のハードルを下げる",
      "肌診断クイズ：自分の肌タイプと必要な成分をマッチング"
    ]
  },
  {
    id: 3,
    title: "心のデザイン",
    subtitle: "摂食障害理解と認知の歪み",
    category: "Installation Art",
    icon: <HeartPulse className="text-brand-500" />,
    desc: "自己肯定感の低さや摂食障害における「認知の歪み」を、視覚的なトリックを用いて表現しました。",
    details: [
      "レンチキュラー展示：見る角度によって「他人の視線」と「理想の自分」が切り替わる",
      "客観と主観の乖離を物理的に体験させるアート作品",
      "心の健康を守る環境づくりへの啓蒙"
    ]
  }
];

export const Works: React.FC = () => {
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <section id="works" className="py-24 md:py-32 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-brand-500 font-bold tracking-widest uppercase mb-3 text-sm">Student Works</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900">ゼミ生作品紹介</h3>
          <p className="mt-4 text-slate-600">若年層の健康意識を創るための3つのアプローチ</p>
        </div>

        <div 
          ref={ref}
          className="grid md:grid-cols-3 gap-8"
        >
          {PROJECTS.map((project, index) => (
            <div 
              key={project.id} 
              className={`group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-brand-100 transition-all duration-500 transform ${
                 isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="h-3 bg-brand-500 w-full"></div>
              <div className="p-8 h-full flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-brand-50 rounded-xl mb-4 inline-block">
                    {project.icon}
                  </div>
                  <span className="text-xs font-bold text-slate-400 border border-slate-200 px-2 py-1 rounded">
                    {project.category}
                  </span>
                </div>

                <h4 className="text-xl font-bold text-slate-900 mb-1 group-hover:text-brand-600 transition-colors">
                  {project.title}
                </h4>
                <p className="text-sm text-brand-600 font-bold mb-4">{project.subtitle}</p>
                
                <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow">
                  {project.desc}
                </p>

                <ul className="space-y-2 mt-auto pt-6 border-t border-slate-100">
                  {project.details.map((detail, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-500">
                      <span className="mt-1 w-1.5 h-1.5 bg-brand-300 rounded-full shrink-0"></span>
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-slate-500 text-sm mb-4">これらの作品は学園祭にて「中路総合病院」というテーマで展示されました。</p>
          <button className="text-brand-600 font-bold hover:text-brand-800 transition-colors flex items-center justify-center mx-auto gap-2 border-b-2 border-brand-200 hover:border-brand-600 pb-0.5">
            展示の様子を見る <ExternalLink size={16} />
          </button>
        </div>
      </div>
    </section>
  );
};