import { useState, useEffect } from "react";
import { Sparkles, Users, HelpCircle, ArrowRight, CheckCircle2 } from "lucide-react";

export default function Estimator() {
  const [budget, setBudget] = useState<number>(35000);
  const [selectedChannels, setSelectedChannels] = useState<string[]>(["whatsapp", "facebook", "instagram"]);

  const [results, setResults] = useState({
    impressions: 0,
    leads: 0,
    roi: 0,
    costPerLead: 0
  });

  const channelsList = [
    { id: "whatsapp", name: "WhatsApp Automation", weight: 1.25, avgConversion: 0.08, costFactor: 0.9 },
    { id: "facebook", name: "Facebook Meta Ads", weight: 1.6, avgConversion: 0.04, costFactor: 1.1 },
    { id: "instagram", name: "Instagram Reels & Creative", weight: 1.4, avgConversion: 0.035, costFactor: 1.0 },
    { id: "linkedin", name: "LinkedIn B2B Outreach", weight: 0.8, avgConversion: 0.065, costFactor: 1.4 },
    { id: "youtube", name: "YouTube SEO Video", weight: 1.1, avgConversion: 0.03, costFactor: 1.2 }
  ];

  const handleToggleChannel = (id: string) => {
    if (selectedChannels.includes(id)) {
      if (selectedChannels.length > 1) {
        setSelectedChannels(selectedChannels.filter((c) => c !== id));
      }
    } else {
      setSelectedChannels([...selectedChannels, id]);
    }
  };

  useEffect(() => {
    // Basic calculation model for South African Rand
    let combinedWeight = 0;
    let combinedConversion = 0;
    let combinedCostFactor = 0;

    selectedChannels.forEach((chanId) => {
      const config = channelsList.find((c) => c.id === chanId);
      if (config) {
        combinedWeight += config.weight;
        combinedConversion += config.avgConversion;
        combinedCostFactor += config.costFactor;
      }
    });

    const averageConversion = combinedConversion / selectedChannels.length;
    const averageCostFactor = combinedCostFactor / selectedChannels.length;

    // In South Africa, CPM is highly cost-effective. R1 can deliver ~1.25 high-quality impressions
    const baseImpressionsPerRand = 1.25;
    const synergyMultiplier = 1 + (selectedChannels.length * 0.08); // Multi-channel synergy boost
    const calculatedImpressions = Math.round(
      budget * baseImpressionsPerRand * combinedWeight * synergyMultiplier
    );

    // Calculate Leads (conversion rate of impressions that engage/convert)
    const calculatedLeads = Math.round(
      (calculatedImpressions * averageConversion * 0.1) // Scaled conservative conversion model
    );

    // Calculate Cost Per Lead (CPL) in Rand
    const calculatedCPL = calculatedLeads > 0 ? Number((budget / calculatedLeads).toFixed(2)) : 0;

    // Calculate Projected ROI (assumes a conservative South African average client value of R6,500)
    const avgCustomerValue = 6500;
    const leadToCustomerConversion = 0.12; // 12% of leads turn to paying buyers
    const projectedRevenue = calculatedLeads * leadToCustomerConversion * avgCustomerValue;
    const calculatedROI = budget > 0 ? Number(((projectedRevenue - budget) / budget * 100).toFixed(0)) : 0;

    setResults({
      impressions: calculatedImpressions,
      leads: calculatedLeads,
      roi: Math.max(0, calculatedROI),
      costPerLead: calculatedCPL
    });
  }, [budget, selectedChannels]);

  return (
    <section id="estimator" className="relative py-20 bg-slate-950 text-white overflow-hidden border-t border-slate-900">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-indigo-500/5 rounded-full filter blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-emerald-500/5 rounded-full filter blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fadeIn">
          <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-3.5 py-1 rounded-full border border-emerald-500/20">
            Real-Time ROI Modeling
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight mt-4 mb-5">
            Estimate Your Social Growth (ZAR)
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Adjust your monthly marketing budget in South African Rand (R) and toggle target channels to see an advanced, data-driven forecast of your leads and potential revenue.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Inputs Column - 7 cols */}
          <div className="lg:col-span-7 bg-slate-900/40 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-slate-800/80 flex flex-col justify-between">
            <div className="space-y-8">
              {/* Step 1: Budget Slider */}
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-semibold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-400 text-xs flex items-center justify-center font-bold">1</span>
                    Monthly Ad Budget
                  </label>
                  <span className="font-mono text-2xl font-black text-indigo-400">
                    R {budget.toLocaleString("en-ZA")}
                  </span>
                </div>
                <input
                  type="range"
                  min="5000"
                  max="150000"
                  step="5000"
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
                <div className="flex justify-between text-[11px] font-mono text-slate-500">
                  <span>R5 000</span>
                  <span>R50 000</span>
                  <span>R100 000</span>
                  <span>R150 000+</span>
                </div>
              </div>

              {/* Step 2: Channel Selection Checklist */}
              <div className="space-y-4">
                <label className="text-sm font-semibold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-400 text-xs flex items-center justify-center font-bold">2</span>
                  Select Active Channels
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {channelsList.map((chan) => {
                    const isSelected = selectedChannels.includes(chan.id);
                    return (
                      <button
                        key={chan.id}
                        onClick={() => handleToggleChannel(chan.id)}
                        className={`flex items-center justify-between p-3.5 rounded-2xl text-left border transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? "bg-slate-900 border-indigo-500 text-white shadow-md"
                            : "bg-slate-950/40 border-slate-800/80 text-slate-400 hover:bg-slate-900"
                        }`}
                      >
                        <span className="text-xs sm:text-sm font-medium">{chan.name}</span>
                        <div
                          className={`w-4.5 h-4.5 rounded-full border flex items-center justify-center text-[10px] shrink-0 ${
                            isSelected
                              ? "bg-indigo-500 border-indigo-500 text-white"
                              : "border-slate-850"
                          }`}
                        >
                          {isSelected && "✓"}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Disclaimer */}
            <p className="text-[10px] font-mono text-slate-500 leading-normal mt-8 pt-4 border-t border-slate-850">
              *Calculations are benchmarked specifically for South African audience demographics. 
              Actual ROI fluctuates based on industry sector, conversion copy, and product offer relevance.
            </p>
          </div>

          {/* Outputs Column - 5 cols */}
          <div className="lg:col-span-5 bg-gradient-to-b from-indigo-950/60 to-slate-950 rounded-3xl p-6 sm:p-8 border border-indigo-500/20 flex flex-col justify-between shadow-2xl relative">
            <div className="absolute top-3 right-3 bg-indigo-500/10 text-indigo-300 text-[9px] font-mono px-2 py-0.5 rounded uppercase">
              Synergy active
            </div>

            <div className="space-y-6">
              <h3 className="font-sans text-lg font-bold text-white tracking-tight border-b border-indigo-500/20 pb-3">
                Projected Monthly Forecast
              </h3>

              {/* Main Metric: Leads */}
              <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                <span className="text-xs font-mono text-indigo-300 uppercase tracking-widest block">
                  Est. Sales Leads
                </span>
                <div className="flex items-baseline space-x-1.5 mt-1">
                  <span className="text-4xl font-black text-white tracking-tight">
                    {results.leads.toLocaleString()}
                  </span>
                  <span className="text-xs font-semibold text-emerald-400">leads / mo</span>
                </div>
                <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden mt-3">
                  <div className="bg-gradient-to-r from-indigo-500 to-emerald-400 h-full rounded-full" style={{ width: `${Math.min(100, (results.leads / 600) * 100)}%` }} />
                </div>
              </div>

              {/* Grid of secondary metrics */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3.5 bg-slate-800/30 rounded-xl border border-slate-800">
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                    Monthly Reach
                  </span>
                  <span className="text-lg font-extrabold text-slate-100 tracking-tight block mt-1">
                    {results.impressions.toLocaleString()}+
                  </span>
                </div>
                <div className="p-3.5 bg-slate-800/30 rounded-xl border border-slate-800">
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                    Cost Per Lead
                  </span>
                  <span className="text-lg font-extrabold text-slate-100 tracking-tight block mt-1">
                    R {results.costPerLead.toLocaleString("en-ZA")}
                  </span>
                </div>
              </div>

              {/* ROI block */}
              <div className="p-4.5 bg-emerald-500/10 border border-emerald-500/25 rounded-2xl">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest block">
                      Estimated Ad ROI
                    </span>
                    <span className="text-2xl font-black text-emerald-400 mt-1 block">
                      +{results.roi}%
                    </span>
                  </div>
                  <div className="bg-emerald-500/20 text-emerald-300 text-xs font-bold px-2.5 py-1.5 rounded-xl uppercase font-mono tracking-wider">
                    {results.roi > 300 ? "Excellent" : results.roi > 150 ? "Healthy" : "Positive"}
                  </div>
                </div>
              </div>
            </div>

            {/* CTA action */}
            <div className="pt-6">
              <button 
                onClick={() => {
                  const el = document.getElementById("contact");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="w-full bg-white hover:bg-slate-50 text-slate-950 font-bold py-3.5 px-5 rounded-2xl text-xs sm:text-sm tracking-wide shadow-lg hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                Claim This Strategy Package
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
