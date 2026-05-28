// src/pages/AdminLogin.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShieldAlert, ShieldCheck } from 'lucide-react';

const AdminLogin = () => {
  const { adminLogin } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // STRICT CLIENT-SIDE ADMIN EMAIL SAFEGUARD
    const authorizedEmail = 'subashstha769@gmail.com';
    if (email.trim() !== authorizedEmail) {
      setError('Access Denied: The administrator panel is strictly restricted to subashstha769@gmail.com.');
      return;
    }

    setLoading(true);
    try {
      const data = await adminLogin(email, password);
      
      if (data.success) {
        if (!data.mfa_required) {
          // If MFA is disabled (fallback), redirect directly to Admin Area
          navigate('/admin');
        }
        // If MFA required, the OTPModal overlay is activated in context automatically!
      } else {
        setError(data.message || 'Administrative verification failed.');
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
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -z-10 h-96 w-96 rounded-full bg-violet-500/5 blur-[120px]"></div>

      {/* Frame */}
      <div className="w-full max-w-md rounded-3xl border border-red-500/20 bg-slate-950/40 p-8 sm:p-10 shadow-2xl backdrop-blur-sm relative overflow-hidden">
        
        {/* Header */}
        <div className="text-center space-y-2 mb-8">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10 text-red-400 border border-red-500/20">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white font-outfit">Admin Portal</h2>
          <p className="text-xs text-slate-500 font-inter">
            Access strictly restricted to the authorized administrator.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 animate-in fade-in duration-300">
          
          {/* Email */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-outfit">Administrator Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-800 bg-slate-950 text-white placeholder-slate-700 focus:border-red-500 focus:ring-1 focus:ring-red-500/20 focus:outline-none"
              required
            />
          </div>

          {/* Password */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-outfit">Secure Password</label>
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-800 bg-slate-950 text-white placeholder-slate-600 focus:border-red-500 focus:ring-1 focus:ring-red-500/20 focus:outline-none"
              required
            />
            <div className="flex items-center pt-2">
              <input
                id="show-password"
                type="checkbox"
                checked={showPassword}
                onChange={() => setShowPassword(!showPassword)}
                className="h-3 w-3 rounded border-slate-700 bg-slate-900 text-red-500 focus:ring-red-500/20 focus:ring-offset-slate-950"
              />
              <label htmlFor="show-password" className="ml-2 block text-xs text-slate-400 font-inter cursor-pointer">
                Show password
              </label>
            </div>
          </div>

          {error && (
            <div className="rounded-xl bg-red-500/10 border border-red-500/20 p-3 text-center text-xs font-semibold text-red-400 font-inter leading-relaxed">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-red-600 to-violet-700 px-4 py-3 text-xs font-semibold text-white shadow-lg shadow-red-600/15 hover:from-red-500 hover:to-violet-600 disabled:opacity-50 transition-all cursor-pointer font-outfit"
          >
            {loading ? (
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
            ) : (
              'Verify Secure Credentials'
            )}
          </button>

          <div className="border-t border-slate-900 pt-4 flex items-center justify-between text-xs font-inter text-slate-600">
            <span>Primary Admin Email Required</span>
            <div className="flex items-center space-x-1 text-[10px]">
              <ShieldCheck className="h-4 w-4 text-red-500/60" />
              <span>Double MFA OTP Enforced</span>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
