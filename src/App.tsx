/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Share2, Zap, Trophy, Shield, Users2, ArrowRight, Check } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PlatformIntegration from "./components/PlatformIntegration";
import Estimator from "./components/Estimator";
import CertificateShowcase from "./components/CertificateShowcase";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import { SERVICE_PLANS } from "./data";

export default function App() {
  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToEstimator = () => {
    const el = document.getElementById("estimator");
    if (el) {
      const offset = 85;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      window.scrollTo({
        top: elementRect - bodyRect - offset,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 antialiased selection:bg-indigo-600 selection:text-white relative">
      {/* Absolute ambient layout designs to make the page stand out */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none -z-10 opacity-35">
        <div className="absolute top-[800px] left-0 w-[450px] h-[450px] bg-indigo-500/10 rounded-full filter blur-[120px]" />
        <div className="absolute top-[1800px] right-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full filter blur-[140px]" />
        <div className="absolute top-[2800px] left-1/4 w-[600px] h-[600px] bg-emerald-500/5 rounded-full filter blur-[150px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20" />
      </div>

      {/* Navigation */}
      <Navbar />

      {/* Hero Header */}
      <Hero onCtaClick={scrollToContact} onExploreClick={scrollToEstimator} />

      {/* Social Platforms Showcase Hub */}
      <PlatformIntegration />

      {/* Interactive ROI Estimator */}
      <Estimator />

      {/* Verifiable Credentials & Accreditation */}
      <CertificateShowcase />

      {/* Why Us / Bento Grid of Advantages */}
      <section id="about" className="py-20 bg-slate-950 border-t border-slate-900/80 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/10 px-3.5 py-1 rounded-full border border-indigo-500/20">
              Why We Are Different
            </span>
            <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight text-white mt-4 mb-5">
              Engineered For Direct ROI, Not Vanity Metrics
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Most social media companies sell impressions and "likes" that don't pay your bills. We construct automated marketing networks that deliver tangible warm leads and revenue compounding.
            </p>
          </div>

          {/* Bento-style Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1 */}
            <div className="p-6 bg-slate-900/40 rounded-2xl border border-slate-800/80 space-y-4 hover:border-indigo-500/30 hover:shadow-[0_0_30px_rgba(99,102,241,0.06)] transition-all duration-300 group">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold border border-indigo-500/20 group-hover:scale-105 transition-transform">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="font-sans font-bold text-white text-base">
                Instant Chat Automations
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                We integrate custom interactive WhatsApp & Messenger flows with smart FAQ responders that instantly reply to buyer intent, converting traffic 24/7.
              </p>
            </div>

            {/* Card 2 */}
            <div className="p-6 bg-slate-900/40 rounded-2xl border border-slate-800/80 space-y-4 hover:border-emerald-500/30 hover:shadow-[0_0_30px_rgba(16,185,129,0.06)] transition-all duration-300 group">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold border border-emerald-500/20 group-hover:scale-105 transition-transform">
                <Trophy className="w-5 h-5" />
              </div>
              <h3 className="font-sans font-bold text-white text-base">
                Hyper-Targeted Demographics
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Utilizing detailed audience mapping matrices and custom API pixels, we serve your advertising assets exclusively to individuals displaying direct purchasing intent.
              </p>
            </div>

            {/* Card 3 */}
            <div className="p-6 bg-slate-900/40 rounded-2xl border border-slate-800/80 space-y-4 hover:border-sky-500/30 hover:shadow-[0_0_30px_rgba(14,165,233,0.06)] transition-all duration-300 group">
              <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center font-bold border border-sky-500/20 group-hover:scale-105 transition-transform">
                <Shield className="w-5 h-5" />
              </div>
              <h3 className="font-sans font-bold text-white text-base">
                Attribution & Security Guard
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                No blind spending. Every lead capture, ad click, and chatbot conversation is meticulously tracked in a unified dashboard, guaranteeing transparent ROI attribution.
              </p>
            </div>

            {/* Card 4 */}
            <div className="p-6 bg-slate-900/40 rounded-2xl border border-slate-800/80 space-y-4 hover:border-amber-500/30 hover:shadow-[0_0_30px_rgba(245,158,11,0.06)] transition-all duration-300 group">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold border border-amber-500/20 group-hover:scale-105 transition-transform">
                <Users2 className="w-5 h-5" />
              </div>
              <h3 className="font-sans font-bold text-white text-base">
                Creative Production House
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                We write hooks, record high-production value dynamic reels, edit YouTube scripts, and design high-CTR thumbnails to naturally align with platform algorithms.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing / Service packages */}
      <section id="pricing" className="py-20 bg-slate-950/60 border-t border-slate-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/10 px-3.5 py-1 rounded-full border border-indigo-500/20">
              Growth Investments
            </span>
            <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight text-white mt-4 mb-5">
              Transparent, Value-Backed Service Plans
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              No long-term lockups or ambiguous retainers. Choose a transparent flat-fee marketing roadmap optimized to hit your brand's specific monthly volume objectives.
            </p>
          </div>

          {/* Pricing cards grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
            {SERVICE_PLANS.map((plan, idx) => (
              <div
                key={idx}
                className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:scale-[1.01] ${
                  plan.recommended
                    ? "bg-slate-900 text-white shadow-2xl ring-4 ring-indigo-500/30 relative"
                    : "bg-slate-900/40 text-slate-100 border border-slate-800/80 shadow-md"
                }`}
              >
                {plan.recommended && (
                  <span className="absolute top-4 right-4 bg-indigo-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    Most Popular Choice
                  </span>
                )}

                <div className="space-y-6">
                  <div>
                    <h3 className={`text-lg font-bold ${plan.recommended ? "text-indigo-400" : "text-white"}`}>
                      {plan.name}
                    </h3>
                    <div className="flex items-baseline space-x-1 mt-3">
                      <span className="text-3xl sm:text-4xl font-black tracking-tight">{plan.price}</span>
                      <span className={`text-xs ${plan.recommended ? "text-slate-400" : "text-slate-500"}`}>
                        / {plan.period}
                      </span>
                    </div>
                  </div>

                  <hr className={plan.recommended ? "border-slate-800" : "border-slate-800/60"} />

                  {/* Feature checkmark list */}
                  <ul className="space-y-3.5">
                    {plan.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start space-x-2.5">
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          plan.recommended ? "bg-indigo-500/20 text-indigo-400" : "bg-emerald-500/10 text-emerald-400"
                        }`}>
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </div>
                        <span className={`text-xs sm:text-sm ${plan.recommended ? "text-slate-300" : "text-slate-300"}`}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <button
                    onClick={scrollToContact}
                    className={`w-full py-3 px-4 rounded-2xl text-xs sm:text-sm font-bold tracking-wide transition-colors cursor-pointer ${
                      plan.recommended
                        ? "bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg"
                        : "bg-slate-800 hover:bg-slate-700 text-white border border-slate-700"
                    }`}
                  >
                    Select Plan & Book Audit
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strategic Audit booking form */}
      <ContactForm />

      {/* Brand Footer with full logo cluster */}
      <Footer />
    </div>
  );
}
