
import React from 'react';
import { Zap, Settings, BookOpen, ShieldCheck } from 'lucide-react';

const ServiceCard: React.FC<{
  title: string;
  desc: string;
  icon: React.ReactNode;
  color: string;
}> = ({ title, desc, icon, color }) => (
  <div className="group relative p-8 rounded-2xl bg-slate-900/40 border border-white/5 backdrop-blur-sm transition-all duration-500 hover:bg-slate-800/60 hover:-translate-y-2 hover:border-cyan-500/30">
    <div className={`mb-6 inline-flex p-4 rounded-xl ${color} bg-opacity-10 text-${color.split('-')[1]}-400 group-hover:scale-110 transition-transform duration-500`}>
      {icon}
    </div>
    <h3 className="text-xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors">{title}</h3>
    <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
    
    {/* Card Glow Effect */}
    <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl blur opacity-0 group-hover:opacity-10 transition duration-500"></div>
  </div>
);

const Services: React.FC = () => {
  const items = [
    {
      title: "생성형 AI 실무 워크숍",
      desc: "프롬프트 엔지니어링 및 기업별 최적화된 AI 툴 활용 능력을 극대화하는 핸즈온 방식의 심화 교육을 제공합니다.",
      icon: <Zap size={28} />,
      color: "bg-cyan-500"
    },
    {
      title: "AI 기반 업무 자동화 컨설팅",
      desc: "노코드(No-code) 툴과 최신 AI API를 결합하여 반복적인 업무를 자동화하는 스마트 워크플레이스 아키텍처를 설계합니다.",
      icon: <Settings size={28} />,
      color: "bg-blue-500"
    },
    {
      title: "AI 리터러시 강연",
      desc: "비전공자 및 전 사원 대상으로 인공지능 기술의 흐름을 통찰하고 실무 적용 가능성을 발견하는 마인드셋 강의를 진행합니다.",
      icon: <BookOpen size={28} />,
      color: "bg-purple-500"
    },
    {
      title: "기업 맞춤형 AI 가이드라인",
      desc: "보안과 효율을 모두 잡는 사내 AI 도입 전략 및 윤리 가이드라인을 수립하여 안정적인 디지털 전환을 지원합니다.",
      icon: <ShieldCheck size={28} />,
      color: "bg-emerald-500"
    }
  ];

  return (
    <section id="services" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-sm font-bold tracking-widest text-cyan-500 uppercase">Solutions</h2>
          <p className="text-4xl md:text-5xl font-black text-white">Representative Services</p>
          <div className="w-20 h-1 bg-cyan-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, idx) => (
            <ServiceCard key={idx} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
