'use client';

import React from 'react';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: "Aarav Sharma",
    location: "Mumbai, India",
    text: "The robotic surgery at Astra was life-changing. The precision and recovery time were beyond my expectations.",
    rating: 5
  },
  {
    name: "Sarah Johnson",
    location: "London, UK",
    text: "International patient care is seamless. From visa help to world-class treatment, Astra is truly global.",
    rating: 5
  },
  {
    name: "Elena Rodriguez",
    location: "Madrid, Spain",
    text: "I traveled for the advanced oncology treatments. The personalized immunotherapy protocol gave me new hope.",
    rating: 5
  }
];

export const Testimonials = () => {
  return (
    <section className="py-32 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <h5 className="font-black text-xs uppercase tracking-[0.5em] text-accent mb-6">Patient Stories</h5>
          <h2 className="text-6xl font-black tracking-tighter leading-none text-primary mb-8">
            Global <span className="text-accent">Trust</span>.
          </h2>
          <p className="text-xl text-slate-500 font-bold leading-relaxed">
            Discover why patients from over 45 countries choose Astra Healthcare for their clinical journeys.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {testimonials.map((t, i) => (
            <div key={i} className="medical-card p-12 bg-white border border-slate-100 shadow-premium hover:shadow-2xl transition-all duration-500 relative group">
              <div className="absolute top-10 right-10 opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote className="w-12 h-12 text-accent" />
              </div>
              
              <div className="flex gap-1 mb-8">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-amber-500 fill-current" />
                ))}
              </div>

              <p className="text-xl font-bold text-slate-600 mb-10 leading-relaxed italic">
                &quot;{t.text}&quot;
              </p>

              <div className="pt-8 border-t border-slate-50">
                <p className="text-lg font-black text-primary">{t.name}</p>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
