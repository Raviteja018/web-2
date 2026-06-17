import { useScrollReveal } from '../hooks/useScrollReveal';

const services = [
  'ERP POS Solutions',
  'Customised IT Solutions',
  'POS Hardware Setup',
  'Digital Transformation',
];

const products = [
  'SMS Pay',
  'QRPE Payments',
  'Payment Gateway Integration',
  'Omnichannel Commerce',
];

const techExpertise = [
  'Android / iOS',
  'Cloud Computing',
  'Artificial Intelligence',
  'Machine Learning',
  'Cybersecurity',
  'Database Management',
  'API Integration',
  'Payment Gateway'
];

export default function Services() {
  const sectionRef = useScrollReveal();

  return (
    <section className="relative py-20 bg-[#0B1120] overflow-hidden" id="services" ref={sectionRef}>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6">

        {/* 3 Column Grid Layout matching the image */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Services Column */}
          <div className="bg-[#0F172A] rounded-3xl border border-slate-800 shadow-sm overflow-hidden reveal stagger-1 transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_30px_60px_rgba(249,112,9,0.25)] hover:border-brand-primary/30 group">
             <div className="bg-slate-900 py-4 text-center transition-colors duration-500 group-hover:bg-brand-primary">
                <h3 className="text-white font-black text-xl uppercase tracking-wider">OUR SERVICES</h3>
             </div>
             <div className="p-8">
                <ul className="flex flex-col gap-4">
                  {services.map((item, i) => (
                    <li key={item} className="flex items-start gap-3 text-slate-300 font-bold hover:text-white transition-all duration-300 hover:translate-x-2 cursor-default" style={{ transitionDelay: `${i * 50}ms` }}>
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-primary mt-2 shrink-0 group-hover:animate-pulse shadow-[0_0_10px_rgba(249,112,9,0.5)]" />
                      {item}
                    </li>
                  ))}
                </ul>
             </div>
          </div>

          {/* Products Column */}
          <div className="bg-[#0F172A] rounded-3xl border border-slate-800 shadow-sm overflow-hidden reveal stagger-2 transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_30px_60px_rgba(249,112,9,0.25)] hover:border-brand-primary/30 group">
             <div className="bg-slate-900 py-4 text-center transition-colors duration-500 group-hover:bg-brand-primary">
                <h3 className="text-white font-black text-xl uppercase tracking-wider">OUR PRODUCTS</h3>
             </div>
             <div className="p-8">
                <ul className="flex flex-col gap-4">
                  {products.map((item, i) => (
                    <li key={item} className="flex items-start gap-3 text-slate-300 font-bold hover:text-white transition-all duration-300 hover:translate-x-2 cursor-default" style={{ transitionDelay: `${i * 50}ms` }}>
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-primary mt-2 shrink-0 group-hover:animate-pulse shadow-[0_0_10px_rgba(249,112,9,0.5)]" />
                      {item}
                    </li>
                  ))}
                </ul>
             </div>
          </div>

          {/* Tech Expertise Column */}
          <div className="bg-[#0F172A] rounded-3xl border border-slate-800 shadow-sm overflow-hidden reveal stagger-3 transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_30px_60px_rgba(249,112,9,0.25)] hover:border-brand-primary/30 group">
             <div className="bg-slate-900 py-4 text-center transition-colors duration-500 group-hover:bg-brand-primary">
                <h3 className="text-white font-black text-xl uppercase tracking-wider">TECHNOLOGY EXPERTISE</h3>
             </div>
             <div className="p-8">
                <ul className="flex flex-col gap-4">
                  {techExpertise.map((item, i) => (
                    <li key={item} className="flex items-start gap-3 text-slate-300 font-bold hover:text-white transition-all duration-300 hover:translate-x-2 cursor-default" style={{ transitionDelay: `${i * 50}ms` }}>
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-primary mt-2 shrink-0 group-hover:animate-pulse shadow-[0_0_10px_rgba(249,112,9,0.5)]" />
                      {item}
                    </li>
                  ))}
                </ul>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
}
