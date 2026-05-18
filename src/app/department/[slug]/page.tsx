'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Navbar } from '@/components/common/Navbar';
import { HospitalPortal, portalContent } from '@/components/common/HospitalPortal';
import { BookingModal } from '@/components/ui/BookingModal';
import { ContactModal } from '@/components/ui/ContactModal';
import { VideoModal } from '@/components/ui/VideoModal';
import { ChevronLeft } from 'lucide-react';

export default function DepartmentPage() {
  const params = useParams();
  const router = useRouter();
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  // Find the content by slug (handling case and URL encoding)
  const slug = params.slug as string;
  const sectionKey = Object.keys(portalContent).find(
    key => key.toLowerCase().replace(/\s+/g, '-') === slug.toLowerCase()
  ) || 'Overview';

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
          <ChevronLeft className="w-4 h-4" /> Back to Global Dashboard
        </button>

        <div className="shadow-panel p-12 md:p-24 relative overflow-hidden">
           {/* Background Glow */}
           <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[200px]" />
           
           <div className="relative z-10">
              <HospitalPortal activeSection={sectionKey} />
           </div>
        </div>

        {/* Supplementary Content for the Page */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-10">
           {[
             { t: 'Board Certified', d: 'Every procedure is performed by global board-certified specialists.' },
             { t: 'JCI Standards', d: 'Maintaining the highest international gold standard of clinical care.' },
             { t: 'Ethical Care', d: 'Zero-compromise approach to patient safety and medical transparency.' }
           ].map((card, i) => (
             <div key={i} className="p-10 rounded-[2.5rem] bg-slate-50 border border-slate-100 shadow-medical">
                <h4 className="text-xl font-black text-primary mb-4">{card.t}</h4>
                <p className="text-slate-400 text-sm font-bold leading-relaxed">{card.d}</p>
             </div>
           ))}
        </div>
      </div>

      {/* Reusable Footer */}
      <footer className="bg-slate-50 text-primary pt-40 pb-20 border-t border-slate-100">
        <div className="container mx-auto px-6 text-center">
           <div className="w-14 h-14 bg-accent rounded-2xl flex items-center justify-center text-white font-black text-3xl mx-auto mb-8 shadow-medical">A</div>
           <p className="text-xs font-black text-slate-400 uppercase tracking-[0.4em] mb-10">&copy; 2026 Astra HMS Global. Precision Clinical Infrastructure.</p>
           <div className="flex justify-center gap-10">
               <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-accent cursor-pointer transition-colors">Privacy Framework</span>
               <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-accent cursor-pointer transition-colors">Legal Terms</span>
            </div>
        </div>
      </footer>

      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      <VideoModal isOpen={isVideoOpen} onClose={() => setIsVideoOpen(false)} />
    </main>
  );
}
