
import React from 'react';

const StrengthItem: React.FC<{
  title: string;
  desc: string;
  num: string;
}> = ({ title, desc, num }) => (
  <div className="relative overflow-hidden group p-8 rounded-3xl bg-slate-900 border border-white/5 transition-all duration-500 hover:border-cyan-500/50">
    <div className="absolute top-4 right-8 text-7xl font-black text-white/5 group-hover:text-cyan-500/10 transition-colors">
      {num}
    </div>
    <div className="relative z-10">
      <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors">{title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
    </div>
    <div className="absolute bottom-0 left-0 w-0 h-1 bg-cyan-500 group-hover:w-full transition-all duration-500"></div>
  </div>
);

const Strengths: React.FC = () => {
  const strengths = [
    {
      num: "01",
      title: "기술의 일상화",
      desc: "복잡한 AI 알고리즘과 수식을 누구나 현장에서 즉시 활용할 수 있는 실무 언어와 사례로 변환하여 전달합니다."
    },
    {
      num: "02",
      title: "실전형 커리큘럼",
      desc: "강의가 끝남과 동시에 손에 잡히는 결과물을 만들어내는 핸즈온 중심의 고몰입 커리큘럼을 설계합니다."
    },
    {
      num: "03",
      title: "트렌드 분석력",
      desc: "매주 쏟아지는 새로운 AI 도구 중 기업의 환경에 가장 적합하고 생산성 높은 핵심 도구만을 선별하여 제안합니다."
    },
    {
      num: "04",
      title: "솔루션 중심 접근",
      desc: "단순 교육을 넘어 클라이언트가 직면한 고유한 업무 병목 현상을 파악하고 맞춤형 AI 해결책을 즉각 제시합니다."
    }
  ];

  return (
    <section id="strengths" className="py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold tracking-widest text-cyan-500 uppercase mb-4">Core Strengths</h2>
            <p className="text-4xl md:text-5xl font-black text-white leading-tight">
              왜 유승연의 AI 교육은<br/>특별한가요?
            </p>
          </div>
          <p className="text-slate-400 md:max-w-xs text-sm leading-relaxed pb-2">
            AI 교육의 본질은 기술 습득이 아닌 '혁신적인 변화'입니다. 
            그 변화를 현실로 만드는 4가지 차별점을 소개합니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {strengths.map((s, idx) => (
            <StrengthItem key={idx} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Strengths;
