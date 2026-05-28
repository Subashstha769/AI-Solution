// src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { getRecaptchaToken, preloadRecaptcha } from '../utils/recaptcha';

const AuthContext = createContext(null);

export const API_URL = '/ai-solution/api';

// Re-export for pages that need reCAPTCHA tokens
export { getRecaptchaToken } from '../utils/recaptcha';

/** Fetch wrapper — always sends session cookies */
export const apiFetch = (endpoint, options = {}) => {
  const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  return fetch(`${API_URL}${path}`, {
    credentials: 'include',
    ...options,
  });
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mfaTemp, setMfaTemp] = useState(false);
  const [mfaEmailSent, setMfaEmailSent] = useState(true);
  const [mfaRedirect, setMfaRedirect] = useState('/');

  useEffect(() => {
    preloadRecaptcha();
    checkSession();
  }, []);

  const checkSession = async () => {
    try {
      const res = await apiFetch('/me');
      const data = await res.json();
      if (data.success && data.authenticated) {
        setUser(data.user);
      } else {
        setUser(null);
      }
    } catch (e) {
      console.error('Session check failed: ', e);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      const token = await getRecaptchaToken('login');
      const res = await apiFetch('/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, recaptcha_token: token }),
      });
      const data = await res.json();
      if (data.success && data.mfa_required) {
        setMfaRedirect('/'); // Regular users go to home after OTP
        setMfaTemp(true);
        setMfaEmailSent(data.email_sent !== false);
      } else if (data.success) {
        setUser(data.user);
      }
      return data;
    } catch (err) {
      return { success: false, message: err.message || 'Security verification failed.' };
    }
  };

  const adminLogin = async (email, password) => {
    try {
      const token = await getRecaptchaToken('admin_login');
      const res = await apiFetch('/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, recaptcha_token: token }),
      });
      const data = await res.json();
      if (data.success && data.mfa_required) {
        setMfaRedirect('/admin'); // Admin always redirects to dashboard after OTP
        setMfaTemp(true);
        setMfaEmailSent(data.email_sent !== false);
      } else if (data.success) {
        setUser(data.user);
      }
      return data;
    } catch (err) {
      return { success: false, message: err.message || 'Security verification failed.' };
    }
  };

  const verifyOtp = async (code) => {
    const res = await apiFetch('/verify-otp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code }),
    });

    const data = await res.json();
    if (data.success) {
      setUser(data.user);
    }
    return data;
  };

  const resendOtp = async () => {
    const res = await apiFetch('/resend-otp', { method: 'POST' });
    const data = await res.json();
    if (data.success) {
      setMfaEmailSent(data.email_sent !== false);
    }
    return data;
  };

  const register = async (name, email, password, phone) => {
    try {
      const token = await getRecaptchaToken('register');
      const res = await apiFetch('/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, phone, recaptcha_token: token }),
      });
      return await res.json();
    } catch (err) {
      return { success: false, message: err.message || 'Security verification failed.' };
    }
  };

  const logout = async () => {
    try {
      await apiFetch('/logout', { method: 'POST' });
    } catch (e) {
      console.error('Logout request failed: ', e);
    } finally {
      setUser(null);
      setMfaTemp(false);
      window.location.href = '/ai-solution/';
    }
  };

  const value = {
    user,
    loading,
    mfaTemp,
    setMfaTemp,
    mfaEmailSent,
    login,
    adminLogin,
    verifyOtp,
    resendOtp,
    register,
    logout,
    checkSession,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be utilized within an AuthProvider');
  }
  return context;
};
