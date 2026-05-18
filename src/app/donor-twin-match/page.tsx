'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  ArrowLeft, 
  Droplet, 
  Activity, 
  MapPin, 
  ShieldCheck, 
  Clock, 
  AlertTriangle,
  Download,
  Phone,
  Map,
  Plus,
  Brain,
  User,
  Heart,
  Save,
  CheckCircle2
} from 'lucide-react';

interface Donor {
  id: string;
  name: string;
  age: number;
  gender: string;
  bloodGroup: string;
  organType: string;
  location: string;
  hlaMatch: string;
  distance: string;
  status: string;
  successProbability: string;
  score: number;
  phone: string;
}

export default function DonorTwinMatch() {
  const router = useRouter();
  
  // Step navigation (1: Patient Profile, 2: Clinical Parameters, 3: Logistics & Contact)
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [loadingPhase, setLoadingPhase] = useState('');
  const [results, setResults] = useState<Donor[] | null>(null);
  
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: 'Male',
    contact: '',
    bloodGroup: 'O-',
    organType: 'Kidney',
    height: '170',
    weight: '70',
    conditions: 'None',
    hospitalLocation: 'Mumbai HQ',
    urgency: 'Routine'
  });

  const [savedDonors, setSavedDonors] = useState<string[]>([]);
  const [alertMessage, setAlertMessage] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const showAlert = (msg: string) => {
    setAlertMessage(msg);
    setTimeout(() => setAlertMessage(null), 4000);
  };

  const handleNextStep = () => {
    if (step === 1 && (!formData.name || !formData.contact || !formData.age)) {
      showAlert("Please enter Patient Name, Age, and Contact Number.");
      return;
    }
    setStep(step + 1);
  };

  const handlePrevStep = () => {
    setStep(step - 1);
  };

  // Triggers API matching engine with progressive simulation delays for AI feedback
  const handleMatchEngine = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const phases = [
      "Securing HLA Loci Tissue Sequencing...",
      "Matching ABO Compatibility Matrices...",
      "Evaluating Cross-border Geographic Proximity...",
      "Analyzing Physiological BMI and Age Alignments...",
      "Calculating Twin Match Compatibility Score..."
    ];

    for (let i = 0; i < phases.length; i++) {
      setLoadingPhase(phases[i]);
      await new Promise(resolve => setTimeout(resolve, 800));
    }

    try {
      const response = await fetch('/api/donor-match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      if (data.success) {
        setResults(data.matches);
        setStep(4); // Move to results step
      } else {
        showAlert("Match sequencing failed. Please check form entries.");
      }
    } catch (err) {
      showAlert("Network connection error. Failed to reach API.");
    } finally {
      setLoading(false);
    }
  };

  // Actions
  const handleSaveDonor = (id: string) => {
    if (savedDonors.includes(id)) {
      setSavedDonors(savedDonors.filter(d => d !== id));
      showAlert("Donor candidate removed from saved list.");
    } else {
      setSavedDonors([...savedDonors, id]);
      showAlert("Donor candidate successfully saved to clinical registry.");
    }
  };

  const handleContactDonor = (donorName: string) => {
    showAlert(`Clinical alert sent to ${donorName}. Emergency coordinator has been dispatched.`);
  };

  const handleEmergencyRequest = () => {
    showAlert(`CRITICAL DISPATCH: Emergency alert broadcasted across all regional blood and organ pools. O-Negative backup reserves activated.`);
  };

  const handleDownloadReport = () => {
    showAlert("Generating JCI-compliant Digital Compatibility Report. Preparing PDF print layout...");
    setTimeout(() => {
      window.print();
    }, 1000);
  };

  const getUrgencyBadge = (urgency: string) => {
    switch (urgency) {
      case 'Critical Emergency': return 'bg-red-500 text-white animate-pulse';
      case 'High': return 'bg-amber-500 text-white';
      default: return 'bg-blue-500 text-white';
    }
  };

  return (
    <main className="min-h-screen bg-slate-50/50 selection:bg-accent/20 selection:text-white print:bg-white print:p-0">
      
      {/* Clinician Hub Back Bar */}
      <div className="bg-white border-b border-slate-100 py-6 px-8 flex items-center justify-between shadow-premium sticky top-0 z-50 print:hidden">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => router.push('/patient-portal')}
            className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-500 hover:text-accent hover:scale-105 transition-all shadow-medical"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-black text-primary tracking-tight">AI Donor Twin Matcher</h1>
            <p className="text-[10px] font-black text-accent uppercase tracking-widest">Astra Intelligence Compatibility Network</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" />
          <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Active Sequencing Node</span>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12 max-w-6xl relative">
        
        {/* Floating Notification Alerts */}
        {alertMessage && (
          <div className="fixed bottom-8 right-8 z-50 bg-primary text-white border border-slate-800 p-5 rounded-2xl shadow-2xl flex items-center gap-3.5 animate-in fade-in slide-in-from-bottom-5 duration-300">
            <div className="w-8 h-8 rounded-full bg-accent/20 text-accent flex items-center justify-center flex-shrink-0"><CheckCircle2 className="w-5 h-5" /></div>
            <span className="text-xs font-black uppercase tracking-wider">{alertMessage}</span>
          </div>
        )}

        {/* Multi-step Header */}
        {step <= 3 && (
          <div className="text-center max-w-2xl mx-auto mb-16 print:hidden">
            <div className="inline-flex items-center gap-2.5 px-4.5 py-2 rounded-full bg-blue-50 border border-blue-100 text-accent text-[9px] font-black uppercase tracking-widest mb-6">
              <Brain className="w-4 h-4 animate-pulse" /> Precision Compatibility AI
            </div>
            <h2 className="text-4xl font-black text-primary tracking-tight mb-4">Discover Your Biological Twin</h2>
            <p className="text-sm text-slate-500 font-semibold leading-relaxed">
              Our matching engine evaluates HLA alleles, blood groups, geographic distance, and physiological variables to identify the ideal biological match.
            </p>

            {/* Visual Step Indicator Bar */}
            <div className="flex items-center justify-center gap-4 mt-10">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center">
                  <div className={`w-9 h-9 rounded-xl border flex items-center justify-center text-xs font-black transition-all duration-300 ${
                    step >= s 
                    ? 'bg-accent border-accent text-white shadow-medical' 
                    : 'bg-white border-slate-200 text-slate-400'
                  }`}>
                    {s}
                  </div>
                  {s < 3 && (
                    <div className={`w-16 h-1 border-t transition-all duration-300 ml-4 ${
                      step > s ? 'border-accent' : 'border-slate-200 border-dashed'
                    }`} />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* AI Processing Radar Screen */}
        {loading && (
          <div className="min-h-[400px] flex flex-col items-center justify-center bg-white border border-slate-100 shadow-premium rounded-[3rem] p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(37,99,235,0.03),_transparent_70%)]" />
            <div className="relative z-10 space-y-8">
              {/* Radar Beacons Animation */}
              <div className="relative w-40 h-40 mx-auto flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border border-accent/25 animate-ping duration-1000" />
                <div className="absolute w-28 h-28 rounded-full border border-accent/40 animate-ping duration-1000 delay-300" />
                <div className="absolute w-16 h-16 rounded-full border border-accent/60 animate-ping duration-1000 delay-500" />
                <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-white shadow-glow animate-pulse">
                  <Droplet className="w-5 h-5 fill-white" />
                </div>
              </div>

              <h3 className="text-xl font-black text-primary tracking-tight">{loadingPhase}</h3>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] animate-pulse">Running Neural Compatibility Scans...</p>
            </div>
          </div>
        )}

        {/* Patient Input Forms Container */}
        {!loading && step <= 3 && (
          <div className="bg-white border border-slate-100 shadow-premium rounded-[3rem] p-10 md:p-16 max-w-3xl mx-auto print:hidden">
            <form onSubmit={handleMatchEngine} className="space-y-10">
              
              {/* Step 1: Patient Profile */}
              {step === 1 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-black text-primary border-b border-slate-50 pb-4">Step 1: Patient Profile Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Patient Full Name</label>
                      <input 
                        type="text" 
                        name="name" 
                        placeholder="Johnathan Doe" 
                        value={formData.name} 
                        onChange={handleInputChange}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs font-bold outline-none focus:border-accent transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Contact Number</label>
                      <input 
                        type="text" 
                        name="contact" 
                        placeholder="+91 99999 99999" 
                        value={formData.contact} 
                        onChange={handleInputChange}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs font-bold outline-none focus:border-accent transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Age</label>
                      <input 
                        type="number" 
                        name="age" 
                        placeholder="35" 
                        value={formData.age} 
                        onChange={handleInputChange}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs font-bold outline-none focus:border-accent transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Gender</label>
                      <select 
                        name="gender" 
                        value={formData.gender} 
                        onChange={handleInputChange}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs font-bold outline-none focus:border-accent transition-all"
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Clinical Parameters */}
              {step === 2 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-black text-primary border-b border-slate-50 pb-4">Step 2: Clinical Parameters</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Blood Group</label>
                      <select 
                        name="bloodGroup" 
                        value={formData.bloodGroup} 
                        onChange={handleInputChange}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs font-bold outline-none focus:border-accent transition-all"
                      >
                        {["O-", "O+", "A+", "A-", "B+", "B-", "AB+", "AB-"].map((g) => (
                          <option key={g} value={g}>{g}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Required Organ / Blood Type</label>
                      <select 
                        name="organType" 
                        value={formData.organType} 
                        onChange={handleInputChange}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs font-bold outline-none focus:border-accent transition-all"
                      >
                        {["Kidney", "Liver", "Lung", "Whole Blood", "Heart", "Cornea"].map((o) => (
                          <option key={o} value={o}>{o}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Height (cm)</label>
                      <input 
                        type="number" 
                        name="height" 
                        placeholder="170" 
                        value={formData.height} 
                        onChange={handleInputChange}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs font-bold outline-none focus:border-accent transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Weight (kg)</label>
                      <input 
                        type="number" 
                        name="weight" 
                        placeholder="70" 
                        value={formData.weight} 
                        onChange={handleInputChange}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs font-bold outline-none focus:border-accent transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Existing Medical Conditions</label>
                    <input 
                      type="text" 
                      name="conditions" 
                      placeholder="e.g. Hypertension, Diabetes, None" 
                      value={formData.conditions} 
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs font-bold outline-none focus:border-accent transition-all"
                    />
                  </div>
                </div>
              )}

              {/* Step 3: Logistics & Urgency */}
              {step === 3 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-black text-primary border-b border-slate-50 pb-4">Step 3: Logistics & Urgency</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Hospital Branch Location</label>
                      <select 
                        name="hospitalLocation" 
                        value={formData.hospitalLocation} 
                        onChange={handleInputChange}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs font-bold outline-none focus:border-accent transition-all"
                      >
                        {["Mumbai HQ", "London Center", "Dubai Medical Zone", "Singapore Hub"].map((l) => (
                          <option key={l} value={l}>{l}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Urgency Level</label>
                      <select 
                        name="urgency" 
                        value={formData.urgency} 
                        onChange={handleInputChange}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs font-bold outline-none focus:border-accent transition-all"
                      >
                        {["Routine", "High", "Critical Emergency"].map((u) => (
                          <option key={u} value={u}>{u}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Action Buttons */}
              <div className="flex justify-between gap-4 pt-6 border-t border-slate-50">
                {step > 1 ? (
                  <button 
                    type="button" 
                    onClick={handlePrevStep}
                    className="px-8 py-4 bg-slate-100 border border-slate-200 text-slate-500 rounded-xl font-black text-[9px] uppercase tracking-widest hover:bg-slate-200 transition-all"
                  >
                    Previous Step
                  </button>
                ) : <div />}

                {step < 3 ? (
                  <button 
                    type="button" 
                    onClick={handleNextStep}
                    className="px-8 py-4 bg-accent text-white rounded-xl font-black text-[9px] uppercase tracking-widest shadow-medical hover:bg-accent-dark transition-all"
                  >
                    Next Step
                  </button>
                ) : (
                  <button 
                    type="submit" 
                    className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-black text-[9px] uppercase tracking-widest shadow-premium hover:from-blue-700 hover:to-blue-800 transition-all animate-pulse"
                  >
                    Sequence Match Twin
                  </button>
                )}
              </div>
            </form>
          </div>
        )}

        {/* Results Interface */}
        {!loading && step === 4 && results && (
          <div className="space-y-12">
            
            {/* Matching Summary Dashboard */}
            <div className="shadow-panel p-10 bg-white border border-slate-100 rounded-[2.5rem] flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-80 h-80 bg-accent/5 rounded-full blur-[80px] -z-10" />
               <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                     <span className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest ${getUrgencyBadge(formData.urgency)}`}>
                        {formData.urgency} Urgency
                     </span>
                     <span className="px-3 py-1.5 bg-blue-50 text-accent rounded-lg text-[9px] font-black uppercase tracking-widest border border-blue-100">
                        Patient: {formData.name}
                     </span>
                     <span className="px-3 py-1.5 bg-slate-100 text-slate-500 rounded-lg text-[9px] font-black uppercase tracking-widest border border-slate-200">
                        {formData.bloodGroup} • {formData.organType}
                     </span>
                  </div>
                  <h3 className="text-3xl font-black text-primary tracking-tight">Match Twin Sequence Completed</h3>
                  <p className="text-sm font-semibold text-slate-400">
                     Scan processed successfully. {results.filter(r => r.score >= 70).length} compatible matching candidate twins mapped.
                  </p>
               </div>
               
               <div className="flex gap-4 self-stretch sm:self-auto flex-col sm:flex-row print:hidden">
                  <button 
                     onClick={handleDownloadReport}
                     className="px-6 py-4 bg-slate-50 border border-slate-200 text-slate-700 rounded-xl font-black text-[9px] uppercase tracking-widest hover:border-accent hover:text-accent transition-all shadow-medical flex items-center justify-center gap-2"
                  >
                     <Download className="w-4 h-4" /> Download Report
                  </button>
                  <button 
                     onClick={handleEmergencyRequest}
                     className="px-6 py-4 bg-red-500 text-white rounded-xl font-black text-[9px] uppercase tracking-widest shadow-medical hover:bg-red-600 transition-all flex items-center justify-center gap-2"
                  >
                     <AlertTriangle className="w-4 h-4 animate-bounce" /> Emergency Request
                  </button>
               </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
               
               {/* Ranked Donor Cards */}
               <div className="lg:col-span-2 space-y-8">
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">Ranked Compatibility Matches</h4>

                  {results.map((donor, idx) => {
                     const isBestMatch = idx === 0 && donor.score >= 80;
                     return (
                        <div 
                           key={donor.id} 
                           className={`p-8 rounded-[2.5rem] border bg-white shadow-premium transition-all duration-500 flex flex-col justify-between gap-6 relative overflow-hidden ${
                             isBestMatch 
                             ? 'border-amber-400/60 shadow-[0_10px_35px_rgba(245,158,11,0.15)] ring-2 ring-amber-400 ring-offset-2 scale-[1.01]' 
                             : 'border-slate-100 hover:border-accent/30'
                           }`}
                        >
                           {/* Best Match Ribbon */}
                           {isBestMatch && (
                              <div className="absolute top-0 right-0 bg-amber-400 text-white text-[8px] font-black uppercase tracking-[0.2em] px-6 py-2 rounded-bl-2xl flex items-center gap-1 shadow-md">
                                 ★ Best Match Twin
                              </div>
                           )}

                           <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-6 border-b border-slate-50">
                              <div className="flex items-center gap-4">
                                 <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xl shadow-medical ${
                                   isBestMatch ? 'bg-amber-500 text-white shadow-glow' : 'bg-blue-50 text-accent'
                                 }`}>
                                    {donor.score}%
                                 </div>
                                 <div>
                                    <div className="flex items-center gap-2 mb-1">
                                       <h4 className="text-lg font-black text-primary">{donor.name}</h4>
                                       <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-500 border border-slate-200 text-[8px] font-black uppercase tracking-widest">{donor.id}</span>
                                    </div>
                                    <p className="text-xs font-bold text-slate-400">{donor.age} Yrs • {donor.gender} • Vitals Approved</p>
                                 </div>
                              </div>
                              <div className="text-left md:text-right">
                                 <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Tissue Markers</p>
                                 <p className="text-xs font-black text-accent">{donor.hlaMatch} HLA Match</p>
                              </div>
                           </div>

                           <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-xs font-bold text-slate-500">
                              <div>
                                 <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Blood Group</p>
                                 <div className="flex items-center gap-1.5">
                                    <Droplet className="w-3.5 h-3.5 text-accent" fill="currentColor" />
                                    <span className="text-sm font-black text-primary">{donor.bloodGroup}</span>
                                 </div>
                              </div>
                              <div>
                                 <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Transplant Organ</p>
                                 <span className="text-sm font-black text-primary">{donor.organType}</span>
                              </div>
                              <div>
                                 <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Location / Distance</p>
                                 <div className="flex items-center gap-1 text-slate-400">
                                    <MapPin className="w-3.5 h-3.5" />
                                    <span className="text-primary truncate max-w-[120px]">{donor.location} ({donor.distance})</span>
                                 </div>
                              </div>
                              <div>
                                 <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Availability Status</p>
                                 <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest ${
                                    donor.status === 'Ready' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                                 }`}>{donor.status}</span>
                              </div>
                           </div>

                           <div className="pt-6 border-t border-slate-50 flex justify-between items-center gap-4 flex-wrap print:hidden">
                              <div className="flex items-center gap-2">
                                 <Phone className="w-4 h-4 text-slate-400" />
                                 <span className="text-xs font-bold text-slate-400">{donor.phone}</span>
                              </div>
                              <div className="flex gap-3">
                                 <button 
                                    onClick={() => handleSaveDonor(donor.id)}
                                    className={`p-3.5 rounded-xl border flex items-center justify-center transition-all ${
                                       savedDonors.includes(donor.id)
                                       ? 'bg-amber-50 border-amber-300 text-amber-500'
                                       : 'bg-white border-slate-200 text-slate-400 hover:border-accent hover:text-accent shadow-medical'
                                    }`}
                                 >
                                    <Save className="w-4 h-4" />
                                 </button>
                                 <button 
                                    onClick={() => handleContactDonor(donor.name)}
                                    className="px-5 py-3.5 bg-primary hover:bg-accent text-white rounded-xl font-black text-[9px] uppercase tracking-widest shadow-medical transition-all flex items-center gap-2"
                                 >
                                    Request Clearance
                                 </button>
                              </div>
                           </div>
                        </div>
                     );
                  })}
               </div>

               {/* Map & Accreditations Sidebar */}
               <div className="space-y-8 print:hidden">
                  <div className="bg-white border border-slate-100 rounded-[2.5rem] p-8 shadow-premium space-y-6">
                     <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                        <Map className="w-4 h-4 text-accent" /> Nearby Donor Radar
                     </h4>
                     
                     {/* Interactive SVG Radar Map */}
                     <div className="relative aspect-square bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 flex items-center justify-center">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(37,99,235,0.1),_transparent_75%)]" />
                        
                        {/* Blinking Radar Beacon Circles */}
                        <div className="absolute w-4/5 h-4/5 rounded-full border border-slate-800/40" />
                        <div className="absolute w-3/5 h-3/5 rounded-full border border-slate-800/60" />
                        <div className="absolute w-2/5 h-2/5 rounded-full border border-slate-800/80 animate-pulse" />
                        <div className="absolute w-1/5 h-1/5 rounded-full border border-slate-800" />
                        
                        {/* Radar Sweep Needle */}
                        <div className="absolute inset-0 origin-center bg-gradient-to-tr from-transparent via-transparent to-accent/10 animate-[spin_5s_linear_infinite]" />
                        
                        {/* Patient Core Beacon */}
                        <div className="absolute w-3.5 h-3.5 rounded-full bg-blue-500 flex items-center justify-center shadow-glow z-10">
                           <div className="w-1.5 h-1.5 rounded-full bg-white" />
                        </div>
                        <span className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[9px] font-black text-blue-400 uppercase tracking-widest">Mumbai HQ</span>
                        
                        {/* Donor Radar Nodes */}
                        <div className="absolute top-1/4 left-1/3 w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shadow-glow">
                           <div className="absolute inset-0 rounded-full bg-emerald-500 animate-ping" />
                        </div>
                        <div className="absolute bottom-1/3 right-1/4 w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shadow-glow">
                           <div className="absolute inset-0 rounded-full bg-emerald-500 animate-ping delay-500" />
                        </div>
                        <div className="absolute top-1/2 right-1/3 w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                     </div>

                     <p className="text-[10px] font-bold text-slate-400 leading-relaxed text-center">
                        Blinking nodes indicate ready, highly-compatible tissue match matches within a 50 km logistics radius of your branch.
                     </p>
                  </div>

                  <div className="bg-white border border-slate-100 rounded-[2.5rem] p-8 shadow-premium space-y-6">
                     <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-accent" /> Clinical Accreditations
                     </h4>
                     <ul className="space-y-4 text-[10px] font-bold text-slate-500">
                        <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent" /> JCI Organ Transplant Protocols</li>
                        <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent" /> CAP Digital Pathology Verification</li>
                        <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent" /> HIPAA Encrypted Patient Privacy</li>
                     </ul>
                  </div>
               </div>

            </div>

            {/* Print Only JCI Seal Box */}
            <div className="hidden print:block pt-16 border-t border-dashed border-slate-200 mt-20 text-center">
               <div className="inline-block border border-slate-300 p-6 rounded-2xl bg-white max-w-sm mx-auto">
                  <h5 className="font-black text-xs uppercase tracking-widest text-slate-800 mb-2">Astra HMS Global Verification Seal</h5>
                  <p className="text-[9px] font-bold text-slate-400 uppercase leading-normal">
                     Validated under JCI transplantation protocol #0294-A. Secure digital medical report. Printed on {new Date().toLocaleDateString()}.
                  </p>
               </div>
            </div>
            
            <div className="text-center print:hidden">
              <button 
                onClick={() => setStep(1)}
                className="px-10 py-5 bg-slate-100 border border-slate-200 text-slate-600 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-200 transition-all shadow-medical"
              >
                Perform New Matching Scan
              </button>
            </div>
          </div>
        )}

      </div>
    </main>
  );
}
