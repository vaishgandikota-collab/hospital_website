'use client';

import React from 'react';
import { 
  Heart, Brain, Bone, Activity, Microscope, Baby, 
  Stethoscope, Users, ShieldCheck, Globe, 
  GraduationCap, Microscope as SimulationIcon,
  ArrowRight, Star, Wind, HeartPulse, Sparkles, Plane, Hotel, HelpCircle, Building2
} from 'lucide-react';
import Image from 'next/image';

export const portalContent: Record<string, { title: string; description: string; stats: { primary: string; secondary: string }; icon: React.ReactNode; features: string[]; image: string }> = {
  // --- SPECIALITIES ---
  'Cardiology': {
    title: 'Precision Cardiology',
    description: 'World-class heart care utilizing robotic-assisted bypass surgery and AI-driven arrhythmia detection.',
    stats: { primary: '98%', secondary: 'Success Rate' },
    icon: <Heart className="w-12 h-12 text-accent" />,
    features: ['Robotic Bypass', '3D Mapping', 'Transplant Unit'],
    image: 'https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?auto=format&fit=crop&q=80&w=800'
  },
  'Neurology': {
    title: 'Advanced Neuroscience',
    description: 'Comprehensive treatment for complex brain and spinal disorders using high-resolution neuro-imaging.',
    stats: { primary: '24/7', secondary: 'Stroke Alert' },
    icon: <Brain className="w-12 h-12 text-accent" />,
    features: ['Brain Mapping', 'DBS Therapy', 'Spine Center'],
    image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=800'
  },
  'Orthopedics': {
    title: 'Orthopedic Excellence',
    description: 'Specialized joint replacements and sports medicine using minimally invasive robotic techniques.',
    stats: { primary: '15k+', secondary: 'Joints Replaced' },
    icon: <Bone className="w-12 h-12 text-accent" />,
    features: ['Robotic Knee Replacement', 'Sports Rehab', 'Trauma Care'],
    image: 'https://images.unsplash.com/photo-1530026186672-2cd00ffc50fe?auto=format&fit=crop&q=80&w=800'
  },
  'Oncology': {
    title: 'Integrated Oncology',
    description: 'A holistic approach to cancer care featuring proton therapy and personalized immunotherapy.',
    stats: { primary: 'Global', secondary: 'Tumor Board' },
    icon: <Wind className="w-12 h-12 text-accent" />,
    features: ['Proton Therapy', 'CyberKnife', 'Genetic Profiling'],
    image: 'https://images.unsplash.com/photo-1579152276503-34e815e9851a?auto=format&fit=crop&q=80&w=800'
  },
  'Pediatrics': {
    title: 'Compassionate Pediatrics',
    description: 'World-standard pediatric care from neonatal intensive care to specialized adolescent medicine.',
    stats: { primary: 'Level III', secondary: 'NICU Care' },
    icon: <Baby className="w-12 h-12 text-accent" />,
    features: ['Neonatology', 'Pediatric Surgery', 'Child Psych'],
    image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&q=80&w=800'
  },
  'Gastroenterology': {
    title: 'Gastro Sciences',
    description: 'Advanced digestive care featuring capsule endoscopy and scarless surgical interventions.',
    stats: { primary: '95%', secondary: 'Diagnostic Accuracy' },
    icon: <Activity className="w-12 h-12 text-accent" />,
    features: ['Endoscopy Hub', 'Liver Clinic', 'ERCP Center'],
    image: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=800'
  },

  // --- CORPORATE ---
  'Overview': {
    title: 'Astra Group Overview',
    description: 'A global healthcare leader redefined by innovation, clinical excellence, and patient trust across 4 continents.',
    stats: { primary: '500+', secondary: 'Expert Doctors' },
    icon: <Building2 className="w-12 h-12 text-accent" />,
    features: ['Global Presence', 'JCI Accredited', 'Clinical Excellence'],
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800'
  },
  'Leadership': {
    title: 'Visionary Governance',
    description: 'Led by international medical pioneers and ethical technology leaders committed to patient outcomes.',
    stats: { primary: '45+', secondary: 'Years Legacy' },
    icon: <ShieldCheck className="w-12 h-12 text-accent" />,
    features: ['Board of Doctors', 'Ethical Growth', 'Global Strategy'],
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=800'
  },
  'Ethics': {
    title: 'Clinical Ethics',
    description: 'Upholding the highest standards of transparency, patient privacy, and medical integrity.',
    stats: { primary: 'Zero', secondary: 'Compromise Policy' },
    icon: <ShieldCheck className="w-12 h-12 text-accent" />,
    features: ['Data Privacy', 'Ethical Trials', 'Value Care'],
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800'
  },
  'Sustainability': {
    title: 'Eco-Medical Initiative',
    description: 'Committed to net-zero clinical operations through renewable energy and zero-waste labs.',
    stats: { primary: '100%', secondary: 'Net Zero Goal' },
    icon: <Sparkles className="w-12 h-12 text-accent" />,
    features: ['Solar Energy', 'Water Recycling', 'Paperless Flow'],
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb773b09?auto=format&fit=crop&q=80&w=800'
  },
  'Investors': {
    title: 'Investor Relations',
    description: 'Sustainable financial growth through clinical innovation and global healthcare expansion.',
    stats: { primary: 'CAGR 18%', secondary: 'Growth Rate' },
    icon: <Activity className="w-12 h-12 text-accent" />,
    features: ['Annual Reports', 'Growth Roadmap', 'Governance'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800'
  },

  // --- ACADEMICS ---
  'Nursing': {
    title: 'Nursing Excellence',
    description: 'Training the next generation of highly skilled, compassionate clinical nursing professionals.',
    stats: { primary: '5000+', secondary: 'Graduates' },
    icon: <HeartPulse className="w-12 h-12 text-accent" />,
    features: ['Clinical Training', 'Skill Labs', 'Degree Programs'],
    image: 'https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&q=80&w=800'
  },
  'DNB': {
    title: 'Postgraduate DNB',
    description: 'Premium postgraduate medical education with hands-on clinical exposure in specialized units.',
    stats: { primary: '20+', secondary: 'Specialities' },
    icon: <GraduationCap className="w-12 h-12 text-accent" />,
    features: ['Specialist Faculty', 'Research Focus', 'Clinical Rotations'],
    image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=800'
  },
  'Allied Health': {
    title: 'Allied Health Sciences',
    description: 'Specialized training and clinical services in physiotherapy, radiology, and paramedical sciences.',
    stats: { primary: '12+', secondary: 'Disciplines' },
    icon: <Users className="w-12 h-12 text-accent" />,
    features: ['Physiotherapy', 'Radiology Tech', 'Emergency Med'],
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800'
  },
  'Research': {
    title: 'Global Research',
    description: 'Leading international clinical trials and medical breakthrough research in precision medicine.',
    stats: { primary: '200+', secondary: 'Publications' },
    icon: <Microscope className="w-12 h-12 text-accent" />,
    features: ['Lab Networks', 'AI Research', 'Clinical Trials'],
    image: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=800'
  },
  'Simulation Center': {
    title: 'Advanced Training',
    description: 'A world-class medical simulation center using VR and robotic mock-ups for surgical precision.',
    stats: { primary: 'H-Fidelity', secondary: 'Simulators' },
    icon: <SimulationIcon className="w-12 h-12 text-accent" />,
    features: ['VR Surgery', 'Mock Code Blues', 'Trauma Simulations'],
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800'
  },

  // --- INTERNATIONAL ---
  'Services': {
    title: 'Global Patient Services',
    description: 'End-to-end concierge services for international patients, ensuring a seamless healing journey.',
    stats: { primary: '24/7', secondary: 'International Desk' },
    icon: <Globe className="w-12 h-12 text-accent" />,
    features: ['Multilingual Staff', 'Priority Care', 'Online Consultation'],
    image: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&q=80&w=800'
  },
  'Travel': {
    title: 'Travel Assistance',
    description: 'Complete logistics support including visa assistance, flight bookings, and local transportation.',
    stats: { primary: 'Priority', secondary: 'Visa Support' },
    icon: <Plane className="w-12 h-12 text-accent" />,
    features: ['Flight Bookings', 'FRRO Support', 'Airport Transfers'],
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&q=80&w=800'
  },
  'Accommodation': {
    title: 'Luxury Recovery',
    description: 'Premium on-site and partnered luxury stay options for patients and their accompanying families.',
    stats: { primary: '5 Star', secondary: 'Stay Experience' },
    icon: <Hotel className="w-12 h-12 text-accent" />,
    features: ['On-site Suites', 'Guest Houses', 'Special Diets'],
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800'
  },
  'FAQ': {
    title: 'International FAQ',
    description: 'Everything you need to know about medical travel to Astra Hospitals across the globe.',
    stats: { primary: 'Zero', secondary: 'Hidden Fees' },
    icon: <HelpCircle className="w-12 h-12 text-accent" />,
    features: ['Cost Estimations', 'Process Guides', 'Checklists'],
    image: 'https://images.unsplash.com/photo-1454165833767-027ffea9e77b?auto=format&fit=crop&q=80&w=800'
  },
  'Testimonials': {
    title: 'Global Patient Stories',
    description: 'Hear from our international patients who traveled from across the world for Astra’s clinical excellence.',
    stats: { primary: '45+', secondary: 'Countries' },
    icon: <Users className="w-12 h-12 text-accent" />,
    features: ['Video Stories', 'Verified Reviews', 'Recovery Journeys'],
    image: 'https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&q=80&w=800'
  }
};

const defaultContent = {
  title: 'Clinical Excellence',
  description: 'Select a clinical or corporate department to explore our global healthcare infrastructure.',
  stats: { primary: '1.2M', secondary: 'Patients Yearly' },
  icon: <Stethoscope className="w-12 h-12 text-accent" />,
  features: ['Expert Faculty', '24/7 Operations', 'Global Standards'],
  image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800'
};

interface HospitalPortalProps {
  activeSection: string;
}

export const HospitalPortal = ({ activeSection }: HospitalPortalProps) => {
  const content = portalContent[activeSection] || defaultContent;

  return (
    <div className="shadow-panel p-12 md:p-20 relative overflow-hidden animate-in fade-in slide-in-from-bottom-10 duration-700">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="space-y-12">
          <div className="inline-flex items-center gap-4 px-6 py-3 rounded-2xl bg-slate-50 border border-slate-100 shadow-medical">
             <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center">
                {content.icon}
             </div>
             <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Astra Discovery</p>
                <h3 className="text-2xl font-black text-primary tracking-tighter">{content.title}</h3>
             </div>
          </div>

          <p className="text-2xl text-slate-600 leading-relaxed font-bold tracking-tight">
            {content.description}
          </p>

          <div className="grid grid-cols-2 gap-10">
             <div className="p-8 rounded-[2rem] bg-slate-50 border border-slate-100 shadow-medical group hover:bg-accent transition-all">
                <p className="text-5xl font-black text-primary mb-2 tracking-tighter group-hover:text-white transition-colors">{content.stats.primary}</p>
                <p className="text-[10px] font-black text-slate-400 group-hover:text-white/60 uppercase tracking-widest">{content.stats.secondary}</p>
             </div>
             <div className="space-y-4 pt-4">
                {content.features.map((feat: string, i: number) => (
                  <div key={i} className="flex items-center gap-3">
                     <div className="w-1.5 h-1.5 rounded-full bg-accent shadow-glow" />
                     <span className="text-xs font-black text-slate-600 uppercase tracking-widest">{feat}</span>
                  </div>
                ))}
             </div>
          </div>

          <div className="pt-10 flex gap-6">
             <button className="px-10 py-5 bg-accent text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-medical hover:scale-105 transition-all flex items-center gap-3">
                Explore Portal <ArrowRight className="w-4 h-4" />
             </button>
          </div>
        </div>

        <div className="relative group">
           <div className="absolute inset-0 bg-accent/5 rounded-[4rem] blur-[100px] animate-pulse" />
           <div className="relative rounded-[3.5rem] overflow-hidden aspect-video border border-slate-100 shadow-premium">
              <Image 
                src={content.image} 
                alt={content.title} 
                fill
                unoptimized
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-60" />
              
              <div className="absolute bottom-10 left-10 right-10 flex justify-between items-end">
                 <div className="p-6 rounded-3xl bg-white/80 backdrop-blur-xl border border-slate-100 shadow-premium">
                    <div className="flex items-center gap-2 mb-2">
                       <Star className="w-3 h-3 text-amber-500 fill-current" />
                       <span className="text-[10px] font-black text-primary uppercase">Accredited Unit</span>
                    </div>
                    <p className="text-xs font-black text-slate-600">JCI & NABH Global Standard</p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};
