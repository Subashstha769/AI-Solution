// src/pages/Testimonials.jsx
import React from 'react';
import { Star, Quote, MessageSquare } from 'lucide-react';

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

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-12">
      
      {/* 1. Header Pitch */}
      <section className="text-center space-y-6">
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl font-outfit">
          Customer{' '}
          <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
            Feedback
          </span>
        </h1>
        <p className="mx-auto max-w-2xl text-slate-400 font-inter text-sm sm:text-base leading-relaxed">
          Discover how AI-Solution has supported fictional startup groups in enhancing employee efficiency, launching chatbots, and validating mockups.
        </p>
      </section>

      {/* 2. Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {testimonials.map((test, index) => (
          <div 
            key={index} 
            className="relative rounded-2xl border border-slate-900 bg-slate-950/40 p-8 shadow-xl hover:border-slate-800/80 transition-all duration-300 flex flex-col justify-between space-y-6 backdrop-blur-sm"
          >
            <Quote className="h-8 w-8 text-indigo-500/20 absolute top-6 right-6" />
            
            {/* Stars */}
            <div className="flex space-x-1">
              {[...Array(test.stars)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-indigo-400 text-indigo-400" />
              ))}
            </div>

            {/* Content text */}
            <p className="text-sm italic text-slate-300 leading-relaxed font-inter">
              "{test.text}"
            </p>

            {/* Author */}
            <div className="border-t border-slate-900 pt-4 flex items-center justify-between">
              <div>
                <h4 className="text-sm font-bold text-white font-outfit">{test.name}</h4>
                <p className="text-xs text-slate-500 font-inter">{test.role}</p>
              </div>
              <span className="text-xs text-indigo-400 font-semibold font-outfit">
                {test.company}
              </span>
            </div>
          </div>
        ))}
      </section>

      {/* 3. Feedback Invitation Card */}
      <section className="mx-auto max-w-2xl rounded-2xl border border-indigo-500/10 bg-indigo-500/5 p-8 text-center space-y-4">
        <MessageSquare className="mx-auto h-8 w-8 text-indigo-400 animate-pulse" />
        <h3 className="text-lg font-bold text-white font-outfit">Are You a Current Fictional Partner?</h3>
        <p className="text-xs text-slate-400 leading-relaxed font-inter">
          We are always eager to receive user testimonies and compile recommendations! Write to our team on the Contact channel or register your profile to share feedback.
        </p>
      </section>
    </div>
  );
};

export default Testimonials;
