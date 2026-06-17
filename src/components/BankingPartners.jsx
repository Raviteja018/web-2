import { useScrollReveal } from '../hooks/useScrollReveal';
import { ArrowRight } from 'lucide-react';

const bankingPartners = [
  { name: 'State Bank of India', shortName: 'SBI', color: '#00b3e3' },
  { name: 'ICICI Bank', shortName: 'ICICI', color: '#f28520' },
  { name: 'AU Small Finance', shortName: 'AU', color: '#ff5e00' },
  { name: 'YES Bank', shortName: 'YES', color: '#0054a6' },
  { name: 'Karur Vysya Bank', shortName: 'KVB', color: '#8cc63f' },
  { name: 'HDFC Bank', shortName: 'HDFC', color: '#1c3f94' },
];

export default function BankingPartners() {
  const sectionRef = useScrollReveal();

  return (
    <section className="relative py-24 bg-[#0B1120] overflow-hidden border-y border-slate-800" ref={sectionRef}>
      <div className="max-w-[1400px] mx-auto px-6">
        
        <div className="flex flex-col items-center text-center mb-16 reveal">
           <h2 className="text-3xl md:text-5xl font-black text-white mb-6">Integrated Banking Partners</h2>
           <p className="text-lg text-slate-400 font-medium max-w-xl">Direct and secure API integrations with India's leading financial institutions.</p>
        </div>

        {/* Masonry / Staggered Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
           {bankingPartners.map((bank, index) => {
              // Create a staggered masonry effect vertically
              const translateClass = index % 2 !== 0 ? 'lg:translate-y-8' : '';

               return (
                  <div key={bank.name} className={`group flex flex-col items-center text-center p-6 bg-[#0B1120] border border-slate-800 rounded-[2rem] transition-all duration-500 hover:border-brand-primary/50 hover:scale-105 hover:shadow-[0_10px_40px_rgba(249,112,9,0.15)] reveal stagger-${index + 1} ${translateClass}`}>
                     <div className="w-16 h-16 rounded-full bg-[#0F172A] flex items-center justify-center mb-6 shadow-inner border border-slate-700 group-hover:border-brand-primary/50 transition-colors">
                        <span className="font-heading font-black text-xl drop-shadow-md" style={{ color: bank.color }}>{bank.shortName}</span>
                     </div>
                     <span className="text-sm font-bold text-white group-hover:text-brand-primary transition-colors">{bank.name}</span>
                  </div>
               )
           })}
        </div>

        <div className="mt-24 flex justify-center reveal">
           <a href="#" className="inline-flex items-center gap-3 text-sm font-bold text-brand-primary hover:text-brand-secondary transition-colors uppercase tracking-widest">
              View all integrations <ArrowRight size={16} />
           </a>
        </div>

      </div>
    </section>
  );
}
