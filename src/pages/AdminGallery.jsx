// src/pages/AdminGallery.jsx
import React, { useState, useEffect } from 'react';
import { API_URL, apiFetch } from '../context/AuthContext';
import { Image as ImageIcon, ArrowLeft, Plus, Trash2, X, Upload, Camera } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminGallery = () => {
  const [gallery, setGallery] = useState([]);
  const [loading, setLoading] = useState(true);
  const [galleryFilter, setGalleryFilter] = useState('All');

  // Modal/Drawer states
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    category: 'AI Interfaces'
  });
  const [imageFile, setImageFile] = useState(null);
  const [formLoading, setFormLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const categories = [
    'AI Interfaces',
    'Sunderland Events',
    'Customer Prototypes',
    'System Architecture',
    'General Showcase'
  ];

  useEffect(() => {
    fetchGallery();
  }, []);

  const fetchGallery = async () => {
    setLoading(true);
    try {
      const res = await apiFetch('/gallery');
      const data = await res.json();
      if (data.success) {
        setGallery(data.gallery || []);
      }
    } catch (e) {
      console.error("Failed to load gallery items: ", e);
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
    setFormData({ title: '', category: 'AI Interfaces' });
    setImageFile(null);
    setError('');
    setMessage('');
    setIsOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setFormLoading(true);

    if (!imageFile) {
      setError('Please select an image file to upload.');
      setFormLoading(false);
      return;
    }

    const dataPayload = new FormData();
    dataPayload.append('title', formData.title);
    dataPayload.append('category', formData.category);
    dataPayload.append('image', imageFile);

    try {
      const res = await apiFetch('/admin/gallery', {
        method: 'POST',
        body: dataPayload
      });

      const data = await res.json();
      if (data.success) {
        setMessage(data.message || 'Image uploaded successfully!');
        fetchGallery();
        setTimeout(() => {
          setIsOpen(false);
        }, 1500);
      } else {
        setError(data.message || 'Failed to upload image.');
      }
    } catch (err) {
      setError('A secure networking error occurred. Verify database/XAMPP credentials.');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to permanently delete this gallery image? This action cannot be undone.")) {
      return;
    }

    try {
      const res = await apiFetch(`/admin/gallery/${id}`, {
        method: 'DELETE'
      });
      const data = await res.json();
      if (data.success) {
        setGallery(gallery.filter(item => item.id !== id));
      } else {
        alert(data.message || "Failed to delete image.");
      }
    } catch (e) {
      console.error("Purging gallery image failed: ", e);
    }
  };

  const galleryCategories = ['All', ...new Set(gallery.map(item => item.category))];

  const filteredGallery = galleryFilter === 'All'
    ? gallery
    : gallery.filter(item => item.category === galleryFilter);

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-8 animate-in fade-in duration-300">
      
      {/* Navigation & Header */}
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-900 pb-6">
        <div className="space-y-1">
          <Link to="/admin" className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center space-x-1.5 mb-2 cursor-pointer">
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return to Dashboard</span>
          </Link>
          <h1 className="text-3xl font-extrabold text-white font-outfit flex items-center space-x-2">
            <ImageIcon className="h-7 w-7 text-indigo-500" />
            <span>Manage Gallery</span>
          </h1>
          <p className="text-xs text-slate-500 font-inter">
            Upload new corporate photos, tech prototypes, project mockups, or event snapshots.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="flex items-center space-x-1 px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 font-semibold text-xs text-white shadow-lg shadow-indigo-600/15 hover:from-indigo-500 hover:to-violet-500 transition-all font-outfit cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Upload Image</span>
        </button>
      </section>

      {/* Filter Categories */}
      {!loading && gallery.length > 0 && (
        <section className="flex flex-wrap gap-2">
          {galleryCategories.map(cat => (
            <button
              key={cat}
              onClick={() => setGalleryFilter(cat)}
              className={`rounded-full px-3.5 py-1.5 text-[11px] font-semibold font-outfit border transition-all cursor-pointer ${
                galleryFilter === cat
                  ? 'bg-indigo-600 border-indigo-500 text-white shadow shadow-indigo-600/10'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </section>
      )}

      {/* Grid listing */}
      {loading ? (
        <div className="flex justify-center py-20">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent"></div>
        </div>
      ) : gallery.length === 0 ? (
        <div className="text-center py-16 rounded-2xl border border-slate-900 bg-slate-950/20 p-8 max-w-md mx-auto">
          <Camera className="mx-auto h-12 w-12 text-slate-800 mb-3" />
          <h3 className="text-slate-400 font-bold font-outfit">No gallery photos uploaded</h3>
          <p className="text-xs text-slate-500 mt-2 font-inter">
            Click "Upload Image" above to populate the AI-Solution public showcase portfolio.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredGallery.map((item) => {
            const imgSource = item.image_url.startsWith('http') 
              ? item.image_url 
              : `${API_URL}/../${item.image_url}`;

            return (
              <div 
                key={item.id} 
                className="group relative flex flex-col justify-between rounded-2xl border border-slate-900 bg-slate-950/40 overflow-hidden shadow-xl hover:border-slate-800 transition-all duration-300 backdrop-blur-sm"
              >
                {/* Photo Frame */}
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={imgSource} 
                    alt={item.title} 
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&auto=format&fit=crop&q=80';
                    }}
                  />
                  <span className="absolute top-3 left-3 text-[8px] font-bold uppercase tracking-wider bg-slate-950/80 border border-slate-800 px-2 py-0.5 rounded-md text-indigo-400">
                    {item.category}
                  </span>
                </div>

                {/* Content & Actions */}
                <div className="p-4 flex flex-col justify-between flex-1 space-y-3">
                  <h4 className="text-xs font-bold text-white font-outfit line-clamp-2 min-h-[2rem]">
                    {item.title}
                  </h4>

                  <div className="border-t border-slate-900 pt-3 flex items-center justify-end">
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="flex items-center space-x-1 px-2.5 py-1.5 text-[10px] font-bold font-outfit text-red-400 hover:text-red-300 hover:bg-red-500/5 border border-transparent hover:border-red-500/10 rounded-lg transition-all cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Upload Drawer Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" onClick={() => setIsOpen(false)}></div>
          
          <div className="relative w-full max-w-md rounded-2xl border border-slate-900 bg-slate-950 p-8 shadow-2xl backdrop-blur-xl">
            
            {/* Header */}
            <div className="flex justify-between items-start border-b border-slate-900 pb-4">
              <h3 className="text-lg font-bold text-white font-outfit flex items-center space-x-2">
                <ImageIcon className="h-5 w-5 text-indigo-500" />
                <span>Upload Gallery Image</span>
              </h3>
              <button onClick={() => setIsOpen(false)} className="text-slate-500 hover:text-white p-1 cursor-pointer">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5 text-xs font-inter">
              
              {/* Title */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-outfit">Image Title</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="e.g. Sunderland Team Office or AI Solution Chatbot Layout"
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-800 bg-slate-950 text-white placeholder-slate-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 focus:outline-none"
                  required
                />
              </div>

              {/* Category selector */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-outfit">Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-800 bg-slate-950 text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 focus:outline-none cursor-pointer"
                  required
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Cover image upload */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-outfit">Select Image File</label>
                <div className="relative flex items-center justify-center border border-dashed border-slate-800 hover:border-indigo-500/30 bg-slate-950 rounded-xl p-4 cursor-pointer transition-colors min-h-[80px]">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                    required
                  />
                  <div className="flex flex-col items-center justify-center space-y-2 text-center text-slate-400 pointer-events-none">
                    <Upload className="h-6 w-6 text-indigo-400" />
                    <span className="text-[10px]">{imageFile ? imageFile.name : "Click or Drag to Upload (JPG, PNG, WEBP max 5MB)"}</span>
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
                    <span>Upload Image</span>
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

export default AdminGallery;
