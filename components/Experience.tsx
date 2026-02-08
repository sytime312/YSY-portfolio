
import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const Experience: React.FC = () => {
  const experiences = [
    {
      role: "생성형 AI 실무 교육 전문가",
      details: "대기업, 공공기관, 교육기관 대상 제미나이(Gemini), 챗GPT 등 생성형 AI 활용 실무 중심 교육 100회 이상 수행"
    },
    {
      role: "AI 도입 전략 수석 컨설턴트",
      details: "조직 내 수작업 프로세스를 AI 워크플로우로 재설계하여 업무 효율 평균 40% 이상 향상 성과 도출"
    },
    {
      role: "AI 커뮤니티 및 콘텐츠 디렉터",
      details: "글로벌 최신 AI 트렌드 정기 분석 및 실무 적용 사례집 발간을 통해 국내 AI 대중화 및 전문 지식 전파"
    }
  ];

  return (
    <section id="experience" className="py-24 px-6 bg-slate-950/50">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-sm font-bold tracking-widest text-cyan-500 uppercase mb-4">Track Record</h2>
          <p className="text-4xl md:text-5xl font-black text-white mb-8 leading-tight">
            AI 생태계를 이끄는<br/>검증된 커리어
          </p>
          <p className="text-slate-400 mb-8 leading-relaxed">
            단순한 이론 전달을 넘어 실전에서 바로 작동하는 AI 솔루션을 제안합니다. 
            수많은 프로젝트를 통해 증명된 압도적인 결과물을 만나보세요.
          </p>
          <div className="space-y-6">
            {experiences.map((exp, idx) => (
              <div key={idx} className="flex space-x-4 group">
                <div className="flex-shrink-0 mt-1">
                  <CheckCircle2 className="text-cyan-500 group-hover:scale-125 transition-transform" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">{exp.role}</h4>
                  <p className="text-slate-400 text-sm">{exp.details}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative group">
          <div className="relative z-10 rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-cyan-500/10 transition-transform duration-700 group-hover:scale-[1.02]">
            <img 
              src="https://picsum.photos/seed/ai-lab/800/1000" 
              alt="Work environment" 
              className="w-full h-[600px] object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
            <div className="absolute bottom-10 left-10 right-10 p-6 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10">
              <p className="text-white font-bold text-xl mb-1">AI Transformation Insight</p>
              <p className="text-slate-300 text-sm italic">"기술은 도구일 뿐입니다. 중요한 것은 그 도구로 어떤 가치를 창출하느냐입니다."</p>
            </div>
          </div>
          {/* Decorative Elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
