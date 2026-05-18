import React from 'react';

const centres = [
  { 
    name: 'Cardiology', 
    icon: 'M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z', 
    desc: 'Advanced heart care with AI-driven monitoring and surgical precision.' 
  },
  { 
    name: 'Neurology', 
    icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z', 
    desc: 'Precision brain & spine care integrated with advanced neural robotics.' 
  },
  { 
    name: 'Oncology', 
    icon: 'M12 2a10 10 0 100 20 10 10 0 000-20zM12 6a1 1 0 110 2 1 1 0 010-2zM12 10a1 1 0 110 2 1 1 0 010-2zM12 14a1 1 0 110 2 1 1 0 010-2zM12 18a1 1 0 110 2 1 1 0 010-2z', 
    desc: 'Comprehensive cancer care focused on genomic precision and immunotherapy.' 
  },
  { 
    name: 'Orthopaedics', 
    icon: 'M8 4l8 16M4 8l16 8', 
    desc: 'Specialized joint replacements and sports medicine with smart-limb technology.' 
  },
  { 
    name: 'Gastroenterology', 
    icon: 'M4 4v16h16V4H4zm2 2h12v12H6V6z', 
    desc: 'Intelligent digestive care and liver transplants utilizing micro-endoscopy.' 
  },
  { 
    name: 'Emergency', 
    icon: 'M12 2L4.5 20.29L5.21 21L12 18L18.79 21L19.5 20.29L12 2Z', 
    desc: 'Level-1 trauma center with 1066 rapid response and aero-medical support.' 
  }
];

export const CentresOfExcellence = () => {
  return (
    <section className="py-32 bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h4 className="text-[10px] font-black text-accent uppercase tracking-[0.4em] mb-4">Centres of Excellence</h4>
          <h2 className="text-5xl font-black text-primary dark:text-white mb-6 tracking-tight">World-Class Specialities</h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg">Integrated medical departments delivering superior outcomes through innovation.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {centres.map((item, i) => (
            <div key={i} className="glass-card p-10 rounded-[2.5rem] hover:scale-105 transition-all duration-500 group cursor-pointer border border-slate-100 dark:border-white/5">
              <div className="w-16 h-16 bg-primary/5 dark:bg-white/5 rounded-2xl flex items-center justify-center text-primary dark:text-accent mb-8 group-hover:bg-primary group-hover:text-white dark:group-hover:bg-accent dark:group-hover:text-primary transition-all duration-500">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon} /></svg>
              </div>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-4">{item.name}</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-8">{item.desc}</p>
              <div className="flex items-center gap-2 text-primary dark:text-accent font-black text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                Learn More
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
