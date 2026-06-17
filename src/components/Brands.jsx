import { useScrollReveal } from '../hooks/useScrollReveal';

const brands = [
  { name: 'QPe', color: '#e53e3e', tagline: 'Quick Pay Engine' },
  { name: 'debite', color: '#2563eb', tagline: 'Digital Payments' },
  { name: 'RTS', color: '#dc2626', tagline: 'Sports Tech Sphere' },
  { name: 'SELFSCAN', color: '#1e40af', tagline: 'Self Service Scanning' },
  { name: 'TripuraIT', color: '#059669', tagline: 'IT Solutions' },
];

export default function Brands() {
  const sectionRef = useScrollReveal();

  return (
    <section className="relative pb-20 bg-[#0B1120] overflow-hidden" ref={sectionRef}>
      
      {/* Infinite Marquee Container - Reverse Direction */}
      <div className="relative flex overflow-x-hidden w-full group">
        
        {/* Left/Right Gradients */}
        <div className="absolute top-0 left-0 bottom-0 w-32 bg-gradient-to-r from-[#0B1120] to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 bottom-0 w-32 bg-gradient-to-l from-[#0B1120] to-transparent z-10 pointer-events-none" />

        <div className="flex animate-marquee-scroll-reverse group-hover:[animation-play-state:paused] whitespace-nowrap min-w-max py-4">
          {[...brands, ...brands, ...brands].map((brand, index) => (
            <div
              key={`${brand.name}-${index}`}
              className="flex flex-col justify-center px-8 py-5 mx-4 bg-gray-900 rounded-3xl border border-gray-800 shadow-xl transition-all hover:border-brand-primary cursor-default min-w-[280px]"
            >
               <h3 className="font-heading text-2xl font-black text-white mb-1 tracking-tight">{brand.name}</h3>
               <span className="text-[0.75rem] text-brand-primary font-bold uppercase tracking-widest">{brand.tagline}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
