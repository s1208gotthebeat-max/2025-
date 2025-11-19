import React from 'react';
import { Brain, Heart, Laptop } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

export const About: React.FC = () => {
  const [ref, isVisible] = useIntersectionObserver();

  const features = [
    {
      icon: <Heart className="w-8 h-8 text-brand-500" />,
      title: "感情と行動のデザイン",
      desc: "ユーザーの感情を理解し、行動変容を促すための情報設計を行います。"
    },
    {
      icon: <Laptop className="w-8 h-8 text-brand-500" />,
      title: "デジタルコンテンツ実装",
      desc: "AR、インタラクティブアート、Webアプリなど、デジタル技術を用いて課題解決を実装します。"
    },
    {
      icon: <Brain className="w-8 h-8 text-brand-500" />,
      title: "ヘルスリテラシーの向上",
      desc: "「知識はあるが行動が伴わない」という若年層の課題に対し、体験を通じた気づきを提供します。"
    }
  ];

  return (
    <section id="about" className="py-24 md:py-32 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          <div 
            ref={ref}
            className={`transition-all duration-1000 transform ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <h2 className="text-brand-500 font-bold tracking-widest uppercase mb-3 text-sm">About Seminar</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">
              ギャップを埋める、<br />
              <span className="text-brand-600">体験のデザイン</span>。
            </h3>
            <p className="text-slate-600 leading-8 mb-6">
              大学生は健康意識が高い一方で、実際の健康状態にはギャップがあることが分かっています。
              中路ゼミ（コミュニケーションデザインゼミ）では、この課題に着目しました。
            </p>
            <p className="text-slate-600 leading-8 mb-6">
              ただ情報を伝えるだけでは、人は動きません。
              制作展示を通じて、来場者がインタラクティブな体験をし、
              正しい認識を高めるきっかけを創ること。
              そして、最適な知識・情報を身につけ、実際の行動に紐づけられることを目指しています。
            </p>
            <div className="bg-brand-50 p-4 rounded-lg border-l-4 border-brand-500 text-brand-800 text-sm">
              <strong>研究テーマ：</strong> 若年層の健康意識を創るデザイン
            </div>
          </div>

          <div className="grid gap-6">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="p-6 rounded-2xl bg-brand-50 border border-brand-100 flex gap-4 hover:shadow-lg hover:shadow-brand-100 transition-shadow"
              >
                <div className="shrink-0 bg-white p-3 rounded-xl shadow-sm h-fit">
                  {feature.icon}
                </div>
                <div>
                  <h4 className="font-bold text-lg text-slate-800 mb-2">{feature.title}</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};