import React from 'react';
import Image from 'next/image';

export const BentoFeatures = () => {
  return (
    <section className="py-24 bg-black" id="technology">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-6 h-auto md:h-[800px]">
          {/* Main Feature: Robotic Surgery */}
          <div className="md:col-span-2 md:row-span-2 glass-panel group overflow-hidden border-white/5 bg-white/[0.01]">
            <div className="absolute inset-0 z-0">
              <Image
                src="/assets/surgery.png"
                alt="Robotic Surgery"
                fill
                className="object-cover opacity-40 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            </div>
            <div className="relative z-10 p-10 h-full flex flex-col justify-end">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-6 border border-primary/30">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <h3 className="text-4xl font-black text-white mb-4 tracking-tighter">Zero-Gravity Surgery</h3>
              <p className="text-slate-400 text-lg max-w-md font-medium">
                Unprecedented precision in a weightless environment, eliminating gravitational micro-vibrations for molecular-level accuracy.
              </p>
            </div>
          </div>

          {/* AI Core */}
          <div className="md:col-span-2 glass-panel p-10 flex flex-col justify-between border-white/5 bg-white/[0.02]">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-[10px] font-black uppercase tracking-widest mb-6">
                Neural Network
              </div>
              <h3 className="text-3xl font-black text-white mb-4 tracking-tighter">Astra AI Command Core</h3>
              <p className="text-slate-500 font-medium leading-relaxed">
                A massive decentralized AI infrastructure monitoring 10,000+ vital parameters per second across the floating medical network.
              </p>
            </div>
            <div className="mt-8 flex gap-4">
              <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full w-[80%] bg-accent animate-pulse" />
              </div>
              <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full w-[60%] bg-primary animate-pulse" style={{ animationDelay: '0.5s' }} />
              </div>
            </div>
          </div>

          {/* Sky Bridges / Infrastructure */}
          <div className="glass-panel p-8 border-white/5 bg-white/[0.01]">
            <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-widest">Sky Bridges</h4>
            <p className="text-[11px] text-slate-500 leading-relaxed font-medium uppercase tracking-wider">
              Connected medical modules via high-speed vacuum-sealed sky bridges for instant department transfers.
            </p>
          </div>

          {/* Smart City Sync */}
          <div className="glass-panel p-8 border-white/5 bg-white/[0.01]">
            <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-widest">Smart City Sync</h4>
            <p className="text-[11px] text-slate-500 leading-relaxed font-medium uppercase tracking-wider">
              Direct integration with Hyderabad and Mumbai&apos;s municipal data for predictive emergency management.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
