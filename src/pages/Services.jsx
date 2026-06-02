// src/pages/Services.jsx
import React, { useRef } from 'react';
import { Bot, Layers, Zap, Cpu, Code, Settings } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  const serviceList = [
    {
      title: "AI Conversational Virtual Assistant",
      description: "Our signature intelligent agents respond instantly to customers. Designed to fit retail, service, and administrative workflows, they deliver 24/7 conversational assistance and solve routine tickets automatically.",
      icon: Bot,
      details: ["Natural language understanding", "24/7 client response coverage", "CRM & database synchronization", "Effortless custom prompt tuning"]
    },
    {
      title: "Digital Employee Experience (DEX)",
      description: "We re-architect the daily work routine for staff. By providing modern automated feedback collection, centralized notification boards, and smart task managers, we help businesses improve satisfaction and productivity.",
      icon: Layers,
      details: ["Workplace workflow automations", "Feedback aggregates and reports", "Centralized worker directories", "Reduced operational bottlenecks"]
    },
    {
      title: "Affordable Rapid Prototyping",
      description: "We provide cheap, agile prototyping solutions. Test your enterprise software layout, mobile application flow, or database pipeline with our rapid mockups before committing to costly technical architecture investments.",
      icon: Zap,
      details: ["Responsive interactive wireframes", "Proof of Concept (PoC) frameworks", "Pre-built user flows and database mockups", "Fast feedback iterations"]
    }
  ];

  const containerRef = useRef();

  useGSAP(() => {
    // Header Animation
    gsap.fromTo('.services-header', 
      { y: 30, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
    );
    gsap.fromTo('.services-desc', 
      { y: 20, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', delay: 0.2 }
    );

    // Services Rows Animation
    gsap.utils.toArray('.service-row').forEach((row) => {
      gsap.fromTo(row, 
        { y: 50, opacity: 0 }, 
        { 
          y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
          scrollTrigger: {
            trigger: row,
            start: 'top 80%',
          }
        }
      );
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="space-y-0">
      
      {/* 1. Header Pitch */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 text-center space-y-6">
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl font-outfit services-header opacity-0">
          Our{' '}
          <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-indigo-300 bg-clip-text text-transparent">
            AI Services
          </span>
        </h1>
        <p className="mx-auto max-w-2xl text-slate-400 font-inter text-base sm:text-lg leading-relaxed services-desc opacity-0">
          Unlock the potential of Artificial Intelligence to elevate productivity, support your employee experiences, and validate prototypes with high agility.
        </p>
      </section>

      {/* 2. Services Breakdown */}
      <section className="border-y border-slate-200 bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          {serviceList.map((service, index) => {
            const Icon = service.icon;
            const isEven = index % 2 === 0;

            return (
              <div 
                key={service.title}
                className={`service-row opacity-0 flex flex-col lg:flex-row gap-12 items-center justify-between ${
                  isEven ? '' : 'lg:flex-row-reverse'
                }`}
              >
                
                {/* Service description block */}
                <div className="w-full lg:w-1/2 space-y-6">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10 border border-indigo-500/25 text-indigo-500 mb-2">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-950 font-outfit sm:text-3xl">
                    {service.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed font-inter">
                    {service.description}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {service.details.map((detail, idx) => (
                      <li key={idx} className="flex items-center space-x-2 text-xs text-slate-700 font-inter">
                        <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 shrink-0"></span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Service Visual Box */}
                <div className="w-full lg:w-2/5 shrink-0 bg-gradient-to-br from-slate-950 to-indigo-950 rounded-3xl border border-indigo-500/10 p-8 shadow-2xl relative overflow-hidden flex flex-col justify-center min-h-[300px]">
                  <div className="absolute right-0 top-0 h-32 w-32 -z-10 rounded-full bg-violet-600/5 blur-[50px]"></div>
                  
                  {/* Simulated AI Interface details */}
                  <div className="space-y-4 font-mono text-xs">
                    <div className="flex items-center space-x-2 text-slate-500 border-b border-slate-900 pb-2">
                      <span className="h-2 w-2 rounded-full bg-red-500"></span>
                      <span className="h-2 w-2 rounded-full bg-yellow-500"></span>
                      <span className="h-2 w-2 rounded-full bg-green-500"></span>
                      <span className="text-[10px] ml-2">ai_solution_agent_log.bin</span>
                    </div>
                    <p className="text-indigo-400 font-semibold">&gt; Initializing neural network interface...</p>
                    <p className="text-slate-400">Loading module: {service.title.replace(/\s+/g, '_').toLowerCase()}</p>
                    <p className="text-emerald-400">&gt; Status: 200 OK (Optimized & Responsive)</p>
                    <div className="bg-black/80 rounded-xl p-3 border border-slate-900 text-slate-500 flex items-center justify-between text-[10px]">
                      <span>Memory: 12.4 GB</span>
                      <span>Response Time: 0.12s</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Services;
