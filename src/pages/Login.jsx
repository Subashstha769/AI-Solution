// src/pages/Login.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogIn, ShieldCheck } from 'lucide-react';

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
          // If MFA is disabled (fallback), redirect directly
          navigate('/');
        }
        // If MFA required, the OTPModal overlay is activated in context automatically!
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
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -z-10 h-96 w-96 rounded-full bg-indigo-500/5 blur-[120px]"></div>

      {/* Frame */}
      <div className="w-full max-w-md rounded-3xl border border-slate-900 bg-slate-950/40 p-8 sm:p-10 shadow-2xl backdrop-blur-sm relative overflow-hidden">
        
        {/* Header */}
        <div className="text-center space-y-2 mb-8">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <LogIn className="h-6 w-6" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white font-outfit">Sign In</h2>
          <p className="text-xs text-slate-500 font-inter">
            Access your profile to coordinate inquiries and contact officers.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 animate-in fade-in duration-300">
          
          {/* Email */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-outfit">E-mail Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. john@example.com"
              className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-800 bg-slate-950 text-white placeholder-slate-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 focus:outline-none"
              required
            />
          </div>

          {/* Password */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-outfit">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-800 bg-slate-950 text-white placeholder-slate-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 focus:outline-none"
              required
            />
            <div className="flex items-center pt-2">
              <input
                id="show-password"
                type="checkbox"
                checked={showPassword}
                onChange={() => setShowPassword(!showPassword)}
                className="h-3 w-3 rounded border-slate-700 bg-slate-900 text-indigo-500 focus:ring-indigo-500/20 focus:ring-offset-slate-950"
              />
              <label htmlFor="show-password" className="ml-2 block text-xs text-slate-400 font-inter cursor-pointer">
                Show password
              </label>
            </div>
          </div>

          {error && (
            <div className="rounded-xl bg-red-500/10 border border-red-500/20 p-3 text-center text-xs font-semibold text-red-400">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-3 text-xs font-semibold text-white shadow-lg shadow-indigo-600/15 hover:from-indigo-500 hover:to-violet-500 disabled:opacity-50 transition-all cursor-pointer font-outfit"
          >
            {loading ? (
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
            ) : (
              'Sign In Account'
            )}
          </button>

          <div className="border-t border-slate-900 pt-4 flex flex-col sm:flex-row items-center justify-between text-xs gap-2 font-inter text-slate-500">
            <span>Need an account? <Link to="/register" className="text-indigo-400 hover:underline">Register</Link></span>
            <div className="flex items-center space-x-1 text-[10px]">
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
