'use client';

import React from 'react';
import Image from 'next/image';

const partners = [
  "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Cigna_logo.svg/2560px-Cigna_logo.svg.png",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/UnitedHealth_Group_logo.svg/2560px-UnitedHealth_Group_logo.svg.png",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Aetna_logo.svg/2560px-Aetna_logo.svg.png",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Allianz_logo.svg/2560px-Allianz_logo.svg.png",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/MetLife_logo.svg/2560px-MetLife_logo.svg.png"
];

export const InsurancePartners = () => {
  return (
    <section className="py-20 bg-white border-b border-slate-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/4">
             <h5 className="font-black text-[10px] uppercase tracking-[0.4em] text-accent mb-2">Global Coverage</h5>
             <p className="text-sm font-black text-black uppercase tracking-widest">Network Partners</p>
          </div>
          
          <div className="lg:w-3/4 overflow-hidden relative">
            <div className="flex items-center gap-20 animate-marquee whitespace-nowrap">
              {[...partners, ...partners].map((logo, i) => (
                <div key={i} className="h-12 w-40 flex-shrink-0 flex items-center justify-center grayscale opacity-30 hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer">
                  <div className="relative w-full h-full"><Image src={logo} alt="Partner" fill unoptimized className="object-contain" /></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
