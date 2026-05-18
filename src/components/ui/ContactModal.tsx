'use client';

import React from 'react';
import { X, Phone, MapPin, ShieldAlert, Building2 } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const branches = [
  { city: 'Mumbai', contact: '+91 22 1234 5678', address: 'Jubilee Hills, Road No. 1' },
  { city: 'New York', contact: '+1 212 555 0123', address: 'Manhattan Clinical Zone' },
  { city: 'Dubai', contact: '+971 4 555 6789', address: 'Sheikh Zayed Road, Healthcare City' },
  { city: 'London', contact: '+44 20 7946 0958', address: 'Harley Street District' }
];

export const ContactModal = ({ isOpen, onClose }: ContactModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-[#020617]/90 backdrop-blur-2xl animate-in fade-in duration-300" onClick={onClose} />
      
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-[3rem] overflow-hidden shadow-2xl border border-slate-100 dark:border-white/5 animate-in zoom-in-95 duration-300">
        <button onClick={onClose} className="absolute top-8 right-8 p-3 hover:bg-slate-100 dark:hover:bg-white/5 rounded-2xl transition-all">
          <X className="w-5 h-5" />
        </button>

        <div className="p-12">
          <div className="flex items-center gap-4 mb-10">
             <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center text-accent">
                <ShieldAlert className="w-6 h-6" />
             </div>
             <div>
                <h3 className="text-2xl font-black tracking-tighter">Astra Contact Desk</h3>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Global Support Ecosystem</p>
             </div>
          </div>

          <div className="space-y-8">
            {/* Emergency Section */}
            <div className="p-8 bg-red-600/5 border border-red-600/20 rounded-3xl group hover:bg-red-600 transition-all cursor-pointer">
               <div className="flex items-center justify-between">
                  <div className="flex items-center gap-6">
                     <div className="w-14 h-14 bg-red-600 rounded-2xl flex items-center justify-center text-white shadow-xl">
                        <Phone className="w-6 h-6" />
                     </div>
                     <div>
                        <p className="text-[10px] font-black text-red-600 group-hover:text-white/60 uppercase tracking-[0.2em] mb-1">Emergency Trauma Line</p>
                        <p className="text-4xl font-black text-primary dark:text-white group-hover:text-white tracking-tighter">1066</p>
                     </div>
                  </div>
                  <div className="px-4 py-2 bg-red-600/10 rounded-full text-[10px] font-black text-red-600 group-hover:bg-white/20 group-hover:text-white uppercase tracking-widest animate-pulse">
                     Live 24/7
                  </div>
               </div>
            </div>

            {/* Branch Help Desks */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               {branches.map((b, i) => (
                 <div key={i} className="p-6 rounded-3xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 hover:border-accent/50 transition-all">
                    <div className="flex items-center gap-3 mb-4">
                       <Building2 className="w-4 h-4 text-accent" />
                       <span className="text-sm font-black text-primary dark:text-white">{b.city} Hub</span>
                    </div>
                    <div className="space-y-2">
                       <p className="text-xs font-bold text-slate-500 dark:text-slate-400 flex items-center gap-2">
                          <Phone className="w-3 h-3" /> {b.contact}
                       </p>
                       <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 flex items-center gap-2">
                          <MapPin className="w-3 h-3" /> {b.address}
                       </p>
                    </div>
                 </div>
               ))}
            </div>
          </div>

          <button className="w-full mt-10 py-5 bg-primary dark:bg-accent text-white dark:text-primary rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-all">
             Send Digital Message
          </button>
        </div>
      </div>
    </div>
  );
};
