'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  User, 
  Calendar, 
  Activity, 
  FileText, 
  ArrowLeft, 
  CheckCircle, 
  Clock, 
  ShieldCheck,
  Heart,
  Droplet,
  Plus
} from 'lucide-react';
import { Navbar } from '@/components/common/Navbar';

export default function PatientPortal() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('Overview');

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
            <h1 className="text-xl font-black text-primary tracking-tight">Astra MyHealth Portal</h1>
            <p className="text-[10px] font-black text-accent uppercase tracking-widest">Personal Digital Health Record Node</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Patient Node #109403</span>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12 max-w-7xl">
        {/* Vitals Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-12">
          {[
            { label: 'Blood Pressure', value: '118/76 mmHg', desc: 'Optimal Baseline', icon: <Activity className="w-5 h-5" />, status: 'Normal' },
            { label: 'Heart Rate', value: '72 BPM', desc: 'Resting Cardiac Rhythm', icon: <Heart className="w-5 h-5 text-red-500" />, status: 'Stable' },
            { label: 'Blood Glucose', value: '92 mg/dL', desc: 'Fasting Glucose Levels', icon: <ShieldCheck className="w-5 h-5" />, status: 'Optimal' },
            { label: 'Blood Type', value: 'O Positive', desc: 'Registered Donor Pool', icon: <Droplet className="w-5 h-5 text-red-500" />, status: 'Active' }
          ].map((card, i) => (
            <div key={i} className="shadow-panel p-8 bg-white border border-slate-100 rounded-3xl flex items-center justify-between group hover:scale-[1.02] transition-transform">
               <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{card.label}</p>
                  <h3 className="text-2xl font-black text-primary tracking-tight mb-1">{card.value}</h3>
                  <div className="flex items-center gap-2">
                     <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-600 text-[8px] font-black uppercase tracking-widest">{card.status}</span>
                     <p className="text-[9px] font-bold text-slate-400">{card.desc}</p>
                  </div>
               </div>
               <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all">
                  {card.icon}
               </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Upcoming visits & prescriptions */}
          <div className="lg:col-span-2 space-y-8">
            {/* Upcoming Appointments */}
            <div className="bg-white border border-slate-100 rounded-[2.5rem] p-10 shadow-premium">
              <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-50">
                 <div>
                    <h3 className="text-2xl font-black text-primary tracking-tight">Scheduled Appointments</h3>
                    <p className="text-xs font-bold text-slate-400">Manage your active specialist consultations</p>
                 </div>
                 <button className="px-5 py-3 bg-accent text-white hover:bg-accent-dark rounded-xl font-black text-[9px] uppercase tracking-widest shadow-medical flex items-center gap-2 transition-all">
                    <Plus className="w-3.5 h-3.5" /> Book Consultation
                  </button>
              </div>

              <div className="space-y-6">
                {[
                  { doc: 'Dr. Arvind Swamy', role: 'Robotic Heart Surgery', time: 'Tomorrow at 10:15 AM', mode: 'In-Person (Mumbai HQ)', status: 'Confirmed' }
                ].map((app, idx) => (
                  <div key={idx} className="p-6 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                     <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-accent font-black text-xl">
                           A
                        </div>
                        <div>
                           <h4 className="text-sm font-black text-primary">{app.doc}</h4>
                           <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{app.role}</p>
                        </div>
                     </div>
                     <div className="flex items-center gap-6">
                        <div className="text-right">
                           <div className="flex items-center gap-1.5 justify-end text-slate-700 font-black text-xs">
                              <Calendar className="w-3.5 h-3.5 text-accent" />
                              <span>{app.time}</span>
                           </div>
                           <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                              {app.mode}
                           </span>
                        </div>
                        <span className="px-3.5 py-1.5 bg-emerald-500 text-white rounded-lg text-[9px] font-black uppercase tracking-widest shadow-medical">
                           {app.status}
                        </span>
                     </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Find Donor Twin Dashboard Card */}
            <div 
              onClick={() => router.push('/donor-twin-match')}
              className="p-8 rounded-[2.5rem] bg-gradient-to-br from-blue-600 to-blue-800 text-white border border-blue-500/30 shadow-premium hover:shadow-[0_20px_50px_rgba(37,99,235,0.3)] hover:scale-[1.01] transition-all relative overflow-hidden group cursor-pointer"
            >
               <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,_rgba(255,255,255,0.15),_transparent)]" />
               <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="space-y-3">
                     <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/10 text-[9px] font-black uppercase tracking-widest text-blue-200">
                        <Droplet className="w-3.5 h-3.5 text-white animate-pulse" fill="white" />
                        AI-Powered Compatibility Matching
                     </div>
                     <h3 className="text-2xl font-black tracking-tight">Find Donor Twin</h3>
                     <p className="text-xs text-blue-100 max-w-xl font-semibold leading-relaxed">
                        Instantly scan our global organ and blood bank registry. Compare biological parameters, HLA markers, and geographic location to identify your most compatible matching donor.
                     </p>
                  </div>
                  <button className="px-6 py-4 bg-white text-blue-600 rounded-xl font-black text-[9px] uppercase tracking-widest shadow-medical group-hover:scale-105 active:scale-95 transition-all flex items-center gap-2 self-start md:self-center">
                     Match My Twin ↗
                  </button>
               </div>
            </div>

            {/* Active Prescriptions */}
            <div className="bg-white border border-slate-100 rounded-[2.5rem] p-10 shadow-premium">
              <h3 className="text-2xl font-black text-primary tracking-tight mb-8 pb-6 border-b border-slate-50">Active Prescriptions</h3>
              
              <div className="space-y-6">
                {[
                  { name: 'Lipitor (Atorvastatin) 20mg', dosage: '1 Tablet Daily (Night)', duration: 'Active (30 days remaining)', refill: 'Refill Authorized' },
                  { name: 'CoQ10 Cardiovascular Supplement 100mg', dosage: '1 Capsule Daily (Morning)', duration: 'Active (60 days remaining)', refill: 'Refill Authorized' }
                ].map((rx, idx) => (
                  <div key={idx} className="p-6 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                     <div>
                        <h4 className="text-sm font-black text-primary">{rx.name}</h4>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{rx.dosage}</p>
                     </div>
                     <div className="text-right">
                        <p className="text-xs font-bold text-slate-500 mb-1">{rx.duration}</p>
                        <span className="text-[9px] font-black uppercase tracking-widest text-accent">{rx.refill}</span>
                     </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Diagnostic Results */}
          <div className="space-y-8">
            <div className="bg-white border border-slate-100 rounded-[2.5rem] p-10 shadow-premium">
              <h3 className="text-2xl font-black text-primary tracking-tight mb-8 pb-6 border-b border-slate-50">
                 Clinical Test Logs
              </h3>

              <div className="space-y-6">
                {[
                  { test: 'Complete Blood Count (CBC)', date: 'May 14, 2026', lab: 'Mumbai Diagnostic Hub', file: 'CBC_Report_May2026.pdf' },
                  { test: 'Genomic Cardiac Risk Audit', date: 'April 20, 2026', lab: 'Astra Genomics Lab', file: 'Gen_Risk_Report.pdf' }
                ].map((doc, idx) => (
                  <div key={idx} className="p-6 rounded-2xl bg-blue-50/50 border border-blue-100/50 space-y-3">
                     <div>
                        <h4 className="text-xs font-black text-primary">{doc.test}</h4>
                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">{doc.lab} • {doc.date}</p>
                     </div>
                     <button className="w-full py-3 bg-white border border-slate-200 text-slate-600 hover:bg-accent hover:text-white rounded-xl font-black text-[9px] uppercase tracking-widest shadow-medical transition-all flex items-center justify-center gap-2">
                        <FileText className="w-3.5 h-3.5" /> Download Report PDF
                     </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
