import { useState } from "react";
import { Camera, Play, Sparkles, TrendingUp, ShieldCheck, MapPin, Eye, Award, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import founderPortrait from "../assets/images/founder_portrait_1782258738182.jpg";
import socialStudioSetup from "../assets/images/social_studio_setup_1782259485621.jpg";
import instagramCampaignAd from "../assets/images/instagram_campaign_ad_1782259500578.jpg";
import socialMediaDashboard from "../assets/images/social_media_dashboard_1782258725128.jpg";

export default function CertificateShowcase() {
  const [activeTab, setActiveTab] = useState<"studio" | "campaigns" | "center">("studio");
  const [showLightbox, setShowLightbox] = useState(false);

  const galleryItems = {
    studio: {
      image: socialStudioSetup,
      title: "Somerset West Production Studio",
      subtitle: "High-Definition Visual Content Creation",
      badge: "In-House Creative Staging",
      description: "Equipped with professional cinema-grade camera rigs, studio lighting, and audio gear to film high-retention short-form videos and viral social reels.",
      features: [
        "4K Multi-angle camera setups",
        "Calibrated dynamic studio illumination",
        "Expert short-form video editing pipelines"
      ]
    },
    campaigns: {
      image: instagramCampaignAd,
      title: "High-ROAS Campaign Delivery",
      subtitle: "Scroll-Stopping Social Architectures",
      badge: "Targeted Paid Acquisition",
      description: "Custom digital ads designed to trigger immediate engagement, drive targeted link clicks, and lock in qualified customer conversions across Meta and TikTok.",
      features: [
        "High-CTR graphic and video ad formats",
        "A/B multivariate demographic modeling",
        "Retargeting funnels with rapid lead captures"
      ]
    },
    center: {
      image: socialMediaDashboard,
      title: "Campaign Command Center",
      subtitle: "Real-Time ROI Modeling & Performance Auditing",
      badge: "Data-Driven Analytics",
      description: "Our digital strategy command deck where we run live-market campaign monitoring, analytics audits, and WhatsApp automation workflows for our clients.",
      features: [
        "Advanced pixel and event tracking setup",
        "Omnichannel dashboard metrics sync",
        "Interactive chatbot flow testing"
      ]
    }
  };

  const selectedItem = galleryItems[activeTab];

  return (
    <section className="py-20 bg-slate-950 relative overflow-hidden border-t border-slate-900" id="studio-gallery">
      {/* Visual background details */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/10 px-3.5 py-1 rounded-full inline-flex items-center gap-1.5 border border-indigo-500/20">
            <Camera className="w-3.5 h-3.5" /> Somerset West Content Studio & Work
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight text-white mt-4 mb-5">
            Our Active Campaigns & Creative Infrastructure
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Our strategic workflows are directed by certified professionals operating out of Somerset West, Cape Town. Explore our active marketing setups, camera studio, and ROI command decks.
          </p>
        </div>

        {/* Studio Showcase Block */}
        <div className="max-w-5xl mx-auto bg-slate-900/40 backdrop-blur-md rounded-3xl border border-slate-800/80 shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12">
          {/* Strategist Info - Left Side */}
          <div className="md:col-span-5 bg-gradient-to-br from-slate-950 to-indigo-950 p-8 text-white flex flex-col justify-between relative border-r border-slate-850">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-transparent pointer-events-none" />
            
            <div className="space-y-6 relative z-10">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full text-xs font-mono font-semibold text-indigo-300">
                <ShieldCheck className="w-3.5 h-3.5" /> Campaign Architect
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-indigo-500/30 shadow-lg shrink-0 bg-slate-900">
                  <img
                    src={founderPortrait}
                    alt="Matthew James Tshabe"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="space-y-1">
                  <h3 className="font-sans text-xl font-extrabold tracking-tight leading-tight text-white">
                    Matthew James Tshabe
                  </h3>
                  <p className="text-xs font-mono text-slate-400 tracking-wide uppercase">
                    Lead Media Strategist & Founder
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Expert in high-impact social system architectures, user acquisition modeling, and automated brand optimization campaigns for small to enterprise operations in South Africa.
              </p>
            </div>

            {/* Strategic Authority Indicators */}
            <div className="pt-10 space-y-4 relative z-10 border-t border-slate-850 mt-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-indigo-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-slate-500">Service Base</p>
                  <p className="text-xs font-bold text-slate-200">Somerset West, Cape Town</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-emerald-400">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-slate-500">Primary Objective</p>
                  <p className="text-xs font-bold text-slate-200">High-ROAS Client Acquisition</p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Media Center - Right Side */}
          <div className="md:col-span-7 p-6 sm:p-10 flex flex-col justify-between bg-slate-950/20">
            <div className="space-y-6">
              {/* Tabs selector */}
              <div className="flex flex-wrap gap-2 p-1 bg-slate-900/60 border border-slate-800 rounded-xl">
                <button
                  onClick={() => setActiveTab("studio")}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                    activeTab === "studio"
                      ? "bg-indigo-600 text-white shadow-md"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Creative Studio
                </button>
                <button
                  onClick={() => setActiveTab("campaigns")}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                    activeTab === "campaigns"
                      ? "bg-indigo-600 text-white shadow-md"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Live Campaigns
                </button>
                <button
                  onClick={() => setActiveTab("center")}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                    activeTab === "center"
                      ? "bg-indigo-600 text-white shadow-md"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Command Deck
                </button>
              </div>

              {/* Dynamic content showing the selected picture */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-4"
                >
                  {/* Interactive Picture Container with Zoom Hover */}
                  <div 
                    onClick={() => setShowLightbox(true)}
                    className="relative rounded-2xl overflow-hidden aspect-[16/9] border border-slate-800 cursor-zoom-in group bg-slate-900"
                  >
                    <img
                      src={selectedItem.image}
                      alt={selectedItem.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />
                    
                    {/* Floating badge inside image */}
                    <span className="absolute top-3 left-3 bg-indigo-600/90 text-white text-[9px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-md border border-indigo-500/30 backdrop-blur-sm">
                      {selectedItem.badge}
                    </span>

                    {/* Expand/Preview Prompt on hover */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="bg-slate-950/80 backdrop-blur-md px-4 py-2.5 rounded-xl border border-slate-700/60 flex items-center gap-1.5 text-xs font-bold text-white shadow-xl">
                        <Eye className="w-4 h-4 text-indigo-400" />
                        <span>View Large Image</span>
                      </div>
                    </div>
                  </div>

                  {/* Captions and details */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest">
                      {selectedItem.subtitle}
                    </h4>
                    <h3 className="text-xl font-extrabold tracking-tight text-white leading-tight">
                      {selectedItem.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {selectedItem.description}
                    </p>
                  </div>

                  {/* Checklist features */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                    {selectedItem.features.map((item, idx) => (
                      <div key={idx} className="bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/60 flex items-start gap-2">
                        <span className="text-emerald-400 text-xs shrink-0 mt-0.5">✓</span>
                        <span className="text-[11px] text-slate-300 font-medium leading-tight">{item}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal for HD viewing */}
      <AnimatePresence>
        {showLightbox && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLightbox(false)}
              className="absolute inset-0 bg-slate-950/90 backdrop-blur-md"
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative max-w-4xl w-full rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-2xl z-10"
            >
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                className="w-full h-auto object-contain max-h-[80vh]"
                referrerPolicy="no-referrer"
              />
              
              <div className="p-4 sm:p-6 bg-slate-900/90 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] font-mono text-indigo-400 uppercase tracking-widest block font-bold">{selectedItem.badge}</span>
                  <h3 className="text-base sm:text-lg font-extrabold text-white mt-0.5">{selectedItem.title}</h3>
                </div>
                <button
                  onClick={() => setShowLightbox(false)}
                  className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition-all cursor-pointer"
                >
                  Close Preview
                </button>
              </div>

              {/* Close Button top-right */}
              <button
                onClick={() => setShowLightbox(false)}
                className="absolute top-4 right-4 bg-slate-950/80 hover:bg-slate-900 text-white p-2 rounded-full border border-slate-800 transition-colors cursor-pointer"
              >
                ✕
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
