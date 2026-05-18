'use client';

import React, { useState } from 'react';
import { ShieldCheck, ArrowRight, Star, Check, X, Info } from 'lucide-react';

const plans = [
  {
    name: "Executive Core",
    price: "₹24,999",
    target: "Corporate Leaders & Professionals",
    useCase: "Recommended as an annual wellness baseline to detect early corporate lifestyle health risks, metabolic changes, and cardiovascular warning signs.",
    description: "Essential diagnostic screening for active working professionals.",
    features: ["Advanced Cardiac Stress Test", "Whole Body MRI", "Nutritional Analysis", "Basic Metabolic Panel"]
  },
  {
    name: "Precision Prime",
    price: "₹49,999",
    target: "Individuals with Family Clinical Risks",
    useCase: "Designed for proactive individuals with a family history of cardiovascular, diabetic, or oncological conditions who require deep cellular screening.",
    description: "Comprehensive genomic mapping and deep clinical diagnostics.",
    features: ["DNA Genomic Screening", "Advanced Cancer Markers", "Cardiac CT 128 Slice", "Executive Lounge Access", "Comprehensive Metabolic Panel"],
    featured: true
  },
  {
    name: "Global Elite",
    price: "₹89,999",
    target: "Seniors & Discerning Global Patients",
    useCase: "Best suited for seniors, international medical tourists, and high-profile individuals needing a rapid full-body audit with zero delays.",
    description: "Full-spectrum medical audit with ultimate specialist priority.",
    features: ["Full-Body Bio-Audit", "Genomic Sequencing", "Geriatric / Anti-Aging Consultation", "24/7 Specialist Priority", "Full Luxury Suite Access"]
  }
];

const comparisonFeatures = [
  { name: "Full Blood Chemistry & Lipid Profile", executive: true, precision: true, global: true },
  { name: "Advanced Cardiac Stress & Echo Test", executive: true, precision: true, global: true },
  { name: "Whole Body MRI Imaging", executive: true, precision: true, global: true },
  { name: "Cardiac CT Scan (128 Slice)", executive: false, precision: true, global: true },
  { name: "Comprehensive Cancer Screening Markers", executive: false, precision: true, global: true },
  { name: "DNA Genomic Risk Mapping", executive: false, precision: true, global: true },
  { name: "Full Genome Sequencing", executive: false, precision: false, global: true },
  { name: "Geriatric & Bio-Age Audit", executive: false, precision: false, global: true },
  { name: "Executive Lounge & Dining Access", executive: false, precision: true, global: true },
  { name: "Luxury Suite & Dedicated Coordinator", executive: false, precision: false, global: true },
  { name: "Priority Specialist Consultations", executive: false, precision: false, global: true },
];

export const HealthCheckups = () => {
  const [showComparison, setShowComparison] = useState(false);

  return (
    <section className="py-32 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <h5 className="font-black text-xs uppercase tracking-[0.5em] text-accent mb-6">Preventative Care</h5>
          <h2 className="text-6xl font-black tracking-tighter leading-none text-primary mb-8">
            Precision <span className="text-accent">Health Plans</span>.
          </h2>
          <p className="text-xl text-slate-500 font-bold leading-relaxed">
            Curated clinical wellness packages designed for target patient needs, corporate mandates, and comprehensive diagnostic mapping.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-20">
          {plans.map((plan, i) => (
            <div key={i} className={`p-10 rounded-[3rem] border transition-all duration-500 hover:-translate-y-3 flex flex-col justify-between ${
              plan.featured 
              ? 'bg-primary text-white border-primary shadow-2xl scale-105 z-10' 
              : 'bg-slate-50 border-slate-100 text-primary shadow-medical'
            }`}>
              <div>
                {plan.featured && (
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-[10px] font-black uppercase tracking-widest mb-8">
                    <Star className="w-3 h-3 fill-current text-white" /> Recommended Tier
                  </div>
                )}
                
                <h3 className="text-3xl font-black mb-1 tracking-tight">{plan.name}</h3>
                <p className={`text-[10px] font-black uppercase tracking-widest mb-6 ${plan.featured ? 'text-accent' : 'text-accent'}`}>
                  Target: {plan.target}
                </p>

                <div className="mb-8">
                  <span className="text-4xl font-black tracking-tighter">{plan.price}</span>
                  <span className={`text-[10px] font-black uppercase tracking-wider ml-2 ${plan.featured ? 'text-white/40' : 'text-slate-300'}`}>/ Yearly Audit</span>
                </div>

                <p className={`text-xs font-bold leading-relaxed mb-8 p-5 rounded-2xl ${plan.featured ? 'bg-white/5 border border-white/10 text-white/85' : 'bg-white border border-slate-100 text-slate-500'}`}>
                  <span className="font-black text-[9px] uppercase tracking-widest block mb-2 text-accent">Clinical Use Case:</span>
                  {plan.useCase}
                </p>

                <div className="space-y-4 mb-8">
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Included Highlights:</p>
                  {plan.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <ShieldCheck className={`w-4 h-4 flex-shrink-0 ${plan.featured ? 'text-accent' : 'text-accent'}`} />
                      <span className="text-xs font-semibold opacity-90 truncate">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button className={`w-full py-5 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3 ${
                plan.featured 
                ? 'bg-white text-primary hover:bg-accent hover:text-white' 
                : 'bg-primary text-white hover:bg-accent'
              }`}>
                Schedule Screening <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Comparison Toggle */}
        <div className="text-center">
          <button 
            onClick={() => setShowComparison(!showComparison)}
            className="px-10 py-5 bg-slate-50 border border-slate-200 text-primary rounded-2xl font-black text-[10px] uppercase tracking-widest hover:border-accent hover:text-accent transition-all shadow-medical"
          >
            {showComparison ? 'Hide Detailed Feature Table' : 'Compare Detailed Clinical Inclusions'}
          </button>
        </div>

        {/* Detailed Comparison Table */}
        {showComparison && (
          <div className="mt-16 overflow-x-auto shadow-panel rounded-[3rem] border border-slate-100 animate-in fade-in slide-in-from-top-4 duration-500 bg-white">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50">
                  <th className="p-8 text-xs font-black uppercase tracking-widest text-slate-400">Clinical Test / Inclusion</th>
                  <th className="p-8 text-xs font-black uppercase tracking-widest text-primary text-center">Executive Core</th>
                  <th className="p-8 text-xs font-black uppercase tracking-widest text-accent text-center bg-blue-50/20">Precision Prime</th>
                  <th className="p-8 text-xs font-black uppercase tracking-widest text-primary text-center">Global Elite</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 text-slate-600 text-sm font-semibold">
                {comparisonFeatures.map((feat, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/30 transition-colors">
                    <td className="p-8 flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-accent/20" />
                      <span>{feat.name}</span>
                    </td>
                    <td className="p-8 text-center">
                      {feat.executive ? (
                        <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto"><Check className="w-4 h-4" /></div>
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-slate-50 text-slate-300 flex items-center justify-center mx-auto"><X className="w-4 h-4" /></div>
                      )}
                    </td>
                    <td className="p-8 text-center bg-blue-50/10">
                      {feat.precision ? (
                        <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto"><Check className="w-4 h-4" /></div>
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-slate-50 text-slate-300 flex items-center justify-center mx-auto"><X className="w-4 h-4" /></div>
                      )}
                    </td>
                    <td className="p-8 text-center">
                      {feat.global ? (
                        <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto"><Check className="w-4 h-4" /></div>
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-slate-50 text-slate-300 flex items-center justify-center mx-auto"><X className="w-4 h-4" /></div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};
