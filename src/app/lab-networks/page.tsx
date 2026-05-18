'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { 
  Microscope, 
  Activity, 
  ShieldCheck, 
  ArrowLeft, 
  Zap, 
  MapPin, 
  Award,
  Globe
} from 'lucide-react';

const labs = [
  {
    name: "Advanced Imaging & MRI Suite",
    focus: "1.5T & 3.0T MRI, CT 128-Slice, PET-CT",
    accreditation: "JCI & NABH Certified",
    accuracy: "99.4% AI-Assisted Radiology Accuracy",
    time: "24-Hour Digital Report Delivery",
    location: "Mumbai HQ, London Center, Dubai Medical Zone"
  },
  {
    name: "Astra Genomic Research Labs",
    focus: "Next-Gen Genome Sequencing, Gene Expression, Clinical Audits",
    accreditation: "CAP & CLIA Accredited Network",
    accuracy: "99.9% DNA Variant Accuracy",
    time: "5-Day Sequencing Turnaround",
    location: "London Hub, Singapore Core Laboratory"
  },
  {
    name: "Pathology & Core Biochemistry Lab",
    focus: "Hematology, Immunology, Blood Matching Pools",
    accreditation: "ISO 15189 Certified",
    accuracy: "99.8% Surgical Safety Compliance",
    time: "4-Hour Express Telehealth Logs",
    location: "All 50+ Global Clinic Networks"
  }
];

export default function LabNetworks() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-slate-50/50 selection:bg-accent/20 selection:text-white">
      {/* Header */}
      <div className="bg-white border-b border-slate-100 py-6 px-8 flex items-center justify-between shadow-premium sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => router.push('/')}
            className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-500 hover:text-accent hover:scale-105 transition-all shadow-medical"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-black text-primary tracking-tight">Astra Global Lab Networks</h1>
            <p className="text-[10px] font-black text-accent uppercase tracking-widest">Accredited Diagnostic Infrastructure</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Active Diagnostic Node</span>
        </div>
      </div>

      <div className="container mx-auto px-6 py-20 max-w-6xl">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h5 className="font-black text-xs uppercase tracking-[0.5em] text-accent mb-6">Diagnostic Integrity</h5>
          <h2 className="text-5xl font-black text-primary tracking-tight mb-8">
            World-Class <span className="text-gradient">Diagnostic Labs</span>.
          </h2>
          <p className="text-lg text-slate-500 font-bold leading-relaxed">
            Our fully automated global labs integrate high-throughput clinical biochemistry, advanced molecular genomics, and AI diagnostics under strict WHO surgical guidelines.
          </p>
        </div>

        {/* Labs Grid */}
        <div className="grid grid-cols-1 gap-10 mb-16">
          {labs.map((lab, i) => (
            <div key={i} className="shadow-panel p-10 bg-white border border-slate-100 rounded-[2.5rem] hover:scale-[1.01] transition-transform grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
              <div className="lg:col-span-2 space-y-6">
                <div className="inline-flex items-center gap-2.5 px-4.5 py-2 rounded-full bg-blue-50 border border-blue-100">
                  <Microscope className="w-4 h-4 text-accent" />
                  <span className="text-[9px] font-black text-accent uppercase tracking-widest">{lab.accreditation}</span>
                </div>
                
                <h3 className="text-2xl font-black text-primary tracking-tight">{lab.name}</h3>
                <p className="text-sm font-semibold text-slate-500 leading-relaxed"><span className="text-[10px] font-black uppercase text-accent tracking-widest block mb-1">Clinical Scope:</span>{lab.focus}</p>
                
                <div className="flex items-center gap-2.5 text-xs text-slate-400 font-bold">
                  <MapPin className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  <span>Locations: {lab.location}</span>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0"><ShieldCheck className="w-4 h-4" /></div>
                  <div>
                    <p className="text-xs font-black text-primary tracking-tight">{lab.accuracy}</p>
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Precision Standard</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-50 text-accent flex items-center justify-center flex-shrink-0"><Zap className="w-4 h-4" /></div>
                  <div>
                    <p className="text-xs font-black text-primary tracking-tight">{lab.time}</p>
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Turnaround Time</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Accreditations Bar */}
        <div className="pt-12 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center text-slate-400 font-bold text-xs uppercase tracking-widest">
          <div className="flex items-center justify-center gap-2.5"><Award className="w-5 h-5 text-accent" /> JCI Certified</div>
          <div className="flex items-center justify-center gap-2.5"><ShieldCheck className="w-5 h-5 text-accent" /> NABH Compliant</div>
          <div className="flex items-center justify-center gap-2.5"><Globe className="w-5 h-5 text-accent" /> CAP Accredited</div>
          <div className="flex items-center justify-center gap-2.5"><Microscope className="w-5 h-5 text-accent" /> ISO 15189 Standard</div>
        </div>
      </div>
    </main>
  );
}
