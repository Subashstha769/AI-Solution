// src/pages/Register.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserPlus, ShieldCheck, Check, X } from 'lucide-react';

const inputClass = "w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-white text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all";
const labelClass = "text-[10px] font-bold uppercase tracking-wider text-slate-500 font-outfit";

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirm_password: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const hasMinLen = formData.password.length >= 8;
  const hasNumber = /[0-9]/.test(formData.password);
  const hasUpper = /[A-Z]/.test(formData.password);
  const hasSpecial = /[^A-Za-z0-9]/.test(formData.password);
  const isMatch = formData.password && formData.password === formData.confirm_password;

  const strengthScore = [hasMinLen, hasNumber, hasUpper, hasSpecial].filter(Boolean).length;
  let strengthLabel = 'Weak';
  let strengthColor = 'text-red-500';
  let barColor = 'bg-red-400';
  if (strengthScore === 4) {
    strengthLabel = 'Strong'; strengthColor = 'text-emerald-600'; barColor = 'bg-emerald-500';
  } else if (strengthScore >= 2) {
    strengthLabel = 'Medium'; strengthColor = 'text-amber-600'; barColor = 'bg-amber-400';
  }

  const suggestions = [];
  if (!hasMinLen) suggestions.push('8+ characters');
  if (!hasUpper) suggestions.push('an uppercase letter');
  if (!hasNumber) suggestions.push('a number');
  if (!hasSpecial) suggestions.push('a special character');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!hasMinLen || !hasNumber || !hasUpper || !hasSpecial) {
      setError('Your password does not satisfy all complexity parameters.');
      return;
    }
    if (!isMatch) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      const data = await register(formData.name, formData.email, formData.password, formData.phone);
      if (data.success) {
        setSuccess(data.message || 'Registration successful! Proceeding to Sign In.');
        setFormData({ name: '', email: '', phone: '', password: '', confirm_password: '' });
        setTimeout(() => navigate('/login'), 2500);
      } else {
        setError(data.message || 'Registration failed. Check your parameters.');
      }
    } catch (err) {
      setError('A secure communication error occurred. Check local database/XAMPP setups.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 flex justify-center items-center">

      {/* Glow backdrop bubble */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -z-10 h-96 w-96 rounded-full bg-indigo-500/5 blur-[120px]" />

      {/* White Form Card */}
      <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-8 sm:p-10 shadow-2xl relative overflow-hidden">

        {/* Header */}
        <div className="text-center space-y-3 mb-8">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-600">
            <UserPlus className="h-6 w-6" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 font-outfit">Create Account</h2>
          <p className="text-xs text-slate-500 font-inter">
            Optionally register to store inquiries and manage corporate relations.
          </p>
        </div>

        {success ? (
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6 text-center space-y-3">
            <div className="h-10 w-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <Check className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 font-outfit">Account Created Successfully!</h3>
            <p className="text-xs text-slate-500 font-inter leading-relaxed">{success}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">

            <div className="space-y-1.5">
              <label className={labelClass}>Full Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="e.g. John Doe" className={inputClass} required />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className={labelClass}>E-mail Address</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="e.g. john@example.com" className={inputClass} required />
              </div>
              <div className="space-y-1.5">
                <label className={labelClass}>Phone Number</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="e.g. +44 7700 900077" className={inputClass} required />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className={labelClass}>Password</label>
              <input
                type={showPassword ? "text" : "password"}
                name="password" value={formData.password} onChange={handleChange}
                placeholder="••••••••" className={inputClass} required
              />
            </div>

            {/* Password strength widget — white inner */}
            {formData.password && (
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 space-y-2 text-[10px] font-inter">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Password Strength</span>
                  <span className={`text-[10px] font-bold ${strengthColor}`}>{strengthLabel}</span>
                </div>
                <div className="grid grid-cols-4 gap-1 h-1.5 w-full rounded-full overflow-hidden mb-2">
                  <div className={`h-full rounded-full transition-all duration-300 ${strengthScore >= 1 ? barColor : 'bg-slate-200'}`} />
                  <div className={`h-full rounded-full transition-all duration-300 ${strengthScore >= 2 ? barColor : 'bg-slate-200'}`} />
                  <div className={`h-full rounded-full transition-all duration-300 ${strengthScore >= 3 ? barColor : 'bg-slate-200'}`} />
                  <div className={`h-full rounded-full transition-all duration-300 ${strengthScore === 4 ? barColor : 'bg-slate-200'}`} />
                </div>
                {suggestions.length > 0 && (
                  <p className="text-slate-500 leading-relaxed mt-1 mb-2">
                    <span className="text-amber-600 font-semibold">Suggestion:</span> Add {suggestions.join(', ')}.
                  </p>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 border-t border-slate-200 mt-2">
                  {[
                    { label: 'Min 8 characters', ok: hasMinLen },
                    { label: '1 Upper case', ok: hasUpper },
                    { label: '1 Number', ok: hasNumber },
                    { label: '1 Special char', ok: hasSpecial },
                  ].map(({ label, ok }) => (
                    <div key={label} className={`flex items-center space-x-1 ${ok ? 'text-emerald-600' : 'text-slate-400'}`}>
                      {ok ? <Check className="h-3 w-3 shrink-0" /> : <X className="h-3 w-3 shrink-0" />}
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label className={labelClass}>Confirm Password</label>
              <input
                type={showPassword ? "text" : "password"}
                name="confirm_password" value={formData.confirm_password} onChange={handleChange}
                placeholder="••••••••"
                className={`w-full px-4 py-2.5 text-xs rounded-xl border bg-white text-slate-800 placeholder-slate-400 focus:ring-2 focus:outline-none transition-all ${
                  formData.confirm_password
                    ? isMatch
                      ? 'border-emerald-400 focus:border-emerald-500 focus:ring-emerald-500/20'
                      : 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
                    : 'border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/20'
                }`}
                required
              />
              <div className="flex items-center pt-1 pb-1">
                <input
                  id="show-password-register"
                  type="checkbox"
                  checked={showPassword}
                  onChange={() => setShowPassword(!showPassword)}
                  className="h-3 w-3 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500/20 cursor-pointer"
                />
                <label htmlFor="show-password-register" className="ml-2 block text-xs text-slate-500 font-inter cursor-pointer">
                  Show passwords
                </label>
              </div>
            </div>

            {error && (
              <div className="rounded-xl bg-red-50 border border-red-200 p-3 text-center text-xs font-semibold text-red-600">
                {error}
              </div>
            )}

            <button
              type="submit" disabled={loading}
              className="w-full flex items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-3 text-xs font-semibold text-white shadow-lg shadow-indigo-600/15 hover:from-indigo-500 hover:to-violet-500 disabled:opacity-50 transition-all cursor-pointer font-outfit"
            >
              {loading ? (
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              ) : (
                'Create Profile'
              )}
            </button>

            <div className="border-t border-slate-200 pt-4 flex flex-col sm:flex-row items-center justify-between text-xs gap-2 font-inter text-slate-500">
              <span>Already registered? <Link to="/login" className="text-indigo-600 hover:underline font-semibold">Sign In</Link></span>
              <div className="flex items-center space-x-1 text-[10px] text-slate-400">
                <ShieldCheck className="h-4 w-4 text-indigo-500" />
                <span>reCAPTCHA protected</span>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default Register;
