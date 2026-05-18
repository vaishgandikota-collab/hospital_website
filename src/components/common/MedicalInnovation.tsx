import React from 'react';
import Image from 'next/image';

export const MedicalInnovation = () => {
  return (
    <div className="space-y-32 py-32 bg-white dark:bg-slate-900">
      {/* Robotic Surgery Section */}
      <section className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative order-2 lg:order-1">
             <div className="relative aspect-square rounded-[3rem] overflow-hidden shadow-premium group">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/80 to-accent/20 mix-blend-multiply transition-opacity group-hover:opacity-60" />
                <Image 
                  src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=1000" 
                  alt="Robotic Surgery" 
                  fill
                  unoptimized
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 p-12 flex flex-col justify-end text-white">
                   <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-3xl">
                      <p className="text-3xl font-black mb-2 tracking-tighter">99.9%</p>
                      <p className="text-xs font-bold uppercase tracking-widest opacity-60">Precision Accuracy</p>
                   </div>
                </div>
             </div>
             {/* Floating UI */}
             <div className="absolute -top-10 -right-10 glass-card p-6 rounded-3xl animate-float">
                <div className="flex items-center gap-3 mb-4">
                   <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                   <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">System Live</p>
                </div>
                <h5 className="font-bold text-slate-800 dark:text-white">Astra-Core v4.2</h5>
             </div>
          </div>
          <div className="order-1 lg:order-2">
            <h4 className="text-[10px] font-black text-accent uppercase tracking-[0.4em] mb-6">Surgical Excellence</h4>
            <h2 className="text-5xl font-black text-primary dark:text-white mb-8 tracking-tight leading-tight">Robotic-Assisted <br /> Precision Surgery</h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed mb-10">
              Our advanced robotic platforms provide surgeons with unparalleled control and precision, resulting in minimally invasive procedures, reduced recovery times, and superior clinical outcomes.
            </p>
            <div className="grid grid-cols-2 gap-8">
               <div className="p-6 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5">
                  <h6 className="font-bold text-primary dark:text-accent mb-2">Da Vinci Xi</h6>
                  <p className="text-xs text-slate-500">Multi-quadrant access with 3D-HD vision and wristed instrumentation.</p>
               </div>
               <div className="p-6 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5">
                  <h6 className="font-bold text-primary dark:text-accent mb-2">Mako SmartRobotics</h6>
                  <p className="text-xs text-slate-500">Specialized for joint replacements with patient-specific CT planning.</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Diagnostics Section */}
      <section className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h4 className="text-[10px] font-black text-secondary uppercase tracking-[0.4em] mb-6">AI-Driven Insights</h4>
            <h2 className="text-5xl font-black text-primary dark:text-white mb-8 tracking-tight leading-tight">Intelligent Early <br /> Warning Diagnostics</h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed mb-10">
              Leverage the power of Astra-AI, our proprietary diagnostic engine that analyzes radiology, pathology, and genomic data to predict risks before they become emergencies.
            </p>
            <ul className="space-y-6">
               {[
                 { t: 'Automated Triaging', d: 'AI-prioritized emergency scans for immediate specialist attention.' },
                 { t: 'Predictive Genomics', d: 'Personalized risk profiles based on advanced genetic mapping.' },
                 { t: 'Real-time Vital Tracking', d: 'IoT-enabled patient monitoring with instant anomaly detection.' }
               ].map((item, i) => (
                 <li key={i} className="flex gap-4">
                    <div className="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center text-secondary flex-shrink-0 mt-1">
                       <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                    </div>
                    <div>
                       <h6 className="font-bold text-slate-900 dark:text-white mb-1">{item.t}</h6>
                       <p className="text-sm text-slate-500 dark:text-slate-400">{item.d}</p>
                    </div>
                 </li>
               ))}
            </ul>
          </div>
          <div className="relative">
             <div className="glass-card rounded-[3rem] p-12 overflow-hidden relative">
                <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-[100px] -mr-32 -mt-32" />
                <div className="relative z-10 space-y-8">
                   <div className="h-48 bg-slate-900 rounded-2xl flex items-center justify-center overflow-hidden border border-white/10 shadow-2xl">
                      <div className="text-center">
                         <div className="flex gap-1 justify-center mb-4">
                            {[1, 2, 3, 4, 5, 6].map(i => (
                              <div key={i} className="w-1 h-8 bg-accent animate-pulse" style={{ animationDelay: `${i * 0.1}s` }} />
                            ))}
                         </div>
                         <p className="text-[10px] font-black text-accent tracking-[0.3em] uppercase">Processing Radiology Scan...</p>
                      </div>
                   </div>
                   <div className="grid grid-cols-2 gap-4">
                      <div className="h-12 bg-white/5 rounded-xl border border-white/10" />
                      <div className="h-12 bg-white/5 rounded-xl border border-white/10" />
                   </div>
                   <div className="p-6 bg-accent rounded-2xl text-white">
                      <p className="text-xs font-bold uppercase tracking-widest opacity-60 mb-2">Diagnosis Confidence</p>
                      <p className="text-2xl font-black">94.8% Accurate</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};
