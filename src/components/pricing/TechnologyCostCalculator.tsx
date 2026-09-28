import { useState, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Plus, Minus, ChevronDown, Info, Calculator, CheckCircle2, Sparkles } from "lucide-react";
import { Reveal } from "@/components/solutions/Reveal";

// Constants based on business rules
const INTERNAL_INFRA_COST = 18312;
const COMMERCIAL_MARGIN = 1.40;
const DEPRECIATION_YEARS = 10;
const INFRA_SELLING_PRICE = INTERNAL_INFRA_COST * COMMERCIAL_MARGIN;

export function TechnologyCostCalculator() {
  const { t } = useTranslation();
  
  // State
  const [houses, setHouses] = useState<number>(10);
  const [birds, setBirds] = useState<number>(32000);
  const [cycles, setCycles] = useState<number>(7);
  const [showFormulas, setShowFormulas] = useState(false);

  // Handlers for validation
  const handleHouses = (val: number) => setHouses(Math.max(1, val || 1));
  const handleBirds = (val: number) => setBirds(Math.max(1, val || 1));
  const handleCycles = (val: number) => setCycles(Math.max(1, val || 1));

  // Calculations
  const {
    tierName,
    annualSubscription,
    annualBirdThroughput,
    totalInfraInvestment,
    annualInfraDepreciation,
    subCostPerBirdHalala,
    infraCostPerBirdHalala,
    totalCostPerBirdHalala,
    totalCostPerBirdSAR
  } = useMemo(() => {
    // 1. Determine Tier
    let tName = "enterprise";
    let mPrice = 1200;
    if (houses <= 20) {
      tName = "starter";
      mPrice = 1600;
    } else if (houses <= 50) {
      tName = "growth";
      mPrice = 1400;
    }

    // 2. Base Formulas
    const annSub = houses * mPrice * 12;
    const throughput = houses * birds * cycles;
    const totalInfra = houses * INFRA_SELLING_PRICE;
    const annInfraDepr = totalInfra / DEPRECIATION_YEARS;

    // 3. Per Bird Calculations (prevent NaN/Infinity)
    const safeThroughput = throughput > 0 ? throughput : 1;
    const subCostBird = annSub / safeThroughput;
    const infraCostBird = annInfraDepr / safeThroughput;
    
    // 4. Halala Conversion
    const subHalala = subCostBird * 100;
    const infraHalala = infraCostBird * 100;
    const totalHalala = subHalala + infraHalala;

    return {
      tierName: tName,
      monthlyPrice: mPrice,
      annualSubscription: annSub,
      annualBirdThroughput: throughput,
      totalInfraInvestment: totalInfra,
      annualInfraDepreciation: annInfraDepr,
      subCostPerBirdHalala: subHalala,
      infraCostPerBirdHalala: infraHalala,
      totalCostPerBirdHalala: totalHalala,
      totalCostPerBirdSAR: subCostBird + infraCostBird
    };
  }, [houses, birds, cycles]);

  // Formatters - Forced to 'en-US' so numbers always display in English digits (0-9)
  const formatNum = (num: number, decimals: number = 0) => 
    new Intl.NumberFormat('en-US', { 
      minimumFractionDigits: decimals, 
      maximumFractionDigits: decimals 
    }).format(num);

  // Breakdown percentages for UI visualization
  const subPercent = (subCostPerBirdHalala / totalCostPerBirdHalala) * 100 || 0;
  const infraPercent = (infraCostPerBirdHalala / totalCostPerBirdHalala) * 100 || 0;

  return (
    <section className="py-16 text-slate-900 dark:text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
            <Sparkles className="h-3.5 w-3.5" />
            {t("pricing.calculator.eyebrow")}
          </span>
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {t("pricing.calculator.title")}
          </h2>
          <div className="mt-5 space-y-1 text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">
            <p>{t("pricing.calculator.description")}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
              {t("pricing.calculator.supportingText")}
            </p>
          </div>
        </Reveal>

        {/* Calculator Main Section */}
        <Reveal delay={200} className="mt-12">
          <div className="relative overflow-hidden rounded-[2rem] border border-emerald-900/30 bg-[#132A22] p-6 text-white shadow-2xl lg:p-10">
            
            <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-2">
              
              {/* LEFT SIDE: Input Controls */}
              <div className="flex flex-col gap-6">
                <div>
                  <div className="flex items-center gap-3 text-lg font-bold text-white">
                    <Calculator className="h-5 w-5 text-yellow-400" />
                    <span>{t("pricing.calculator.subtitle")}</span>
                  </div>
                </div>

                <div className="space-y-5 rounded-[1.5rem] bg-[#1A342B] p-6 border border-emerald-800/20">
                  {/* Houses Input */}
                  <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#9EB1A9]">
                      {t("pricing.calculator.houses")}
                    </label>
                    <div className="flex h-14 items-center rounded-xl bg-[#28433A] border border-emerald-700/30 p-1">
                      <button 
                        onClick={() => handleHouses(houses - 1)} 
                        className="flex h-full w-14 items-center justify-center rounded-lg text-white/70 hover:bg-white/10 hover:text-white transition-colors"
                      >
                        <Minus className="h-5 w-5" />
                      </button>
                      <input 
                        type="number" 
                        min="1"
                        value={houses} 
                        onChange={(e) => handleHouses(parseInt(e.target.value))}
                        className="flex-1 bg-transparent text-center text-xl font-bold text-white outline-none focus:ring-0 [&::-webkit-inner-spin-button]:appearance-none"
                      />
                      <button 
                        onClick={() => handleHouses(houses + 1)} 
                        className="flex h-full w-14 items-center justify-center rounded-lg text-white/70 hover:bg-white/10 hover:text-white transition-colors"
                      >
                        <Plus className="h-5 w-5" />
                      </button>
                    </div>
                  </div>

                  {/* Birds Input */}
                  <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#9EB1A9]">
                      {t("pricing.calculator.birdsPerHouse")}
                    </label>
                    <input 
                      type="number" 
                      min="1"
                      value={birds} 
                      onChange={(e) => handleBirds(parseInt(e.target.value))}
                      className="h-14 w-full rounded-xl bg-[#28433A] border border-emerald-700/30 px-4 text-xl font-bold text-white outline-none transition-colors focus:border-yellow-400 [&::-webkit-inner-spin-button]:appearance-none"
                    />
                  </div>

                  {/* Cycles Input */}
                  <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#9EB1A9]">
                      {t("pricing.calculator.cyclesPerYear")}
                    </label>
                    <input 
                      type="number" 
                      min="1"
                      value={cycles} 
                      onChange={(e) => handleCycles(parseInt(e.target.value))}
                      className="h-14 w-full rounded-xl bg-[#28433A] border border-emerald-700/30 px-4 text-xl font-bold text-white outline-none transition-colors focus:border-yellow-400 [&::-webkit-inner-spin-button]:appearance-none"
                    />
                  </div>
                </div>

                {/* Tier Selection Indicator Cards */}
                <div className="grid grid-cols-3 gap-3">
                  {["starter", "growth", "enterprise"].map((tier) => (
                    <div 
                      key={tier} 
                      className={`rounded-2xl border p-4 text-center transition-all ${
                        tierName === tier 
                          ? 'border-yellow-400/80 bg-[#1A342B] shadow-md' 
                          : 'border-emerald-800/20 bg-[#183027] opacity-60'
                      }`}
                    >
                      <div className="text-xs font-bold uppercase tracking-wider text-[#9EB1A9]">
                        {t(`pricing.calculator.${tier}`)}
                      </div>
                      <div className={`mt-2 text-sm font-bold ${tierName === tier ? 'text-yellow-400' : 'text-white'}`}>
                        {tier === 'starter' ? '1–20' : tier === 'growth' ? '21–50' : '51+'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* RIGHT SIDE: Output & Breakdown */}
              <div className="flex flex-col gap-5">
                
                {/* Highlight Cost Result Box */}
                <div className="relative overflow-hidden rounded-[1.5rem] border border-yellow-500/30 bg-[#1A342B] p-6 text-center">
                  <div className="text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
                    {t("pricing.calculator.costPerBirdTitle")}
                  </div>
                  <div className="mt-3 flex items-baseline justify-center gap-2">
                    <span className="text-5xl font-extrabold tracking-tight text-white transition-all duration-300 sm:text-6xl">
                      {formatNum(totalCostPerBirdHalala, 2)}
                    </span>
                  </div>
                  <div className="mt-2 text-xs font-bold uppercase tracking-[0.2em] text-white">
                    {t("pricing.calculator.halalaUnit")}
                  </div>
                  <div className="mt-3 text-xs font-medium text-gray-300">
                    {t("pricing.calculator.sarUnit", { sar: formatNum(totalCostPerBirdSAR, 4) })}
                  </div>
                </div>

                {/* Cost Breakdown Progress Bar */}
                <div className="rounded-[1.5rem] border border-emerald-800/30 bg-[#1A342B] p-6">
                  <div className="flex h-3 w-full overflow-hidden rounded-full bg-[#132A22]">
                    <div className="bg-[#00A884] transition-all duration-500" style={{ width: `${subPercent}%` }} />
                    <div className="bg-yellow-400 transition-all duration-500" style={{ width: `${infraPercent}%` }} />
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-bold uppercase text-gray-300">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#00A884]" />
                        {t("pricing.calculator.subscription")}
                      </div>
                      <div className="mt-1 text-2xl font-bold text-white">{formatNum(subCostPerBirdHalala, 2)}</div>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 text-xs font-bold uppercase text-gray-300">
                        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                        {t("pricing.calculator.depreciation")}
                      </div>
                      <div className="mt-1 text-2xl font-bold text-white">{formatNum(infraCostPerBirdHalala, 2)}</div>
                    </div>
                  </div>
                </div>

                {/* Summaries Container Grid */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* Farm Summary Card */}
                  <div className="rounded-2xl border border-emerald-800/30 bg-[#1A342B] p-5">
                    <div className="mb-3 text-xs font-bold uppercase tracking-wider text-[#9EB1A9]">
                      {t("pricing.calculator.farmSummary.title")}
                    </div>
                    <ul className="space-y-2 text-xs font-medium text-white/90">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-yellow-400 shrink-0" /> 
                        {t("pricing.calculator.farmSummary.houses", { count: formatNum(houses) })}
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-yellow-400 shrink-0" /> 
                        {t("pricing.calculator.farmSummary.birds", { count: formatNum(birds) })}
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-yellow-400 shrink-0" /> 
                        {t("pricing.calculator.farmSummary.cycles", { count: formatNum(cycles) })}
                      </li>
                      <li className="mt-2 border-t border-white/10 pt-2 font-bold text-yellow-400">
                        {t("pricing.calculator.farmSummary.totalBirds", { count: formatNum(annualBirdThroughput / 1000000, 2) })}
                      </li>
                    </ul>
                  </div>

                 {/* Annual Cost Card */}
                  <div className="rounded-2xl border border-emerald-800/30 bg-[#1A342B] p-5">
                    <div className="mb-3 text-xs font-bold uppercase tracking-wider text-[#9EB1A9]">
                      {t("pricing.calculator.annualCost.title")}
                    </div>
                    <ul className="space-y-3 text-xs">
                      <li className="flex justify-between items-center text-white/80 border-b border-white/10 pb-2">
                        <span>{t("pricing.calculator.annualCost.subscription")}</span>
                        <span className="font-bold text-white">
                          {formatNum(annualSubscription)} {t("pricing.calculator.sarSymbol")}
                        </span>
                      </li>
                      <li className="flex justify-between items-center text-white/60">
                        <span>{t("pricing.calculator.annualCost.investment")}</span>
                        <span>
                          {formatNum(totalInfraInvestment)} {t("pricing.calculator.sarSymbol")}
                        </span>
                      </li>
                      <li className="flex justify-between items-center text-white/80">
                        <span>{t("pricing.calculator.annualCost.depreciation")}</span>
                        <span className="font-bold text-white">
                          {formatNum(annualInfraDepreciation)} {t("pricing.calculator.sarSymbol")}
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Scale Message Notice */}
                <div className="flex items-start gap-3 rounded-2xl border border-emerald-800/30 bg-[#1A342B] px-5 py-4">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-yellow-400" />
                  <p className="text-xs leading-relaxed text-gray-300">
                    {t("pricing.calculator.scaleMessage")}
                  </p>
                </div>

              </div>
            </div>

            {/* Accordion Formulas & Disclaimer */}
            <div className="mt-10 border-t border-white/10 pt-6">
              <button 
                onClick={() => setShowFormulas(!showFormulas)}
                className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-gray-300 hover:text-white transition-colors"
              >
                {t("pricing.calculator.howItWorks")}
                <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${showFormulas ? "rotate-180" : ""}`} />
              </button>
              
              <div className={`grid transition-all duration-500 ease-in-out ${showFormulas ? "grid-rows-[1fr] opacity-100 mt-6" : "grid-rows-[0fr] opacity-0 mt-0"}`}>
                <div className="overflow-hidden">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs font-mono text-gray-300 bg-[#0C1B16] p-6 rounded-2xl border border-emerald-900/60">
                    
                    <div className="space-y-4">
                      <div>
                        <div className="text-xs font-sans font-bold text-emerald-400/70 uppercase mb-1">Annual Bird Throughput</div>
                        <div className="text-white/80">Houses &times; Birds/Cycle &times; Cycles/Year</div>
                      </div>
                      <div>
                        <div className="text-xs font-sans font-bold text-emerald-400/70 uppercase mb-1">Annual Subscription</div>
                        <div className="text-white/80">Houses &times; Monthly Sub &times; 12</div>
                      </div>
                      <div>
                        <div className="text-xs font-sans font-bold text-emerald-400/70 uppercase mb-1">Annual Infra Depreciation</div>
                        <div className="text-white/80">(Houses &times; 18,312 &times; 1.40) &divide; 10</div>
                      </div>
                    </div>

                    <div className="space-y-4 md:border-l md:border-white/10 md:pl-6 rtl:md:border-r rtl:md:border-l-0 rtl:md:pl-0 rtl:md:pr-6">
                      <div>
                        <div className="text-xs font-sans font-bold text-emerald-400/70 uppercase mb-1">Cost Per Bird</div>
                        <div className="text-white/80">
                          (Annual Sub + Annual Infra Depr)<br/>
                          &divide; Annual Bird Throughput
                        </div>
                      </div>
                      <div className="pt-2 border-t border-white/10">
                        <div className="text-white/80">ر.س / Bird &times; 100 = Halala / Bird</div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>

              <p className="mt-6 text-center text-xs leading-5 text-gray-400 max-w-4xl mx-auto">
                {t("pricing.calculator.disclaimer")}
              </p>
            </div>
            
          </div>
        </Reveal>
      </div>
    </section>
  );
}