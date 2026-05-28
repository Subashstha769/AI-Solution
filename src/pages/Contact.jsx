// src/pages/Contact.jsx
import { useState } from 'react';
import { apiFetch } from '../context/AuthContext';
import { getRecaptchaToken } from '../utils/recaptcha';
import { COUNTRIES } from '../utils/countries';
import { MapPin, Phone, Mail, Send, CheckCircle, ShieldCheck } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company_name: '',
    country: '',
    job_title: '',
    job_details: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simple email checks
    if (!formData.email.includes('@')) {
      setError('Please enter a valid email address.');
      setLoading(false);
      return;
    }

    try {
      // 1. Fetch Google reCAPTCHA v3 token
      const token = await getRecaptchaToken('contact_inquiry');

      // 2. Submit payload to PHP backend
      const res = await apiFetch('/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          recaptcha_token: token
        })
      });

      const data = await res.json();

      if (data.success) {
        setSuccess(true);
        setFormData({
          name: '',
          email: '',
          phone: '',
          company_name: '',
          country: '',
          job_title: '',
          job_details: ''
        });
      } else {
        setError(data.message || 'Submission failed. Please try again.');
      }
    } catch (err) {
      setError(err.message || 'A connection error occurred. Please verify your internet or XAMPP setup.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-12">
      
      {/* 1. Header Pitch */}
      <section className="text-center space-y-6">
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl font-outfit">
          Get in{' '}
          <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
            Touch
          </span>
        </h1>
        <p className="mx-auto max-w-2xl text-slate-400 font-inter text-sm sm:text-base leading-relaxed">
          Submit your product inquiry. Our virtual prototyping team in Sunderland will review your criteria and respond promptly.
        </p>
      </section>

      {/* 2. Content split pane */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        
        {/* Left: HQ info */}
        <div className="lg:col-span-5 rounded-3xl border border-slate-900 bg-slate-950/40 p-8 sm:p-10 flex flex-col justify-between space-y-10 backdrop-blur-sm shadow-xl">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white font-outfit">AI-Solution HQ</h2>
            <p className="text-xs text-slate-400 leading-relaxed font-inter">
              Leverage artificial intelligence to simplify workflow barriers. Speak to our staff to organize a prototyping session, evaluate Conversational chatbots, or audit workspace satisfying metrics.
            </p>
          </div>

          <div className="space-y-4 text-xs text-slate-300 font-inter">
            <div className="flex items-start space-x-3">
              <MapPin className="h-5 w-5 text-indigo-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white">Office Coordinates</p>
                <p className="mt-1 text-slate-400">Sunderland Software Centre, Tavistock Place, Sunderland, SR1 1PB, Tyne & Wear, United Kingdom</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <Phone className="h-5 w-5 text-indigo-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white">Call Channels</p>
                <p className="mt-1 text-slate-400">+44 191 123 4567</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <Mail className="h-5 w-5 text-indigo-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white">Secure E-Mail</p>
                <p className="mt-1 text-slate-400">info@ai-solution.com</p>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-900 pt-6 flex items-center space-x-2 text-[10px] text-slate-500 font-inter">
            <ShieldCheck className="h-4.5 w-4.5 text-indigo-400 shrink-0" />
            <span>Google reCAPTCHA v3 Spam Protection Active</span>
          </div>
        </div>

        {/* Right: Interactive Form */}
        <div className="lg:col-span-7 rounded-3xl border border-slate-900 bg-slate-950/20 p-8 sm:p-10 backdrop-blur-sm shadow-xl relative overflow-hidden">
          {success ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12 animate-in fade-in duration-300">
              <CheckCircle className="h-16 w-16 text-emerald-400 animate-bounce" />
              <h3 className="text-2xl font-bold text-white font-outfit">Inquiry Received!</h3>
              <p className="text-sm text-slate-400 max-w-md font-inter leading-relaxed">
                Thank you for contacting AI-Solution. Your data has been recorded in our MySQL database. An authorized support officer will coordinate feedback and reach out shortly.
              </p>
              <button
                onClick={() => setSuccess(false)}
                className="mt-4 rounded-xl bg-slate-900 border border-slate-800 px-6 py-2.5 text-xs font-semibold text-slate-300 hover:text-white transition-all cursor-pointer font-outfit"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} autoComplete="off" className="space-y-6 animate-in fade-in duration-300">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-outfit">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    autoComplete="off"
                    placeholder="e.g. John Doe"
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-800 bg-slate-950 text-white placeholder-slate-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 focus:outline-none"
                    required
                  />
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-outfit">E-mail Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="off"
                    placeholder="e.g. john@company.com"
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-800 bg-slate-950 text-white placeholder-slate-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Phone */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-outfit">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    autoComplete="off"
                    placeholder="e.g. +44 7700 900077"
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-800 bg-slate-950 text-white placeholder-slate-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 focus:outline-none"
                    required
                  />
                </div>

                {/* Company Name */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-outfit">Company Name</label>
                  <input
                    type="text"
                    name="company_name"
                    value={formData.company_name}
                    onChange={handleChange}
                    autoComplete="off"
                    placeholder="e.g. Wearside Automations"
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-800 bg-slate-950 text-white placeholder-slate-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Country */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-outfit">Country</label>
                  <input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    list="contact-country-options"
                    autoComplete="off"
                    placeholder="Start typing or select a country"
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-800 bg-slate-950 text-white placeholder-slate-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 focus:outline-none"
                    required
                  />
                  <datalist id="contact-country-options">
                    {COUNTRIES.map(c => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                </div>

                {/* Job Title */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-outfit">Job Title</label>
                  <input
                    type="text"
                    name="job_title"
                    value={formData.job_title}
                    onChange={handleChange}
                    autoComplete="off"
                    placeholder="e.g. Technical Director"
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-800 bg-slate-950 text-white placeholder-slate-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 focus:outline-none"
                    required
                  />
                </div>
              </div>

              {/* Job Details */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-outfit">Job / Prototyping Details</label>
                <textarea
                  name="job_details"
                  rows={4}
                  value={formData.job_details}
                  onChange={handleChange}
                  autoComplete="off"
                  placeholder="Outline your AI virtual assistant or software prototyping requirements here..."
                  className="w-full px-4 py-3 text-xs rounded-xl border border-slate-800 bg-slate-950 text-white placeholder-slate-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 focus:outline-none resize-y"
                  required
                ></textarea>
              </div>

              {error && (
                <div className="rounded-xl bg-red-500/10 border border-red-500/20 p-3 text-center text-xs font-semibold text-red-400">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 font-semibold text-white text-xs hover:from-indigo-500 hover:to-violet-500 shadow-md shadow-indigo-600/15 disabled:opacity-50 transition-all cursor-pointer font-outfit"
              >
                {loading ? (
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Submit Secure Inquiry</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};

export default Contact;
