'use client';

import { useRouter } from 'next/navigation';
import { Activity, Users, Shield, TrendingUp, ArrowUpRight, Droplet } from 'lucide-react';

export const DashboardPreview = () => {
  const router = useRouter();

  return (
    <section className="py-32 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="bg-slate-50 border border-slate-100 rounded-[4rem] p-12 md:p-24 shadow-premium relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/2" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
            <div className="space-y-12">
              <div className="inline-flex items-center gap-4 px-6 py-3 rounded-2xl bg-white border border-slate-100 shadow-medical">
                <TrendingUp className="w-6 h-6 text-accent" />
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Real-time Clinical Intelligence</span>
              </div>

              <h2 className="text-6xl md:text-8xl font-black tracking-tighter leading-none text-primary">
                The Patient <br /> <span className="text-accent">Control Hub.</span>
              </h2>

              <p className="text-2xl text-slate-500 font-bold leading-relaxed max-w-xl">
                Access your global health records, real-time diagnostic reports, and specialist consultations through a single, secure enterprise portal.
              </p>

              <div className="grid grid-cols-2 gap-8">
                 {[
                   { l: 'Data Security', v: 'AES-256', i: <Shield className="w-5 h-5" /> },
                   { l: 'Network Speed', v: '5G Ready', i: <Activity className="w-5 h-5" /> }
                 ].map((stat, i) => (
                   <div key={i}>
                      <div className="flex items-center gap-3 mb-2">
                         <div className="text-accent">{stat.i}</div>
                         <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.l}</span>
                      </div>
                      <p className="text-3xl font-black text-primary">{stat.v}</p>
                   </div>
                 ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-6 items-stretch">
                <button 
                  onClick={() => router.push('/patient-portal')}
                  className="px-10 py-6 bg-primary text-white rounded-3xl font-black text-xs uppercase tracking-[0.3em] shadow-medical hover:bg-accent transition-all flex items-center justify-center gap-4 flex-shrink-0"
                >
                   Access Portal <ArrowUpRight className="w-5 h-5" />
                </button>

                <div 
                  onClick={() => router.push('/donor-twin-match')}
                  className="p-6 rounded-3xl bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white border border-blue-500/20 shadow-premium flex items-center gap-5 cursor-pointer hover:scale-[1.02] active:scale-[0.98] transition-all group flex-grow"
                >
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-white flex-shrink-0 group-hover:scale-110 transition-transform">
                     <Droplet className="w-6 h-6 animate-pulse" fill="white" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black tracking-tight">Find Donor Twin</h4>
                    <p className="text-[9px] font-bold text-blue-200 uppercase tracking-wider">AI compatibility matching</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
               <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border border-white/20">
                  <div className="bg-white p-12 space-y-10">
                     <div className="flex justify-between items-center pb-8 border-b border-slate-50">
                        <div className="flex items-center gap-6">
                           <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-100" />
                           <div>
                              <p className="text-sm font-black text-primary uppercase tracking-widest">Diagnostic Analytics</p>
                              <p className="text-xs font-bold text-slate-400">Cardiology Dept - Real-time Feed</p>
                           </div>
                        </div>
                        <div className="px-6 py-3 rounded-xl bg-accent/10 text-accent font-black text-[10px] uppercase tracking-widest">Stable</div>
                     </div>

                     <div className="grid grid-cols-3 gap-6">
                        {[40, 70, 90].map((h, i) => (
                           <div key={i} className="space-y-4">
                              <div className="h-40 bg-slate-50 rounded-2xl relative overflow-hidden">
                                 <div 
                                    className="absolute bottom-0 left-0 right-0 bg-accent transition-all duration-1000" 
                                    style={{ height: `${h}%` }}
                                 />
                              </div>
                              <p className="text-center text-[10px] font-black text-slate-300 uppercase tracking-widest">Node {i+1}</p>
                           </div>
                        ))}
                     </div>

                     <div className="p-8 bg-slate-50 rounded-3xl flex justify-between items-center">
                        <div className="flex items-center gap-4">
                           <Users className="w-5 h-5 text-accent" />
                           <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Consultants</span>
                        </div>
                        <span className="text-xl font-black text-primary">12</span>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
