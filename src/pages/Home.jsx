// src/pages/Home.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { API_URL, apiFetch } from '../context/AuthContext';
import AIHeroModel from '../components/AIHeroModel';
import { Cpu, Bot, Rocket, Calendar, MapPin, Sparkles, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const containerRef = useRef();

  useGSAP(() => {
    // Hero Animations
    const tl = gsap.timeline();
    tl.fromTo('.hero-badge', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' })
      .fromTo('.hero-heading', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.4')
      .fromTo('.hero-desc', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }, '-=0.4')
      .fromTo('.hero-btn', { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'back.out(1.5)' }, '-=0.2');

    // Core Competencies Animation
    gsap.fromTo('.core-card', 
      { y: 50, opacity: 0 }, 
      { 
        y: 0, opacity: 1, duration: 0.6, stagger: 0.2, ease: 'power3.out',
        scrollTrigger: {
          trigger: '.core-section',
          start: 'top 80%',
        }
      }
    );

    // Events Animation
    gsap.fromTo('.events-header', 
      { x: -30, opacity: 0 }, 
      { 
        x: 0, opacity: 1, duration: 0.6, ease: 'power2.out',
        scrollTrigger: { trigger: '.events-section', start: 'top 80%' }
      }
    );
  }, { scope: containerRef });
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchEvents = async () => {
    try {
      const res = await apiFetch('/events');
      const data = await res.json();
      if (data.success) {
        // Show only upcoming events
        setUpcomingEvents(data.upcoming || []);
      }
    } catch (e) {
      console.error("Failed to retrieve home events: ", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const features = [
    {
      title: "Digital Employee Experience (DEX)",
      desc: "Optimize workspace workflows, consolidate feedback, and accelerate team efficiency with our tailored enterprise AI suites.",
      icon: Cpu,
      color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20"
    },
    {
      title: "AI Conversational Assistant",
      desc: "A premium 24/7 intelligent virtual assistant responding to clients instantly, bridging operational bottlenecks and customer satisfaction.",
      icon: Bot,
      color: "text-violet-400 bg-violet-500/10 border-violet-500/20"
    },
    {
      title: "Affordable Rapid Prototyping",
      desc: "Fast, cost-effective digital proofs of concept for retail, manufacturing, and health fields to test innovation with minimal investment.",
      icon: Rocket,
      color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20"
    }
  ];

  return (
    <div ref={containerRef} className="pb-20">
      
      {/* 1. Hero Block */}
      <section className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden py-16 lg:py-24">
        {/* Glow backdrop bubbles */}

        <div className="absolute top-1/4 left-1/2 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[120px]"></div>
        <div className="absolute top-1/3 left-1/3 -z-10 h-96 w-96 rounded-full bg-violet-600/10 blur-[160px]"></div>

        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_0.92fr] lg:px-8">
          <div className="space-y-8 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 rounded-full border border-indigo-500/30 bg-indigo-500/5 px-4 py-1.5 text-xs font-semibold text-indigo-300 animate-fade-in hero-badge opacity-0">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Sunderland's Premier AI Startup Company</span>
            </div>

            {/* Heading */}
            <h1 className="mx-auto max-w-4xl text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:mx-0 lg:text-7xl font-outfit hero-heading opacity-0">
              Revolutionizing Business with{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-indigo-300 bg-clip-text text-transparent">
                Artificial Intelligence
              </span>
            </h1>

            {/* Description */}
            <p className="mx-auto max-w-2xl text-base sm:text-lg text-slate-400 font-inter leading-relaxed lg:mx-0 hero-desc opacity-0">
              AI-Solution crafts intelligent virtual assistants, delivers modern digital employee experiences, and executes affordable prototyping, helping companies increase performance and scale digital horizons.
            </p>

            {/* Actions */}
            <div className="flex flex-wrap justify-center gap-4 lg:justify-start">
              <Link
                to="/services"
                className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 hover:from-indigo-500 hover:to-violet-500 transition-all font-outfit cursor-pointer flex items-center space-x-2 hero-btn opacity-0"
              >
                <span>Explore AI Solutions</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="rounded-xl border border-slate-800 bg-slate-900/60 px-6 py-3.5 text-sm font-semibold text-slate-300 hover:text-white hover:border-slate-700 transition-all backdrop-blur-sm cursor-pointer hero-btn opacity-0"
              >
                Get Free Consultation
              </Link>
            </div>
          </div>

          <AIHeroModel />
        </div>
      </section>

      {/* 2. Core Value Highlights */}
      <section className="border-y border-slate-200 bg-slate-50 py-20 core-section">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3">
            <h2 className="text-3xl font-bold tracking-tight text-slate-950 font-outfit sm:text-4xl">
              Our Core Competencies
            </h2>
            <p className="mx-auto max-w-2xl text-slate-600 font-inter text-sm sm:text-base">
              Integrating robust Artificial Intelligence tools that support operational efficiency, boost security, and foster software prototyping solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feat) => {
              const Icon = feat.icon;
              return (
                <div 
                  key={feat.title} 
                  className="group relative rounded-2xl border border-slate-200 bg-white p-8 shadow-sm shadow-slate-200/80 hover:border-indigo-300 hover:shadow-lg hover:shadow-indigo-100/60 transition-all hover:translate-y-[-4px] duration-300 core-card opacity-0"
                >
                  <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border ${feat.color} mb-6 transition-transform group-hover:scale-110`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-950 mb-3 font-outfit">{feat.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-inter">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Dynamic Upcoming Events Widget */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 space-y-12 events-section">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 events-header opacity-0">
          <div className="space-y-3">
            <h2 className="text-3xl font-bold tracking-tight text-white font-outfit sm:text-4xl">
              Upcoming Tech & Promo Events
            </h2>
            <p className="max-w-xl text-slate-400 font-inter text-sm">
              Discover our upcoming conferences, software launches, and hands-on workshops scheduled across Sunderland.
            </p>
          </div>
          <Link
            to="/events-gallery"
            className="inline-flex items-center space-x-1.5 text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors cursor-pointer"
          >
            <span>View Events & Gallery Feed</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent"></div>
          </div>
        ) : upcomingEvents.length === 0 ? (
          // Fictional Fallback Card
          <div className="rounded-2xl border border-slate-800 bg-black p-12 text-center max-w-2xl mx-auto">
            <Calendar className="mx-auto h-12 w-12 text-slate-600 mb-4 animate-bounce" />
            <h3 className="text-lg font-semibold text-slate-300 font-outfit">No Upcoming Events Right Now</h3>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed font-inter">
              We are currently designing a brand-new rapid prototyping conference series at Sunderland HQ. Keep an eye on our feeds or register for prompt notifications!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {upcomingEvents.slice(0, 2).map((evt) => {
              const eventImg = evt.image_url 
                ? (evt.image_url.startsWith('http') ? evt.image_url : `${API_URL}/../${evt.image_url}`)
                : 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80'; // fallback conf photo
              
              const formattedDate = new Date(evt.event_date).toLocaleDateString('en-GB', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              });

              return (
                <div 
                  key={evt.id} 
                  className="flex flex-col sm:flex-row rounded-2xl border border-slate-900 bg-slate-950/40 overflow-hidden shadow-lg hover:border-indigo-500/20 transition-all duration-300 backdrop-blur-sm"
                >
                  {/* Event Thumbnail */}
                  <div className="h-48 sm:h-auto sm:w-2/5 relative shrink-0">
                    <img 
                      src={eventImg} 
                      alt={evt.title} 
                      className="h-full w-full object-cover"
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
                  </div>

                  {/* Event Content */}
                  <div className="p-6 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <span className="inline-flex items-center text-[10px] font-bold uppercase tracking-widest text-indigo-400 bg-indigo-500/10 px-2.5 py-0.5 rounded-full border border-indigo-500/20">
                        {evt.status}
                      </span>
                      <h3 className="text-lg font-bold text-white font-outfit line-clamp-1">
                        {evt.title}
                      </h3>
                      <p className="text-xs text-slate-400 leading-relaxed font-inter line-clamp-2">
                        {evt.description}
                      </p>
                    </div>

                    <div className="space-y-2 border-t border-slate-900 pt-4 text-xs text-slate-500">
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-3.5 w-3.5 text-indigo-400 shrink-0" />
                        <span>{formattedDate}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-3.5 w-3.5 text-indigo-400 shrink-0" />
                        <span className="truncate">{evt.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 4. Prototyping Showcase Banner */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl border border-indigo-500/10 bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 p-8 sm:p-12 overflow-hidden shadow-2xl">
          <div className="absolute right-0 bottom-0 h-64 w-64 -z-10 rounded-full bg-violet-600/10 blur-[100px]"></div>
          
          <div className="max-w-xl space-y-6">
            <h2 className="text-2xl font-bold tracking-tight text-white font-outfit sm:text-3xl">
              Fostering Digital Innovation across Sunderland
            </h2>
            <p className="text-sm leading-relaxed text-slate-400 font-inter">
              We deliver custom intelligent software models, provide rapid interactive prototyping support, and enhance digital employee experiences for enterprises.
            </p>
            <div className="flex space-x-4">
              <Link
                to="/about"
                className="inline-flex items-center space-x-1 text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
              >
                <span>Read AI-Solution Story</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
