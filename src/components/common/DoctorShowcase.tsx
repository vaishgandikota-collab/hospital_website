'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Star, ShieldCheck, ArrowUpRight, MapPin, Clock, CreditCard, Calendar } from 'lucide-react';
import Image from 'next/image';
import { BookingModal } from '@/components/ui/BookingModal';

const doctors = [
  {
    name: "Dr. Arvind Swamy",
    role: "Chief Cardiac Surgeon",
    speciality: "Robotic Heart Surgery",
    rating: "4.9",
    experience: "24+ Yrs",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=600",
    branch: "Mumbai HQ",
    schedule: "Mon - Fri, 10:00 AM - 3:00 PM",
    availability: "Available Today",
    fee: "₹1,500"
  },
  {
    name: "Dr. Meera Kapoor",
    role: "Senior Neuroscientist",
    speciality: "Precision Neurology",
    rating: "5.0",
    experience: "18+ Yrs",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=600",
    branch: "London Center",
    schedule: "Mon - Thu, 9:00 AM - 1:00 PM",
    availability: "Available Tomorrow",
    fee: "£150"
  },
  {
    name: "Dr. Rajesh Iyer",
    role: "Director of Oncology",
    speciality: "Immunotherapy Expert",
    rating: "4.8",
    experience: "20+ Yrs",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=600",
    branch: "Dubai Medical Zone",
    schedule: "Tue - Sat, 11:00 AM - 5:00 PM",
    availability: "Available Today",
    fee: "AED 400"
  },
  {
    name: "Dr. Sarah D'Souza",
    role: "Lead Pediatrician",
    speciality: "Neonatal Care",
    rating: "4.9",
    experience: "15+ Yrs",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=600",
    branch: "Singapore Hub",
    schedule: "Mon - Fri, 8:00 AM - 2:00 PM",
    availability: "Available Today",
    fee: "SGD 120"
  }
];

export const DoctorShowcase = () => {
  const router = useRouter();
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<string | null>(null);

  const handleBookDoctor = (docName: string) => {
    setSelectedDoctor(docName);
    setIsBookingOpen(true);
  };

  return (
    <section className="py-32 relative overflow-hidden bg-white">
      {/* Background Cinematic Glows */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[150px] translate-x-1/3 -translate-y-1/2" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <h5 className="font-black text-xs uppercase tracking-[0.5em] text-accent mb-6">Expert Board</h5>
            <h2 className="text-6xl font-black tracking-tighter leading-none text-primary">
              Meet Our <br /> <span className="text-accent">Expert Doctors</span>.
            </h2>
          </div>
          <button 
            onClick={() => router.push('/specialists')}
            className="px-8 py-4 bg-slate-50 border border-slate-100 rounded-2xl font-black text-[10px] uppercase tracking-widest text-slate-400 hover:text-accent hover:border-accent transition-all flex items-center gap-3 shadow-medical"
          >
            View Specialist Registry <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {doctors.map((doc, i) => (
            <div key={i} className="medical-card group overflow-hidden !bg-white !border-slate-100 shadow-premium transition-all duration-500 flex flex-col justify-between">
              <div>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image 
                    src={doc.image} 
                    alt={doc.name} 
                    fill
                    unoptimized
                    className="object-cover transition-all duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent opacity-60" />
                  
                  {/* Float Badges */}
                  <div className="absolute top-4 right-4 flex flex-col gap-2">
                     <div className="p-2.5 bg-white/90 backdrop-blur-md rounded-xl border border-white/20 shadow-premium">
                        <div className="flex items-center gap-1 text-amber-500">
                           <Star className="w-3 h-3 fill-current shadow-glow" />
                           <span className="text-[10px] font-black text-primary">{doc.rating}</span>
                        </div>
                     </div>
                  </div>

                  <div className="absolute bottom-4 left-4">
                     <span className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest ${
                       doc.availability === 'Available Today' 
                       ? 'bg-emerald-500 text-white animate-pulse' 
                       : 'bg-amber-500 text-white'
                     }`}>
                        {doc.availability}
                     </span>
                  </div>
                </div>

                <div className="p-8 pb-4">
                  <div className="flex items-center gap-2 mb-3">
                     <ShieldCheck className="w-4 h-4 text-accent flex-shrink-0" />
                     <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest truncate">{doc.speciality}</span>
                  </div>
                  <h3 className="text-xl font-black text-primary mb-1 tracking-tight group-hover:text-accent transition-colors">{doc.name}</h3>
                  <p className="text-slate-400 text-xs font-bold mb-6">{doc.role}</p>
                  
                  {/* Key Decision Data */}
                  <div className="space-y-3.5 pt-4 border-t border-slate-50 text-slate-500 font-bold text-xs">
                     <div className="flex items-center gap-2.5">
                        <MapPin className="w-4 h-4 text-accent flex-shrink-0" />
                        <span>{doc.branch}</span>
                     </div>
                     <div className="flex items-center gap-2.5">
                        <Clock className="w-4 h-4 text-slate-400 flex-shrink-0" />
                        <span className="text-slate-400 font-medium truncate">{doc.schedule}</span>
                     </div>
                     <div className="flex items-center gap-2.5">
                        <CreditCard className="w-4 h-4 text-slate-400 flex-shrink-0" />
                        <span className="text-slate-400 font-medium">Fee: {doc.fee}</span>
                     </div>
                  </div>
                </div>
              </div>

              <div className="p-8 pt-0 mt-4">
                <button
                  onClick={() => handleBookDoctor(doc.name)}
                  className="w-full bg-accent text-white py-4 rounded-xl font-black text-[10px] uppercase tracking-[0.15em] hover:bg-accent-dark transition-all flex items-center justify-center gap-2 shadow-medical active:scale-[0.98]"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  Book Consult
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </section>
  );
};
