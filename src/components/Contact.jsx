import { useScrollReveal } from '../hooks/useScrollReveal';
import { Mail, MapPin, Phone, Send, MessageSquare } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const sectionRef = useScrollReveal();
  const [formStatus, setFormStatus] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('submitting');
    setTimeout(() => {
      setFormStatus('success');
      e.target.reset();
      setTimeout(() => setFormStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <section className="relative py-24 bg-[#0B1120] overflow-hidden border-t border-slate-800/50" id="contact" ref={sectionRef}>
      
      {/* Background Orbs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-primary/5 rounded-full blur-[100px] pointer-events-none translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-accent/5 rounded-full blur-[100px] pointer-events-none -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        
        <div className="text-center mb-16 reveal">
          <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-brand-primary mb-3">Get In Touch</h2>
          <h3 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">Let's build something <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent">amazing.</span></h3>
          <p className="text-lg text-slate-400 font-medium max-w-2xl mx-auto">Ready to transform your digital infrastructure? Drop us a line and our experts will get back to you immediately.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Contact Info */}
          <div className="flex flex-col justify-center gap-8 reveal stagger-1">
            <div className="group flex items-start gap-6 p-6 rounded-3xl bg-[#0F172A] border border-slate-800 transition-all hover:border-brand-primary/50 hover:shadow-[0_10px_30px_rgba(249,112,9,0.1)]">
               <div className="w-14 h-14 rounded-2xl bg-[#0B1120] border border-slate-700 flex items-center justify-center shrink-0 group-hover:bg-brand-primary transition-colors duration-300">
                 <MapPin className="text-brand-primary group-hover:text-white transition-colors" size={24} />
               </div>
               <div>
                 <h4 className="text-xl font-bold text-white mb-2">Our Headquarters</h4>
                 <p className="text-slate-400 font-medium leading-relaxed">
                   D/no: 2-30B, Navajeevan Nagar,<br/>Palakol, West Godavari Dist.,<br/>AP - 534260
                 </p>
               </div>
            </div>

            <div className="group flex items-start gap-6 p-6 rounded-3xl bg-[#0F172A] border border-slate-800 transition-all hover:border-brand-primary/50 hover:shadow-[0_10px_30px_rgba(249,112,9,0.1)]">
               <div className="w-14 h-14 rounded-2xl bg-[#0B1120] border border-slate-700 flex items-center justify-center shrink-0 group-hover:bg-brand-primary transition-colors duration-300">
                 <Phone className="text-brand-primary group-hover:text-white transition-colors" size={24} />
               </div>
               <div>
                 <h4 className="text-xl font-bold text-white mb-2">Call Us Directly</h4>
                 <p className="text-slate-400 font-medium leading-relaxed">
                   +91 7893989898<br/>Office Hours: 8AM - 11PM (Sun Holiday)
                 </p>
               </div>
            </div>

            <div className="group flex items-start gap-6 p-6 rounded-3xl bg-[#0F172A] border border-slate-800 transition-all hover:border-brand-primary/50 hover:shadow-[0_10px_30px_rgba(249,112,9,0.1)]">
               <div className="w-14 h-14 rounded-2xl bg-[#0B1120] border border-slate-700 flex items-center justify-center shrink-0 group-hover:bg-brand-primary transition-colors duration-300">
                 <Mail className="text-brand-primary group-hover:text-white transition-colors" size={24} />
               </div>
               <div>
                 <h4 className="text-xl font-bold text-white mb-2">Email Support</h4>
                 <p className="text-slate-400 font-medium leading-relaxed">
                   Hi@worldtek.in<br/>worldtek.in@gmail.com
                 </p>
               </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="reveal stagger-2">
            <form onSubmit={handleSubmit} className="bg-[#0F172A] p-8 md:p-10 rounded-[2rem] border border-slate-800 shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/10 rounded-bl-full blur-2xl pointer-events-none" />
               
               <h4 className="text-2xl font-black text-white mb-8 flex items-center gap-3">
                 <MessageSquare className="text-brand-primary" size={28} />
                 Send a Message
               </h4>

               <div className="space-y-6">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="space-y-2">
                     <label className="text-sm font-bold text-slate-400 uppercase tracking-wider">Full Name</label>
                     <input required type="text" placeholder="John Doe" className="w-full bg-[#0B1120] border border-slate-700 rounded-xl px-5 py-4 text-white placeholder-slate-600 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all" />
                   </div>
                   <div className="space-y-2">
                     <label className="text-sm font-bold text-slate-400 uppercase tracking-wider">Email Address</label>
                     <input required type="email" placeholder="john@company.com" className="w-full bg-[#0B1120] border border-slate-700 rounded-xl px-5 py-4 text-white placeholder-slate-600 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all" />
                   </div>
                 </div>

                 <div className="space-y-2">
                   <label className="text-sm font-bold text-slate-400 uppercase tracking-wider">Subject</label>
                   <input required type="text" placeholder="How can we help?" className="w-full bg-[#0B1120] border border-slate-700 rounded-xl px-5 py-4 text-white placeholder-slate-600 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all" />
                 </div>

                 <div className="space-y-2">
                   <label className="text-sm font-bold text-slate-400 uppercase tracking-wider">Message</label>
                   <textarea required rows={4} placeholder="Tell us about your project..." className="w-full bg-[#0B1120] border border-slate-700 rounded-xl px-5 py-4 text-white placeholder-slate-600 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all resize-none" />
                 </div>

                 <button 
                   type="submit" 
                   disabled={formStatus !== 'idle'}
                   className="w-full bg-brand-primary hover:bg-brand-secondary text-white font-bold py-4 rounded-xl flex items-center justify-center gap-3 transition-all transform hover:-translate-y-1 shadow-lg shadow-brand-primary/20 disabled:opacity-70 disabled:hover:translate-y-0"
                 >
                   {formStatus === 'idle' && <><Send size={20} /> Send Message</>}
                   {formStatus === 'submitting' && <span className="animate-pulse">Sending...</span>}
                   {formStatus === 'success' && <span>Message Sent Successfully! ✓</span>}
                 </button>
               </div>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
