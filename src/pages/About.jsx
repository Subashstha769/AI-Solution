// src/pages/About.jsx
import React, { useRef } from 'react';
import { ShieldCheck, Compass, Target, Building } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const cards = [
    {
      title: "Our Fictional Story",
      desc: "Founded in Sunderland, UK, AI-Solution emerged as a fictitious tech initiative. We aim to supply intelligent software capabilities, affordable rapid prototypes, and virtual agent assets to small and medium enterprises worldwide.",
      icon: Compass,
      color: "text-indigo-400"
    },
    {
      title: "Vision & Goals",
      desc: "To democratize Artificial Intelligence. We provide businesses with direct access to advanced digital tools, ensuring their staff benefit from smooth workflows and customer interactions without excessive corporate cost barriers.",
      icon: Target,
      color: "text-violet-400"
    },
    {
      title: "The Sunderland Core",
      desc: "Proudly operating fictitiously out of the Sunderland Software Centre. We utilize local software developer engineering inspirations to build responsive interfaces, modern architectures, and secure client services.",
      icon: Building,
      color: "text-emerald-400"
    }
  ];

  const containerRef = useRef();

  useGSAP(() => {
    // Header Animation
    gsap.fromTo('.about-header', 
      { y: 30, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
    );
    gsap.fromTo('.about-desc', 
      { y: 20, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', delay: 0.2 }
    );

    // Cards Animation
    gsap.fromTo('.about-card', 
      { y: 50, opacity: 0 }, 
      { 
        y: 0, opacity: 1, duration: 0.6, stagger: 0.2, ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-cards-section',
          start: 'top 80%',
        }
      }
    );

    // Banner Animation
    gsap.fromTo('.about-banner', 
      { scale: 0.95, opacity: 0 }, 
      { 
        scale: 1, opacity: 1, duration: 0.8, ease: 'power2.out',
        scrollTrigger: { trigger: '.about-banner-section', start: 'top 85%' }
      }
    );
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="space-y-0">
      
      {/* 1. Header Pitch */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 text-center space-y-6">
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl font-outfit about-header opacity-0">
          About{' '}
          <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
            AI-Solution
          </span>
        </h1>
        <p className="mx-auto max-w-2xl text-slate-400 font-inter text-base leading-relaxed about-desc opacity-0">
          Uncovering intelligent tech solutions designed to improve digital workspaces, accelerate business efficiency, and support modern, scalable prototyping.
        </p>
      </section>

      {/* 2. Brand Identity Grid */}
      <section className="border-y border-slate-200 bg-slate-50 py-20 about-cards-section">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <div 
                key={i} 
                className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm shadow-slate-200/80 hover:border-indigo-300 hover:shadow-lg hover:shadow-indigo-100/60 transition-all duration-300 about-card opacity-0"
              >
                <div className={`h-10 w-10 flex items-center justify-center rounded-lg bg-slate-100 border border-slate-200 ${card.color} mb-6`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-950 mb-3 font-outfit">{card.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed font-inter">{card.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Fictional Core values banner */}
      <section className="px-4 py-16 sm:px-6 lg:px-8 about-banner-section">
        <div className="mx-auto max-w-7xl relative rounded-3xl border border-slate-900 bg-black p-8 sm:p-12 overflow-hidden shadow-xl about-banner opacity-0">
          <div className="absolute top-0 right-0 h-48 w-48 -z-10 rounded-full bg-indigo-500/5 blur-[80px]"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold tracking-tight text-white font-outfit sm:text-3xl">
                Fostering Excellence and Client Security
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed font-inter">
                We pledge to deliver safe, transparent, and responsive solutions. All user integrations—ranging from general contact inquiries to complex admin management panels—are guarded by rigorous encryption, Google reCAPTCHA v3 validations, and multi-factor authentications.
              </p>
              <div className="flex items-center space-x-2 text-indigo-400 font-semibold text-sm">
                <ShieldCheck className="h-5 w-5 shrink-0" />
                <span>Bcrypt Security, reCAPTCHA v3, and MFA Enforced</span>
              </div>
            </div>

            <div className="bg-slate-950 rounded-2xl border border-slate-800/80 p-8 space-y-4">
              <div className="flex justify-between items-center border-b border-slate-900 pb-3">
                <span className="text-xs text-slate-500 uppercase tracking-widest font-outfit">Sunderland Centre Coordinates</span>
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span>
              </div>
              <p className="text-sm text-slate-300 font-mono">
                Sunderland Software Centre<br />
                Tavistock Place, Sunderland<br />
                SR1 1PB, Tyne & Wear<br />
                United Kingdom
              </p>
              <p className="text-xs text-slate-500 leading-relaxed font-inter">
                Our educational setup features rapid test suites. Check the project schema for complete table definitions.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
