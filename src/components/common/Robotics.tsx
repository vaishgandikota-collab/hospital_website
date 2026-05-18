import React from 'react';
import Image from 'next/image';

export const Robotics = () => {
  return (
    <section id="robotics" className="py-24 bg-white/[0.02]">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            Precision <span className="holographic-text">Robotics</span>
          </h2>
          <p className="text-slate-400 text-lg">
            Surgical procedures redefined. Our robotic surgeons work alongside India&apos;s top medical professionals to deliver unprecedented precision and zero-gravity comfort.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-panel p-6 hover:border-primary/40 transition-all group">
                <div className="w-12 h-12 rounded-full bg-primary/10 mb-4 flex items-center justify-center">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Zero-G Surgery</h3>
                <p className="text-sm text-slate-500">Eliminating gravitational stress during complex micro-surgeries.</p>
              </div>
              <div className="glass-panel p-6 mt-8 hover:border-primary/40 transition-all group">
                <div className="w-12 h-12 rounded-full bg-primary/10 mb-4 flex items-center justify-center">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Nano-Precision</h3>
                <p className="text-sm text-slate-500">Robotic arms capable of adjustments at the molecular level.</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="glass-panel p-2 rotate-3 hover:rotate-0 transition-transform duration-700">
              <div className="relative aspect-square rounded-xl overflow-hidden">
                <Image
                  src="/assets/surgery.png"
                  alt="Robotic Surgeons and Indian Doctors"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-4">
                    <div className="flex -space-x-2">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="w-8 h-8 rounded-full border-2 border-background bg-slate-800" />
                      ))}
                    </div>
                    <p className="text-xs text-white/70 font-medium">Over 5,000+ Successful Zero-G Procedures</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Energy field decorative effect */}
            <div className="absolute inset-0 border-2 border-primary/20 rounded-2xl -m-4 animate-pulse pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
};
