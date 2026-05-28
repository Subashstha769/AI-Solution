// src/pages/AdminInquiries.jsx
import React, { useState, useEffect } from 'react';
import { apiFetch } from '../context/AuthContext';
import { MessageSquare, ArrowLeft, Search, Eye, RefreshCw, X, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminInquiries = () => {
  const [inquiries, setInquiries] = useState([]);
  const [filteredInquiries, setFilteredInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedInquiry, setSelectedInquiry] = useState(null); // Modal details target
  const [statusLoading, setStatusLoading] = useState(false);

  useEffect(() => {
    fetchInquiries();
  }, []);

  const fetchInquiries = async () => {
    setLoading(true);
    try {
      const res = await apiFetch('/admin/inquiries');
      const data = await res.json();
      if (data.success) {
        setInquiries(data.inquiries || []);
        setFilteredInquiries(data.inquiries || []);
      }
    } catch (e) {
      console.error("Failed to load inquiries: ", e);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to permanently delete this inquiry? This action cannot be undone.")) {
      return;
    }
    try {
      const res = await apiFetch(`/admin/inquiries/${id}`, {
        method: 'DELETE'
      });
      const data = await res.json();
      if (data.success) {
        setInquiries(inquiries.filter(i => i.id !== id));
        setFilteredInquiries(filteredInquiries.filter(i => i.id !== id));
        setSelectedInquiry(null);
      } else {
        alert(data.message || 'Failed to delete inquiry.');
      }
    } catch (e) {
      console.error("Failed to delete inquiry: ", e);
      alert('A network error occurred.');
    }
  };

  // Search logic
  const handleSearch = (e) => {
    const val = e.target.value.toLowerCase();
    setSearch(val);
    const filtered = inquiries.filter(
      i => i.name.toLowerCase().includes(val) || 
           i.company_name.toLowerCase().includes(val) || 
           i.country.toLowerCase().includes(val) || 
           i.job_title.toLowerCase().includes(val)
    );
    setFilteredInquiries(filtered);
  };

  // Change inquiry status
  const handleStatusChange = async (id, newStatus) => {
    setStatusLoading(true);
    try {
      const res = await apiFetch(`/admin/inquiries/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      const data = await res.json();
      if (data.success) {
        // Update local arrays
        const updated = inquiries.map(i => i.id === id ? { ...i, status: newStatus } : i);
        setInquiries(updated);
        
        // Update filtered array
        const updatedFiltered = filteredInquiries.map(i => i.id === id ? { ...i, status: newStatus } : i);
        setFilteredInquiries(updatedFiltered);

        // Update active modal inquiry if open
        if (selectedInquiry && selectedInquiry.id === id) {
          setSelectedInquiry({ ...selectedInquiry, status: newStatus });
        }
      }
    } catch (e) {
      console.error("Failed to update status: ", e);
    } finally {
      setStatusLoading(false);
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
            <MessageSquare className="h-7 w-7 text-indigo-500" />
            <span>Manage Inquiries</span>
          </h1>
          <p className="text-xs text-slate-500 font-inter">
            Audit registered jobs, examine metadata details, and classify operational status tickets.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-600" />
          <input
            type="text"
            value={search}
            onChange={handleSearch}
            placeholder="Search inquiries..."
            className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-800 bg-slate-950 text-white placeholder-slate-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 focus:outline-none font-inter"
          />
        </div>
      </section>

      {/* Grid listing */}
      {loading ? (
        <div className="flex justify-center py-20">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent"></div>
        </div>
      ) : filteredInquiries.length === 0 ? (
        <div className="text-center py-16 rounded-2xl border border-slate-900 bg-slate-950/20 p-8 max-w-md mx-auto">
          <MessageSquare className="mx-auto h-12 w-12 text-slate-800 mb-3" />
          <h3 className="text-slate-400 font-bold font-outfit">No records found</h3>
          <p className="text-xs text-slate-500 mt-2 font-inter">
            No inquiries matched the active search details or no records exist in the database.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-900 bg-slate-950/20 shadow-xl backdrop-blur-sm">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-900 bg-slate-950 font-outfit text-slate-400 font-semibold">
                <th className="px-6 py-4">Client Name</th>
                <th className="px-6 py-4">Company</th>
                <th className="px-6 py-4">Country</th>
                <th className="px-6 py-4">Job Title</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900 font-inter text-slate-300">
              {filteredInquiries.map((inq) => (
                <tr key={inq.id} className="hover:bg-slate-900/30 transition-colors">
                  <td className="px-6 py-4 font-bold text-white">{inq.name}</td>
                  <td className="px-6 py-4">{inq.company_name}</td>
                  <td className="px-6 py-4">{inq.country}</td>
                  <td className="px-6 py-4">{inq.job_title}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center text-[9px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                      inq.status === 'pending' 
                        ? 'bg-amber-500/10 border-amber-500/20 text-amber-400'
                        : inq.status === 'in_progress'
                        ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'
                        : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                    }`}>
                      {inq.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 flex items-center justify-center space-x-2">
                    <button
                      onClick={() => setSelectedInquiry(inq)}
                      className="flex items-center space-x-1 text-[10px] font-bold text-indigo-400 hover:text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded transition-all cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Review</span>
                    </button>
                    <button
                      onClick={() => handleDelete(inq.id)}
                      className="flex items-center space-x-1 text-[10px] font-bold text-red-400 hover:text-red-300 bg-red-500/10 border border-red-500/20 px-2.5 py-1 rounded transition-all cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Delete</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Glassmorphic Inquiry Review Modal */}
      {selectedInquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" onClick={() => setSelectedInquiry(null)}></div>
          
          <div className="relative w-full max-w-2xl rounded-2xl border border-slate-900 bg-slate-950 p-8 shadow-2xl backdrop-blur-xl max-h-[90vh] overflow-y-auto">
            
            {/* Header */}
            <div className="flex justify-between items-start border-b border-slate-900 pb-4">
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-white font-outfit">Review Inquiry</h3>
                <span className="text-[10px] text-slate-500 font-mono">ID: {selectedInquiry.id} | Submitted: {new Date(selectedInquiry.created_at).toLocaleString()}</span>
              </div>
              <button onClick={() => setSelectedInquiry(null)} className="text-slate-500 hover:text-white p-1 cursor-pointer">
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Details Grid */}
            <div className="mt-6 space-y-6 text-xs leading-relaxed font-inter">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-b border-slate-900 pb-4 text-slate-300">
                <div className="space-y-1">
                  <p className="text-[9px] font-bold uppercase tracking-wider text-slate-500 font-outfit">Client Name</p>
                  <p className="text-white font-semibold">{selectedInquiry.name}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[9px] font-bold uppercase tracking-wider text-slate-500 font-outfit">E-mail Address</p>
                  <a href={`mailto:${selectedInquiry.email}`} className="text-indigo-400 hover:underline">{selectedInquiry.email}</a>
                </div>
                <div className="space-y-1">
                  <p className="text-[9px] font-bold uppercase tracking-wider text-slate-500 font-outfit">Phone Number</p>
                  <p>{selectedInquiry.phone}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[9px] font-bold uppercase tracking-wider text-slate-500 font-outfit">Company / Country</p>
                  <p>{selectedInquiry.company_name} ({selectedInquiry.country})</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[9px] font-bold uppercase tracking-wider text-slate-500 font-outfit">Job Title</p>
                  <p className="text-white font-semibold">{selectedInquiry.job_title}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[9px] font-bold uppercase tracking-wider text-slate-500 font-outfit">Ticket Status</p>
                  
                  {/* Status Toggle buttons */}
                  <div className="flex items-center space-x-1.5 mt-1">
                    {['pending', 'in_progress', 'resolved'].map((st) => (
                      <button
                        key={st}
                        onClick={() => handleStatusChange(selectedInquiry.id, st)}
                        disabled={statusLoading}
                        className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider transition-all cursor-pointer border ${
                          selectedInquiry.status === st
                            ? st === 'pending'
                              ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                              : st === 'in_progress'
                              ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400'
                              : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                            : 'bg-slate-900 border-slate-800 text-slate-500 hover:text-slate-300'
                        }`}
                      >
                        {st.replace('_', ' ')}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Job Details */}
              <div className="space-y-2 border-b border-slate-900 pb-4">
                <p className="text-[9px] font-bold uppercase tracking-wider text-slate-500 font-outfit">Job / Prototyping Specifications</p>
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-900 text-slate-300 whitespace-pre-wrap">
                  {selectedInquiry.job_details}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-8 flex justify-between items-center">
              <button
                onClick={() => handleDelete(selectedInquiry.id)}
                className="flex items-center space-x-1.5 rounded-xl bg-red-500/10 border border-red-500/20 hover:border-red-500/30 px-5 py-2.5 font-semibold text-red-400 hover:text-red-300 transition-all text-xs font-outfit cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
                <span>Delete Ticket</span>
              </button>
              <button
                onClick={() => setSelectedInquiry(null)}
                className="rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 px-5 py-2.5 font-semibold text-slate-300 hover:text-white transition-all text-xs font-outfit cursor-pointer"
              >
                Close Ticket View
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminInquiries;
