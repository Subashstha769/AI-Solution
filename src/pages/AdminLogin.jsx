// src/pages/AdminLogin.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShieldAlert, ShieldCheck } from 'lucide-react';

const inputClass = "w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-white text-slate-800 placeholder-slate-400 focus:border-red-400 focus:ring-2 focus:ring-red-400/20 focus:outline-none transition-all";
const labelClass = "text-[10px] font-bold uppercase tracking-wider text-slate-500 font-outfit";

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
          navigate('/admin');
        }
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
    <div className="border-y border-slate-200 bg-slate-50 min-h-[80vh] flex items-center justify-center py-16 px-4">

      {/* Card */}
      <div className="w-full max-w-md rounded-3xl border border-red-200 bg-white p-8 sm:p-10 shadow-sm shadow-red-100/80">

        {/* Restricted badge */}
        <div className="flex justify-center mb-6">
          <span className="inline-flex items-center space-x-1.5 rounded-full bg-red-50 border border-red-200 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-red-500 font-outfit">
            <ShieldAlert className="h-3 w-3" />
            <span>Restricted Access</span>
          </span>
        </div>

        {/* Header */}
        <div className="text-center space-y-3 mb-8">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 border border-red-200 text-red-500">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 font-outfit">Admin Portal</h2>
          <p className="text-xs text-slate-500 font-inter">
            Access strictly restricted to the authorized administrator.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Email */}
          <div className="space-y-1.5">
            <label className={labelClass}>Administrator Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              className={inputClass}
              required
            />
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label className={labelClass}>Secure Password</label>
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
                id="show-password-admin"
                type="checkbox"
                checked={showPassword}
                onChange={() => setShowPassword(!showPassword)}
                className="h-3 w-3 rounded border-slate-300 text-red-500 focus:ring-red-400/20 cursor-pointer"
              />
              <label htmlFor="show-password-admin" className="ml-2 block text-xs text-slate-500 font-inter cursor-pointer">
                Show password
              </label>
            </div>
          </div>

          {error && (
            <div className="rounded-xl bg-red-50 border border-red-200 p-3 text-center text-xs font-semibold text-red-600 font-inter leading-relaxed">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-red-600 to-violet-700 px-4 py-3 text-xs font-semibold text-white shadow-md shadow-red-600/20 hover:from-red-500 hover:to-violet-600 disabled:opacity-50 transition-all cursor-pointer font-outfit"
          >
            {loading ? (
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            ) : (
              'Verify Secure Credentials'
            )}
          </button>

          <div className="border-t border-slate-200 pt-4 flex items-center justify-between text-xs font-inter text-slate-400">
            <span>Primary Admin Email Required</span>
            <div className="flex items-center space-x-1 text-[10px]">
              <ShieldCheck className="h-4 w-4 text-red-400" />
              <span>Double MFA OTP Enforced</span>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
