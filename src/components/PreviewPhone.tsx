import { Platform } from "../types";
import { MessageSquare, Heart, MessageCircle, Send, Bookmark, ThumbsUp, MoreHorizontal, ShieldCheck, Share, Bell, Play } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface PreviewPhoneProps {
  platform: Platform;
}

export default function PreviewPhone({ platform }: PreviewPhoneProps) {
  // Return different interactive templates inside the phone depending on active platform
  const renderPhoneContent = () => {
    switch (platform.id) {
      case "whatsapp":
        return (
          <div className="flex flex-col h-full bg-slate-50 font-sans">
            {/* WhatsApp Header */}
            <div className="bg-[#075E54] text-white px-4 py-3 pt-4 flex items-center justify-between shadow-sm">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-[#075E54] font-bold text-xs shadow">
                  SMS
                </div>
                <div>
                  <h4 className="text-sm font-semibold leading-tight">Solutions Assistant</h4>
                  <div className="flex items-center space-x-1">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-ping" />
                    <span className="text-[10px] text-emerald-100 font-medium">online & active</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3 text-emerald-100">
                <div className="w-4 h-4 rounded-full bg-emerald-700/50 flex items-center justify-center text-xs">✓</div>
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-200" />
              </div>
            </div>

            {/* Chat Body */}
            <div className="flex-1 p-3 space-y-3.5 overflow-y-auto bg-[#E5DDD5] relative" style={{ backgroundImage: "radial-gradient(#dfdcd6 1px, transparent 1px)", backgroundSize: "16px 16px" }}>
              <div className="text-center">
                <span className="bg-white/85 text-slate-500 text-[10px] px-2 py-0.5 rounded shadow-sm font-medium">
                  TODAY
                </span>
              </div>

              {/* Incoming Message */}
              <motion.div
                initial={{ opacity: 0, x: -10, y: 10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                key={`wa-in-${platform.id}`}
                className="max-w-[85%] bg-white rounded-2xl rounded-tl-none p-3 shadow-sm text-slate-800 text-xs leading-relaxed"
              >
                <p className="font-semibold text-[#075E54] text-[10px] mb-1">AUTOMATED DEMO</p>
                <p>{platform.mockupBubble}</p>
                <div className="text-right text-[9px] text-slate-400 mt-1">
                  10:42 AM
                </div>
              </motion.div>

              {/* User Reply Option */}
              <motion.div
                initial={{ opacity: 0, x: 10, y: 10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 0.5 }}
                key={`wa-out-${platform.id}`}
                className="max-w-[85%] bg-[#DCF8C6] rounded-2xl rounded-tr-none p-3 shadow-sm text-slate-800 text-xs ml-auto leading-relaxed"
              >
                <p className="font-semibold text-emerald-800 text-[10px] mb-1">PROSPECT</p>
                <p>Wow, this is fast! Can we schedule a strategy callback for our e-commerce business?</p>
                <div className="text-right text-[9px] text-emerald-600/70 mt-1 flex items-center justify-end space-x-1">
                  <span>10:43 AM</span>
                  <span className="text-blue-500 text-[11px]">✓✓</span>
                </div>
              </motion.div>

              {/* Bot Reply Option */}
              <motion.div
                initial={{ opacity: 0, x: -10, y: 10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 1.2 }}
                key={`wa-bot-${platform.id}`}
                className="max-w-[85%] bg-white rounded-2xl rounded-tl-none p-3 shadow-sm text-slate-800 text-xs leading-relaxed border-l-4 border-indigo-500"
              >
                <p className="font-semibold text-indigo-600 text-[10px] mb-1">SMS BOT ENGINE</p>
                <p>Absolutely! 🗓️ Let me lock in a time slot. Choose your preferred day:</p>
                <div className="mt-2 flex flex-col gap-1.5">
                  <button className="bg-indigo-50 text-indigo-700 hover:bg-indigo-100 py-1.5 px-2.5 rounded-lg text-[11px] font-semibold text-left border border-indigo-100 transition-colors">
                    📅 Tomorrow at 2:00 PM
                  </button>
                  <button className="bg-indigo-50 text-indigo-700 hover:bg-indigo-100 py-1.5 px-2.5 rounded-lg text-[11px] font-semibold text-left border border-indigo-100 transition-colors">
                    📅 Thursday at 10:00 AM
                  </button>
                </div>
              </motion.div>
            </div>

            {/* Input Footer */}
            <div className="bg-white p-2 border-t border-slate-100 flex items-center space-x-2">
              <div className="flex-1 bg-slate-100 rounded-full px-3 py-1.5 text-slate-400 text-xs flex items-center justify-between">
                <span>Type a message...</span>
                <span className="text-lg">📎</span>
              </div>
              <div className="w-8 h-8 rounded-full bg-[#128C7E] flex items-center justify-center text-white text-sm shadow">
                <Send className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        );

      case "facebook":
        return (
          <div className="flex flex-col h-full bg-slate-100 font-sans">
            {/* Facebook Header */}
            <div className="bg-white border-b border-slate-200 px-3.5 py-2.5 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-xl font-black text-[#1877F2] tracking-tighter">facebook</span>
              </div>
              <div className="flex space-x-1.5">
                <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 text-xs">🔍</div>
                <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 text-xs">💬</div>
              </div>
            </div>

            {/* Scrollable Feed */}
            <div className="flex-1 overflow-y-auto p-2.5 space-y-2.5">
              <div className="bg-white rounded-xl shadow-sm border border-slate-200/60 p-3">
                {/* Meta Sponsor Tag */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-9 h-9 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-xs">
                      SMS
                    </div>
                    <div>
                      <div className="flex items-center space-x-1">
                        <span className="text-xs font-bold text-slate-900">Social Media Solutions</span>
                        <ShieldCheck className="w-3.5 h-3.5 text-blue-500 fill-blue-500" />
                      </div>
                      <span className="text-[10px] text-slate-500 font-medium">Sponsored · 🌐</span>
                    </div>
                  </div>
                  <MoreHorizontal className="w-4 h-4 text-slate-400" />
                </div>

                {/* Ad Content */}
                <p className="text-xs text-slate-800 mb-3 leading-relaxed">
                  🚀 {platform.mockupBubble} Stop wasting budget on unqualified impressions. Get actual, verified phone numbers & direct WhatsApp leads on autopilot.
                </p>

                {/* Ad Image / Graphic Block */}
                <div className="relative rounded-lg overflow-hidden bg-gradient-to-br from-indigo-500 to-indigo-800 text-white p-4 min-h-[140px] flex flex-col justify-between shadow-inner">
                  <div className="absolute top-2 right-2 bg-black/30 backdrop-blur-md px-2 py-0.5 rounded text-[8px] tracking-wide font-mono uppercase">
                    Conversion-Optimized Ad
                  </div>
                  <div className="mt-4">
                    <p className="text-xs font-mono text-indigo-200 font-bold uppercase tracking-widest leading-none">STRATEGY MATRIX</p>
                    <h3 className="text-base font-extrabold tracking-tight mt-1 leading-snug">
                      SCALE CLIENT LEADS TO 10X
                    </h3>
                  </div>
                  <div className="flex items-center justify-between bg-white/10 backdrop-blur-sm p-2 rounded-lg mt-3 border border-white/10">
                    <div>
                      <p className="text-[9px] text-indigo-100 uppercase font-semibold leading-none">Free Proposal</p>
                      <p className="text-[11px] font-bold mt-0.5 leading-none">Get Your Free Campaign Roadmap</p>
                    </div>
                    <span className="bg-white text-indigo-700 text-[10px] font-bold px-3 py-1 rounded shadow">
                      Apply
                    </span>
                  </div>
                </div>

                {/* Engagement Bar */}
                <div className="flex items-center justify-between py-2 border-b border-slate-100 text-slate-500 text-[10px] mt-2">
                  <span className="flex items-center space-x-1">
                    <span className="bg-blue-500 text-white rounded-full p-0.5 text-[8px]">👍</span>
                    <span className="bg-red-500 text-white rounded-full p-0.5 text-[8px]">❤️</span>
                    <span className="font-medium text-slate-700">1,482 Likes</span>
                  </span>
                  <span>92 Comments · 34 Shares</span>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-around pt-2 text-slate-600 text-xs font-medium">
                  <span className="flex items-center space-x-1"><ThumbsUp className="w-3.5 h-3.5" /> <span>Like</span></span>
                  <span className="flex items-center space-x-1"><MessageCircle className="w-3.5 h-3.5" /> <span>Comment</span></span>
                  <span className="flex items-center space-x-1"><Share className="w-3.5 h-3.5" /> <span>Share</span></span>
                </div>
              </div>
            </div>
          </div>
        );

      case "instagram":
        return (
          <div className="flex flex-col h-full bg-white font-sans text-slate-900">
            {/* Instagram Header */}
            <div className="px-3 py-2.5 border-b border-slate-100 flex items-center justify-between">
              <span className="text-base font-semibold tracking-tight">Instagram</span>
              <div className="flex items-center space-x-3 text-slate-800">
                <Heart className="w-4 h-4" />
                <MessageSquare className="w-4 h-4" />
              </div>
            </div>

            {/* Feed View */}
            <div className="flex-1 overflow-y-auto">
              {/* Creator Info */}
              <div className="flex items-center justify-between p-3">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-[1.5px]">
                    <div className="w-full h-full rounded-full bg-white p-[1px]">
                      <div className="w-full h-full rounded-full bg-indigo-600 text-white flex items-center justify-center text-[10px] font-bold">
                        SMS
                      </div>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-bold leading-tight">social_solutions_agency</p>
                    <p className="text-[9px] text-slate-500 leading-none">Sponsored</p>
                  </div>
                </div>
                <MoreHorizontal className="w-4 h-4 text-slate-400" />
              </div>

              {/* Graphic Block */}
              <div className="aspect-square bg-gradient-to-tr from-purple-900 via-violet-800 to-pink-700 relative flex flex-col justify-between p-4 text-white">
                <span className="self-end bg-black/40 text-[9px] px-2 py-0.5 rounded-full backdrop-blur-sm tracking-widest uppercase">REEL FORMAT</span>
                <div className="space-y-1.5">
                  <div className="inline-flex items-center bg-indigo-500/30 backdrop-blur-md border border-white/20 px-2 py-0.5 rounded text-[9px] font-bold">
                    🔥 VIRAL HOOK FORMULA
                  </div>
                  <h3 className="text-lg font-black tracking-tight leading-snug">
                    3 Mistakes Curing Your Engagement Rates
                  </h3>
                  <p className="text-[10px] text-slate-200">Watch the break-down on our profile.</p>
                </div>
                <div className="flex items-center justify-between bg-black/25 backdrop-blur-sm p-2 rounded-xl border border-white/10">
                  <span className="text-[10px] font-bold">Learn Our Full Content Blueprint</span>
                  <span className="bg-white text-slate-900 text-[9px] font-bold px-2.5 py-1 rounded-md">View Link</span>
                </div>
              </div>

              {/* Action Icons */}
              <div className="p-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3.5 text-slate-800">
                    <Heart className="w-4.5 h-4.5 text-rose-500 fill-rose-500" />
                    <MessageCircle className="w-4.5 h-4.5" />
                    <Send className="w-4.5 h-4.5" />
                  </div>
                  <Bookmark className="w-4.5 h-4.5" />
                </div>

                {/* Likes / Captions */}
                <p className="text-xs font-bold text-slate-900 mb-1">Liked by growth_master and 3,104 others</p>
                <p className="text-xs text-slate-800 leading-relaxed">
                  <span className="font-bold mr-1.5">social_solutions_agency</span>
                  {platform.mockupBubble} Reach your ideal core demographics seamlessly... <span className="text-slate-500">more</span>
                </p>
                <p className="text-[10px] text-slate-400 mt-1 uppercase font-medium">2 hours ago</p>
              </div>
            </div>
          </div>
        );

      case "linkedin":
        return (
          <div className="flex flex-col h-full bg-[#f3f4f6] font-sans text-slate-900">
            {/* LinkedIn Header */}
            <div className="bg-white px-3.5 py-2 flex items-center justify-between border-b border-slate-200">
              <div className="flex items-center space-x-2.5">
                <span className="text-lg font-extrabold text-[#0077B5] tracking-tight">in</span>
                <div className="bg-slate-100 rounded px-2 py-1 text-[10px] text-slate-400 flex items-center">
                  <span>Search...</span>
                </div>
              </div>
              <Bell className="w-4 h-4 text-slate-600" />
            </div>

            {/* Scrollable Feed */}
            <div className="flex-1 overflow-y-auto p-2">
              <div className="bg-white rounded-lg p-3 shadow-sm border border-slate-200/50">
                {/* Profile Link */}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-9 h-9 rounded-full bg-slate-800 text-white flex items-center justify-center font-bold text-xs">
                      SMS
                    </div>
                    <div>
                      <div className="flex items-center space-x-1">
                        <span className="text-xs font-bold text-slate-900">Social Media Solutions</span>
                        <span className="text-[10px] text-indigo-600 font-semibold">· 1st</span>
                      </div>
                      <p className="text-[9px] text-slate-500 leading-tight">Scale-up B2B Growth Agency for Tech & E-commerce</p>
                      <p className="text-[9px] text-slate-400">1d · Edited · 🌐</p>
                    </div>
                  </div>
                  <button className="text-[11px] font-bold text-[#0077B5] hover:text-blue-700">
                    + Follow
                  </button>
                </div>

                {/* Post body */}
                <p className="text-xs text-slate-800 mb-3 leading-relaxed">
                  {platform.mockupBubble}
                  <br /><br />
                  Average B2B lead generation relies on stale databases. Our client-specific automated outreach profiles establish high-integrity partnerships directly at the executive level.
                </p>

                {/* Article Block */}
                <div className="border border-slate-200 rounded-lg overflow-hidden bg-slate-50">
                  <div className="p-3">
                    <span className="text-[8px] font-bold uppercase tracking-wider text-[#0077B5]">ENTERPRISE PLAYBOOK</span>
                    <h4 className="text-xs font-bold text-slate-900 mt-1">
                      How to scale cold-contact conversions to 28% warm booking rate.
                    </h4>
                    <p className="text-[10px] text-slate-500 mt-1 leading-snug">socialsolutions.com · 5 min read</p>
                  </div>
                </div>

                {/* Reaction Counter */}
                <div className="flex items-center justify-between py-1.5 border-b border-slate-100 mt-2 text-slate-500 text-[10px]">
                  <span>👍 💡 ❤️ 412 reactions</span>
                  <span>14 comments</span>
                </div>

                {/* Interaction Row */}
                <div className="flex justify-between pt-2 text-slate-600 text-xs font-medium">
                  <span className="flex items-center space-x-1"><ThumbsUp className="w-3.5 h-3.5" /> <span>Like</span></span>
                  <span className="flex items-center space-x-1"><MessageSquare className="w-3.5 h-3.5" /> <span>Comment</span></span>
                  <span className="flex items-center space-x-1"><Send className="w-3.5 h-3.5" /> <span>Send</span></span>
                </div>
              </div>
            </div>
          </div>
        );

      case "youtube":
        return (
          <div className="flex flex-col h-full bg-[#0F0F0F] text-white font-sans">
            {/* YouTube Header */}
            <div className="px-3 py-2 flex items-center justify-between border-b border-zinc-800">
              <div className="flex items-center space-x-1">
                <span className="w-5 h-3.5 bg-red-600 rounded flex items-center justify-center text-[8px] font-black">▶</span>
                <span className="text-xs font-bold tracking-tight">YouTube</span>
              </div>
              <div className="flex space-x-3.5 text-zinc-300 text-xs">
                <span>🔍</span>
                <span>👤</span>
              </div>
            </div>

            {/* Feed/Watch Section */}
            <div className="flex-1 overflow-y-auto">
              {/* Video Player */}
              <div className="aspect-video bg-zinc-900 relative flex items-center justify-center group overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-red-900/40 via-transparent to-black" />
                <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center text-white shadow-lg shadow-red-900/50 group-hover:scale-110 transition-transform">
                  <Play className="w-6 h-6 fill-white ml-0.5" />
                </div>
                <div className="absolute bottom-2 left-2 bg-black/60 px-1.5 py-0.5 rounded text-[8px] font-mono">
                  12:40
                </div>
              </div>

              {/* Video Info */}
              <div className="p-3">
                <h3 className="text-xs font-bold leading-snug">
                  The Complete 2026 Social Ads Blueprint: Stop Burning Ad Dollars
                </h3>
                <p className="text-[10px] text-zinc-400 mt-1">
                  124k views · 2 weeks ago · #growth #marketing
                </p>

                {/* Channel Box */}
                <div className="flex items-center justify-between bg-zinc-900/60 p-2 rounded-xl mt-3 border border-zinc-800">
                  <div className="flex items-center space-x-2">
                    <div className="w-7 h-7 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-[10px]">
                      SMS
                    </div>
                    <div>
                      <p className="text-[11px] font-bold">Social Media Solutions</p>
                      <p className="text-[9px] text-zinc-400">14.8k subscribers</p>
                    </div>
                  </div>
                  <button className="bg-white text-black text-[10px] font-bold px-3 py-1 rounded-full">
                    Subscribe
                  </button>
                </div>

                {/* Subtitle/Description excerpt */}
                <div className="bg-zinc-950 p-2.5 rounded-lg mt-3 border border-zinc-900 text-[11px] text-zinc-300 leading-relaxed">
                  <p className="font-bold mb-1">Description excerpt:</p>
                  <p className="text-[10px] text-zinc-400">
                    {platform.mockupBubble} In this deep-dive, we break down exactly how we built automated funnels generating consistent 4.2x ROAS campaigns.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="relative mx-auto max-w-[280px] sm:max-w-[300px]">
      {/* Decorative background glow matching the brand colors */}
      <div
        className="absolute inset-0 bg-gradient-to-tr filter blur-2xl opacity-20 rounded-3xl -z-10 transition-all duration-500"
        style={{ backgroundColor: platform.brandColor }}
      />

      {/* Phone Case Outer Border */}
      <div className="border-4 border-slate-900 rounded-[36px] bg-slate-950 p-2 shadow-2xl relative">
        {/* Top Notch/Speaker Ear */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-4 bg-slate-900 rounded-full z-20 flex items-center justify-center">
          <div className="w-10 h-1 bg-zinc-800 rounded-full" />
        </div>

        {/* Screen Bezel Area */}
        <div className="rounded-[28px] overflow-hidden bg-slate-950 border border-slate-850 h-[480px] relative flex flex-col">
          {/* Status Bar */}
          <div className="bg-transparent h-6 text-[10px] text-slate-500 flex items-center justify-between px-5 pt-1.5 z-10 font-mono">
            <span>9:41</span>
            <div className="flex items-center space-x-1.5">
              <span>📶</span>
              <span>🔋</span>
            </div>
          </div>

          {/* Dynamic Content Frame with AnimatePresence */}
          <div className="flex-1 relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={platform.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 flex flex-col h-full"
              >
                {renderPhoneContent()}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Home Indicator pill */}
          <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-24 h-1 bg-slate-400/50 rounded-full z-10" />
        </div>
      </div>
    </div>
  );
}
