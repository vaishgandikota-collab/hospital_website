'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Phone, 
  ShieldAlert, 
  MapPin, 
  Mail, 
  Clock, 
  ArrowLeft, 
  Check, 
  Calendar, 
  Send,
  Building2
} from 'lucide-react';

const emergencyContacts = [
  { title: '24/7 Trauma Hotline', number: '1066', desc: 'Universal emergency dispatch line', accent: 'bg-red-500 text-white' },
  { title: 'Ambulance Dispatch', number: '+91 22 4910 1099', desc: 'Advanced cardiac support transit', accent: 'bg-slate-900 text-white border border-slate-800' },
  { title: 'Pediatric Emergency', number: '+91 22 4910 1088', desc: 'Fast-track pediatric trauma care', accent: 'bg-white text-slate-800 border border-slate-200' },
  { title: 'Cardiac ICU Direct', number: '+91 22 4910 1077', desc: 'In-transit vitals transmission & ICU prep', accent: 'bg-white text-slate-800 border border-slate-200' }
];

const branchDirectory = [
  {
    name: 'Mumbai HQ Branch',
    specialty: 'Primary Super-Specialty Hub',
    phone: '+91 22 4910 1000',
    email: 'mumbai.reception@astrahospitals.com',
    address: 'Astra Tower, Bandra Kurla Complex, Mumbai, MH - 400051',
    hours: '24/7 Operational'
  },
  {
    name: 'Delhi NCR Center',
    specialty: 'Cardiology & Oncology Institute',
    phone: '+91 11 6825 6000',
    email: 'delhi.reception@astrahospitals.com',
    address: 'Sector 62, Noida, NCR Delhi - 201301',
    hours: '24/7 Operational'
  },
  {
    name: 'Bangalore Elite Clinic',
    specialty: 'Neurology & Robotic Orthopedics',
    phone: '+91 80 4012 3000',
    email: 'bangalore.reception@astrahospitals.com',
    address: '12th Main Road, Indiranagar, Bangalore, KA - 560008',
    hours: '24/7 Operational'
  },
  {
    name: 'Chennai Transplant Institute',
    specialty: 'Pediatrics & Transplant Specialists',
    phone: '+91 44 2829 0200',
    email: 'chennai.reception@astrahospitals.com',
    address: 'Greams Road, Thousand Lights, Chennai, TN - 600006',
    hours: '24/7 Operational'
  },
  {
    name: 'Hyderabad Trauma HQ',
    specialty: 'Emergency & Critical Trauma Center',
    phone: '+91 40 4344 5555',
    email: 'hyderabad.reception@astrahospitals.com',
    address: 'Road No 2, Banjara Hills, Hyderabad, TS - 500034',
    hours: '24/7 Operational'
  }
];

