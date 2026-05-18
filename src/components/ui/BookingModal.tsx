'use client';

import React from 'react';
import { X, Calendar, User, Phone, Clipboard, ArrowRight } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookingModal = ({ isOpen, onClose }: BookingModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
      {/* Cinematic Blur Backdrop */}
      <div 
        className="absolute inset-0 bg-blue-900/10 backdrop-blur-3xl"
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-2xl animate-in zoom-in-95 duration-300">
        <div className="shadow-panel !bg-white/70 backdrop-blur-2xl border border-blue-100/50 p-12 relative overflow-hidden">
           {/* Background Glow */}
           <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-[80px]" />
           
           <button 
             onClick={onClose}
             className="absolute top-8 right-8 p-3 rounded-xl bg-white/50 border border-blue-100 text-slate-400 hover:text-accent transition-all"
           >
             <X className="w-5 h-5" />
           </button>

           <div className="mb-12">
              <h5 className="font-black text-xs uppercase tracking-[0.5em] text-accent mb-4">Clinical Booking</h5>
              <h2 className="text-4xl font-black tracking-tighter text-black">
                Schedule <span className="text-accent">Consultation</span>.
              </h2>
           </div>

           <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Full Name</label>
                    <div className="relative">
                       <User className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
                       <input 
                         type="text" 
                         placeholder="John Doe" 
                         className="w-full bg-white/50 border-2 border-blue-100 rounded-2xl py-5 pl-14 pr-6 text-sm font-bold focus:border-accent outline-none transition-all placeholder:text-slate-300 text-black"
                       />
                    </div>
                 </div>
                 <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Phone Number</label>
                    <div className="relative">
                       <Phone className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
                       <input 
                         type="tel" 
                         placeholder="+1 (555) 000-0000" 
                         className="w-full bg-white/50 border-2 border-blue-100 rounded-2xl py-5 pl-14 pr-6 text-sm font-bold focus:border-accent outline-none transition-all placeholder:text-slate-300 text-black"
                       />
                    </div>
                 </div>
              </div>

              <div className="space-y-3">
                 <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Select Speciality</label>
                 <div className="relative">
                    <Clipboard className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
                    <select className="w-full bg-white/50 border-2 border-blue-100 rounded-2xl py-5 pl-14 pr-6 text-sm font-bold focus:border-accent outline-none transition-all appearance-none text-black">
                       <option>Cardiology</option>
                       <option>Neurology</option>
                       <option>Orthopedics</option>
                       <option>Oncology</option>
                       <option>Pediatrics</option>
                    </select>
                 </div>
              </div>

              <div className="space-y-3">
                 <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Preferred Date</label>
                 <div className="relative">
                    <Calendar className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
                    <input 
                      type="date" 
                      className="w-full bg-white/50 border-2 border-blue-100 rounded-2xl py-5 pl-14 pr-6 text-sm font-bold focus:border-accent outline-none transition-all text-black"
                    />
                 </div>
              </div>

              <button className="w-full bg-accent text-white py-6 rounded-3xl font-black text-xs uppercase tracking-[0.3em] shadow-medical hover:shadow-2xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-4">
                 Confirm Booking <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                 Secure clinical data transmission. HIPAA Compliant.
              </p>
           </form>
        </div>
      </div>
    </div>
  );
};
