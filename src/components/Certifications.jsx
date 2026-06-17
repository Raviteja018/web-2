import { useScrollReveal } from '../hooks/useScrollReveal';
import { ShieldCheck, ShieldAlert, CreditCard, Award, FileCheck } from 'lucide-react';

const certifications = [
  { name: 'VAPT Certified', desc: 'Vulnerability Assessment & Penetration Testing', icon: ShieldAlert },
  { name: 'PCI DSS Compliant', desc: 'Payment Card Industry Data Security Standard', icon: CreditCard },
  { name: '100% Secure', desc: 'Guaranteed Secure Transaction Networks', icon: ShieldCheck },
  { name: 'ISO 9001 Company', desc: 'Quality Management Systems Certified', icon: Award },
  { name: 'ISO 27001 Certified', desc: 'Information Security Management System', icon: FileCheck },
];

export default function Certifications() {
  const sectionRef = useScrollReveal();

  return (
    <section className="py-24 bg-[#0B1120] border-t border-slate-800" ref={sectionRef}>
      <div className="max-w-[1200px] mx-auto px-6">
        
        <div className="text-center mb-16 reveal">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4 tracking-tight">
            Our <span className="text-brand-primary">Certifications</span>
          </h2>
          <p className="text-slate-400 font-medium">Globally recognized standards for quality and security.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           {certifications.map((cert, index) => {
              const Icon = cert.icon;
              return (
                <div 
                  key={cert.name} 
                  className={`bg-[#0B1120] border border-slate-800 p-8 rounded-3xl flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-2 hover:border-brand-primary/40 hover:shadow-[0_20px_40px_rgba(249,112,9,0.1)] reveal-scale stagger-${index + 1}`}
                >
                  <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                    <Icon size={32} className="text-brand-primary" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{cert.name}</h3>
                  <p className="text-sm text-slate-400 mb-4">{cert.desc}</p>
                  <p className="text-xs font-bold text-brand-primary bg-brand-primary/10 px-3 py-1 rounded-full">{cert.year}</p>
                </div>
              )
           })}
        </div>

      </div>
    </section>
  );
}