export default function ContactPage() {
  const router = useRouter();
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    branch: 'Mumbai HQ',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', phone: '', branch: 'Mumbai HQ', message: '' });
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-slate-50/50 pb-24 pt-36">
      <div className="container mx-auto px-6 max-w-7xl">
        
        {/* Navigation & Header */}
        <div className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <button 
              onClick={() => router.push('/')}
              className="flex items-center gap-2 text-slate-500 hover:text-accent font-black text-[10px] uppercase tracking-widest transition-colors mb-3 group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Dashboard
            </button>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-primary">
              Clinical Contact Directory
            </h1>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-1">
              Astra HMS Regional Network Directory & Emergency Care lines
            </p>
          </div>

          <div className="flex-shrink-0">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-xs font-black text-accent uppercase tracking-wider">
              <Building2 className="w-4 h-4 text-accent" /> 5 Regional Branches Active
            </span>
          </div>
        </div>

        {/* Section 1: EMERGENCY CLINICAL HOTLINES */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 text-red-600 mb-6">
            <ShieldAlert className="w-5 h-5 animate-pulse" />
            <h2 className="text-xs font-black uppercase tracking-widest">High-Priority Trauma Emergency Lines</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {emergencyContacts.map((contact) => (
              <div 
                key={contact.title}
                className={`p-6 rounded-2xl shadow-medical flex flex-col justify-between min-h-[160px] transition-all hover:scale-[1.02] ${contact.accent}`}
              >
                <div>
                  <h3 className="text-xs font-black uppercase tracking-widest opacity-80">{contact.title}</h3>
                  <p className="text-[10px] mt-1 opacity-70 font-semibold leading-tight">{contact.desc}</p>
                </div>
                <div className="mt-4">
                  <a 
                    href={`tel:${contact.number.replace(/\s+/g, '')}`}
                    className="text-2xl font-black tracking-tight hover:underline flex items-center gap-2"
                  >
                    <Phone className="w-5 h-5 flex-shrink-0 fill-current" />
                    {contact.number}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Grid: Branches Directory & Quick Callback */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          
          {/* Branches Reception Registry */}
          <div className="lg:col-span-2 space-y-6">
            <div className="inline-flex items-center gap-2 text-slate-500 mb-2">
              <MapPin className="w-5 h-5 text-accent" />
              <h2 className="text-xs font-black uppercase tracking-widest">Regional Branch Reception Directory</h2>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {branchDirectory.map((branch) => (
                <div 
                  key={branch.name}
                  className="bg-white rounded-3xl p-8 border border-slate-100 shadow-premium flex flex-col md:flex-row justify-between gap-6 hover:shadow-medical transition-shadow"
                >
                  <div className="space-y-4 max-w-md">
                    <div>
                      <span className="inline-block px-2.5 py-1 rounded bg-blue-50 text-[9px] font-black text-accent uppercase tracking-widest">
                        {branch.specialty}
                      </span>
                      <h3 className="text-xl font-black text-primary mt-2">{branch.name}</h3>
                    </div>
                    
                    <div className="space-y-2 text-slate-500 text-sm font-semibold">
                      <p className="flex items-center gap-2.5">
                        <MapPin className="w-4 h-4 text-slate-400 flex-shrink-0" />
                        {branch.address}
                      </p>
                      <p className="flex items-center gap-2.5">
                        <Mail className="w-4 h-4 text-slate-400 flex-shrink-0" />
                        {branch.email}
                      </p>
                      <p className="flex items-center gap-2.5">
                        <Clock className="w-4 h-4 text-slate-400 flex-shrink-0" />
                        {branch.hours}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col justify-end items-start md:items-end">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Reception Hotline</p>
                    <a 
                      href={`tel:${branch.phone.replace(/\s+/g, '')}`}
                      className="text-xl font-black text-accent hover:text-accent-dark transition-colors flex items-center gap-2 px-5 py-3.5 bg-blue-50/50 hover:bg-blue-50 rounded-2xl border border-blue-100/50"
                    >
                      <Phone className="w-4 h-4 fill-accent" />
                      {branch.phone}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Callback Request Console */}
          <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-premium space-y-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-accent" />
            
            <div>
              <h2 className="text-lg font-black text-primary flex items-center gap-2">
                <Calendar className="w-5 h-5 text-accent" /> Request Callback
              </h2>
              <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mt-1">
                Clinical receptionists will call you back within 15 minutes.
              </p>
            </div>

            {formSubmitted ? (
              <div className="p-6 bg-green-50 border border-green-100 text-green-700 rounded-2xl flex flex-col items-center text-center space-y-3 animate-in fade-in zoom-in-95 duration-300">
                <div className="w-12 h-12 rounded-full bg-green-500 text-white flex items-center justify-center shadow-medical">
                  <Check className="w-6 h-6 stroke-[3]" />
                </div>
                <h4 className="text-sm font-black uppercase tracking-wider">Callback Scheduled!</h4>
                <p className="text-xs font-semibold opacity-90 leading-tight">
                  An operator from the **{formData.branch}** registry will contact you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Patient Full Name</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Amit Verma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-accent focus:bg-white transition-all text-sm font-semibold outline-none text-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Mobile Number</label>
                  <input 
                    type="tel" 
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-accent focus:bg-white transition-all text-sm font-semibold outline-none text-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Target Registry Branch</label>
                  <select 
                    value={formData.branch}
                    onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                    className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-accent focus:bg-white transition-all text-sm font-semibold outline-none text-slate-800 appearance-none cursor-pointer"
                  >
                    <option value="Mumbai HQ">Mumbai HQ</option>
                    <option value="Delhi NCR">Delhi NCR</option>
                    <option value="Bangalore Elite">Bangalore Elite</option>
                    <option value="Chennai Institute">Chennai Institute</option>
                    <option value="Hyderabad Trauma">Hyderabad Trauma HQ</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Message or Inquiry (Optional)</label>
                  <textarea 
                    placeholder="Inquiry regarding billing, checkup scheduling, or consultations..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-accent focus:bg-white transition-all text-sm font-semibold outline-none text-slate-800 resize-none"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full bg-accent hover:bg-accent-dark text-white py-4 rounded-xl font-black text-xs uppercase tracking-widest shadow-medical flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                >
                  <Send className="w-4 h-4" /> Request Callback
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
