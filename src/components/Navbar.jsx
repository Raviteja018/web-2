import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import logoImg from '../assets/WorldTekLogo.jpeg';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Products', href: '#products' },
  { label: 'Clients', href: '#clients' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = ['home', 'about', 'services', 'products', 'clients', 'contact'];
      const scrollPosition = window.scrollY + window.innerHeight / 3;
      let currentSection = 'home';
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el && scrollPosition >= el.offsetTop) {
          currentSection = section;
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setIsMobileOpen(false);
    const sectionId = href.replace('#', '');
    setActiveSection(sectionId);
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-300 ease-out ${isScrolled
        ? 'py-4'
        : 'py-6'
        }`}
      id="navbar"
    >
      <div
        className={`flex items-center justify-between mx-auto transition-all duration-300 ease-out rounded-full px-4 ${isScrolled
          ? 'w-[92%] max-w-[1000px] bg-white/80 backdrop-blur-xl border border-white/40 py-2.5 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1),0_1px_3px_rgba(0,0,0,0.05)]'
          : 'w-[95%] max-w-[1200px] py-2 border border-transparent'
          }`}
      >
        {/* Logo */}
        <a
          href="#home"
          className="flex items-center z-[1001] pl-2"
          onClick={(e) => handleLinkClick(e, '#home')}
        >
          <div
            className={`bg-white flex items-center justify-center rounded-xl border border-gray-100 transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_6px_20px_rgba(249,112,9,0.15)] hover:border-brand-primary/30 ${isScrolled
              ? 'px-2 py-1 shadow-[0_4px_10px_rgba(0,0,0,0.05)]'
              : 'px-2.5 py-1.5 shadow-[0_4px_15px_rgba(0,0,0,0.08)]'
              }`}
          >
            <img
              src={logoImg}
              alt="WorldTek Innovations Logo"
              className="w-[80px] md:w-[100px] h-auto object-contain"
            />
          </div>
        </a>

        {/* Desktop Links - Floating Pill Style */}
        <div className={`flex items-center gap-1.5 max-lg:fixed max-lg:top-0 max-lg:right-[-100%] max-lg:w-[300px] max-lg:h-screen max-lg:bg-white/98 max-lg:backdrop-blur-xl max-lg:flex-col max-lg:pt-[100px] max-lg:px-6 max-lg:pb-10 max-lg:gap-3 max-lg:transition-all max-lg:duration-300 max-lg:border-l max-lg:border-gray-200 max-lg:shadow-[-20px_0_40px_rgba(0,0,0,0.08)] ${isMobileOpen ? 'max-lg:!right-0' : ''
          }`}>
          <div className="flex bg-gray-50/50 p-1 rounded-full border border-gray-100 max-lg:flex-col max-lg:bg-transparent max-lg:border-none max-lg:w-full">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`px-5 py-2 font-heading text-[0.85rem] font-bold tracking-wide rounded-full transition-all duration-300 relative max-lg:w-full max-lg:px-6 max-lg:py-4 max-lg:text-[1rem] max-lg:rounded-2xl max-lg:text-left max-lg:bg-gray-50 max-lg:border max-lg:border-gray-100 ${isActive
                    ? 'text-white bg-brand-primary shadow-[0_4px_12px_rgba(249,112,9,0.3)] max-lg:bg-brand-primary max-lg:text-white max-lg:border-transparent'
                    : 'text-gray-600 hover:text-brand-primary hover:bg-white max-lg:hover:bg-brand-primary/5'
                    }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
            className="ml-2 px-6 py-2.5 text-[0.85rem] tracking-wide font-heading font-extrabold bg-gray-900 text-white rounded-full shadow-md transition-all duration-300 hover:bg-brand-primary hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(249,112,9,0.3)] max-lg:ml-0 max-lg:mt-4 max-lg:w-full max-lg:text-center max-lg:py-4 max-lg:text-[1rem] max-lg:rounded-2xl"
          >
            Get in Touch
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="hidden max-lg:flex text-gray-800 z-[1001] p-2 rounded-xl transition-colors duration-150 hover:bg-gray-100"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-label="Toggle menu"
        >
          {isMobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="hidden max-lg:block fixed inset-0 bg-black/40 backdrop-blur-sm z-[999]"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
    </nav>
  );
}
