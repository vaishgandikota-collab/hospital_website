'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/common/Navbar';
import { BookingModal } from '@/components/ui/BookingModal';
import { Star, ShieldCheck, ArrowUpRight, Search, Filter, ChevronLeft } from 'lucide-react';
import Image from 'next/image';

const allSpecialists = [
  {
    name: "Dr. Arvind Swamy",
    role: "Chief Cardiac Surgeon",
    speciality: "Robotic Heart Surgery",
    rating: "4.9",
    experience: "24+ Yrs",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=600",
    description: "Pioneer in robotic cardiac interventions with over 5,000 successful surgeries."
  },
  {
    name: "Dr. Meera Kapoor",
    role: "Senior Neuroscientist",
    speciality: "Precision Neurology",
    rating: "5.0",
    experience: "18+ Yrs",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=600",
    description: "Renowned expert in deep brain stimulation and complex neuro-navigation."
  },
  {
    name: "Dr. Rajesh Iyer",
    role: "Director of Oncology",
    speciality: "Immunotherapy Expert",
    rating: "4.8",
    experience: "20+ Yrs",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=600",
    description: "Leader in advanced cancer research and personalized immunotherapy protocols."
  },
  {
    name: "Dr. Sarah D'Souza",
    role: "Lead Pediatrician",
    speciality: "Neonatal Care",
    rating: "4.9",
    experience: "15+ Yrs",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=600",
    description: "Expert in neonatal intensive care and specialized adolescent clinical pathways."
  },
  {
    name: "Dr. Elena Volkov",
    role: "Chief of Orthopedics",
    speciality: "Joint Replacement",
    rating: "4.9",
    experience: "22+ Yrs",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=600",
    description: "Specialized in minimally invasive knee and hip replacements using robotic assistance."
  },
  {
    name: "Dr. Kenji Tanaka",
    role: "Senior Gastroenterologist",
    speciality: "Hepatology",
    rating: "5.0",
    experience: "19+ Yrs",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600",
    description: "International expert in liver transplantation and advanced endoscopic procedures."
  },
  {
    name: "Dr. Amara Okafor",
    role: "Director of Gynaecology",
    speciality: "Fetal Medicine",
    rating: "4.8",
    experience: "17+ Yrs",
    image: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=600",
    description: "Dedicated to precision fetal care and high-risk maternity management."
  },
  {
    name: "Dr. Liam O'Brien",
    role: "Chief of Radiology",
    speciality: "Interventional Radiology",
    rating: "4.9",
    experience: "21+ Yrs",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=600",
    description: "Expert in image-guided clinical procedures and advanced diagnostic imaging."
  }
];

export default function SpecialistRegistry() {
  const router = useRouter();
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDoctors = allSpecialists.filter(doc => 
    doc.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    doc.speciality.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-white text-primary">
      <Navbar 
        onBookClick={() => setIsBookingOpen(true)}
      />

      <div className="pt-40 pb-20 container mx-auto px-6">
        <button 
          onClick={() => router.push('/')}
          className="flex items-center gap-2 text-accent text-xs font-black uppercase tracking-[0.3em] mb-12 hover:gap-4 transition-all"
        >
          <ChevronLeft className="w-4 h-4" /> Back to Dashboard
        </button>

        <div className="shadow-panel p-12 md:p-20 mb-20">
          <div className="flex flex-col md:flex-row justify-between items-end gap-10">
             <div className="max-w-2xl">
                <h5 className="font-black text-xs uppercase tracking-[0.5em] text-accent mb-6">Global Registry</h5>
                <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none mb-6">
                   Expert <span className="text-accent">Specialists</span>.
                </h1>
                <p className="text-xl text-slate-400 font-bold leading-relaxed">
                   Browse through Astra’s elite board of clinical leaders, surgeons, and medical researchers.
                </p>
             </div>

             <div className="w-full md:w-auto flex items-center gap-4">
                <div className="relative flex-1 md:w-80">
                   <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                   <input 
                      type="text" 
                      placeholder="Search Specialists..." 
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-14 pr-6 text-sm font-bold focus:border-accent outline-none transition-all shadow-medical"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                   />
                </div>
                <button className="p-4 bg-slate-50 border border-slate-100 rounded-2xl text-slate-400 hover:text-accent transition-all shadow-medical">
                   <Filter className="w-5 h-5" />
                </button>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
           {filteredDoctors.map((doc, i) => (
             <div key={i} className="medical-card group overflow-hidden !bg-white !border-slate-100 shadow-premium transition-all duration-500 animate-in fade-in slide-in-from-bottom-10" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image 
                    src={doc.image} 
                    alt={doc.name} 
                    fill
                    unoptimized
                    className="object-cover transition-all duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent opacity-60" />
                  
                  <div className="absolute top-6 right-6 p-3 bg-white/80 backdrop-blur-md rounded-2xl border border-white/20 shadow-premium">
                    <div className="flex items-center gap-1 text-amber-500">
                       <Star className="w-3 h-3 fill-current shadow-glow" />
                       <span className="text-[10px] font-black text-primary">{doc.rating}</span>
                    </div>
                  </div>
                </div>

                <div className="p-8">
                  <div className="flex items-center gap-2 mb-4">
                     <ShieldCheck className="w-4 h-4 text-accent" />
                     <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{doc.speciality}</span>
                  </div>
                  <h3 className="text-2xl font-black text-primary mb-2 tracking-tight group-hover:text-accent transition-colors">{doc.name}</h3>
                  <p className="text-slate-400 text-sm font-bold mb-6">{doc.role}</p>
                  <p className="text-xs text-slate-500 mb-8 leading-relaxed font-medium line-clamp-2">{doc.description}</p>
                  
                  <div className="pt-6 border-t border-slate-50 flex justify-between items-center">
                     <div>
                        <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1">Clinical Experience</p>
                        <p className="text-sm font-black text-slate-600">{doc.experience}</p>
                     </div>
                     <button 
                        onClick={() => setIsBookingOpen(true)}
                        className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 hover:bg-accent hover:text-white transition-all shadow-medical"
                     >
                        <ArrowUpRight className="w-5 h-5" />
                     </button>
                  </div>
                </div>
             </div>
           ))}
        </div>
      </div>

      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </main>
  );
}
