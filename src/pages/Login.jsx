// src/pages/Login.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogIn, ShieldCheck } from 'lucide-react';

const inputClass = "w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-white text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all";
const labelClass = "text-[10px] font-bold uppercase tracking-wider text-slate-500 font-outfit";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = await login(email, password);
      if (data.success) {
        if (!data.mfa_required) {
          navigate('/');
        }
      } else {
        setError(data.message || 'Login failed. Please verify credentials.');
      }
    } catch (err) {
      setError('An error occurred during communication. Check database/XAMPP server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 flex justify-center items-center">

      {/* Glow backdrop bubble */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -z-10 h-96 w-96 rounded-full bg-indigo-500/5 blur-[120px]" />

      {/* White Form Card */}
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 sm:p-10 shadow-2xl relative overflow-hidden">

        {/* Header */}
        <div className="text-center space-y-3 mb-8">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-600">
            <LogIn className="h-6 w-6" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 font-outfit">Sign In</h2>
          <p className="text-xs text-slate-500 font-inter">
            Access your profile to coordinate inquiries and contact officers.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Email */}
          <div className="space-y-1.5">
            <label className={labelClass}>E-mail Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. john@example.com"
              className={inputClass}
              required
            />
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label className={labelClass}>Password</label>
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className={inputClass}
              required
            />
            <div className="flex items-center pt-1">
              <input
                id="show-password-login"
                type="checkbox"
                checked={showPassword}
                onChange={() => setShowPassword(!showPassword)}
                className="h-3 w-3 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500/20 cursor-pointer"
              />
              <label htmlFor="show-password-login" className="ml-2 block text-xs text-slate-500 font-inter cursor-pointer">
                Show password
              </label>
            </div>
          </div>

          {error && (
            <div className="rounded-xl bg-red-50 border border-red-200 p-3 text-center text-xs font-semibold text-red-600">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-3 text-xs font-semibold text-white shadow-lg shadow-indigo-600/15 hover:from-indigo-500 hover:to-violet-500 disabled:opacity-50 transition-all cursor-pointer font-outfit"
          >
            {loading ? (
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            ) : (
              'Sign In Account'
            )}
          </button>

          <div className="border-t border-slate-200 pt-4 flex flex-col sm:flex-row items-center justify-between text-xs gap-2 font-inter text-slate-500">
            <span>Need an account? <Link to="/register" className="text-indigo-600 hover:underline font-semibold">Register</Link></span>
            <div className="flex items-center space-x-1 text-[10px] text-slate-400">
              <ShieldCheck className="h-4 w-4 text-indigo-500" />
              <span>reCAPTCHA protected</span>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
