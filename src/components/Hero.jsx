import { ArrowRight, CheckCircle2, PlayCircle, BarChart3, Users, CreditCard, Activity } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-[#0B1120] overflow-hidden pt-28 pb-16" id="home">

      {/* Very subtle background grid for texture */}
      <div className="absolute inset-0 pointer-events-none [background-image:linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] [background-size:40px_40px]" />

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 items-center">

        {/* Left Content - Sharp, Minimal Typography */}
        <div className="flex flex-col items-start max-lg:items-center max-lg:text-center animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-primary/5 text-brand-primary border border-brand-primary/10 rounded-full font-bold text-xs uppercase tracking-widest mb-8">
            <span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse" />
            WorldTek Innovations Pvt. Ltd.
          </div>

          <h1 className="text-[clamp(2.4rem,5vw,4.5rem)] font-black leading-[1.05] text-white mb-6 tracking-tight uppercase">
            Empowering <br className="hidden lg:block" /> businesses with <br className="hidden lg:block" /> <span className="text-brand-primary relative">WORLDTEK.
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-brand-accent/50" viewBox="0 0 100 20" preserveAspectRatio="none">
                <path d="M0,10 Q50,20 100,0" stroke="currentColor" strokeWidth="8" fill="none" />
              </svg>
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl font-medium leading-relaxed">
            Where Innovation Knows No Bounds. At <span className="text-brand-primary font-bold">WorldTek</span>, we're not just another tech company – we're pioneers, visionaries, and dreamers. We believe in pushing the boundaries of what's possible and redefining the future of technology.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-10">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 font-bold text-[1rem] rounded-xl bg-brand-primary text-white shadow-lg shadow-brand-primary/20 transition-all hover:bg-brand-secondary hover:-translate-y-0.5"
            >
              Start Building <ArrowRight size={20} />
            </a>
            <a
              href="#about"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 font-bold text-[1rem] rounded-xl bg-slate-800 text-white border-2 border-slate-700 transition-all hover:border-slate-600 hover:bg-slate-700"
            >
              <PlayCircle size={20} className="text-brand-primary" /> Learn More
            </a>
          </div>

        </div>

        {/* Right Content - Dynamic Tech Graphic */}
        <div className="relative w-full h-[min(600px,55vh)] max-lg:hidden animate-fade-in-left">

          {/* Glowing Orb Background */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[clamp(260px,26vw,400px)] h-[clamp(260px,26vw,400px)] bg-brand-primary/20 rounded-full blur-[100px] animate-pulse-soft" />

          {/* Central Globe/Core Element */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-slate-900/80 border border-slate-700/50 rounded-full shadow-[0_0_50px_rgba(0,0,0,0.5)] flex items-center justify-center z-10 backdrop-blur-xl transition-transform duration-700 hover:scale-110">
            <div className="absolute inset-0 rounded-full border-2 border-brand-primary/30 border-t-brand-primary animate-spin-slow"></div>
            <div className="w-24 h-24 bg-gradient-to-br from-brand-primary to-brand-accent rounded-full animate-pulse-soft shadow-[0_0_40px_rgba(249,112,9,0.5)] flex items-center justify-center">
              <Activity size={48} className="text-white" strokeWidth={1.5} />
            </div>
          </div>

          {/* Orbiting Rings */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[clamp(220px,22vw,350px)] h-[clamp(220px,22vw,350px)] border border-slate-800 rounded-full animate-[spin_20s_linear_infinite]">
            {/* Orbit Node */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-blue-500 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.8)]" />
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[clamp(300px,30vw,500px)] h-[clamp(300px,30vw,500px)] border border-slate-800/60 rounded-full animate-[spin_30s_linear_infinite_reverse]">
            {/* Orbit Node */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 bg-brand-primary rounded-full shadow-[0_0_15px_rgba(249,112,9,0.8)]" />
          </div>

          {/* Floating Card 1: Performance */}
          <div className="absolute top-[15%] left-[5%] bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-4 pr-8 shadow-2xl animate-float z-20 flex items-center gap-4 transition-transform duration-300 hover:scale-105">
            <div className="w-14 h-14 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.2)]">
              <Activity size={24} />
            </div>
            <div>
              <p className="text-[0.65rem] text-slate-400 font-bold uppercase tracking-widest mb-1">Uptime</p>
              <p className="text-2xl font-black text-white">99.99%</p>
            </div>
          </div>

          {/* Floating Card 2: Security */}
          <div className="absolute bottom-[15%] left-[10%] bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-4 pr-8 shadow-2xl animate-float stagger-1 z-20 flex items-center gap-4 transition-transform duration-300 hover:scale-105">
            <div className="w-14 h-14 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 shadow-[0_0_20px_rgba(34,197,94,0.2)]">
              <CheckCircle2 size={24} />
            </div>
            <div>
              <p className="text-[0.65rem] text-slate-400 font-bold uppercase tracking-widest mb-1">Security</p>
              <p className="text-2xl font-black text-white">Bank-Grade</p>
            </div>
          </div>

          {/* Floating Card 3: Payments */}
          <div className="absolute top-[40%] right-[-5%] bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-4 pr-8 shadow-2xl animate-float stagger-2 z-20 flex items-center gap-4 transition-transform duration-300 hover:scale-105">
            <div className="w-14 h-14 rounded-full bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center text-brand-primary shadow-[0_0_20px_rgba(249,112,9,0.2)]">
              <CreditCard size={24} />
            </div>
            <div>
              <p className="text-[0.65rem] text-slate-400 font-bold uppercase tracking-widest mb-1">Transactions</p>
              <p className="text-2xl font-black text-white">Seamless</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
