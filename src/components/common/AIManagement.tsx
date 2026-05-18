import React from 'react';
import Image from 'next/image';

export const AIManagement = () => {
  return (
    <section id="ai-management" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="glass-panel p-2 overflow-hidden border-primary/20 shadow-[0_0_50px_rgba(0,210,255,0.1)]">
              <div className="relative aspect-video rounded-xl overflow-hidden">
                <Image
                  src="/assets/ui.png"
                  alt="AI Hospital Management Dashboard"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
                
                {/* Simulated scanning effect */}
                <div className="absolute top-0 left-0 w-full h-1 bg-primary/40 shadow-[0_0_15px_rgba(0,210,255,1)] animate-scan" />
              </div>
            </div>
            
            {/* Decorative holographic nodes */}
            <div className="absolute -top-10 -right-10 w-32 h-32 glass-panel p-4 animate-float flex flex-col justify-between">
              <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
              <p className="text-[10px] font-bold text-primary">SYNCING DATA...</p>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight">
              AI-Powered <br />
              <span className="holographic-text">Management System</span>
            </h2>
            
            <p className="text-lg text-slate-400 mb-8 leading-relaxed">
              Our proprietary AI system monitors every patient interaction in real-time. Using advanced predictive modeling, we anticipate medical needs before they become emergencies.
            </p>

            <div className="space-y-6">
              {[
                { title: 'Neural Diagnostics', desc: 'Real-time analysis of neural patterns and vital signs.' },
                { title: 'Autonomous Logistics', desc: 'Smart routing of flying ambulances and medical supplies.' },
                { title: 'Predictive Care', desc: 'Predicting patient recovery trajectories with 98% accuracy.' }
              ].map((feature, i) => (
                <div key={i} className="flex gap-4 group">
                  <div className="w-12 h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-primary/50 transition-colors">
                    <span className="text-primary font-bold">{i + 1}</span>
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">{feature.title}</h4>
                    <p className="text-sm text-slate-500">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
