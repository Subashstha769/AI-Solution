// src/pages/Testimonials.jsx
import React, { useRef } from 'react';
import { Star, Quote, MessageSquare } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Testimonials = () => {
  const testimonials = [
    {
      name: "Dr. Sarah Henderson",
      role: "Director of Clinical Operations",
      company: "Fictional Wearside Medical Group",
      text: "AI-Solution's rapid prototyping software mockup was a revelation. It allowed us to test the virtual queue application flow in a week, securing board approval without wasting thousands on premature developer salaries.",
      stars: 5,
    },
    {
      name: "Marcus G. Vance",
      role: "Operations Lead",
      company: "Sunderland Logistics Hub",
      text: "We integrated their Digital Employee Experience suite, consolidating our workforce feedback channels into a single secure platform. Processing productivity has risen dramatically, and our employee scores are outstanding.",
      stars: 5,
    },
    {
      name: "Helen Kowalski",
      role: "VP of Digital Sales",
      company: "Sunderland E-Commerce Hub",
      text: "Their intelligent Conversational Virtual Assistant handles massive surges in customer inquiries during high-volume periods. It responds instantly, answering shipping tickets and reserving high-value products securely.",
      stars: 5,
    },
    {
      name: "David Sterling",
      role: "Technical Innovator",
      company: "Tyne Automation Labs",
      text: "Security is paramount for us. Having strict bcrypt database hashing, Google reCAPTCHA v3 bot protection, and robust email OTP verification on user registrations gave us complete confidence in their platform.",
      stars: 5,
    }
  ];

  const containerRef = useRef();

  useGSAP(() => {
    // Header Animation
    gsap.fromTo('.test-header', 
      { y: 30, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
    );
    gsap.fromTo('.test-desc', 
      { y: 20, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', delay: 0.2 }
    );

    // Cards Animation
    gsap.fromTo('.test-card', 
      { y: 50, opacity: 0 }, 
      { 
        y: 0, opacity: 1, duration: 0.6, stagger: 0.2, ease: 'power3.out',
        scrollTrigger: {
          trigger: '.test-grid',
          start: 'top 80%',
        }
      }
    );

    // Feedback Invite Animation
    gsap.fromTo('.test-invite', 
      { scale: 0.95, opacity: 0 }, 
      { 
        scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(1.5)',
        scrollTrigger: { trigger: '.test-invite-section', start: 'top 90%' }
      }
    );
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="space-y-0">
      
      {/* 1. Header Pitch */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 text-center space-y-6">
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl font-outfit test-header opacity-0">
          Customer{' '}
          <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
            Feedback
          </span>
        </h1>
        <p className="mx-auto max-w-2xl text-slate-400 font-inter text-sm sm:text-base leading-relaxed test-desc opacity-0">
          Discover how AI-Solution has supported fictional startup groups in enhancing employee efficiency, launching chatbots, and validating mockups.
        </p>
      </section>

      {/* 2. Grid */}
      <section className="border-y border-slate-200 bg-slate-50 py-20 test-grid">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((test, index) => (
            <div 
              key={index} 
              className="test-card opacity-0 relative rounded-2xl border border-slate-200 bg-white p-8 shadow-sm shadow-slate-200/80 hover:border-indigo-300 hover:shadow-lg hover:shadow-indigo-100/60 transition-all duration-300 flex flex-col justify-between space-y-6"
            >
              <Quote className="h-8 w-8 text-indigo-500/20 absolute top-6 right-6" />
              
              {/* Stars */}
              <div className="flex space-x-1">
                {[...Array(test.stars)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-indigo-400 text-indigo-400" />
                ))}
              </div>

              {/* Content text */}
              <p className="text-sm italic text-slate-700 leading-relaxed font-inter">
                "{test.text}"
              </p>

              {/* Author */}
              <div className="border-t border-slate-200 pt-4 flex items-center justify-between gap-4">
                <div>
                  <h4 className="text-sm font-bold text-slate-950 font-outfit">{test.name}</h4>
                  <p className="text-xs text-slate-500 font-inter">{test.role}</p>
                </div>
                <span className="text-xs text-indigo-600 font-semibold font-outfit text-right">
                  {test.company}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Feedback Invitation Card */}
      <section className="px-4 py-16 sm:px-6 lg:px-8 test-invite-section">
        <div className="test-invite opacity-0 mx-auto max-w-2xl rounded-2xl border border-indigo-500/10 bg-indigo-500/5 p-8 text-center space-y-4">
          <MessageSquare className="mx-auto h-8 w-8 text-indigo-400 animate-pulse" />
          <h3 className="text-lg font-bold text-white font-outfit">Are You a Current Fictional Partner?</h3>
          <p className="text-xs text-slate-400 leading-relaxed font-inter">
            We are always eager to receive user testimonies and compile recommendations! Write to our team on the Contact channel or register your profile to share feedback.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
