
import React from 'react';
import { Mail, Instagram, Linkedin, MessageSquare } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="relative pt-24 pb-12 px-6 border-t border-white/5 bg-[#010309]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          <div>
            <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tighter">
              Let's AI Transform<br/>Together.
            </h2>
            <p className="text-slate-400 text-lg mb-12 max-w-md">
              인공지능을 통한 비즈니스 혁신과 업무 효율화, 
              지금 바로 전문가와 상의하고 최적의 경로를 찾으세요.
            </p>
            <div className="flex space-x-6">
              {[
                { icon: <Mail size={24} />, href: "mailto:contact@example.com" },
                { icon: <Instagram size={24} />, href: "#" },
                { icon: <Linkedin size={24} />, href: "#" },
                { icon: <MessageSquare size={24} />, href: "#" }
              ].map((social, idx) => (
                <a 
                  key={idx} 
                  href={social.href} 
                  className="p-3 bg-white/5 rounded-full text-slate-400 hover:text-cyan-400 hover:bg-white/10 transition-all"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="bg-slate-900/50 p-8 rounded-3xl border border-white/5">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">성함 / 기업명</label>
                  <input type="text" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500/50" placeholder="홍길동" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">이메일 주소</label>
                  <input type="email" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500/50" placeholder="email@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400">문의 내용</label>
                <textarea className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-cyan-500/50 h-32" placeholder="교육 또는 컨설팅 문의 내용을 적어주세요."></textarea>
              </div>
              <button className="w-full py-4 bg-cyan-500 hover:bg-cyan-400 text-black font-black rounded-xl transition-all hover:shadow-lg hover:shadow-cyan-500/20">
                문의 보내기
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 text-slate-500 text-sm">
          <p>© 2024 YOO SEUNG YEON. All rights reserved.</p>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
