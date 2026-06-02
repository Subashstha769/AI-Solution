// src/App.jsx
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

// Core Layout components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import OTPModal from './components/OTPModal';
import ProtectedRoute from './components/ProtectedRoute';
import AdminThemeShell from './components/AdminThemeShell';
import ScrollToTop from './components/ScrollToTop';
import AIChatbot from './components/AIChatbot';

// Public pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import Testimonials from './pages/Testimonials';
import Articles from './pages/Articles';
import EventsGallery from './pages/EventsGallery';
import Contact from './pages/Contact';

// Auth pages
import Login from './pages/Login';
import Register from './pages/Register';
import MyInquiries from './pages/MyInquiries';
import AdminLogin from './pages/AdminLogin';

// Private Admin views
import AdminDashboard from './pages/AdminDashboard';
import AdminInquiries from './pages/AdminInquiries';
import AdminEvents from './pages/AdminEvents';
import AdminGallery from './pages/AdminGallery';
import AdminUsers from './pages/AdminUsers';
import { AdminThemeProvider } from './context/AdminThemeContext';

export default function App() {
  return (
    <AuthProvider>
      <AdminThemeProvider>
        <BrowserRouter basename="/ai-solution">
          <ScrollToTop />
          <div className="flex flex-col min-h-screen bg-black text-slate-100 selection:bg-indigo-500/30 selection:text-white">
          
          {/* Header Sticky Navigation bar */}
          <Navbar />

          {/* Main Content Area */}
          <main className="flex-grow">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/testimonials" element={<Testimonials />} />
              <Route path="/articles" element={<Articles />} />
              <Route path="/events-gallery" element={<EventsGallery />} />
              <Route path="/contact" element={<Contact />} />

              {/* Authentication Routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route
                path="/my-inquiries"
                element={
                  <ProtectedRoute>
                    <MyInquiries />
                  </ProtectedRoute>
                }
              />
              <Route path="/admin-login" element={<AdminLogin />} />

              {/* Secure Protected Admin Routes */}
              <Route 
                path="/admin" 
                element={
                  <ProtectedRoute adminOnly={true}>
                    <AdminThemeShell>
                      <AdminDashboard />
                    </AdminThemeShell>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/admin/inquiries" 
                element={
                  <ProtectedRoute adminOnly={true}>
                    <AdminThemeShell>
                      <AdminInquiries />
                    </AdminThemeShell>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/admin/events" 
                element={
                  <ProtectedRoute adminOnly={true}>
                    <AdminThemeShell>
                      <AdminEvents />
                    </AdminThemeShell>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/admin/gallery" 
                element={
                  <ProtectedRoute adminOnly={true}>
                    <AdminThemeShell>
                      <AdminGallery />
                    </AdminThemeShell>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/admin/users" 
                element={
                  <ProtectedRoute adminOnly={true}>
                    <AdminThemeShell>
                      <AdminUsers />
                    </AdminThemeShell>
                  </ProtectedRoute>
                } 
              />

              {/* 404 Fallback - redirect to Home */}
              <Route path="*" element={<Home />} />
            </Routes>
          </main>

          {/* Global Footer */}
          <Footer />

          {/* Dynamic MFA Verification overlay */}
          <OTPModal />

          {/* AI Virtual Assistant Chatbot */}
          <AIChatbot />
          </div>
        </BrowserRouter>
      </AdminThemeProvider>
    </AuthProvider>
  );
}
