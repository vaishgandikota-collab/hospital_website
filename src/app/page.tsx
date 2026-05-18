'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/common/Navbar';
import { Hero } from '@/components/common/Hero';
import { EmergencyCare } from '@/components/common/EmergencyCare';
import { HealthCheckups } from '@/components/common/HealthCheckups';
import { DashboardPreview } from '@/components/common/DashboardPreview';
import { HospitalPortal } from '@/components/common/HospitalPortal';
import { DoctorShowcase } from '@/components/common/DoctorShowcase';
import { SmartTech } from '@/components/common/SmartTech';
import { Testimonials } from '@/components/common/Testimonials';
import { InsurancePartners } from '@/components/common/InsurancePartners';
import { BookingModal } from '@/components/ui/BookingModal';
import { VideoModal } from '@/components/ui/VideoModal';
import { ContactModal } from '@/components/ui/ContactModal';
import { FindMyTwinModal } from '@/components/ui/FindMyTwinModal';
import { ArrowUpRight, Globe, Shield, Star, Award } from 'lucide-react';

export default function Home() {
  const router = useRouter();
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isFindTwinOpen, setIsFindTwinOpen] = useState(false);
  const [activePortalSection, setActivePortalSection] = useState('Overview');

  return (
    <main className="min-h-screen bg-white selection:bg-accent/20 selection:text-white relative">
      {/* Hospital background image — 60% transparent (opacity 0.4) */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <Image
          src="/assets/hospital-bg.png"
          alt="Hospital background"
          fill
          priority
          style={{ objectFit: 'cover', opacity: 0.4 }}
        />
      </div>
      <Navbar 
        onBookClick={() => setIsBookingOpen(true)} 
        onFindTwinClick={() => setIsFindTwinOpen(true)}
      />
      
      <Hero 
        onBookClick={() => setIsBookingOpen(true)}
        onFindDoctorClick={() => router.push('/specialists')}
        onContactClick={() => setIsContactOpen(true)}
      />

      <InsurancePartners />

      {/* Trust Bar / Statistics - Pristine Blue */}
      <section className="py-12 bg-slate-50 border-y border-slate-100 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-accent/5 via-transparent to-primary/5" />
        <div className="container mx-auto px-6 relative z-10">
           <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { 
                  l: 'Patients Served', 
                  v: '1.2M+', 
                  i: <Globe className="w-4 h-4" />, 
                  sub: 'Global clinical visits since 1981 across 4 continents' 
                },
                { 
                  l: 'Clinical Experts', 
                  v: '500+', 
                  i: <Award className="w-4 h-4" />, 
                  sub: 'Board-certified medical specialists and researchers' 
                },
                { 
                  l: 'Global Presence', 
                  v: '50+', 
                  i: <Shield className="w-4 h-4" />, 
                  sub: 'Accredited branches in India, UK, UAE, & Singapore' 
                },
                { 
                  l: 'Safety Compliance', 
                  v: '99.8%', 
                  i: <Star className="w-4 h-4" />, 
                  sub: 'WHO surgical checklist safety compliance (audited 2025)' 
                }
              ].map((stat, i) => (
                <div key={i} className="flex flex-col items-center justify-center p-6 text-center group">
                   <div className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-white transition-all duration-500 shadow-medical">
                      {stat.i}
                   </div>
                   <p className="text-4xl font-black text-primary mb-2 tracking-tighter group-hover:text-accent transition-colors">{stat.v}</p>
                   <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-2">{stat.l}</p>
                   <p className="text-xs font-bold text-slate-400 leading-normal max-w-[220px]">{stat.sub}</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Discovery Center - Pristine Blue Hub */}
      <section id="portal-hub" className="py-40 bg-white text-primary relative overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[150px]" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
            <div className="max-w-2xl">
              <h5 className="font-black text-xs uppercase tracking-[0.3em] text-accent mb-6">Clinical & Corporate Directories</h5>
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-none text-primary">
                Explore Our <span className="text-accent">Medical Network</span>.
              </h2>
            </div>
            <div className="flex flex-wrap gap-4">
               {['Specialities', 'Corporate', 'Academics', 'International'].map((cat) => (
                 <div key={cat} className="px-8 py-3 rounded-2xl bg-slate-100 border border-slate-200 text-[10px] font-black uppercase tracking-widest text-slate-400 transition-all hover:border-accent hover:text-accent cursor-default">
                   {cat}
                 </div>
               ))}
            </div>
          </div>
          <HospitalPortal key={activePortalSection} activeSection={activePortalSection} />
        </div>
      </section>

      <section className="section-divider" />

      {/* Emergency Response */}
      <EmergencyCare />

      <section className="section-divider" />

      {/* Doctor Showcase */}
      <DoctorShowcase />

      {/* Technology Stack / Smart Hospital */}
      <SmartTech />

      {/* Dashboard Preview / Analytics */}
      <DashboardPreview />

      {/* Health Plans */}
      <HealthCheckups />

      {/* Testimonials */}
      <Testimonials />

      {/* Modern Enterprise Footer - Pristine Blue */}
      <footer className="bg-slate-50 text-primary pt-40 pb-20 relative overflow-hidden border-t border-slate-100">
        <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-accent/5 rounded-full blur-[200px] -translate-y-1/2 translate-x-1/3" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-32 mb-40">
            <div className="space-y-10">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-accent rounded-2xl flex items-center justify-center text-white font-black text-3xl shadow-medical">A</div>
                <span className="text-4xl font-black tracking-tighter">ASTRA HOSPITALS</span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed font-bold max-w-sm">
                Redefining the standard of global healthcare through precision medicine, ethical leadership, and technological innovation.
              </p>
              <div className="flex gap-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center hover:bg-accent hover:text-white transition-all cursor-pointer group shadow-medical">
                    <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform" />
                  </div>
                ))}
              </div>
            </div>

            {[
              { 
                t: 'Operations', 
                links: [
                  { label: 'Doctor Console', href: '/doctor-console' },
                  { label: 'Patient Portal', href: '/patient-portal' },
                  { label: 'Lab Networks', href: '/lab-networks' },
                  { label: 'Pharmacy Fabric', href: '/pharmacy' }
                ] 
              },
              { 
                t: 'Presence', 
                links: [
                  { label: 'Mumbai Headquarters', href: '/specialists' },
                  { label: 'New York Center', href: '/specialists' },
                  { label: 'Dubai Medical Zone', href: '/specialists' },
                  { label: 'Singapore Hub', href: '/specialists' }
                ] 
              },
              { 
                t: 'Company', 
                links: [
                  { label: 'Clinical Board', href: '/specialists' },
                  { label: 'Investor Relations', href: '/specialists' },
                  { label: 'Sustainability', href: '/specialists' },
                  { label: 'Ethics & Compliance', href: '/specialists' }
                ] 
              }
            ].map(col => (
              <div key={col.t}>
                <h5 className="font-black text-xs uppercase tracking-[0.3em] mb-10 text-accent">{col.t}</h5>
                <ul className="space-y-6">
                  {col.links.map(link => (
                    <li key={link.label}>
                      <a 
                        onClick={(e) => {
                          e.preventDefault();
                          router.push(link.href);
                        }}
                        href={link.href} 
                        className="text-slate-400 hover:text-accent transition-colors text-sm font-black uppercase tracking-widest cursor-pointer"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="pt-12 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="flex flex-col gap-2">
               <p className="text-xs font-black text-slate-400 uppercase tracking-[0.3em]">&copy; 2026 Astra HMS Global. Precision Clinical Infrastructure.</p>
               <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">Astra Healthcare Group - All Rights Reserved.</p>
            </div>
            <div className="flex gap-10">
               <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-accent cursor-pointer transition-colors">Privacy Framework</span>
               <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-accent cursor-pointer transition-colors">Legal Terms</span>
            </div>
          </div>
        </div>
      </footer>

      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
      <VideoModal isOpen={isVideoOpen} onClose={() => setIsVideoOpen(false)} />
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      <FindMyTwinModal isOpen={isFindTwinOpen} onClose={() => setIsFindTwinOpen(false)} />
    </main>
  );
}
