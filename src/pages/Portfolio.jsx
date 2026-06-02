// src/pages/Portfolio.jsx
import React, { useState, useRef, useEffect } from 'react';
import { Cpu, Bot, Rocket, ShieldAlert } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Portfolio = () => {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Virtual Assistants', 'Prototyping', 'Employee Experience'];

  const projects = [
    {
      title: "Wearside DEX Optimiser",
      desc: "An intelligent digital dashboard designed for a regional Sunderland logistics team, reducing administrative processing delays by 42%.",
      category: "Employee Experience",
      icon: Cpu,
      meta: "React + PHP API + MySQL integration",
      color: "from-indigo-600/20 to-indigo-950/20 border-indigo-500/20"
    },
    {
      title: "HealthCare Prototyping Mock",
      desc: "An affordable, responsive wireframe solution built for a regional clinical group to evaluate virtual appointment queues.",
      category: "Prototyping",
      icon: Rocket,
      meta: "Interactive Proof of Concept",
      color: "from-emerald-600/20 to-emerald-950/20 border-emerald-500/20"
    },
    {
      title: "Sunderland Retail Assistant",
      desc: "A custom chatbot integrated for a fictional retail enterprise, handling up to 10,000 inquiries daily with a 92% satisfaction rating.",
      category: "Virtual Assistants",
      icon: Bot,
      meta: "Natural Language processing chatbot",
      color: "from-violet-600/20 to-violet-950/20 border-violet-500/20"
    },
    {
      title: "Sunderland HR Automation Pipeline",
      desc: "Re-engineered modern document ingestion systems for local administrative teams, converting paper pipelines into automated databases.",
      category: "Employee Experience",
      icon: Cpu,
      meta: "Automated OCR & Data ingestion system",
      color: "from-indigo-600/20 to-indigo-950/20 border-indigo-500/20"
    },
    {
      title: "AgriTech Crop Predictor Prototype",
      desc: "Affordable prototyping software modeling moisture indicators and reporting metrics directly to farming groups.",
      category: "Prototyping",
      icon: Rocket,
      meta: "Agile PoC Data Platform",
      color: "from-emerald-600/20 to-emerald-950/20 border-emerald-500/20"
    },
    {
      title: "Logistics Routing Conversationalist",
      desc: "Automated phone and chat system parsing delivery codes and updating scheduling status tables instantly in a secure database.",
      category: "Virtual Assistants",
      icon: Bot,
      meta: "MFA-Secured customer verification chatbot",
      color: "from-violet-600/20 to-violet-950/20 border-violet-500/20"
    }
  ];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  const containerRef = useRef();

  useGSAP(() => {
    // Header Animation
    gsap.fromTo('.portfolio-header', 
      { y: 30, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
    );
    gsap.fromTo('.portfolio-desc', 
      { y: 20, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', delay: 0.2 }
    );
    gsap.fromTo('.portfolio-filter', 
      { y: 20, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', delay: 0.4 }
    );
  }, { scope: containerRef });

  // Re-run card animations when filter changes
  useEffect(() => {
    gsap.fromTo('.portfolio-card', 
      { y: 30, opacity: 0, scale: 0.95 }, 
      { 
        y: 0, opacity: 1, scale: 1, duration: 0.4, stagger: 0.1, ease: 'power2.out'
      }
    );
  }, [filter]);

  return (
    <div ref={containerRef} className="space-y-0">
      
      {/* 1. Header Pitch */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 text-center space-y-6">
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl font-outfit portfolio-header opacity-0">
          Our{' '}
          <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
            Project Portfolio
          </span>
        </h1>
        <p className="mx-auto max-w-2xl text-slate-400 font-inter text-sm sm:text-base leading-relaxed portfolio-desc opacity-0">
          Expose your business to previous technology accomplishments where we supported employee workflow increases, prototyping, and smart chatbot assistance.
        </p>
      </section>

      {/* 2. Filter Pills */}
      <section className="border-y border-slate-200 bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-wrap justify-center gap-3 portfolio-filter opacity-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold font-outfit transition-all cursor-pointer border ${
                  filter === cat
                    ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-600/20'
                    : 'bg-white text-slate-600 border-slate-200 hover:text-slate-950 hover:border-indigo-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* 3. Project Showcase Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => {
              const Icon = project.icon;
              return (
                <div 
                  key={project.title} 
                  className="portfolio-card opacity-0 flex flex-col justify-between rounded-2xl border border-slate-200 bg-white hover:border-indigo-300 overflow-hidden shadow-sm shadow-slate-200/80 hover:shadow-lg hover:shadow-indigo-100/60 hover:translate-y-[-4px] transition-all duration-300"
                >
              
              {/* Card Top / Graphic Header */}
              <div className={`h-40 bg-gradient-to-br ${project.color} p-6 flex flex-col justify-between relative`}>
                <span className="self-start text-[10px] font-bold uppercase tracking-wider text-indigo-700 bg-white/80 border border-indigo-200 px-2.5 py-0.5 rounded-full">
                  {project.category}
                </span>
                <Icon className="h-8 w-8 text-slate-900 absolute bottom-6 right-6 opacity-45" />
                <span className="max-w-[75%] text-xs font-semibold text-slate-700 font-mono">
                  {project.meta}
                </span>
              </div>

              {/* Card Body */}
                  <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <h3 className="text-lg font-bold text-slate-950 font-outfit">
                        {project.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed font-inter line-clamp-3">
                        {project.desc}
                      </p>
                    </div>

                    <div className="border-t border-slate-200 pt-4 flex items-center justify-between text-xs text-slate-500 font-inter">
                      <span>Sunderland, UK</span>
                      <span className="text-indigo-600 font-semibold cursor-pointer hover:underline">Read Study</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
