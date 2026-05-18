import React from 'react';

export const CorporateOverview = () => {
  return (
    <section className="py-24 bg-white" id="corporate-overview">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <div>
            <h4 className="text-[10px] font-black text-accent uppercase tracking-[0.4em] mb-6">Corporate Excellence</h4>
            <h2 className="text-4xl font-bold text-primary mb-8 leading-tight">Asia&apos;s Most Integrated <br /> Healthcare Provider</h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              Astra Hospitals has emerged as Asia&apos;s foremost integrated healthcare services provider and has a robust presence across the healthcare ecosystem, including Hospitals, Pharmacies, Primary Care & Diagnostic Clinics and several retail health models.
            </p>
            
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-slate-50 rounded-xl flex-shrink-0 flex items-center justify-center text-secondary">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                </div>
                <div>
                  <h5 className="font-bold text-slate-900 mb-1">Clinical Quality & Outcomes</h5>
                  <p className="text-sm text-slate-500">Benchmark medical outcomes through continuous monitoring of clinical protocols and quality indicators.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-slate-50 rounded-xl flex-shrink-0 flex items-center justify-center text-secondary">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                </div>
                <div>
                  <h5 className="font-bold text-slate-900 mb-1">Vision & Mission</h5>
                  <p className="text-sm text-slate-500">To bring healthcare of international standards within the reach of every individual. We are committed to clinical excellence and ethical practices.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="bg-slate-50 p-8 rounded-3xl">
                <p className="text-3xl font-black text-primary mb-2">70+</p>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Hospitals</p>
              </div>
              <div className="bg-primary p-8 rounded-3xl text-white">
                <p className="text-3xl font-black mb-2">12k+</p>
                <p className="text-xs font-bold text-white/50 uppercase tracking-widest">Beds Capacity</p>
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="bg-secondary p-8 rounded-3xl text-primary">
                <p className="text-3xl font-black mb-2">4k+</p>
                <p className="text-xs font-bold text-primary/50 uppercase tracking-widest">Pharmacies</p>
              </div>
              <div className="bg-slate-50 p-8 rounded-3xl">
                <p className="text-3xl font-black text-primary mb-2">350+</p>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Clinics</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
