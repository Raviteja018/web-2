import { useCountUp } from '../hooks/useCountUp';
import { useScrollReveal } from '../hooks/useScrollReveal';

function StatItem({ end, suffix, label }) {
  const { count, ref } = useCountUp(end, 2000);
  return (
    <div ref={ref} className="flex flex-col max-md:items-center reveal-scale transition-transform duration-500 hover:scale-110 cursor-default">
      <div className="font-heading text-[clamp(3rem,7vw,7rem)] font-black leading-none text-brand-primary tracking-tighter drop-shadow-[0_0_20px_rgba(249,112,9,0.2)] group-hover:animate-pulse">
        {count}<span className="text-brand-accent">{suffix}</span>
      </div>
      <div className="text-[1.1rem] font-bold text-slate-300 tracking-wider uppercase mt-2">{label}</div>
    </div>
  );
}

const statsData = [
  { end: 50, suffix: '+', label: 'Projects Delivered' },
  { end: 20, suffix: '+', label: 'Tech Experts' },
  { end: 100, suffix: '%', label: 'Satisfaction' },
];

export default function Stats() {
  const sectionRef = useScrollReveal();

  return (
    <section className="relative py-32 bg-[#0B1120] overflow-hidden border-b border-slate-800/50" ref={sectionRef}>
      <div className="absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:100px_100px]" />
      
      <div className="relative z-10 max-w-[1400px] mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end max-md:items-center max-md:text-center gap-12">
          
          <div className="max-w-[400px] reveal">
            <h2 className="text-3xl lg:text-4xl font-black text-white mb-6 leading-tight">
              Numbers that speak to our <span className="text-brand-primary">impact.</span>
            </h2>
            <p className="text-slate-400 font-medium">Delivering measurable success and unparalleled scale to our clients worldwide.</p>
          </div>

          <div className="flex max-md:flex-col gap-12 lg:gap-24">
            <StatItem end={30} suffix="+" label="Esteemed Clients" />
            <StatItem end={280} suffix="+" label="Integrations Completed" />
            <StatItem end={100} suffix="%" label="Client Satisfaction" />
          </div>

        </div>
      </div>
    </section>
  );
}
