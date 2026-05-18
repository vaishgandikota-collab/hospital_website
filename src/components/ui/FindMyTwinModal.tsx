'use client';

import React, { useState } from 'react';
import { X, User, Phone, MapPin, Droplet, Search, ShieldCheck, Activity } from 'lucide-react';

interface FindMyTwinModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FindMyTwinModal = ({ isOpen, onClose }: FindMyTwinModalProps) => {
  const [isSimulating, setIsSimulating] = useState(false);
  const [isMatched, setIsMatched] = useState(false);

  if (!isOpen) return null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSimulating(true);
    
    // Simulate finding a donor
    setTimeout(() => {
      setIsSimulating(false);
      setIsMatched(true);
    }, 3000);
  };

  const resetState = () => {
    setIsSimulating(false);
    setIsMatched(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
      {/* Cinematic Blur Backdrop */}
      <div 
        className="absolute inset-0 bg-blue-900/10 backdrop-blur-3xl"
        onClick={resetState}
      />
      
      <div className="relative w-full max-w-2xl animate-in zoom-in-95 duration-300">
        <div className="shadow-panel !bg-white/70 backdrop-blur-2xl border border-blue-100/50 p-12 relative overflow-hidden">
           {/* Background Glow */}
           <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/5 rounded-full blur-[80px]" />
           
           <button 
             onClick={resetState}
             className="absolute top-8 right-8 p-3 rounded-xl bg-white/50 border border-blue-100 text-slate-400 hover:text-red-500 transition-all"
           >
             <X className="w-5 h-5" />
           </button>

           {!isSimulating && !isMatched && (
             <>
               <div className="mb-12">
                  <h5 className="font-black text-xs uppercase tracking-[0.5em] text-red-500 mb-4 flex items-center gap-2">
                    <Droplet className="w-4 h-4" /> Blood Donor Matching
                  </h5>
                  <h2 className="text-4xl font-black tracking-tighter text-black">
                    Find Your <span className="text-red-500">Twin</span>.
                  </h2>
               </div>

               <form onSubmit={handleSearch} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Full Name</label>
                        <div className="relative">
                           <User className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-red-500" />
                           <input 
                             type="text" 
                             required
                             placeholder="John Doe" 
                             className="w-full bg-white/50 border-2 border-blue-100 rounded-2xl py-5 pl-14 pr-6 text-sm font-bold focus:border-red-500 outline-none transition-all placeholder:text-slate-300 text-black"
                           />
                        </div>
                     </div>
                     <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Phone Number</label>
                        <div className="relative">
                           <Phone className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-red-500" />
                           <input 
                             type="tel" 
                             required
                             placeholder="+1 (555) 000-0000" 
                             className="w-full bg-white/50 border-2 border-blue-100 rounded-2xl py-5 pl-14 pr-6 text-sm font-bold focus:border-red-500 outline-none transition-all placeholder:text-slate-300 text-black"
                           />
                        </div>
                     </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Blood Group Needed</label>
                        <div className="relative">
                           <Droplet className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-red-500" />
                           <select required className="w-full bg-white/50 border-2 border-blue-100 rounded-2xl py-5 pl-14 pr-6 text-sm font-bold focus:border-red-500 outline-none transition-all appearance-none text-black">
                              <option value="" disabled selected>Select Group</option>
                              <option value="A+">A+</option>
                              <option value="A-">A-</option>
                              <option value="B+">B+</option>
                              <option value="B-">B-</option>
                              <option value="O+">O+</option>
                              <option value="O-">O-</option>
                              <option value="AB+">AB+</option>
                              <option value="AB-">AB-</option>
                           </select>
                        </div>
                     </div>
                     <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Location / City</label>
                        <div className="relative">
                           <MapPin className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-red-500" />
                           <input 
                             type="text" 
                             required
                             placeholder="New York City" 
                             className="w-full bg-white/50 border-2 border-blue-100 rounded-2xl py-5 pl-14 pr-6 text-sm font-bold focus:border-red-500 outline-none transition-all placeholder:text-slate-300 text-black"
                           />
                        </div>
                     </div>
                  </div>

                  <button type="submit" className="w-full bg-red-500 text-white py-6 rounded-3xl font-black text-xs uppercase tracking-[0.3em] shadow-medical hover:shadow-2xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-4 group">
                     Initiate Twin Search <Search className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  </button>

                  <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center justify-center gap-2">
                     <ShieldCheck className="w-3 h-3 text-red-500" /> Verified Donor Network. Privacy Protected.
                  </p>
               </form>
             </>
           )}

           {isSimulating && (
             <div className="py-20 flex flex-col items-center justify-center text-center animate-in fade-in duration-500">
               <div className="relative mb-8">
                 <div className="absolute inset-0 border-4 border-red-500/20 rounded-full animate-ping" />
                 <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center relative z-10 border border-red-100 shadow-medical">
                   <Activity className="w-10 h-10 text-red-500 animate-pulse" />
                 </div>
               </div>
               <h3 className="text-2xl font-black text-black mb-2">Scanning Global Network...</h3>
               <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Cross-referencing genetic markers</p>
             </div>
           )}

           {isMatched && (
             <div className="py-12 flex flex-col items-center justify-center text-center animate-in zoom-in duration-500">
               <div className="w-24 h-24 bg-green-50 rounded-2xl flex items-center justify-center mb-8 border border-green-100 shadow-medical">
                 <ShieldCheck className="w-10 h-10 text-green-500" />
               </div>
               <h3 className="text-3xl font-black text-black mb-4">Twins Found!</h3>
               <p className="text-sm font-bold text-slate-500 mb-8 max-w-sm leading-relaxed">
                 We have identified <strong>3 potential matches</strong> in your vicinity. Our medical coordination team will contact you within 15 minutes.
               </p>
               <button onClick={resetState} className="bg-black text-white px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-slate-800 transition-colors">
                 Close Window
               </button>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};
