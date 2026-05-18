'use client';

import React from 'react';
import { X, Play, Shield } from 'lucide-react';
import Image from 'next/image';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VideoModal = ({ isOpen, onClose }: VideoModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 md:p-12 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-950/95 backdrop-blur-2xl animate-in fade-in duration-500"
        onClick={onClose}
      />
      
      {/* Modal Container */}
      <div className="relative w-full max-w-6xl aspect-video bg-black rounded-[3rem] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.5)] border border-white/10 animate-in zoom-in-95 duration-500 delay-100">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-8 right-8 z-30 p-4 bg-white/10 hover:bg-white/20 rounded-full text-white backdrop-blur-md transition-all hover:rotate-90"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Video Player (Placeholder with Cinematic Overlay) */}
        <div className="absolute inset-0 flex items-center justify-center group cursor-pointer">
           <Image 
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1600" 
            alt="Hospital Facility" 
            fill
            unoptimized
            className="object-cover opacity-60 group-hover:scale-105 transition-transform duration-10000 linear"
           />
           
           <div className="relative z-10 text-center">
              <div className="w-24 h-24 bg-accent rounded-full flex items-center justify-center text-primary shadow-[0_0_50px_rgba(0,245,255,0.4)] mb-8 mx-auto group-hover:scale-110 transition-transform">
                 <Play className="w-10 h-10 fill-current" />
              </div>
              <h3 className="text-4xl font-black text-white tracking-tighter mb-2">Astra Infrastructure Tour</h3>
              <p className="text-white/50 text-sm font-bold uppercase tracking-widest">Experience Global Healthcare Excellence</p>
           </div>

           {/* Fake UI Overlay */}
           <div className="absolute bottom-12 left-12 z-20 flex gap-6">
              <div className="flex items-center gap-3 px-6 py-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl">
                 <div className="w-2 h-2 bg-red-500 rounded-full animate-ping" />
                 <span className="text-[10px] font-black text-white uppercase tracking-widest">Live 8K Feed</span>
              </div>
              <div className="flex items-center gap-3 px-6 py-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl">
                 <Shield className="w-4 h-4 text-accent" />
                 <span className="text-[10px] font-black text-white uppercase tracking-widest">Secure Stream</span>
              </div>
           </div>

           {/* Gradient Overlays */}
           <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
           <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-transparent" />
        </div>
        
        {/* Real Video Integration Point */}
        <iframe 
          className="absolute inset-0 w-full h-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"
          src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=0&controls=0&mute=1" 
          title="Facility Tour"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
};
