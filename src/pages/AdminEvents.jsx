// src/pages/AdminEvents.jsx
import React, { useState, useEffect } from 'react';
import { API_URL, apiFetch } from '../context/AuthContext';
import { Calendar, ArrowLeft, Plus, Edit2, Trash2, X, Upload } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Form Drawer states
  const [isOpen, setIsOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    event_date: '',
    location: '',
    status: 'upcoming'
  });
  const [imageFile, setImageFile] = useState(null);
  const [formLoading, setFormLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const res = await apiFetch('/events');
      const data = await res.json();
      if (data.success) {
        setEvents(data.events || []);
      }
    } catch (e) {
      console.error("Failed to load events: ", e);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const openCreateModal = () => {
    setIsEdit(false);
    setEditId(null);
    setFormData({ title: '', description: '', event_date: '', location: '', status: 'upcoming' });
    setImageFile(null);
    setError('');
    setMessage('');
    setIsOpen(true);
  };

  const openEditModal = (evt) => {
    setIsEdit(true);
    setEditId(evt.id);
    
    // Format date for datetime-local input (YYYY-MM-DDTHH:MM)
    const d = new Date(evt.event_date);
    const tzOffset = d.getTimezoneOffset() * 60000; // offset in milliseconds
    const localISODate = (new Date(d - tzOffset)).toISOString().slice(0, 16);

    setFormData({
      title: evt.title,
      description: evt.description,
      event_date: localISODate,
      location: evt.location,
      status: evt.status
    });
    setImageFile(null);
    setError('');
    setMessage('');
    setIsOpen(true);
  };

  // Submit secure multi-part forms
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setFormLoading(true);

    const dataPayload = new FormData();
    dataPayload.append('title', formData.title);
    dataPayload.append('description', formData.description);
    dataPayload.append('event_date', formData.event_date);
    dataPayload.append('location', formData.location);
    dataPayload.append('status', formData.status);
    
    if (imageFile) {
      dataPayload.append('image', imageFile);
    }

    try {
      let res;
      if (isEdit) {
        // Enforce POST multipart updating for PHP compatibility
        res = await apiFetch(`/admin/events/${editId}`, {
          method: 'POST',
          body: dataPayload
        });
      } else {
        res = await apiFetch('/admin/events', {
          method: 'POST',
          body: dataPayload
        });
      }

      const data = await res.json();
      if (data.success) {
        setMessage(data.message || 'Event processed successfully!');
        fetchEvents();
        setTimeout(() => {
          setIsOpen(false);
        }, 1500);
      } else {
        setError(data.message || 'Failed to submit event details.');
      }
    } catch (err) {
      setError('A secure networking error occurred. Verify database/XAMPP credentials.');
    } finally {
      setFormLoading(false);
    }
  };

  // Purge an event
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to permanently delete this event? This action will remove the cover image.")) {
      return;
    }

    try {
      const res = await apiFetch(`/admin/events/${id}`, {
        method: 'DELETE'
      });
      const data = await res.json();
      if (data.success) {
        setEvents(events.filter(e => e.id !== id));
      }
    } catch (e) {
      console.error("Purging event failed: ", e);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-8">
      
      {/* Navigation & Header */}
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-900 pb-6">
        <div className="space-y-1">
          <Link to="/admin" className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center space-x-1.5 mb-2 cursor-pointer">
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return to Dashboard</span>
          </Link>
          <h1 className="text-3xl font-extrabold text-white font-outfit flex items-center space-x-2">
            <Calendar className="h-7 w-7 text-indigo-500" />
            <span>Manage Events</span>
          </h1>
          <p className="text-xs text-slate-500 font-inter">
            Schedule upcoming tech conferences, change locations, upload cover banners, and edit descriptions.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="flex items-center space-x-1 px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 font-semibold text-xs text-white shadow-lg shadow-indigo-600/15 hover:from-indigo-500 hover:to-violet-500 transition-all font-outfit cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Schedule Event</span>
        </button>
      </section>

      {/* Grid listing */}
      {loading ? (
        <div className="flex justify-center py-20">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent"></div>
        </div>
      ) : events.length === 0 ? (
        <div className="text-center py-16 rounded-2xl border border-slate-900 bg-slate-950/20 p-8 max-w-md mx-auto">
          <Calendar className="mx-auto h-12 w-12 text-slate-800 mb-3" />
          <h3 className="text-slate-400 font-bold font-outfit">No events recorded</h3>
          <p className="text-xs text-slate-500 mt-2 font-inter">
            Click "Schedule Event" above to declare your first technology conference.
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
                className="flex flex-col justify-between rounded-2xl border border-slate-900 bg-slate-950/40 overflow-hidden shadow-xl hover:border-slate-800 transition-all duration-300 backdrop-blur-sm"
              >
                {/* Event Photo */}
                <div className="h-44 relative overflow-hidden">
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
                    <h3 className="text-base font-bold text-white font-outfit line-clamp-1">{evt.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed font-inter line-clamp-2">{evt.description}</p>
                  </div>

                  <div className="space-y-1.5 border-t border-slate-900 pt-4 text-[10px] text-slate-500 font-inter">
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-slate-400">Date:</span>
                      <span>{formattedDate}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-slate-400">Location:</span>
                      <span className="truncate max-w-[200px]">{evt.location}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="border-t border-slate-900 pt-4 flex items-center justify-end space-x-2">
                    <button
                      onClick={() => openEditModal(evt)}
                      className="p-2 text-indigo-400 hover:text-indigo-300 rounded-lg hover:bg-indigo-500/5 border border-transparent hover:border-indigo-500/10 transition-all cursor-pointer"
                    >
                      <Edit2 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(evt.id)}
                      className="p-2 text-red-400 hover:text-red-300 rounded-lg hover:bg-red-500/5 border border-transparent hover:border-red-500/10 transition-all cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Glassmorphic Schedule Drawer Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" onClick={() => setIsOpen(false)}></div>
          
          <div className="relative w-full max-w-lg rounded-2xl border border-slate-900 bg-slate-950 p-8 shadow-2xl backdrop-blur-xl max-h-[90vh] overflow-y-auto">
            
            {/* Header */}
            <div className="flex justify-between items-start border-b border-slate-900 pb-4">
              <h3 className="text-xl font-bold text-white font-outfit">
                {isEdit ? 'Edit Scheduled Event' : 'Schedule New Event'}
              </h3>
              <button onClick={() => setIsOpen(false)} className="text-slate-500 hover:text-white p-1 cursor-pointer">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5 text-xs font-inter">
              
              {/* Title */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-outfit">Event Title</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="e.g. Rapid Prototyping Workshop"
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-800 bg-slate-950 text-white placeholder-slate-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 focus:outline-none"
                  required
                />
              </div>

              {/* Description */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-outfit">Description</label>
                <textarea
                  name="description"
                  rows={3}
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Summarize the core target topics..."
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-800 bg-slate-950 text-white placeholder-slate-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 focus:outline-none resize-none"
                  required
                ></textarea>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Event Date */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-outfit">Event Date</label>
                  <input
                    type="datetime-local"
                    name="event_date"
                    value={formData.event_date}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-800 bg-slate-950 text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 focus:outline-none cursor-pointer"
                    required
                  />
                </div>

                {/* Location */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-outfit">Location</label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="e.g. Sunderland HQ"
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-800 bg-slate-950 text-white placeholder-slate-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Status */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-outfit">Event Status</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-800 bg-slate-950 text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 focus:outline-none cursor-pointer"
                    required
                  >
                    <option value="upcoming">Upcoming</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>

                {/* Cover image upload */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-outfit">Event Banner Photo</label>
                  <div className="relative flex items-center justify-center border border-dashed border-slate-800 hover:border-indigo-500/30 bg-slate-950 rounded-xl p-2 cursor-pointer transition-colors">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                    />
                    <div className="flex items-center space-x-2 text-[10px] text-slate-400 pointer-events-none">
                      <Upload className="h-4 w-4 text-indigo-400" />
                      <span>{imageFile ? imageFile.name.slice(0, 15) + '...' : "Upload Image"}</span>
                    </div>
                  </div>
                </div>
              </div>

              {error && (
                <div className="rounded-xl bg-red-500/10 border border-red-500/20 p-3 text-center text-xs font-semibold text-red-400">
                  {error}
                </div>
              )}

              {message && (
                <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/20 p-3 text-center text-xs font-semibold text-emerald-400">
                  {message}
                </div>
              )}

              <div className="border-t border-slate-900 pt-6 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 px-5 py-2.5 font-semibold text-slate-300 hover:text-white transition-all text-xs font-outfit cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={formLoading}
                  className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 font-semibold text-white hover:from-indigo-500 hover:to-violet-500 shadow-md shadow-indigo-600/15 disabled:opacity-50 transition-all text-xs font-outfit cursor-pointer flex items-center space-x-1.5"
                >
                  {formLoading ? (
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                  ) : (
                    <span>{isEdit ? 'Save Changes' : 'Schedule Event'}</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminEvents;
