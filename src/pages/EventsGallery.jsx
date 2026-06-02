// src/pages/EventsGallery.jsx
import React, { useState, useEffect, useRef } from 'react';
import { API_URL, apiFetch } from '../context/AuthContext';
import { Calendar, MapPin, Sparkles, Image as ImageIcon, Camera } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const EventsGallery = () => {
  const [events, setEvents] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('events'); // 'events' or 'gallery'
  const [galleryFilter, setGalleryFilter] = useState('All');

  const fetchData = async () => {
    try {
      // 1. Fetch Events
      const eventsRes = await apiFetch('/events');
      const eventsData = await eventsRes.json();
      if (eventsData.success) {
        setEvents(eventsData.events || []);
      }

      // 2. Fetch Gallery
      const galleryRes = await apiFetch('/gallery');
      const galleryData = await galleryRes.json();
      if (galleryData.success) {
        setGallery(galleryData.gallery || []);
      }
    } catch (e) {
      console.error("Failed to load Events and Gallery dynamic data: ", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Extract unique gallery categories for filtering
  const galleryCategories = ['All', ...new Set(gallery.map(item => item.category))];

  const filteredGallery = galleryFilter === 'All'
    ? gallery
    : gallery.filter(item => item.category === galleryFilter);

  const containerRef = useRef();

  useGSAP(() => {
    // Header Animation
    gsap.fromTo('.events-gallery-header', 
      { y: 30, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
    );
    gsap.fromTo('.events-gallery-desc', 
      { y: 20, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', delay: 0.2 }
    );
    gsap.fromTo('.events-gallery-tabs', 
      { y: 20, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', delay: 0.4 }
    );
  }, { scope: containerRef });

  // Re-run card animations when tab or filter changes, or loading finishes
  useEffect(() => {
    if (!loading) {
      if (activeTab === 'events') {
        gsap.fromTo('.event-card', 
          { y: 30, opacity: 0, scale: 0.95 }, 
          { y: 0, opacity: 1, scale: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out' }
        );
      } else {
        gsap.fromTo('.gallery-card', 
          { y: 30, opacity: 0, scale: 0.95 }, 
          { y: 0, opacity: 1, scale: 1, duration: 0.4, stagger: 0.1, ease: 'power2.out' }
        );
      }
    }
  }, [activeTab, galleryFilter, loading]);

  return (
    <div ref={containerRef} className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-12">
      
      {/* 1. Header Pitch */}
      <section className="text-center space-y-6">
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl font-outfit events-gallery-header opacity-0">
          Events &{' '}
          <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
            Gallery Showcase
          </span>
        </h1>
        <p className="mx-auto max-w-2xl text-slate-400 font-inter text-sm sm:text-base leading-relaxed events-gallery-desc opacity-0">
          Aggregating dynamic promotional tech events and previous project images loaded directly from our MySQL database.
        </p>
      </section>

      {/* 2. Selection Tabs */}
      <section className="flex justify-center border-b border-slate-900 pb-px events-gallery-tabs opacity-0">
        <div className="flex space-x-8">
          <button
            onClick={() => setActiveTab('events')}
            className={`flex items-center space-x-2 pb-4 text-sm font-bold tracking-wider uppercase font-outfit border-b-2 transition-all cursor-pointer ${
              activeTab === 'events'
                ? 'border-indigo-500 text-indigo-400'
                : 'border-transparent text-slate-500 hover:text-slate-300'
            }`}
          >
            <Calendar className="h-4 w-4" />
            <span>Promotional Events ({events.length})</span>
          </button>
          
          <button
            onClick={() => setActiveTab('gallery')}
            className={`flex items-center space-x-2 pb-4 text-sm font-bold tracking-wider uppercase font-outfit border-b-2 transition-all cursor-pointer ${
              activeTab === 'gallery'
                ? 'border-indigo-500 text-indigo-400'
                : 'border-transparent text-slate-500 hover:text-slate-300'
            }`}
          >
            <ImageIcon className="h-4 w-4" />
            <span>Image Gallery ({gallery.length})</span>
          </button>
        </div>
      </section>

      {/* 3. Dynamic Display Render */}
      {loading ? (
        <div className="flex justify-center py-20">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent"></div>
        </div>
      ) : activeTab === 'events' ? (
        
        // ------------------ EVENTS VIEW ------------------
        <section className="space-y-8 animate-in fade-in duration-300">
          {events.length === 0 ? (
            <div className="text-center py-12 rounded-2xl border border-slate-900 bg-slate-950/20 p-8 max-w-md mx-auto">
              <Calendar className="mx-auto h-12 w-12 text-slate-700 mb-3" />
              <h3 className="text-slate-400 font-bold font-outfit">No events recorded</h3>
              <p className="text-xs text-slate-500 mt-2 font-inter leading-relaxed">
                Our technology team is designing dynamic conferences in Sunderland Software Centre. Connect soon!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {events.map((evt) => {
                const eventImg = evt.image_url 
                  ? (evt.image_url.startsWith('http') ? evt.image_url : `${API_URL}/../${evt.image_url}`)
                  : 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80';
                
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
                    className="event-card opacity-0 flex flex-col justify-between rounded-2xl border border-slate-900 bg-slate-950/40 overflow-hidden shadow-xl hover:border-indigo-500/10 transition-all duration-300 backdrop-blur-sm"
                  >
                    {/* Event Photo */}
                    <div className="h-48 relative overflow-hidden">
                      <img 
                        src={eventImg} 
                        alt={evt.title} 
                        className="h-full w-full object-cover"
                        onError={(e) => {
                          e.target.src = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80';
                        }}
                      />
                      <span className={`absolute top-4 left-4 text-[9px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full border ${
                        evt.status === 'upcoming' 
                          ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                          : 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'
                      }`}>
                        {evt.status}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                      <div className="space-y-2">
                        <h3 className="text-base font-bold text-white font-outfit line-clamp-2">
                          {evt.title}
                        </h3>
                        <p className="text-xs text-slate-400 leading-relaxed font-inter line-clamp-3">
                          {evt.description}
                        </p>
                      </div>

                      <div className="space-y-2 border-t border-slate-900 pt-4 text-[11px] text-slate-500 font-inter">
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-3.5 w-3.5 text-indigo-400" />
                          <span>{formattedDate}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-3.5 w-3.5 text-indigo-400" />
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
      ) : (
        
        // ------------------ GALLERY VIEW ------------------
        <section className="space-y-8 animate-in fade-in duration-300">
          
          {/* Gallery Category Filter */}
          {gallery.length > 0 && (
            <div className="flex flex-wrap justify-center gap-2">
              {galleryCategories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setGalleryFilter(cat)}
                  className={`rounded-full px-3 py-1.5 text-[11px] font-semibold font-outfit border transition-all cursor-pointer ${
                    galleryFilter === cat
                      ? 'bg-indigo-600 border-indigo-500 text-white shadow shadow-indigo-600/10'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {gallery.length === 0 ? (
            <div className="text-center py-12 rounded-2xl border border-slate-900 bg-slate-950/20 p-8 max-w-md mx-auto">
              <Camera className="mx-auto h-12 w-12 text-slate-700 mb-3" />
              <h3 className="text-slate-400 font-bold font-outfit">No gallery photos uploaded</h3>
              <p className="text-xs text-slate-500 mt-2 font-inter">
                Administrators can upload technology photos directly inside the secure dashboard panel!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {filteredGallery.map((item) => {
                const imgSource = item.image_url.startsWith('http') 
                  ? item.image_url 
                  : `${API_URL}/../${item.image_url}`;

                return (
                  <div 
                    key={item.id} 
                    className="gallery-card opacity-0 group rounded-2xl border border-slate-900 bg-slate-950/40 overflow-hidden shadow-xl hover:border-indigo-500/20 transition-all duration-300 backdrop-blur-sm"
                  >
                    {/* Frame */}
                    <div className="h-60 overflow-hidden relative">
                      <img 
                        src={imgSource} 
                        alt={item.title} 
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          e.target.src = 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&auto=format&fit=crop&q=80';
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 mb-1">
                          {item.category}
                        </span>
                        <h4 className="text-sm font-bold text-white font-outfit line-clamp-2">
                          {item.title}
                        </h4>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}
    </div>
  );
};

export default EventsGallery;
