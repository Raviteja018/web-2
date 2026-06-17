import { useScrollReveal } from '../hooks/useScrollReveal';
import { Anchor, Mail, Heart, Building2, Sun, Calculator, Stethoscope, BookOpen } from 'lucide-react';

const clients = [
  { name: 'Indian Navy', icon: Anchor },
  { name: 'India Post', icon: Mail },
  { name: 'Vydhyo', icon: Heart },
  { name: 'Borigam', icon: Building2 },
  { name: 'Solar Hut', icon: Sun },
  { name: 'WorkTax', icon: Calculator },
  { name: 'Meta Health', icon: Stethoscope },
  { name: 'Abhyasa', icon: BookOpen },
];

export default function Clients() {
  const sectionRef = useScrollReveal();

  return (
    <section className="relative py-20 bg-[#0B1120] overflow-hidden" id="clients" ref={sectionRef}>
      <div className="max-w-[1400px] mx-auto px-6 text-center mb-12 reveal">
        <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-slate-500 mb-2">Trusted By Industry Leaders</h2>
      </div>

      {/* Infinite Marquee Container */}
      <div className="relative flex overflow-x-hidden w-full group">
        
        {/* Left/Right Gradients for smooth fade out */}
        <div className="absolute top-0 left-0 bottom-0 w-32 bg-gradient-to-r from-[#0B1120] to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 bottom-0 w-32 bg-gradient-to-l from-[#0B1120] to-transparent z-10 pointer-events-none" />

        <div className="flex animate-marquee-scroll group-hover:[animation-play-state:paused] whitespace-nowrap min-w-max py-4">
          {[...clients, ...clients, ...clients].map((client, index) => {
            const Icon = client.icon;
            return (
              <div
                key={`${client.name}-${index}`}
                className="flex items-center gap-3 px-8 py-4 mx-4 bg-[#0F172A] rounded-full border border-slate-800 shadow-sm transition-all hover:border-brand-primary hover:shadow-[0_0_15px_rgba(249,112,9,0.2)] cursor-default"
              >
                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-brand-primary">
                  <Icon size={18} />
                </div>
                <span className="font-heading text-lg font-bold text-white">
                  {client.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
