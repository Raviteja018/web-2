import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B1120] pt-24 pb-32" id="contact">
      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* Call to Action */}
        <div className="bg-gradient-to-r from-brand-primary to-brand-accent rounded-3xl p-10 md:p-16 mb-24 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
           <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "32px 32px" }}></div>
           <div className="relative z-10">
             <h2 className="text-3xl md:text-5xl font-black text-white mb-4 tracking-tight">Ready to Innovate?</h2>
             <p className="text-white/90 text-lg max-w-xl font-medium">Let's build the future of your digital infrastructure together. Our team is ready to transform your vision into reality.</p>
           </div>
           <a href="mailto:Hi@worldtek.in" className="relative z-10 shrink-0 inline-flex items-center gap-3 bg-white text-brand-primary font-bold px-8 py-4 rounded-full hover:bg-gray-50 transition-transform hover:-translate-y-1 shadow-xl">
             Start a Project <ArrowRight size={20} />
           </a>
        </div>

        {/* Top Footer: Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20">
          
          {/* Col 1: Brand & Desc */}
          <div className="lg:pr-8">
            <h3 className="text-2xl font-black text-white tracking-tight mb-6">
              WORLD<span className="text-brand-primary">TEK</span>
            </h3>
            <p className="text-slate-400 font-medium leading-relaxed mb-8">
              Pioneers in digital transformation, delivering secure, scalable, and innovative technology solutions worldwide.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 hover:bg-brand-primary hover:text-white transition-colors"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg></a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 hover:bg-brand-primary hover:text-white transition-colors"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg></a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 hover:bg-brand-primary hover:text-white transition-colors"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg></a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Quick Links</h4>
            <ul className="space-y-4 text-slate-400 font-medium">
              <li><a href="#home" className="hover:text-brand-primary transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-brand-primary/50"></span> Home</a></li>
              <li><a href="#about" className="hover:text-brand-primary transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-brand-primary/50"></span> About Company</a></li>
              <li><a href="#services" className="hover:text-brand-primary transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-brand-primary/50"></span> Services</a></li>
              <li><a href="#clients" className="hover:text-brand-primary transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-brand-primary/50"></span> Clients</a></li>
            </ul>
          </div>

          {/* Col 3: Services */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Our Services</h4>
            <ul className="space-y-4 text-slate-400 font-medium">
              <li><a href="#" className="hover:text-brand-primary transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-brand-primary/50"></span> ERP POS Solutions</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-brand-primary/50"></span> Easy Payments</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-brand-primary/50"></span> Custom IT Solutions</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-brand-primary/50"></span> Gateway Integration</a></li>
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Contact Us</h4>
            <ul className="space-y-5 text-slate-400 font-medium">
               <li className="flex items-start gap-3">
                <MapPin className="text-brand-primary shrink-0 mt-1" size={20} />
                <span>Office Hours: 8AM - 11PM<br/>(Sunday is Holiday)</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-brand-primary shrink-0" size={20} />
                <span>+91 7893989898</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-brand-primary shrink-0" size={20} />
                <span>Hi@worldtek.in</span>
              </li>
            </ul>
          </div>

        </div>



        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-500 font-bold uppercase tracking-widest pr-0 md:pr-24">
           <p>&copy; {currentYear} WorldTek Innovations Pvt. Ltd.</p>
           <div className="flex gap-6">
              <a href="#" className="hover:text-brand-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-brand-primary transition-colors">Terms of Service</a>
           </div>
        </div>

      </div>
    </footer>
  );
}
