import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Building2, Target, Flag, ArrowRight } from 'lucide-react';

const tabs = [
  { id: 'about', label: 'About Company', icon: Building2 },
  { id: 'vision', label: 'Vision', icon: Target },
  { id: 'mission', label: 'Mission', icon: Flag },
];

export default function About() {
  const sectionRef = useScrollReveal();
  const [activeTab, setActiveTab] = useState('about');

    <section className="relative py-24 bg-[#0B1120] border-y border-slate-800/50" id="about" ref={sectionRef}>
      <div className="max-w-[1000px] mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-12 reveal">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tight">
            Who <span className="text-brand-primary">We Are.</span>
          </h2>
        </div>

        {/* Interactive Tabs Layout */}
        <div className="bg-slate-900/60 rounded-[2rem] border border-slate-800 shadow-[0_10px_30px_rgba(0,0,0,0.5)] overflow-hidden reveal stagger-1">

          {/* Tab Navigation */}
          <div className="flex max-sm:flex-col border-b border-slate-800 bg-slate-900">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 flex items-center justify-center gap-3 py-6 px-4 font-bold text-sm uppercase tracking-widest transition-all duration-300 border-b-2 hover:scale-105 ${isActive
                      ? 'bg-slate-800 text-brand-primary border-brand-primary shadow-[0_4px_20px_-10px_rgba(249,112,9,0.3)]'
                      : 'text-slate-400 border-transparent hover:text-white hover:bg-slate-800/50'
                    }`}
                >
                  <Icon size={18} className={isActive ? 'text-brand-primary' : 'text-slate-500'} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          <div className="p-8 md:p-12 min-h-[350px] flex items-center justify-center">

            {/* About Content */}
            {activeTab === 'about' && (
              <div className="animate-fade-in-up text-center max-w-2xl w-full">
                <div className="w-20 h-20 mx-auto rounded-full bg-brand-primary/10 flex items-center justify-center mb-8 border border-brand-primary/20">
                  <Building2 size={40} className="text-brand-primary" />
                </div>
                <h3 className="text-2xl font-black text-white mb-4">Making technology work for you.</h3>
                <p className="text-xl text-slate-300 leading-relaxed font-medium">
                  We believe in pushing the boundaries of what's possible and redefining the future of technology. From cutting-edge solutions to unparalleled expertise, we're committed to empowering your organization to thrive in a rapidly evolving digital landscape.
                </p>
              </div>
            )}

            {/* Vision Content */}
            {activeTab === 'vision' && (
              <div className="animate-fade-in-up text-center max-w-2xl w-full">
                <div className="w-20 h-20 mx-auto rounded-full bg-brand-primary/10 flex items-center justify-center mb-8 border border-brand-primary/20">
                  <Target size={40} className="text-brand-primary" />
                </div>
                <h3 className="text-2xl font-black text-white mb-4">Innovative. Inspire. Impact.</h3>
                <p className="text-xl text-slate-300 leading-relaxed font-medium">
                  Where innovation meets inspiration and every idea has the power to make a difference. With a global perspective and a passion for pushing boundaries, we're here to transform your vision into reality. The future is yours to shape.
                </p>
              </div>
            )}

            {/* Mission Content */}
            {activeTab === 'mission' && (
              <div className="animate-fade-in-up text-center max-w-2xl w-full">
                <div className="w-20 h-20 mx-auto rounded-full bg-brand-primary/10 flex items-center justify-center mb-8 border border-brand-primary/20">
                  <Flag size={40} className="text-brand-primary" />
                </div>
                <h3 className="text-2xl font-black text-white mb-4">Replacing complexity with simplicity.</h3>
                <p className="text-xl text-slate-300 leading-relaxed font-medium">
                  Our mission is to replace overwhelming systems and confusing processes with clean, user-friendly solutions that deliver real value. Whether through intuitive software or seamless integrations, we specialize in transforming complexity into clarity.
                </p>
              </div>
            )}

          </div>
        </div>

      </div>
    </section>
}
