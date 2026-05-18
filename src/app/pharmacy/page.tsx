'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Plus, 
  Search, 
  ShieldCheck, 
  ArrowLeft, 
  Truck, 
  FileText, 
  Droplets,
  Calendar
} from 'lucide-react';

const categories = ["Cardiovascular", "Diabetic Care", "Neurology", "Pain Relief", "Antibiotics", "Vitamins"];
const drugs = [
  { name: "Lipitor (Atorvastatin) 20mg", type: "Cardiovascular", price: "₹450 / $6", status: "Prescription Required", desc: "For managing elevated cholesterol levels and reducing cardiac risks." },
  { name: "Glucophage (Metformin) 500mg", type: "Diabetic Care", price: "₹280 / $4", status: "Prescription Required", desc: "For managing blood glucose levels in Type 2 Diabetes." },
  { name: "Neurobion Forte", type: "Neurology", price: "₹180 / $2.5", status: "Over-the-Counter", desc: "Vitamin B Complex supplement for optimal neural conduction." },
];

export default function Pharmacy() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredDrugs = drugs.filter(drug => {
    const matchesSearch = drug.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'All' || drug.type === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <main className="min-h-screen bg-slate-50/50 selection:bg-accent/20 selection:text-white">
      {/* Header */}
      <div className="bg-white border-b border-slate-100 py-6 px-8 flex items-center justify-between shadow-premium sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => router.push('/')}
            className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-500 hover:text-accent hover:scale-105 transition-all shadow-medical"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-black text-primary tracking-tight">Astra Online Pharmacy</h1>
            <p className="text-[10px] font-black text-accent uppercase tracking-widest">Licensed & Verified Prescription Delivery</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Licensed Node #0239</span>
        </div>
      </div>

      <div className="container mx-auto px-6 py-20 max-w-6xl">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h5 className="font-black text-xs uppercase tracking-[0.5em] text-accent mb-6">Prescription Services</h5>
          <h2 className="text-5xl font-black text-primary tracking-tight mb-8">
            Verified <span className="text-gradient">Pharmacy Portal</span>.
          </h2>
          <p className="text-lg text-slate-500 font-bold leading-relaxed">
            Upload your prescription, browse standard clinical pharmaceuticals, and order verified medications with same-day temperature-controlled shipping.
          </p>
        </div>

        {/* Action Widgets */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="shadow-panel p-10 bg-white border border-slate-100 rounded-[2.5rem] flex flex-col justify-between items-start space-y-6">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-accent"><FileText className="w-6 h-6" /></div>
            <div>
              <h3 className="text-xl font-black text-primary tracking-tight mb-2">Upload Diagnostic Prescription</h3>
              <p className="text-xs font-semibold text-slate-400 leading-relaxed">
                Upload your digital prescription PDF or photo. Our board-licensed pharmacists will review, authorize, and prepare your medications within 30 minutes.
              </p>
            </div>
            <button className="px-8 py-4 bg-accent text-white hover:bg-accent-dark rounded-xl font-black text-[10px] uppercase tracking-widest shadow-medical hover:scale-105 transition-all">
              Upload Prescription PDF
            </button>
          </div>

          <div className="shadow-panel p-10 bg-white border border-slate-100 rounded-[2.5rem] flex flex-col justify-between items-start space-y-6">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-accent"><Truck className="w-6 h-6" /></div>
            <div>
              <h3 className="text-xl font-black text-primary tracking-tight mb-2">Cold-Chain Express Delivery</h3>
              <p className="text-xs font-semibold text-slate-400 leading-relaxed">
                All medications are shipped in temperature-regulated containers with verified barcoding to guarantee pharmacological integrity and delivery safety.
              </p>
            </div>
            <div className="flex items-center gap-2 text-[9px] font-black text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3.5 py-1.5 rounded-lg border border-emerald-100">
              <ShieldCheck className="w-3.5 h-3.5" /> Pharmacist Approved Logistics
            </div>
          </div>
        </div>

        {/* Directory Search & Filter */}
        <div className="bg-white border border-slate-100 rounded-[2.5rem] p-10 shadow-premium">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-10 pb-6 border-b border-slate-50">
            <div>
              <h3 className="text-xl font-black text-primary tracking-tight">Browse Clinical Directory</h3>
              <p className="text-xs font-semibold text-slate-400">Search and filter active pharmacological stocks</p>
            </div>
            
            <div className="relative w-full lg:w-96">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Search medications..." 
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3.5 pl-12 pr-4 text-xs font-semibold text-slate-700 outline-none focus:border-accent transition-all"
              />
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-3 mb-8">
            <button 
              onClick={() => setSelectedCategory('All')}
              className={`px-5 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest border transition-all ${
                selectedCategory === 'All' 
                ? 'bg-primary border-primary text-white' 
                : 'bg-white border-slate-200 text-slate-400 hover:border-accent hover:text-accent'
              }`}
            >
              All Drugs
            </button>
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest border transition-all ${
                  selectedCategory === cat 
                  ? 'bg-primary border-primary text-white' 
                  : 'bg-white border-slate-200 text-slate-400 hover:border-accent hover:text-accent'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Drug Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredDrugs.map((drug, i) => (
              <div key={i} className="p-6 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col justify-between items-start hover:border-accent/30 transition-colors">
                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-between w-full">
                    <span className="px-2.5 py-1 rounded bg-blue-50 text-[9px] font-black text-accent uppercase tracking-widest border border-blue-100">{drug.type}</span>
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{drug.status}</span>
                  </div>
                  <h4 className="text-sm font-black text-primary">{drug.name}</h4>
                  <p className="text-xs font-semibold text-slate-400 leading-relaxed">{drug.desc}</p>
                </div>
                <div className="flex items-center justify-between w-full pt-4 border-t border-slate-100/50">
                  <span className="text-sm font-black text-primary">{drug.price}</span>
                  <button className="px-4 py-2.5 bg-accent text-white hover:bg-accent-dark rounded-lg font-black text-[8px] uppercase tracking-widest shadow-medical transition-all flex items-center gap-1.5">
                    <Plus className="w-3 h-3" /> Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
