import React from 'react';
import { Lightbulb, MessageCircle, Rocket } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

export const Recruit: React.FC = () => {
  const [ref, isVisible] = useIntersectionObserver();

  const requirements = [
    {
      icon: <Lightbulb size={32} />,
      title: "知的好奇心",
      text: "「なぜ？」を大切にし、自ら答えを探求できる人。社会課題に対してデザインとテクノロジーでアプローチする意欲を持つ人。"
    },
    {
      icon: <Rocket size={32} />,
      title: "主体的な行動",
      text: "失敗を恐れず、まずは手を動かしてプロトタイプを作れる人。受動的な学習ではなく、自らプロジェクトを推進できる人。"
    },
    {
      icon: <MessageCircle size={32} />,
      title: "対話と協調",
      text: "異なるバックグラウンドを持つ仲間と協力し、新しい価値を創れる人。コミュニケーションデザインの本質を理解しようとする姿勢。"
    }
  ];

  return (
    <section id="recruit" className="py-24 md:py-32 bg-slate-900 text-white relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-600 rounded-full filter blur-[120px] opacity-20 translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500 rounded-full filter blur-[80px] opacity-20 -translate-x-1/2 translate-y-1/2"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-20">
          
          <div className="lg:col-span-2">
            <h2 className="text-brand-400 font-bold tracking-widest uppercase mb-3 text-sm">Target Audience</h2>
            <h3 className="text-3xl md:text-4xl font-bold mb-8">求める人材</h3>
            <p className="text-slate-300 leading-8 mb-8">
              中路ゼミは、デザイン思考とエンジニアリングを融合させ、社会実装を目指すラボラトリーです。
              <br /><br />
              プログラミングスキルやデザイン経験は問いませんが、
              「誰かのために何かを作りたい」「人の心を動かしたい」という強い熱量を持った学生を待っています。
            </p>
            <a href="#" className="inline-block bg-brand-600 hover:bg-brand-500 text-white font-semibold py-3 px-8 rounded-full transition-all transform hover:scale-105 shadow-lg shadow-brand-900/50">
              ゼミ選考について
            </a>
          </div>

          <div 
            ref={ref}
            className="lg:col-span-3 grid gap-6"
          >
            {requirements.map((req, index) => (
              <div 
                key={index}
                className={`flex items-start gap-6 p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="shrink-0 p-3 rounded-xl bg-brand-500/20 text-brand-400">
                  {req.icon}
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2 text-white">{req.title}</h4>
                  <p className="text-slate-400">{req.text}</p>
                </div>
              </div>
            ))}
            
            <div className={`mt-6 p-6 rounded-2xl border border-dashed border-slate-700 text-center ${
               isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`} style={{ transitionDelay: '500ms' }}>
              <p className="text-slate-400 text-sm mb-2">歓迎スキル・興味分野（未経験可）</p>
              <div className="flex flex-wrap justify-center gap-3 text-xs font-mono text-brand-300">
                <span>UI/UX Design</span>
                <span>Web Development</span>
                <span>Interactive Art</span>
                <span>Psychology</span>
                <span>Marketing</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};