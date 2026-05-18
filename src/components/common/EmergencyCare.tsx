'use client';

import React from 'react';
import { Phone, ShieldAlert, Clock, MapPin, ArrowRight } from 'lucide-react';
import Image from 'next/image';

export const EmergencyCare = () => {
  return (
    <section className="py-32 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-12">
            <div className="inline-flex items-center gap-4 px-6 py-3 rounded-2xl bg-red-50 border border-red-100 shadow-medical">
               <ShieldAlert className="w-6 h-6 text-red-600 animate-pulse" />
               <span className="text-[10px] font-black text-red-600 uppercase tracking-[0.4em]">Emergency Trauma Response</span>
            </div>

            <h2 className="text-6xl md:text-8xl font-black tracking-tighter leading-none text-primary">
              Critical Care. <br /> <span className="text-red-600">Zero Delay.</span>
            </h2>

            <p className="text-2xl text-slate-500 font-bold leading-relaxed max-w-xl">
              Astra’s rapid-response clinical protocols ensure life-saving interventions within the golden hour, globally.
            </p>

            <div className="space-y-8">
              {[
                { t: '1066 Emergency Line', d: '24/7 dedicated trauma and cardiac alert dispatch.', i: <Phone className="w-5 h-5" /> },
                { t: 'Air Ambulance', d: 'Global medical evacuation and transit care.', i: <ShieldAlert className="w-5 h-5" /> },
                { t: 'Mobile ICU', d: 'Fully equipped critical care units for rapid transit.', i: <Clock className="w-5 h-5" /> }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 group">
                   <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-primary group-hover:bg-red-600 group-hover:text-white transition-all shadow-medical">
                      {item.i}
                   </div>
                   <div>
                      <h4 className="text-xl font-black text-primary mb-1">{item.t}</h4>
                      <p className="text-sm font-bold text-slate-400">{item.d}</p>
                   </div>
                </div>
              ))}
            </div>

            <button className="px-12 py-6 bg-red-600 text-white rounded-3xl font-black text-sm uppercase tracking-[0.3em] shadow-medical hover:bg-red-700 transition-all flex items-center gap-4">
               Emergency Protocols <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          <div className="relative">
             <div className="absolute inset-0 bg-red-600/5 rounded-[4rem] blur-[100px]" />
             <div className="relative rounded-[4rem] overflow-hidden aspect-square shadow-premium border border-slate-100">
                <Image 
                  src="https://images.unsplash.com/photo-1587350859743-abc392769824?auto=format&fit=crop&q=80&w=1000" 
                  alt="Astra Emergency ICU" 
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-10000 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
                
                <div className="absolute bottom-12 left-12 right-12 glass-card p-8 rounded-3xl !bg-white/90 backdrop-blur-xl">
                   <div className="flex items-center gap-4 mb-4">
                      <div className="w-3 h-3 rounded-full bg-red-600 animate-ping" />
                      <span className="text-[10px] font-black text-red-600 uppercase tracking-widest">Live Trauma Alert</span>
                   </div>
                   <p className="text-2xl font-black text-primary mb-2">ICU Capacity: Stable</p>
                   <p className="text-xs font-bold text-slate-500 flex items-center gap-2">
                      <MapPin className="w-3 h-3" /> All Global Branches Operational
                   </p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};
