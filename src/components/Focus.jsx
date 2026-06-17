import { useScrollReveal } from '../hooks/useScrollReveal';
import { Lightbulb, ShieldCheck, Users, Handshake, ArrowRight } from 'lucide-react';

const focusItems = [
  {
    icon: Lightbulb,
    title: 'Innovation',
  },
  {
    icon: ShieldCheck,
    title: 'Quality',
  },
  {
    icon: Users,
    title: 'Customer Satisfaction',
  },
  {
    icon: Handshake,
    title: 'Long-term Partnerships',
  },
];

export default function Focus() {
  const sectionRef = useScrollReveal();

  return (
    <section className="relative py-24 bg-[#0B1120] border-t border-slate-800" ref={sectionRef}>
      <div className="max-w-[1400px] mx-auto px-6">
        
        <div className="text-center mb-16 reveal">
          <h2 className="text-3xl md:text-4xl font-black text-white bg-slate-800 border border-slate-700 shadow-[0_10px_30px_rgba(0,0,0,0.5)] inline-block px-10 py-4 rounded-full">
            OUR FOCUS
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 reveal stagger-1">
          {focusItems.map((item, index) => {
            const Icon = item.icon;
            
            return (
              <div
                key={item.title}
                className={`flex flex-col items-center text-center p-8 bg-[#0F172A] border border-slate-800 rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.3)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(249,112,9,0.15)] hover:border-brand-primary/40 cursor-default group reveal-scale stagger-${index + 1}`}
              >
                <div className="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center mb-6 transition-all duration-300 group-hover:bg-brand-primary/10 group-hover:scale-110">
                  <Icon size={32} className="text-brand-primary group-hover:animate-pulse-soft" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 tracking-wide">{item.title}</h3>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
