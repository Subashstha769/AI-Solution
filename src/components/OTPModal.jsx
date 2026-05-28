// src/components/OTPModal.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const OTPModal = () => {
  const { user, mfaTemp, setMfaTemp, verifyOtp, resendOtp, mfaEmailSent } = useAuth();
  const navigate = useNavigate();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(60); // Resend cooldown timer
  
  const [shouldNavigateAdmin, setShouldNavigateAdmin] = useState(false);
  const [shouldNavigateHome, setShouldNavigateHome] = useState(false);

  // Wait for user context to propagate before navigating to avoid ProtectedRoute bounce
  useEffect(() => {
    if (user && shouldNavigateAdmin) {
      setShouldNavigateAdmin(false);
      setMfaTemp(false);
      navigate('/admin', { replace: true });
    } else if (user && shouldNavigateHome) {
      setShouldNavigateHome(false);
      setMfaTemp(false);
      navigate('/', { replace: true });
    }
  }, [user, shouldNavigateAdmin, shouldNavigateHome, navigate, setMfaTemp]);

  useEffect(() => {
    let interval = null;
    if (mfaTemp && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [mfaTemp, timer]);

  if (!mfaTemp) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    if (code.length !== 6 || isNaN(code)) {
      setError('Please enter a valid 6-digit verification code.');
      return;
    }

    setLoading(true);
    try {
      const data = await verifyOtp(code);
      if (data.success) {
        // Defer navigation until user state propagates downward
        if (data.user?.role === 'admin') {
          setShouldNavigateAdmin(true);
        } else {
          setShouldNavigateHome(true);
        }
      } else {
        setError(data.message || 'Verification failed. Incorrect OTP.');
      }
    } catch (err) {
      setError('An error occurred during verification. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (timer > 0) return;
    setError('');
    setSuccess('');
    
    try {
      const data = await resendOtp();
      if (data.success) {
        setSuccess('A new verification code has been dispatched!');
        setTimer(60); // Reset timer
      } else {
        setError(data.message || 'Failed to resend code.');
      }
    } catch (err) {
      setError('Failed to resend code. Please try again.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop blur overlay */}
      <div 
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
        onClick={() => setMfaTemp(false)}
      ></div>

      {/* Glassmorphism Modal Body */}
      <div className="relative w-full max-w-md transform overflow-hidden rounded-2xl border border-indigo-500/20 bg-slate-900/90 p-8 text-left shadow-2xl backdrop-blur-xl transition-all">
        
        {/* Title */}
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-indigo-500/10 text-indigo-400">
            <svg className="h-7 w-7 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h3 className="mt-4 text-2xl font-bold tracking-tight text-white font-outfit">
            MFA Verification Required
          </h3>
          <p className="mt-2 text-sm text-slate-400">
            {mfaEmailSent
              ? 'A 6-digit code was sent to your registered email. Check your inbox and Spam/Junk folder.'
              : 'Your verification code was generated but email delivery failed.'}
          </p>
        </div>

        {!mfaEmailSent && (
          <div className="mt-4 rounded-lg bg-amber-500/10 border border-amber-500/20 p-3 text-center space-y-2">
            <span className="text-xs font-semibold text-amber-400 block">Email not delivered</span>
            <span className="text-[11px] text-slate-400 leading-relaxed block">
              Gmail SMTP needs a valid App Password in{' '}
              <code className="text-amber-300 font-mono">api/config/mail.local.php</code>.
              Until then, read your OTP from:
            </span>
            <code className="text-indigo-300 font-mono text-[11px] block bg-slate-950 px-2 py-1 rounded border border-slate-800">
              api/logs/otp.log
            </code>
            <span className="text-[10px] text-slate-500 block">
              Test SMTP: run <code className="font-mono">php api/tools/test-smtp.php</code>
            </span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="sr-only">Verification Code</label>
            <input
              type="text"
              name="otp-code"
              maxLength={6}
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
              placeholder="e.g. 123456"
              className="w-full tracking-[1.5em] text-center font-mono font-bold text-2xl px-4 py-3 rounded-xl border border-slate-700 bg-slate-950 text-white placeholder-slate-600 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
              autoFocus
              required
            />
          </div>

          {error && (
            <div className="rounded-lg bg-red-500/10 border border-red-500/20 p-3 text-center text-xs text-red-400 font-medium">
              {error}
            </div>
          )}

          {success && (
            <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-3 text-center text-xs text-emerald-400 font-medium">
              {success}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-3 font-semibold text-white shadow-lg shadow-indigo-600/20 hover:from-indigo-500 hover:to-violet-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 disabled:opacity-50 transition-all cursor-pointer"
          >
            {loading ? (
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
            ) : (
              'Verify Verification Code'
            )}
          </button>
        </form>

        {/* Resend and Cancel Controls */}
        <div className="mt-6 flex flex-col items-center space-y-3 text-xs text-slate-400">
          <button
            onClick={handleResend}
            disabled={timer > 0}
            className={`font-semibold transition-colors cursor-pointer ${
              timer > 0 ? 'text-slate-600 cursor-not-allowed' : 'text-indigo-400 hover:text-indigo-300'
            }`}
          >
            {timer > 0 ? `Resend code in ${timer}s` : "Resend Verification Code"}
          </button>
          
          <button
            onClick={() => setMfaTemp(false)}
            className="text-slate-500 hover:text-slate-400 font-medium transition-colors cursor-pointer"
          >
            Cancel and Return
          </button>
        </div>
      </div>
    </div>
  );
};

export default OTPModal;
