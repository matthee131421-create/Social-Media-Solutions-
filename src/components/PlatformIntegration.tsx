import { useState } from "react";
import { Platform } from "../types";
import { PLATFORMS } from "../data";
import PreviewPhone from "./PreviewPhone";
import { CheckCircle, ArrowRight, MessageSquare, Heart, ShieldCheck, Star } from "lucide-react";
import { motion } from "motion/react";

export default function PlatformIntegration() {
  const [activeTab, setActiveTab] = useState<string>("whatsapp");

  const currentPlatform = PLATFORMS.find((p) => p.id === activeTab) || PLATFORMS[0];

  return (
    <section id="platforms" className="py-20 bg-slate-950 border-y border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/10 px-3.5 py-1 rounded-full border border-indigo-500/20">
            Channel Management
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight text-white mt-4 mb-5">
            Dominate Every Social Pipeline
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            We don't do generic posts. We architect custom solutions optimized for the unique algorithm 
            and audience behaviors of each core platform.
          </p>
        </div>

        {/* Tab Buttons row - Styled Brand Logos with interactive lifelike animations */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-12">
          {PLATFORMS.map((platform) => {
            const isActive = activeTab === platform.id;
            return (
              <motion.button
                key={platform.id}
                onClick={() => setActiveTab(platform.id)}
                whileHover={{ 
                  scale: 1.05, 
                  y: -3,
                  boxShadow: `0 10px 25px -5px ${platform.brandColor}25`
                }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                className={`flex items-center space-x-2.5 px-5 py-3.5 rounded-2xl text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 relative overflow-hidden cursor-pointer ${
                  isActive
                    ? "bg-slate-900 text-white shadow-xl scale-102 border-l border-slate-800"
                    : "bg-slate-900/40 text-slate-400 hover:bg-slate-900 border border-slate-800/80 hover:text-white"
                }`}
                style={{
                  borderLeft: isActive ? `4.5px solid ${platform.brandColor}` : undefined,
                  boxShadow: isActive ? `0 12px 30px -10px ${platform.brandColor}50` : undefined
                }}
              >
                {/* Active pulse background halo */}
                {isActive && (
                  <span className="absolute inset-0 bg-gradient-to-r opacity-5 pointer-events-none" 
                        style={{ backgroundImage: `linear-gradient(to right, ${platform.brandColor}, transparent)` }} />
                )}

                {/* Pulsating live dot indicator to capture immediate attention */}
                <span className="absolute top-2 right-2 flex h-2 w-2">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                    platform.id === "whatsapp" ? "bg-emerald-400" :
                    platform.id === "facebook" ? "bg-blue-400" :
                    platform.id === "instagram" ? "bg-pink-400" :
                    platform.id === "linkedin" ? "bg-cyan-400" : "bg-red-400"
                  }`} />
                  <span className={`relative inline-flex rounded-full h-2 w-2 ${
                    platform.id === "whatsapp" ? "bg-emerald-500" :
                    platform.id === "facebook" ? "bg-blue-500" :
                    platform.id === "instagram" ? "bg-pink-500" :
                    platform.id === "linkedin" ? "bg-cyan-500" : "bg-red-500"
                  }`} />
                </span>

                {/* Animated Logo Container */}
                <motion.div 
                  animate={isActive ? { 
                    scale: [1, 1.15, 1, 1.15, 1],
                    rotate: [0, -5, 5, -5, 0]
                  } : { scale: 1 }}
                  transition={{ 
                    repeat: Infinity, 
                    repeatDelay: 4,
                    duration: 1.2
                  }}
                  className="w-5.5 h-5.5 rounded-md flex items-center justify-center shrink-0"
                  style={{ color: isActive ? platform.brandColor : "#64748b" }}
                  dangerouslySetInnerHTML={{ __html: platform.logoSvg }}
                />
                <span className="relative z-10 font-sans font-bold">{platform.name}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Dynamic Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-slate-900/30 backdrop-blur-md p-6 sm:p-10 rounded-3xl border border-slate-800/80">
          {/* Platform Info Block - 7 cols */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2.5">
              <div 
                className="w-10 h-10 rounded-xl flex items-center justify-center shadow-md border border-slate-800"
                style={{ 
                  backgroundColor: `${currentPlatform.brandColor}15`, 
                  color: currentPlatform.brandColor 
                }}
                dangerouslySetInnerHTML={{ __html: currentPlatform.logoSvg }}
              />
              <div>
                <h3 className="font-sans text-2xl sm:text-3xl font-bold text-white">
                  {currentPlatform.name} Solutions
                </h3>
                <p className="text-xs font-mono text-slate-400 uppercase tracking-widest">
                  Integrated channel strategy
                </p>
              </div>
            </div>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {currentPlatform.description}
            </p>

            {/* Checklist */}
            <div className="space-y-3.5 pt-2">
              <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widest">Core Capabilities:</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentPlatform.capabilities.map((cap, i) => (
                  <div key={i} className="flex items-start space-x-2.5">
                    <CheckCircle 
                      className="w-4.5 h-4.5 mt-0.5 shrink-0" 
                      style={{ color: currentPlatform.brandColor }}
                    />
                    <span className="text-xs sm:text-sm font-medium text-slate-300">{cap}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Platform stats box */}
            <div className="bg-slate-950/80 rounded-2xl p-4.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border border-slate-800">
              <div>
                <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-wider">
                  Expected Impact
                </span>
                <p className="text-xs text-slate-400 mt-0.5">
                  Avg. performance improvements recorded by clients
                </p>
              </div>
              <div className="flex items-baseline space-x-1 shrink-0">
                <span className="text-2xl sm:text-3xl font-extrabold text-white">
                  {currentPlatform.id === "whatsapp" ? "60%" : currentPlatform.id === "facebook" ? "4.2x" : currentPlatform.id === "instagram" ? "+340%" : currentPlatform.id === "linkedin" ? "28%" : "124k"}
                </span>
                <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                  {currentPlatform.id === "whatsapp" ? "Time Saved" : currentPlatform.id === "facebook" ? "ROAS Boost" : currentPlatform.id === "instagram" ? "Engagement" : currentPlatform.id === "Warm Replies" ? "Replies" : "Views Avg"}
                </span>
              </div>
            </div>
          </div>

          {/* Phone Preview column - 5 cols */}
          <div className="lg:col-span-5 flex justify-center">
            <PreviewPhone platform={currentPlatform} />
          </div>
        </div>
      </div>
    </section>
  );
}
