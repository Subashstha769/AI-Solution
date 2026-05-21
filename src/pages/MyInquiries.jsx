// src/pages/MyInquiries.jsx
import React, { useState, useEffect } from 'react';
import { apiFetch } from '../context/AuthContext';
import { MessageSquare, Clock, AlertCircle } from 'lucide-react';

const statusStyles = {
  pending: 'bg-amber-500/10 border-amber-500/20 text-amber-400',
  in_progress: 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400',
  resolved: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
};

const MyInquiries = () => {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchMyInquiries();
  }, []);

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
              <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-mono">
                <Clock className="h-3 w-3" />
                {new Date(inq.created_at).toLocaleString('en-GB')}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyInquiries;
