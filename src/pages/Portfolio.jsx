// src/pages/Portfolio.jsx
import React, { useState } from 'react';
import { Cpu, Bot, Rocket, ShieldAlert } from 'lucide-react';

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

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-12">
      
      {/* 1. Header Pitch */}
      <section className="text-center space-y-6">
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl font-outfit">
          Our{' '}
          <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
            Project Portfolio
          </span>
        </h1>
        <p className="mx-auto max-w-2xl text-slate-400 font-inter text-sm sm:text-base leading-relaxed">
          Expose your business to previous technology accomplishments where we supported employee workflow increases, prototyping, and smart chatbot assistance.
        </p>
      </section>

      {/* 2. Filter Pills */}
      <section className="flex flex-wrap justify-center gap-3">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`rounded-full px-4 py-2 text-xs font-semibold font-outfit transition-all cursor-pointer border ${
              filter === cat
                ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-600/20'
                : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white hover:border-slate-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </section>

      {/* 3. Project Showcase Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project, index) => {
          const Icon = project.icon;
          return (
            <div 
              key={index} 
              className="flex flex-col justify-between rounded-2xl border border-slate-900 bg-slate-950/40 hover:border-indigo-500/20 overflow-hidden shadow-xl hover:translate-y-[-4px] transition-all duration-300 backdrop-blur-sm"
            >
              
              {/* Card Top / Graphic Header */}
              <div className={`h-40 bg-gradient-to-br ${project.color} p-6 flex flex-col justify-between relative`}>
                <span className="self-start text-[10px] font-bold uppercase tracking-wider text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-0.5 rounded-full">
                  {project.category}
                </span>
                <Icon className="h-8 w-8 text-white absolute bottom-6 right-6 opacity-40" />
                <span className="text-xs font-semibold text-slate-400 font-mono">
                  {project.meta}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-white font-outfit">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-inter line-clamp-3">
                    {project.desc}
                  </p>
                </div>

                <div className="border-t border-slate-900 pt-4 flex items-center justify-between text-xs text-slate-500 font-inter">
                  <span>Sunderland, UK</span>
                  <span className="text-indigo-400 font-semibold cursor-pointer hover:underline">Read Study</span>
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
};

export default Portfolio;
