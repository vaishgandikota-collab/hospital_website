'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Users, 
  Calendar, 
  Activity, 
  FileText, 
  ArrowLeft, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  FileSpreadsheet,
  Brain,
  Droplet
} from 'lucide-react';
import { Navbar } from '@/components/common/Navbar';

export default function DoctorConsole() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('Patients');

  return (
    <main className="min-h-screen bg-slate-50/50 selection:bg-accent/20 selection:text-white">
      {/* Back to Home Header */}
      <div className="bg-white border-b border-slate-100 py-6 px-8 flex items-center justify-between shadow-premium sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => router.push('/')}
            className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-500 hover:text-accent hover:scale-105 transition-all shadow-medical"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-black text-primary tracking-tight">ASTRA HMS: Clinical Console</h1>
            <p className="text-[10px] font-black text-accent uppercase tracking-widest">Medical Board Administration</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Secure Clinician Node #1094</span>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12 max-w-7xl">
        {/* Clinician Overview Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-12">
          {[
            { label: 'Active Appointments', value: '14 Patients', desc: '4 telemedicine slots remaining', icon: <Calendar className="w-5 h-5" /> },
            { label: 'Clinical Tasks', value: '3 Pending', desc: 'Diagnostic files require approval', icon: <FileText className="w-5 h-5" /> },
            { label: 'ICU Bed Availability', value: '92% Capacity', desc: '14 critical care beds vacant', icon: <Activity className="w-5 h-5" /> },
            { label: 'Blood Pool Levels', value: 'Optimal', desc: 'All blood groups available', icon: <Droplet className="w-5 h-5 text-red-500" /> }
          ].map((card, i) => (
            <div key={i} className="shadow-panel p-8 bg-white border border-slate-100 rounded-3xl flex items-center justify-between group hover:scale-[1.02] transition-transform">
               <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{card.label}</p>
                  <h3 className="text-2xl font-black text-primary tracking-tight mb-1">{card.value}</h3>
                  <p className="text-[10px] font-bold text-slate-400">{card.desc}</p>
               </div>
               <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all">
                  {card.icon}
               </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main Console Feed */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white border border-slate-100 rounded-[2.5rem] p-10 shadow-premium">
              <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-50">
                 <div>
                    <h3 className="text-2xl font-black text-primary tracking-tight">Daily Outpatient Queue</h3>
                    <p className="text-xs font-bold text-slate-400 leading-normal">Operational Schedule for Dr. Arvind Swamy</p>
                 </div>
                 <span className="px-4 py-2 bg-blue-50 text-accent border border-blue-100 rounded-xl text-[10px] font-black uppercase tracking-widest">
                    Live Dashboard
                 </span>
              </div>

              <div className="space-y-6">
                {[
                  { name: 'Ramesh Patel', type: 'Cardiac Checkup', time: '10:15 AM', status: 'In Waiting', urgency: 'Normal' },
                  { name: 'Emma Wilson', type: 'Robotic Surgery Review', time: '11:00 AM', status: 'Ready for Consult', urgency: 'High' },
                  { name: 'Hassan Al-Mansoori', type: 'Post-Op Echocardiogram', time: '11:45 AM', status: 'Vitals Logged', urgency: 'Normal' },
                  { name: 'Sarah Tan', type: 'Cardiac Catheterization Consult', time: '12:30 PM', status: 'Scheduled', urgency: 'High' }
                ].map((pat, idx) => (
                  <div key={idx} className="p-6 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between hover:border-accent/30 transition-colors">
                     <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-primary font-black text-sm">
                           {pat.name.charAt(0)}
                        </div>
                        <div>
                           <h4 className="text-sm font-black text-primary">{pat.name}</h4>
                           <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{pat.type}</p>
                        </div>
                     </div>
                     <div className="flex items-center gap-6">
                        <div className="text-right">
                           <div className="flex items-center gap-1.5 justify-end text-slate-400 font-bold text-xs">
                              <Clock className="w-3.5 h-3.5" />
                              <span>{pat.time}</span>
                           </div>
                           <span className={`text-[9px] font-black uppercase tracking-widest ${pat.urgency === 'High' ? 'text-red-500' : 'text-slate-400'}`}>
                              {pat.urgency} Urgency
                           </span>
                        </div>
                        <button className="px-5 py-3 bg-white border border-slate-200 text-slate-700 hover:bg-accent hover:text-white rounded-xl font-black text-[9px] uppercase tracking-widest shadow-medical transition-all">
                           Review Chart
                        </button>
                     </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Diagnostics and Action Center */}
          <div className="space-y-8">
            <div className="bg-white border border-slate-100 rounded-[2.5rem] p-10 shadow-premium">
              <h3 className="text-2xl font-black text-primary tracking-tight mb-8 pb-6 border-b border-slate-50 flex items-center gap-3">
                 <AlertCircle className="w-6 h-6 text-accent" />
                 Diagnostic Feed
              </h3>

              <div className="space-y-6">
                {[
                  { title: 'MRI Brain Vitals Node #4', desc: 'Genomic cancer marker report ready for authorization.', time: '12 Mins Ago' },
                  { title: 'Pathology Lab Match Pool', desc: 'O-Negative donor matching completes clinical sequence.', time: '40 Mins Ago' },
                  { title: 'Emergency Room Vitals Feed', desc: 'Continuous heart telemetry telemetry from Room 402.', time: '1 Hr Ago' }
                ].map((act, idx) => (
                  <div key={idx} className="p-6 rounded-2xl bg-blue-50/50 border border-blue-100/50 space-y-3">
                     <div className="flex items-center justify-between">
                        <h4 className="text-xs font-black text-primary truncate max-w-[180px]">{act.title}</h4>
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{act.time}</span>
                     </div>
                     <p className="text-xs font-semibold text-slate-500 leading-relaxed">{act.desc}</p>
                     <div className="flex gap-2 pt-2">
                        <button className="px-4 py-2 bg-accent text-white rounded-lg font-black text-[8px] uppercase tracking-widest shadow-medical hover:scale-105 transition-all">
                           Approve
                        </button>
                        <button className="px-4 py-2 bg-white border border-slate-200 text-slate-500 rounded-lg font-black text-[8px] uppercase tracking-widest shadow-medical hover:bg-slate-50 transition-all">
                           Review
                        </button>
                     </div>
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
