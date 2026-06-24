import { useState, FormEvent } from "react";
import { Send, CheckCircle2, PhoneCall, HelpCircle, Loader2, ArrowRight } from "lucide-react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [website, setWebsite] = useState("");
  const [channels, setChannels] = useState<string[]>([]);
  const [budget, setBudget] = useState("");
  const [message, setMessage] = useState("");
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const availableChannels = [
    { id: "whatsapp", label: "WhatsApp Chatbots" },
    { id: "facebook", label: "Facebook Meta Ads" },
    { id: "instagram", label: "Instagram Reels Engine" },
    { id: "linkedin", label: "LinkedIn B2B outreach" },
    { id: "youtube", label: "YouTube SEO Production" }
  ];

  const budgetTiers = [
    "Under R15 000 / month",
    "R15 000 - R40 000 / month",
    "R40 000 - R80 000 / month",
    "Over R80 000 / month"
  ];

  const toggleChannel = (id: string) => {
    if (channels.includes(id)) {
      setChannels(channels.filter((c) => c !== id));
    } else {
      setChannels([...channels, id]);
    }
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (!name.trim()) newErrors.name = "Full name is required";
    if (!email.trim()) {
      newErrors.email = "Company email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Please enter a valid business email";
    }
    if (!company.trim()) newErrors.company = "Company name is required";
    if (!budget) newErrors.budget = "Please select an approximate budget tier";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    // Simulate API pipeline submit
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 bg-slate-950 border-t border-slate-900 relative overflow-hidden">
      {/* Decorative ambient background orb */}
      <div className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-indigo-500/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left: Copy & FAQ - 5 cols */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-10">
            <div>
              <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/10 px-3.5 py-1 rounded-full border border-indigo-500/20">
                Custom Roadmap Setup
              </span>
              <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight text-white mt-4 mb-5">
                Request Your Social Audits
              </h2>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                Let our veteran media buyers and automation architects review your current public assets. 
                We will deliver a 100% free, personalized 15-page strategy blueprint detailing immediate high-impact growth levers.
              </p>

              {/* High points list */}
              <div className="space-y-4 mt-8">
                <div className="flex items-start space-x-3.5">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-xs shrink-0 font-bold border border-emerald-500/20">✓</div>
                  <div>
                    <h4 className="text-sm font-semibold text-white leading-none">Comprehensive Funnel Diagnostics</h4>
                    <p className="text-xs text-slate-400 mt-1">We identify leak points in your current landing page conversion loops.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3.5">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-xs shrink-0 font-bold border border-emerald-500/20">✓</div>
                  <div>
                    <h4 className="text-sm font-semibold text-white leading-none">WhatsApp Chatbot Skeleton Draft</h4>
                    <p className="text-xs text-slate-400 mt-1">Receive a flowchart mapping out your first customer FAQ auto-response tree.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3.5">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-xs shrink-0 font-bold border border-emerald-500/20">✓</div>
                  <div>
                    <h4 className="text-sm font-semibold text-white leading-none">Competitor Ad-Library Audits</h4>
                    <p className="text-xs text-slate-400 mt-1">See exactly what hooks and offers your closest rivals are spending active budget on.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Contact badge */}
            <div className="bg-slate-900 border border-slate-800/80 rounded-3xl p-5 flex items-center space-x-4 shadow-lg">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0">
                <PhoneCall className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <p className="text-[10px] font-mono uppercase tracking-widest text-indigo-400 font-bold">Direct Hotline</p>
                <p className="text-sm font-semibold mt-0.5 text-white">0623552138</p>
                <a 
                  href="https://wa.me/27623552138?text=Hello!%20I'd%20like%20to%20request%20a%20social%20audit." 
                  target="_blank" 
                  referrerPolicy="no-referrer"
                  className="text-xs text-emerald-400 font-bold hover:underline inline-flex items-center gap-1 mt-0.5"
                >
                  Click to Chat on WhatsApp 💬
                </a>
              </div>
            </div>
          </div>

          {/* Right: Actual Interactive Card Form - 7 cols */}
          <div className="lg:col-span-7 bg-slate-900/40 backdrop-blur-md rounded-3xl p-6 sm:p-10 shadow-2xl border border-slate-800/80 flex flex-col justify-center">
            {isSuccess ? (
              <div className="text-center py-10 space-y-6">
                <div className="w-16 h-16 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto shadow-lg border border-emerald-500/20">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <div>
                  <h3 className="font-sans text-2xl font-bold text-white">Roadmap Booking Confirmed!</h3>
                  <p className="text-slate-400 text-sm mt-2 max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="font-bold text-indigo-400">{name}</span>. Our CRM has logged your request for <span className="font-semibold text-slate-200">{company}</span>. 
                  </p>
                </div>

                <div className="p-5 bg-slate-900 border border-slate-800 text-left max-w-md mx-auto rounded-2xl">
                  <h4 className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-wider">What happens next?</h4>
                  <ul className="space-y-3 mt-3 text-xs text-slate-300">
                    <li className="flex items-start gap-2.5">
                      <span className="w-4.5 h-4.5 rounded-full bg-indigo-500/10 text-indigo-400 font-bold flex items-center justify-center text-[10px] shrink-0 mt-0.5 border border-indigo-500/20">1</span>
                      <span>An automated WhatsApp strategy receipt is on its way to your device with initial questions.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-4.5 h-4.5 rounded-full bg-indigo-500/10 text-indigo-400 font-bold flex items-center justify-center text-[10px] shrink-0 mt-0.5 border border-indigo-500/20">2</span>
                      <span>Our dedicated audit manager will compile your 15-page handbook in the next 12-24 hours.</span>
                    </li>
                  </ul>
                </div>

                <button 
                  onClick={() => {
                    setIsSuccess(false);
                    setName("");
                    setEmail("");
                    setCompany("");
                    setWebsite("");
                    setChannels([]);
                    setBudget("");
                    setMessage("");
                  }}
                  className="inline-flex items-center justify-center text-xs font-mono text-slate-400 hover:text-white font-bold hover:underline cursor-pointer"
                >
                  ← Submit another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="font-sans text-xl font-bold text-white tracking-tight border-b border-slate-800 pb-3">
                  Book Your Custom Strategy Discovery
                </h3>

                {/* Grid Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                      Your Full Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Sarah Connor"
                      className={`w-full px-4 py-2.5 rounded-xl border bg-slate-950/50 text-white text-sm focus:bg-slate-950 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all placeholder-slate-600 ${
                        errors.name ? "border-red-400 focus:ring-red-500/10" : "border-slate-800"
                      }`}
                    />
                    {errors.name && <p className="text-[10px] text-red-400 font-medium">{errors.name}</p>}
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                      Work Email
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. sarah@cyberdyne.com"
                      className={`w-full px-4 py-2.5 rounded-xl border bg-slate-950/50 text-white text-sm focus:bg-slate-950 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all placeholder-slate-600 ${
                        errors.email ? "border-red-400 focus:ring-red-500/10" : "border-slate-800"
                      }`}
                    />
                    {errors.email && <p className="text-[10px] text-red-400 font-medium">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Company Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                      Company Name
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="e.g. Cyberdyne Systems"
                      className={`w-full px-4 py-2.5 rounded-xl border bg-slate-950/50 text-white text-sm focus:bg-slate-950 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all placeholder-slate-600 ${
                        errors.company ? "border-red-400 focus:ring-red-500/10" : "border-slate-800"
                      }`}
                    />
                    {errors.company && <p className="text-[10px] text-red-400 font-medium">{errors.company}</p>}
                  </div>

                  {/* Website */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                      Website URL <span className="text-slate-500 font-normal">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      placeholder="e.g. www.cyberdyne.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-800 bg-slate-950/50 text-white text-sm focus:bg-slate-950 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all placeholder-slate-600"
                    />
                  </div>
                </div>

                {/* Platforms of interest */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">
                    Channels of Interest <span className="text-slate-500 font-normal">(Select all that apply)</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {availableChannels.map((item) => {
                      const isSelected = channels.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => toggleChannel(item.id)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all duration-200 cursor-pointer ${
                            isSelected
                              ? "bg-indigo-600 border-indigo-600 text-white shadow-sm"
                              : "bg-slate-950/80 hover:bg-slate-900 text-slate-300 border-slate-800/80"
                          }`}
                        >
                          {isSelected && "✓ "}
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Budget selection radio row */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">
                    Approximate Monthly Budget
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {budgetTiers.map((tier) => {
                      const isSelected = budget === tier;
                      return (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => setBudget(tier)}
                          className={`p-3 rounded-xl text-xs font-medium border text-left transition-all duration-200 cursor-pointer ${
                            isSelected
                              ? "bg-slate-950 border-indigo-500 text-white shadow-md ring-2 ring-indigo-500/10"
                              : "bg-slate-950/80 hover:bg-slate-900 text-slate-300 border-slate-800/80"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span>{tier}</span>
                            <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center text-[8px] ${
                              isSelected ? "bg-indigo-500 border-indigo-500 text-white" : "border-slate-700"
                            }`}>
                              {isSelected && "●"}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  {errors.budget && <p className="text-[10px] text-red-400 font-medium">{errors.budget}</p>}
                </div>

                {/* Message Textarea */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                    Core Business/Growth Objectives
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your current product/service offerings and what social marketing bottlenecks you are facing..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-800 bg-slate-950/50 text-white text-sm focus:bg-slate-950 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all resize-none placeholder-slate-600"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-bold py-3.5 px-6 rounded-2xl text-xs sm:text-sm tracking-wide shadow-lg shadow-indigo-500/10 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:bg-indigo-400 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4.5 h-4.5 animate-spin" />
                      <span>Transmitting Proposals Matrix...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4.5 h-4.5" />
                      <span>Get Your Free Growth Blueprint</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
