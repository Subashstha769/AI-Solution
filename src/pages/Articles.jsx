// src/pages/Articles.jsx
import React, { useRef } from 'react';
import { BookOpen, Calendar, User, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Articles = () => {
  const articles = [
    {
      title: "Enhancing the Digital Employee Experience (DEX) in 2026",
      desc: "An in-depth study analyzing how smart workplace directory panels, automated feedback collection, and agent assistance raise worker satisfaction levels.",
      date: "May 18, 2026",
      author: "Dr. Alistair Finch",
      category: "Workplace Technology",
      image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&auto=format&fit=crop&q=80"
    },
    {
      title: "Secure Authentication: Password Hashing, reCAPTCHA, and MFA",
      desc: "Why multi-layered authentication protects customer integrity. How AI-Solution combines bcrypt, Google reCAPTCHA v3, and email-based OTP delivery to prevent bots.",
      date: "April 22, 2026",
      author: "David Sterling",
      category: "Cybersecurity",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&auto=format&fit=crop&q=80"
    },
    {
      title: "Why Affordable Rapid Prototyping is Essential for Startups",
      desc: "Software PoCs let startups prove product-market fit without wasting initial capital. Read how our iterative layouts secure regional retail approvals.",
      date: "March 10, 2026",
      author: "Sarah Henderson",
      category: "Software Engineering",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&auto=format&fit=crop&q=80"
    }
  ];

  const containerRef = useRef();

  useGSAP(() => {
    // Header Animation
    gsap.fromTo('.article-header', 
      { y: 30, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
    );
    gsap.fromTo('.article-desc', 
      { y: 20, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', delay: 0.2 }
    );

    // Cards Animation
    gsap.fromTo('.article-card', 
      { y: 50, opacity: 0 }, 
      { 
        y: 0, opacity: 1, duration: 0.6, stagger: 0.2, ease: 'power3.out',
        scrollTrigger: {
          trigger: '.article-grid',
          start: 'top 80%',
        }
      }
    );
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="space-y-0">
      
      {/* 1. Header Pitch */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 text-center space-y-6">
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl font-outfit article-header opacity-0">
          Technology{' '}
          <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
            Articles
          </span>
        </h1>
        <p className="mx-auto max-w-2xl text-slate-400 font-inter text-sm sm:text-base leading-relaxed article-desc opacity-0">
          Stay up to date with the latest innovations, secure programming protocols, and rapid software prototyping models from AI-Solution.
        </p>
      </section>

      {/* 2. Blog Grid */}
      <section className="border-y border-slate-200 bg-slate-50 py-20 article-grid">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((art, index) => (
            <div 
              key={index} 
              className="article-card opacity-0 flex flex-col justify-between rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm shadow-slate-200/80 hover:border-indigo-300 hover:shadow-lg hover:shadow-indigo-100/60 transition-all duration-300 group"
            >
              {/* Image header */}
              <div className="h-48 relative overflow-hidden">
                <img 
                  src={art.image} 
                  alt={art.title} 
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 text-[10px] font-bold uppercase tracking-wider text-indigo-700 bg-white/90 border border-indigo-200 px-2.5 py-0.5 rounded-full backdrop-blur-sm">
                  {art.category}
                </span>
              </div>

              {/* Content Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 text-slate-500 text-[10px] font-inter">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-3 w-3" />
                      <span>{art.date}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <User className="h-3 w-3" />
                      <span>{art.author}</span>
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-slate-950 font-outfit line-clamp-2 leading-snug group-hover:text-indigo-600 transition-colors">
                    {art.title}
                  </h3>
                  
                  <p className="text-xs text-slate-600 leading-relaxed font-inter line-clamp-3">
                    {art.desc}
                  </p>
                </div>

                <div className="border-t border-slate-200 pt-4 flex items-center justify-between text-xs font-semibold text-indigo-600 group-hover:text-indigo-500 transition-colors cursor-pointer">
                  <span>Read Full Article</span>
                  <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Articles;
