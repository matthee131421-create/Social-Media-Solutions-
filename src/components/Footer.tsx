import { PLATFORMS } from "../data";
import { Share2, Mail, MapPin, Phone, ArrowUp } from "lucide-react";
import { motion } from "motion/react";

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-400 font-sans border-t border-slate-900">
      {/* Upper Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand block - 4 cols */}
          <div className="md:col-span-4 space-y-5">
            <div className="flex items-center space-x-2.5 cursor-pointer" onClick={handleScrollToTop}>
              <div className="bg-indigo-600 text-white p-2 rounded-xl shadow-lg flex items-center justify-center">
                <Share2 className="w-5 h-5" />
              </div>
              <span className="font-sans font-bold text-lg text-white tracking-tight">
                Social Media<span className="text-indigo-500 font-medium"> Solutions</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              We are a conversion-first agency orchestrating high-fidelity campaigns and automated chat channels that turn standard clicks into enterprise profit pipelines.
            </p>

            {/* Render Request Social Media Logos in Footer Badge Bar */}
            <div className="space-y-2.5">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">
                Social Integrations Hub
              </span>
              <div className="flex items-center gap-3">
                {PLATFORMS.map((plat) => (
                  <motion.button
                    key={plat.id}
                    onClick={() => handleScrollToSection("platforms")}
                    whileHover={{ 
                      scale: 1.2, 
                      y: -4,
                      boxShadow: `0 8px 20px ${plat.brandColor}40`,
                      borderColor: plat.brandColor
                    }}
                    whileTap={{ scale: 0.9 }}
                    className="w-9.5 h-9.5 rounded-xl bg-slate-900 border border-slate-800/80 flex items-center justify-center transition-all duration-300 cursor-pointer"
                    style={{ color: plat.brandColor }}
                    title={`Our ${plat.name} Solutions`}
                  >
                    <div
                      className="w-4.5 h-4.5 transition-transform duration-300"
                      dangerouslySetInnerHTML={{ __html: plat.logoSvg }}
                    />
                  </motion.button>
                ))}
              </div>
            </div>
          </div>

          {/* Quick links - 2.5 cols */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-mono font-bold text-slate-200 uppercase tracking-widest">
              Growth Solutions
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button 
                  onClick={() => handleScrollToSection("platforms")} 
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  WhatsApp Assistant Systems
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleScrollToSection("platforms")} 
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Meta Target Ad Campaigns
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleScrollToSection("platforms")} 
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Viral Reels Curation Engine
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleScrollToSection("platforms")} 
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  LinkedIn Outbound ABM
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleScrollToSection("platforms")} 
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  YouTube Channels Optimizers
                </button>
              </li>
            </ul>
          </div>

          {/* Core tools - 2.5 cols */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-mono font-bold text-slate-200 uppercase tracking-widest">
              Company & Audits
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button 
                  onClick={() => handleScrollToSection("estimator")} 
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Interactive ROI Estimator
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleScrollToSection("pricing")} 
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Service & Budget Plans
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleScrollToSection("about")} 
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Why Our Formulas Work
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleScrollToSection("contact")} 
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Claim 15-Page Social Audit
                </button>
              </li>
            </ul>
          </div>

          {/* Address info - 2 cols */}
          <div className="md:col-span-2 space-y-4 text-xs">
            <h4 className="text-xs font-mono font-bold text-slate-200 uppercase tracking-widest">
              Direct Inquiries
            </h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                <span>Somerset West, Cape Town, South Africa</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-indigo-500 shrink-0" />
                <a href="mailto:matthee131421@gmail.com" className="hover:text-white">matthee131421@gmail.com</a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-indigo-500 shrink-0" />
                <a href="tel:+27623552138" className="hover:text-white">0623552138</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SEO Key Words / Juice for all Platforms */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-t border-slate-900/60">
        <div className="text-[11px] leading-relaxed text-slate-600 space-y-2">
          <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest font-semibold">Rank & Platforms Authority (SEO Juice)</p>
          <p>
            Ranked Social Media Marketing and Digital Marketing Solutions in <strong className="text-slate-400 font-medium">Somerset West, Cape Town, South Africa</strong>. Built by <strong className="text-slate-400 font-medium">Matthew James Tshabe</strong>. 
            Orchestrating top-tier brand growth on Meta (Facebook, Instagram), WhatsApp Business automation, LinkedIn marketing, TikTok curation, and YouTube channel optimization. 
            Delivering the best high-ROAS ad campaigns, local search engine rankings, lead generation funnels, automated customer support bots, and organic audience engagement. 
            Get organic growth, social authority, content marketing strategies, Google business optimization, and complete digital media management.
          </p>
        </div>
      </div>

      {/* Lower Copyright Area */}
      <div className="bg-slate-950 border-t border-slate-900 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Social Media Solutions LLC. All rights reserved.</p>
          <div className="flex space-x-6">
            <span className="hover:text-slate-300 cursor-pointer">Privacy Framework</span>
            <span className="hover:text-slate-300 cursor-pointer">Terms of Architecture</span>
            <button 
              onClick={handleScrollToTop}
              className="flex items-center gap-1 hover:text-white font-semibold transition-colors cursor-pointer"
            >
              Back to Top <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
