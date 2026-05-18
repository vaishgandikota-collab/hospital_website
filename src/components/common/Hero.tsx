'use client';

import React from 'react';
import { Play, Users, Plus, Phone, Calendar, ShieldAlert, Clock, ArrowRight, Search, Droplet } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

interface HeroProps {
  onBookClick: () => void;
  onFindDoctorClick: () => void;
  onContactClick: () => void;
}

export const Hero = ({ onBookClick, onFindDoctorClick, onContactClick }: HeroProps) => {
  const router = useRouter();

  return (
    <section className="relative min-h-screen flex items-center pt-36 pb-20 overflow-hidden bg-slate-50/50">
      {/* Cinematic Background Gradient */}
      <div className="absolute inset-0 z-0">
         <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,_var(--tw-gradient-stops))] from-accent/5 via-transparent to-transparent" />
         <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_70%,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
      </div>

      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        <div className="shadow-panel p-10 md:p-16 space-y-10 animate-in fade-in slide-in-from-left-20 duration-1000 relative z-20">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-blue-50 border border-blue-100">
             <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
             <span className="text-[10px] font-black text-accent uppercase tracking-[0.3em]">Advanced Academic Medical Network</span>
          </div>

          <h1 className="text-5xl xl:text-7xl font-black tracking-tighter leading-[1.0] text-primary">
            World-Class Care. <br />
            <span className="text-gradient">Redefined by Precision.</span>
          </h1>

          <p className="text-lg text-slate-500 max-w-xl leading-relaxed font-bold">
            Astra Healthcare integrates advanced clinical research, robotic surgical precision, and compassionate expertise to deliver peer-validated medical outcomes.
          </p>

          {/* Quick Patient Access Console */}
          <div className="space-y-6">
            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Quick Patient Access Console</h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Primary: Book Appointment */}
              <button 
                onClick={onBookClick}
                className="bg-accent text-white px-8 py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-medical hover:bg-accent-dark hover:scale-[1.02] transition-all flex items-center justify-center gap-3 active:scale-95 group"
              >
                <Calendar className="w-4.5 h-4.5 text-white" />
                Book Appointment
              </button>

              {/* Secondary: Find Specialist */}
              <button 
                onClick={onFindDoctorClick}
                className="bg-white border border-slate-200 text-slate-700 px-8 py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-medical hover:bg-slate-50 hover:scale-[1.02] transition-all flex items-center justify-center gap-3 active:scale-95 group"
              >
                <Search className="w-4.5 h-4.5 text-accent" />
                Find Specialist
              </button>
            </div>

            {/* AI-Powered Donor Twin Match Card */}
            <div 
              onClick={() => router.push('/donor-twin-match')}
              className="p-5 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-700 text-white border border-blue-500/20 shadow-medical hover:from-blue-700 hover:to-blue-800 transition-all flex items-center justify-between cursor-pointer hover:scale-[1.01] active:scale-[0.99] group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white flex-shrink-0 group-hover:scale-105 transition-transform">
                   <Droplet className="w-5 h-5 fill-white animate-pulse" />
                </div>
                <div>
                  <h4 className="text-xs font-black tracking-tight leading-tight">Find Donor Twin</h4>
                  <p className="text-[9px] font-bold text-blue-200 uppercase tracking-widest leading-none mt-1">AI compatibility matching</p>
                </div>
              </div>
              <span className="text-[9px] font-black uppercase tracking-widest text-white/80 group-hover:text-white transition-colors">Match Twin ↗</span>
            </div>

            {/* 24/7 Critical Trauma Dispatch */}
            <a 
              href="tel:1066"
              className="w-full bg-red-50 border border-red-100 text-red-600 px-8 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-red-100/50 hover:scale-[1.01] transition-all flex items-center justify-center gap-3 active:scale-95 shadow-medical"
            >
              <Phone className="w-4.5 h-4.5 animate-pulse text-red-600" />
              24/7 EMERGENCY DISPATCH: 1066
            </a>
          </div>

          {/* Live Operational Status Bar */}
          <div className="pt-8 border-t border-slate-100 grid grid-cols-3 gap-6 text-center">
             <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">ER Wait Time</p>
                <div className="flex items-center justify-center gap-1.5">
                   <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                   <span className="text-sm font-black text-emerald-600">&lt; 3 Mins</span>
                </div>
             </div>
             <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Active Ambulances</p>
                <span className="text-sm font-black text-slate-700">42 Units</span>
             </div>
             <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Accreditation</p>
                <span className="text-[10px] font-black text-accent uppercase tracking-wider">JCI & NABH</span>
             </div>
          </div>
        </div>

        <div className="relative animate-in fade-in slide-in-from-right-20 duration-1000 delay-300">
           <div className="grid grid-cols-2 gap-6 items-stretch">
              {/* Hospital Brief - Left */}
              <div className="shadow-panel p-8 flex flex-col justify-center relative overflow-hidden rounded-[4rem]">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-[60px]" />
                 <div className="relative z-10">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 mb-6">
                       <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                       <span className="text-[9px] font-black text-accent uppercase tracking-[0.3em]">Est. 1981</span>
                    </div>
                    <h3 className="text-2xl font-black text-primary tracking-tighter mb-4 leading-tight">About Astra Hospitals</h3>
                    <p className="text-sm text-slate-500 leading-relaxed font-bold mb-6">
                      Astra Hospitals is a globally accredited, multi-specialty healthcare network committed to clinical excellence and compassionate patient care. With state-of-the-art robotic surgery suites, AI-powered diagnostics, and a team of 500+ board-certified specialists, we deliver world-class treatment across cardiology, neuroscience, oncology, orthopedics, and more — serving over 1.2 million patients annually across 4 continents.
                    </p>
                    <div className="space-y-3 pt-5 border-t border-slate-100">
                       {[
                          { label: 'JCI Accredited' },
                          { label: '50+ Global Centers' },
                          { label: '24/7 Emergency Care' },
                       ].map((item, i) => (
                          <div key={i} className="flex items-center gap-3">
                             <div className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center text-accent text-[10px] font-black">✓</div>
                             <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.label}</span>
                          </div>
                       ))}
                    </div>
                 </div>
              </div>

              {/* Hospital Image - Right */}
              <div className="relative rounded-[4rem] overflow-hidden shadow-2xl group">
                 <Image 
                   src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1200" 
                   alt="Astra Global Hospital Real-time Infrastructure" 
                   fill
                   unoptimized
                   className="object-cover transition-transform duration-10000 linear group-hover:scale-110"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
                 
                 {/* Floating Capacity Elements */}
                 <div className="absolute bottom-8 right-8 glass-card p-5 rounded-3xl animate-float !bg-white/90">
                    <div className="flex items-center gap-3 mb-2">
                       <Users className="w-4 h-4 text-accent" />
                       <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Live Bed Capacity</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                       <span className="text-2xl font-black text-primary">92%</span>
                       <span className="text-[10px] font-black text-accent">+8% Surge</span>
                    </div>
                 </div>

                 {/* Patient Count Overlay */}
                 <div className="absolute bottom-8 left-8">
                    <div className="flex items-center gap-3 bg-white/10 backdrop-blur-xl border border-white/20 p-3 rounded-2xl">
                       <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-primary font-black shadow-xl">
                          <Plus className="w-5 h-5" />
                       </div>
                       <div className="pr-3">
                          <p className="text-xl font-black text-white">1.2M+</p>
                          <p className="text-[9px] font-black text-white/50 uppercase tracking-widest">Patients Served</p>
                       </div>
                    </div>
                 </div>
              </div>
           </div>

           {/* Professional Background Blur Glow */}
           <div className="absolute -top-20 -right-20 w-64 h-64 bg-accent/10 rounded-full blur-[120px] -z-10" />
           <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-primary/10 rounded-full blur-[150px] -z-10" />
        </div>
      </div>
    </section>
  );
};
