'use client';

import React from 'react';
import { Cpu, Wifi, ShieldCheck, Zap } from 'lucide-react';
import Image from 'next/image';

export const SmartTech = () => {
  return (
    <section className="py-32 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1 relative">
             <div className="absolute inset-0 bg-accent/5 rounded-[4rem] blur-[100px]" />
             <div className="relative rounded-[4rem] overflow-hidden aspect-square shadow-premium border border-slate-100">
                <Image 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000" 
                  alt="Astra AI Infrastructure" 
                  fill
                  unoptimized
                  className="object-cover grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent" />
                
                <div className="absolute top-12 left-12 glass-card p-6 rounded-3xl !bg-white/90">
                   <div className="flex items-center gap-4 mb-2">
                      <Cpu className="w-5 h-5 text-accent" />
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Quantum Diagnostics</span>
                   </div>
                   <p className="text-xl font-black text-primary">AI Node: Active</p>
                </div>
             </div>
          </div>

          <div className="order-1 lg:order-2 space-y-12">
            <div className="inline-flex items-center gap-4 px-6 py-3 rounded-2xl bg-white border border-slate-100 shadow-medical">
               <Zap className="w-6 h-6 text-accent" />
               <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Integrated Smart Tech</span>
            </div>

            <h2 className="text-6xl md:text-8xl font-black tracking-tighter leading-none text-primary">
              Intelligent <br /> <span className="text-accent">Infrastructure.</span>
            </h2>

            <p className="text-2xl text-slate-500 font-bold leading-relaxed max-w-xl">
              From IoT-enabled bed monitoring to AI-driven genomic analysis, Astra hospitals are built on the world&apos;s most advanced digital fabric.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { t: 'IoT Ecosystem', d: 'Real-time patient vitals across global networks.', i: <Wifi className="w-5 h-5" /> },
                { t: 'AI Diagnostics', d: '99.4% accuracy in early-stage clinical detection.', i: <ShieldCheck className="w-5 h-5" /> }
              ].map((item, i) => (
                <div key={i} className="p-10 rounded-[2.5rem] bg-white border border-slate-100 shadow-medical group hover:-translate-y-2 transition-all">
                   <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-white transition-all">
                      {item.i}
                   </div>
                   <h4 className="text-xl font-black text-primary mb-2">{item.t}</h4>
                   <p className="text-sm font-bold text-slate-400 leading-relaxed">{item.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
