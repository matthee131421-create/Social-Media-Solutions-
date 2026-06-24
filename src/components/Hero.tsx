import { motion } from "motion/react";
import { ArrowRight, Star, Sparkles, TrendingUp, CheckCircle } from "lucide-react";
import socialMediaDashboard from "../assets/images/social_media_dashboard_1782258725128.jpg";

interface HeroProps {
  onCtaClick: () => void;
  onExploreClick: () => void;
}

export default function Hero({ onCtaClick, onExploreClick }: HeroProps) {
  return (
    <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 bg-slate-950 overflow-hidden">
      {/* Decorative Gradients / Nebulas */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-indigo-600/10 rounded-full filter blur-[150px] -z-10 animate-pulse duration-5000" />
      <div className="absolute bottom-10 right-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full filter blur-[120px] -z-10 animate-pulse duration-3000" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Tagline / Pill */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-indigo-500/10 border border-indigo-500/25 px-4 py-1.5 rounded-full text-xs font-semibold text-indigo-400 tracking-wide mb-6"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>EXPERT META, WHATSAPP, AND SOCIAL ARCHITECTURE</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-sans text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.1] mb-6"
          >
            We Build High-Converting{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-500">
              Social Media Engines
            </span>{" "}
            For Modern Brands
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed max-w-3xl mx-auto mb-10"
          >
            From targeted Meta campaigns and viral Instagram reels to automated WhatsApp Sales 
            Bots, we orchestrate end-to-end digital pipelines that turn random scrollers into highly profitable long-term customers.
          </motion.p>

          {/* Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <button
              onClick={onCtaClick}
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-2xl text-base font-semibold text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 shadow-xl shadow-indigo-500/10 transition-all duration-200 cursor-pointer group"
            >
              Accelerate Your Revenue
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={onExploreClick}
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-2xl text-base font-semibold text-slate-200 bg-slate-900 border border-slate-800 hover:bg-slate-800 hover:text-white transition-all cursor-pointer"
            >
              Explore Interactive ROI Tool
            </button>
          </motion.div>

          {/* Live System Picture Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="relative max-w-4xl mx-auto mb-20 group"
          >
            {/* Ambient decorative glow around the picture */}
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-[24px] blur-lg opacity-25 group-hover:opacity-35 transition duration-500" />
            
            <div className="relative rounded-[22px] overflow-hidden border border-slate-800 bg-slate-950/80 shadow-2xl">
              {/* Window Header */}
              <div className="bg-slate-900/90 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="bg-slate-950/80 px-4 py-1 rounded-md text-[10px] font-mono text-slate-500 border border-slate-800/60 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>somerset_west_studio_session.live</span>
                </div>
                <div className="w-12" />
              </div>

              {/* The Dashboard picture */}
              <div className="relative overflow-hidden aspect-[16/9]">
                <img
                  src={socialMediaDashboard}
                  alt="Sleek digital marketing campaign dashboard and dual monitor setup overlooking mountains in Somerset West office"
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
                {/* Visual dark gradient overlay on image */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-40" />
              </div>
            </div>
          </motion.div>

          {/* Social Proof Trust Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-10 border-t border-slate-900 text-center max-w-3xl mx-auto"
          >
            <div className="flex flex-col items-center justify-center p-3">
              <span className="font-sans text-3xl font-extrabold text-white tracking-tight">10M+</span>
              <span className="text-xs font-medium text-slate-400 mt-1 uppercase tracking-wider">Reach Driven</span>
            </div>
            <div className="flex flex-col items-center justify-center p-3">
              <span className="font-sans text-3xl font-extrabold text-white tracking-tight">250%</span>
              <span className="text-xs font-medium text-slate-400 mt-1 uppercase tracking-wider">Average Ad ROI</span>
            </div>
            <div className="flex flex-col items-center justify-center p-3">
              <span className="font-sans text-3xl font-extrabold text-white tracking-tight">24/7</span>
              <span className="text-xs font-medium text-slate-400 mt-1 uppercase tracking-wider">Automated Support</span>
            </div>
            <div className="flex flex-col items-center justify-center p-3">
              <div className="flex items-center text-amber-500 space-x-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-500" />
                ))}
              </div>
              <span className="text-xs font-medium text-slate-400 mt-2.5 uppercase tracking-wider">Client Trust Score</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
