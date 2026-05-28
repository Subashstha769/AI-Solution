// src/pages/MyInquiries.jsx
import { useState, useEffect } from 'react';
import { apiFetch } from '../context/AuthContext';
import { COUNTRIES } from '../utils/countries';
import { MessageSquare, Clock, AlertCircle, Edit, Trash2, X } from 'lucide-react';

const statusStyles = {
  pending: 'bg-amber-500/10 border-amber-500/20 text-amber-400',
  in_progress: 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400',
  resolved: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
};

const MyInquiries = () => {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Edit and Delete states
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editForm, setEditForm] = useState(null);
  const [editError, setEditError] = useState('');
  const [editLoading, setEditLoading] = useState(false);

  const fetchMyInquiries = async () => {
    try {
      const res = await apiFetch('/my/inquiries');
      const data = await res.json();
      if (data.success) {
        setInquiries(data.inquiries || []);
      } else {
        setError(data.message || 'Failed to load your inquiries.');
      }
    } catch {
      setError('Could not connect to the server. Ensure XAMPP is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyInquiries();
  }, []);

  const handleEditClick = (inq) => {
    setEditForm({
      id: inq.id,
      name: inq.name || '',
      phone: inq.phone || '',
      company_name: inq.company_name || '',
      country: inq.country || '',
      job_title: inq.job_title || '',
      job_details: inq.job_details || ''
    });
    setEditError('');
    setIsEditModalOpen(true);
  };

  const handleEditChange = (e) => {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value
    });
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setEditError('');
    setEditLoading(true);
    try {
      const res = await apiFetch(`/my/inquiries/${editForm.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editForm)
      });
      const data = await res.json();
      if (data.success) {
        setIsEditModalOpen(false);
        fetchMyInquiries();
      } else {
        setEditError(data.message || 'Failed to update inquiry.');
      }
    } catch {
      setEditError('A network error occurred. Please try again.');
    } finally {
      setEditLoading(false);
    }
  };

  const handleDeleteClick = async (id) => {
    if (!window.confirm('Are you sure you want to permanently delete this inquiry? This action cannot be undone.')) {
      return;
    }
    try {
      const res = await apiFetch(`/my/inquiries/${id}`, {
        method: 'DELETE'
      });
      const data = await res.json();
      if (data.success) {
        setInquiries(inquiries.filter(inq => inq.id !== id));
      } else {
        alert(data.message || 'Failed to delete inquiry.');
      }
    } catch {
      alert('A network error occurred. Please try again.');
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 space-y-8">
      <section className="text-center space-y-3">
        <h1 className="text-3xl font-extrabold text-white font-outfit flex items-center justify-center gap-2">
          <MessageSquare className="h-8 w-8 text-indigo-500" />
          My Inquiries
        </h1>
        <p className="text-sm text-slate-400 font-inter max-w-lg mx-auto">
          View contact submissions linked to your account email. Submit new inquiries anytime from the Contact page — no account required.
        </p>
      </section>

      {loading ? (
        <div className="flex justify-center py-16">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent" />
        </div>
      ) : error ? (
        <div className="rounded-xl bg-red-500/10 border border-red-500/20 p-4 text-center text-sm text-red-400">
          {error}
        </div>
      ) : inquiries.length === 0 ? (
        <div className="rounded-2xl border border-slate-900 bg-slate-950/40 p-10 text-center space-y-3">
          <AlertCircle className="mx-auto h-10 w-10 text-slate-600" />
          <p className="text-slate-400 text-sm font-inter">
            No inquiries found for your email yet. Use the same email on the Contact form to track submissions here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {inquiries.map((inq) => (
            <div
              key={inq.id}
              className="rounded-2xl border border-slate-900 bg-slate-950/40 p-6 space-y-3 shadow-lg"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-bold text-white font-outfit">{inq.job_title}</span>
                <span className={`text-[9px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full border ${statusStyles[inq.status] || statusStyles.pending}`}>
                  {inq.status.replace('_', ' ')}
                </span>
              </div>
              <p className="text-xs text-slate-400 font-inter">{inq.company_name} · {inq.country}</p>
              <p className="text-sm text-slate-300 font-inter leading-relaxed">{inq.job_details}</p>
              
              <div className="flex items-center justify-between border-t border-slate-900/60 pt-3 mt-1">
                <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-mono">
                  <Clock className="h-3 w-3" />
                  {new Date(inq.created_at).toLocaleString('en-GB')}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleEditClick(inq)}
                    className="flex items-center gap-1 text-[10px] font-bold text-indigo-400 hover:text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded transition-all cursor-pointer"
                  >
                    <Edit className="h-3 w-3" />
                    <span>Edit</span>
                  </button>
                  <button
                    onClick={() => handleDeleteClick(inq.id)}
                    className="flex items-center gap-1 text-[10px] font-bold text-red-400 hover:text-red-300 bg-red-500/10 border border-red-500/20 px-2.5 py-1 rounded transition-all cursor-pointer"
                  >
                    <Trash2 className="h-3 w-3" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit Inquiry Modal */}
      {isEditModalOpen && editForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" onClick={() => setIsEditModalOpen(false)}></div>
          
          <div className="relative w-full max-w-2xl rounded-2xl border border-slate-900 bg-slate-950 p-8 shadow-2xl backdrop-blur-xl max-h-[90vh] overflow-y-auto">
            
            {/* Header */}
            <div className="flex justify-between items-start border-b border-slate-900 pb-4">
              <h3 className="text-xl font-bold text-white font-outfit">Edit Inquiry</h3>
              <button onClick={() => setIsEditModalOpen(false)} className="text-slate-500 hover:text-white p-1 cursor-pointer">
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleEditSubmit} autoComplete="off" className="mt-6 space-y-6 text-xs font-inter">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-outfit">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={editForm.name}
                    onChange={handleEditChange}
                    autoComplete="off"
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-800 bg-slate-950 text-white placeholder-slate-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 focus:outline-none"
                    required
                  />
                </div>

                {/* Phone */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-outfit">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={editForm.phone}
                    onChange={handleEditChange}
                    autoComplete="off"
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-800 bg-slate-950 text-white placeholder-slate-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Company Name */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-outfit">Company Name</label>
                  <input
                    type="text"
                    name="company_name"
                    value={editForm.company_name}
                    onChange={handleEditChange}
                    autoComplete="off"
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-800 bg-slate-950 text-white placeholder-slate-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 focus:outline-none"
                    required
                  />
                </div>

                {/* Country */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-outfit">Country</label>
                  <input
                    type="text"
                    name="country"
                    value={editForm.country}
                    onChange={handleEditChange}
                    list="edit-country-options"
                    autoComplete="off"
                    placeholder="Start typing or select a country"
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-800 bg-slate-950 text-white placeholder-slate-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 focus:outline-none"
                    required
                  />
                  <datalist id="edit-country-options">
                    {COUNTRIES.map(c => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                </div>
              </div>

              {/* Job Title */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-outfit">Job Title</label>
                <input
                  type="text"
                  name="job_title"
                  value={editForm.job_title}
                  onChange={handleEditChange}
                  autoComplete="off"
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-800 bg-slate-950 text-white placeholder-slate-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 focus:outline-none"
                  required
                />
              </div>

              {/* Job Details */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-outfit">Job / Prototyping Details</label>
                <textarea
                  name="job_details"
                  rows={4}
                  value={editForm.job_details}
                  onChange={handleEditChange}
                  autoComplete="off"
                  className="w-full px-4 py-3 text-xs rounded-xl border border-slate-800 bg-slate-950 text-white placeholder-slate-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 focus:outline-none resize-y"
                  required
                ></textarea>
              </div>

              {editError && (
                <div className="rounded-xl bg-red-500/10 border border-red-500/20 p-3 text-center text-xs font-semibold text-red-400">
                  {editError}
                </div>
              )}

              <div className="flex justify-end space-x-3 pt-4 border-t border-slate-900">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 px-5 py-2.5 font-semibold text-slate-300 hover:text-white transition-all text-xs font-outfit cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={editLoading}
                  className="flex items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 font-semibold text-white text-xs hover:from-indigo-500 hover:to-violet-500 shadow-md shadow-indigo-600/15 disabled:opacity-50 transition-all cursor-pointer font-outfit"
                >
                  {editLoading ? (
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                  ) : (
                    <span>Save Changes</span>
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

export default MyInquiries;
