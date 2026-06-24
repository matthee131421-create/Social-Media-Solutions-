import { useState, useEffect } from "react";
import { MessageSquare, Menu, X, ArrowRight, Share2 } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <header
      id="navbar"
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    >
      {/* Top Banner with Number and Social Logos */}
      <div className={`bg-slate-950 text-slate-300 text-[11px] sm:text-xs px-4 sm:px-6 lg:px-8 border-b border-indigo-950 flex flex-col md:flex-row items-center justify-between gap-2 shadow-md transition-all duration-300 ${
        isScrolled ? "h-0 py-0 overflow-hidden opacity-0 border-none" : "py-2.5 opacity-100"
      }`}>
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-3 gap-y-1">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="font-mono text-indigo-300 uppercase tracking-widest text-[9px] font-bold">DIRECT STRATEGY LINE:</span>
          <a href="tel:+27623552138" className="font-bold text-white hover:text-indigo-400 transition-colors">
            0623552138
          </a>
          <span className="text-slate-700 hidden sm:inline">|</span>
          <span className="font-mono text-indigo-300 uppercase tracking-widest text-[9px] font-bold">CLICK TO WHATSAPP:</span>
          <a 
            href="https://wa.me/27623552138?text=Hello!%20I'd%20like%20to%20request%20a%20social%20media%20audit." 
            target="_blank" 
            referrerPolicy="no-referrer"
            className="font-extrabold text-emerald-400 hover:text-emerald-300 hover:underline transition-all flex items-center gap-1"
          >
            0623552138
          </a>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest font-bold">CHANNELS:</span>
          <div className="flex items-center gap-2.5">
            {/* WhatsApp */}
            <a 
              href="https://wa.me/27623552138" 
              target="_blank" 
              referrerPolicy="no-referrer" 
              className="text-emerald-400 hover:text-emerald-300 hover:scale-120 transition-transform duration-200" 
              title="WhatsApp Strategy"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
            </a>
            {/* Facebook */}
            <button 
              onClick={() => scrollToSection("platforms")} 
              className="text-blue-400 hover:text-blue-300 hover:scale-120 transition-transform duration-200 cursor-pointer bg-transparent border-none p-0" 
              title="Facebook Meta Ads"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </button>
            {/* Instagram */}
            <button 
              onClick={() => scrollToSection("platforms")} 
              className="text-pink-400 hover:text-pink-300 hover:scale-120 transition-transform duration-200 cursor-pointer bg-transparent border-none p-0" 
              title="Instagram Reels Engine"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </button>
            {/* LinkedIn */}
            <button 
              onClick={() => scrollToSection("platforms")} 
              className="text-sky-400 hover:text-sky-300 hover:scale-120 transition-transform duration-200 cursor-pointer bg-transparent border-none p-0" 
              title="LinkedIn B2B Outreach"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </button>
            {/* YouTube */}
            <button 
              onClick={() => scrollToSection("platforms")} 
              className="text-red-500 hover:text-red-400 hover:scale-120 transition-transform duration-200 cursor-pointer bg-transparent border-none p-0" 
              title="YouTube SEO Video"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Main sticky navigation */}
      <div className={`transition-all duration-300 ${
        isScrolled
          ? "bg-slate-950/90 backdrop-blur-md shadow-xl border-b border-slate-900/80 py-3"
          : "bg-slate-950/40 backdrop-blur-sm py-4 border-b border-slate-900/30"
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div 
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center space-x-3 cursor-pointer group"
            >
              {/* Combined Logo with integrated Social Media branding nodes */}
              <div className="relative w-11 h-11 bg-slate-900 rounded-xl shadow-lg flex items-center justify-center border border-slate-800 shrink-0 group-hover:scale-110 transition-transform duration-300">
                {/* Small circular branding color nodes embedded in the logo */}
                <span className="absolute top-1 left-1 w-2.5 h-2.5 rounded-full bg-[#25D366] shadow-[0_0_8px_#25D366]" title="WhatsApp" />
                <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-[#1877F2] shadow-[0_0_8px_#1877F2]" title="Facebook" />
                <span className="absolute bottom-1 left-1 w-2.5 h-2.5 rounded-full bg-[#E1306C] shadow-[0_0_8px_#E1306C]" title="Instagram" />
                <span className="absolute bottom-1 right-1 w-2.5 h-2.5 rounded-full bg-[#FF0000] shadow-[0_0_8px_#FF0000]" title="YouTube" />
                <Share2 className="w-4.5 h-4.5 text-white relative z-10 animate-pulse" />
              </div>
              <div>
                <span className="font-sans font-black text-sm sm:text-base tracking-tight text-white block leading-none">
                  Social Media
                </span>
                <span className="text-[10px] font-mono text-indigo-400 uppercase tracking-widest leading-none font-extrabold mt-1 block">
                  Solutions
                </span>
              </div>
            </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("platforms")}
              className="text-sm font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              Channels
            </button>
            <button
              onClick={() => scrollToSection("estimator")}
              className="text-sm font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              ROI Estimator
            </button>
            <button
              onClick={() => scrollToSection("pricing")}
              className="text-sm font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              Service Plans
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="text-sm font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              Why Us
            </button>
          </nav>

          {/* Contact Button */}
          <div className="hidden md:flex items-center">
            <button
              onClick={() => scrollToSection("contact")}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 shadow-md shadow-indigo-100 transition-all duration-200 cursor-pointer group"
            >
              Get Free Strategy Proposal
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:bg-slate-50 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 px-4 pt-2 pb-6 space-y-4 shadow-lg animate-fadeIn">
          <hr className="border-slate-100 my-2" />
          <button
            onClick={() => scrollToSection("platforms")}
            className="block w-full text-left px-3 py-2 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-indigo-600"
          >
            Channels
          </button>
          <button
            onClick={() => scrollToSection("estimator")}
            className="block w-full text-left px-3 py-2 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-indigo-600"
          >
            ROI Estimator
          </button>
          <button
            onClick={() => scrollToSection("pricing")}
            className="block w-full text-left px-3 py-2 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-indigo-600"
          >
            Service Plans
          </button>
          <button
            onClick={() => scrollToSection("about")}
            className="block w-full text-left px-3 py-2 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-indigo-600"
          >
            Why Us
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="flex w-full items-center justify-center px-4 py-3 rounded-xl text-base font-medium text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 shadow-md"
          >
            Get Free Strategy Proposal
            <ArrowRight className="w-4 h-4 ml-2" />
          </button>
        </div>
      )}
    </header>
  );
}
