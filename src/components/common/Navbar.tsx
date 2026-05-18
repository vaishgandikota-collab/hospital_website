'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  ChevronDown, 
  Heart, 
  Brain, 
  Bone, 
  Activity, 
  Microscope, 
  Baby,
  Building2,
  Users,
  ShieldCheck,
  Leaf,
  GraduationCap,
  Globe,
  Plane,
  Hotel,
  HelpCircle,
  Droplet,
  Phone,
  ShieldAlert,
  MapPin,
  Check
} from 'lucide-react';

const navItems = [
  {
    label: 'Specialities',
    links: ['Cardiology', 'Neurology', 'Orthopedics', 'Oncology', 'Pediatrics', 'Gastroenterology'],
    icons: [<Heart key="1" />, <Brain key="2" />, <Bone key="3" />, <Activity key="4" />, <Baby key="5" />, <Activity key="6" />]
  },
  {
    label: 'Corporate',
    links: ['Overview', 'Leadership', 'Ethics', 'Sustainability', 'Investors'],
    icons: [<Building2 key="1" />, <Users key="2" />, <ShieldCheck key="3" />, <Leaf key="4" />, <Activity key="5" />]
  },
  {
    label: 'Academics',
    links: ['Nursing', 'DNB', 'Allied Health', 'Research', 'Simulation Center'],
    icons: [<GraduationCap key="1" />, <GraduationCap key="2" />, <Users key="3" />, <Microscope key="4" />, <Globe key="5" />]
  },
  {
    label: 'International',
    links: ['Services', 'Travel', 'Accommodation', 'FAQ', 'Testimonials'],
    icons: [<Globe key="1" />, <Plane key="2" />, <Hotel key="3" />, <HelpCircle key="4" />, <Users key="5" />]
  }
];

const branches = [
  { name: 'Mumbai HQ', desc: 'Primary Super-Specialty Hub', contact: '+91 22 4910 1000' },
  { name: 'Delhi NCR', desc: 'Cardiology & Oncology Institute', contact: '+91 11 6825 6000' },
  { name: 'Bangalore Elite', desc: 'Neurology & Robotic Ortho Hub', contact: '+91 80 4012 3000' },
  { name: 'Chennai Institute', desc: 'Pediatrics & Transplant Specialties', contact: '+91 44 2829 0200' },
  { name: 'Hyderabad Trauma', desc: 'Trauma Care & Critical Care HQ', contact: '+91 40 4344 5555' }
];

interface NavbarProps {
  onBookClick: () => void;
  onFindTwinClick?: () => void;
}

export const Navbar = ({ onBookClick, onFindTwinClick }: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [selectedBranch, setSelectedBranch] = useState('Mumbai HQ');
  const [isBranchDropdownOpen, setIsBranchDropdownOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (link: string) => {
    const slug = link.toLowerCase().replace(/\s+/g, '-');
    router.push(`/department/${slug}`);
    setHoveredItem(null);
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        isScrolled ? 'py-3 bg-blue-50/95 backdrop-blur-2xl shadow-premium border-b border-blue-100/50' : 'py-6 bg-transparent'
      }`}
      onMouseLeave={() => {
        setHoveredItem(null);
        setIsBranchDropdownOpen(false);
      }}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer group flex-shrink-0 mr-4" onClick={() => router.push('/')}>
          <div className="w-10 h-10 bg-accent text-white rounded-xl flex items-center justify-center font-black text-xl group-hover:scale-110 transition-transform shadow-medical flex-shrink-0">
            A
          </div>
          <span className="text-xl font-black tracking-tighter text-black transition-colors select-none">
            ASTRA HOSPITALS
          </span>
        </div>

        {/* Navigation Items */}
        <div className="hidden lg:flex items-center gap-12">
          {navItems.map((item) => (
            <div 
              key={item.label} 
              className="relative py-4"
              onMouseEnter={() => setHoveredItem(item.label)}
            >
              <button className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-black/60 hover:text-accent transition-all group">
                {item.label}
                <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${hoveredItem === item.label ? 'rotate-180 text-accent' : ''}`} />
              </button>

              {/* Mega Menu Dropdown */}
              {hoveredItem === item.label && (
                <div 
                  className="absolute top-full left-1/2 -translate-x-1/2 w-[400px] bg-white rounded-[2rem] shadow-premium border border-slate-100 p-8 grid grid-cols-1 gap-4 animate-in fade-in slide-in-from-top-4 duration-300"
                  onMouseEnter={() => setHoveredItem(item.label)}
                >
                  {item.links.map((link, idx) => (
                    <button
                      key={link}
                      onClick={() => handleLinkClick(link)}
                      className="flex items-center gap-4 text-left p-4 rounded-2xl hover:bg-blue-50 transition-all group/link"
                    >
                       <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-accent group-hover/link:bg-accent group-hover/link:text-white transition-all">
                          {item.icons[idx]}
                       </div>
                       <div>
                          <p className="text-sm font-black text-black">{link}</p>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">View Department</p>
                       </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Contact Directory Menu Link */}
          <button 
            onClick={() => router.push('/contact')}
            className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-black/60 hover:text-accent transition-all group py-4"
          >
            <Phone className="w-3.5 h-3.5 text-accent animate-pulse group-hover:rotate-12 transition-transform" />
            Contact
          </button>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3 md:gap-4 flex-shrink-0 relative">
          {/* Branch Selector Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsBranchDropdownOpen(!isBranchDropdownOpen)}
              className="flex items-center gap-2 bg-slate-50 border border-slate-200 text-slate-700 px-4 py-3 md:py-4 rounded-xl font-black text-[9px] uppercase tracking-[0.15em] hover:bg-slate-100 hover:scale-105 transition-all shadow-medical active:scale-95 group"
            >
              <MapPin className="w-3.5 h-3.5 text-accent animate-bounce" />
              <span>{selectedBranch}</span>
              <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${isBranchDropdownOpen ? 'rotate-180 text-accent' : ''}`} />
            </button>

            {isBranchDropdownOpen && (
              <div className="absolute right-0 mt-2 w-[280px] bg-white rounded-2xl shadow-premium border border-slate-100 p-4 grid grid-cols-1 gap-2 animate-in fade-in slide-in-from-top-4 duration-300 z-[110]">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-3 mb-1">Astra Medical Network Branches</p>
                {branches.map((b) => (
                  <button
                    key={b.name}
                    onClick={() => {
                      setSelectedBranch(b.name);
                      setIsBranchDropdownOpen(false);
                    }}
                    className={`flex items-center justify-between text-left p-3 rounded-xl transition-all ${
                      selectedBranch === b.name ? 'bg-blue-50/80 text-accent' : 'hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div>
                      <p className="text-xs font-black">{b.name}</p>
                      <p className="text-[9px] font-medium text-slate-400 mt-0.5">{b.desc}</p>
                    </div>
                    {selectedBranch === b.name && <Check className="w-4 h-4 text-accent" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 24/7 Emergency Dispatch - High Priority */}
          <a 
            href="tel:1066"
            className="flex items-center gap-2 bg-red-600 text-white px-4 md:px-6 py-3 md:py-4 rounded-xl font-black text-[9px] uppercase tracking-[0.15em] hover:bg-red-700 hover:scale-105 transition-all shadow-medical active:scale-95 animate-pulse"
          >
            <ShieldAlert className="w-3.5 h-3.5 text-white" />
            <span className="hidden sm:inline">Emergency: 1066</span>
            <span className="sm:hidden">1066</span>
          </a>
        </div>
      </div>
    </nav>
  );
};
