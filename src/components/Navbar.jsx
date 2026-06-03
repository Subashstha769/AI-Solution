// src/components/Navbar.jsx
import { useState, useRef } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, LogOut, LayoutDashboard, User as UserIcon } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const Navbar = () => {
  const navRef = useRef();

  useGSAP(() => {
    const tl = gsap.timeline();
    tl.fromTo('.gsap-logo', 
        { y: -20, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' }
      )
      .fromTo('.gsap-link', 
        { y: -10, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.4, stagger: 0.05, ease: 'power2.out' }, 
        '-=0.2'
      )
      .fromTo('.gsap-auth', 
        { opacity: 0, scale: 0.9 }, 
        { opacity: 1, scale: 1, duration: 0.3, stagger: 0.1, ease: 'back.out(1.7)' }, 
        '-=0.2'
      );
  }, { scope: navRef });
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const links = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'Articles', path: '/articles' },
    { name: 'Events & Gallery', path: '/events-gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
  };

  const isActiveClass = ({ isActive }) =>
    `text-sm font-medium transition-colors hover:text-indigo-400 font-inter ${
      isActive ? 'text-indigo-400 font-semibold' : 'text-slate-300'
    }`;

  const isAuthorizedAdmin = user && user.role === 'admin' && user.email === 'subashstha769@gmail.com';

  return (
    <header ref={navRef} className="sticky top-0 z-40 w-full border-b border-slate-900 bg-black/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2 gsap-logo">
          <img
            src="/ai-solution/ai-solution%20logo.png"
            alt="AI Solution"
            className="h-8 w-8 rounded-full object-cover"
          />
          <span className="logo-shine text-xl font-bold tracking-tight font-outfit">
            AI Solution
          </span>
        </Link>

        {/* Desktop Navigation links */}
        <nav className="hidden lg:flex items-center space-x-6">
          {links.map((link) => (
            <NavLink key={link.name} to={link.path} className={(props) => `${isActiveClass(props)} gsap-link block`}>
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Right Session Buttons (Desktop) */}
        <div className="hidden lg:flex items-center space-x-4">
          {user ? (
            <div className="flex items-center space-x-3">
              {isAuthorizedAdmin ? (
                <Link
                  to="/admin"
                  className="flex items-center space-x-1 text-xs font-semibold rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 px-3 py-1.5 hover:bg-indigo-500/20 transition-all gsap-auth"
                >
                  <LayoutDashboard className="h-3.5 w-3.5" />
                  <span>Admin Panel</span>
                </Link>
              ) : (
                <Link
                  to="/my-inquiries"
                  className="text-xs font-semibold text-slate-400 hover:text-indigo-400 transition-colors gsap-auth"
                >
                  My Inquiries
                </Link>
              )}

              <div className="flex items-center space-x-1.5 text-slate-300">
                <UserIcon className="h-4 w-4 text-indigo-400" />
                <span className="text-sm font-medium max-w-[120px] truncate">{user.name}</span>
              </div>

              <button
                onClick={handleLogout}
                className="flex items-center space-x-1 text-xs font-medium text-slate-400 hover:text-red-400 px-2 py-1.5 rounded transition-colors cursor-pointer gsap-auth"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-3">
              <Link
                to="/login"
                className="text-sm font-medium text-slate-300 hover:text-white px-3 py-1.5 transition-colors gsap-auth"
              >
                Sign In / Sign Up
              </Link>
              <Link
                to="/admin-login"
                className="text-xs font-semibold rounded-lg bg-indigo-600 px-3.5 py-2 text-white hover:bg-indigo-500 shadow-md shadow-indigo-600/15 transition-all gsap-auth"
              >
                Admin
              </Link>
            </div>
          )}
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="flex lg:hidden rounded-lg p-1.5 text-slate-400 hover:bg-slate-900 hover:text-white focus:outline-none cursor-pointer"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-900 bg-black px-4 py-4 space-y-3 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col space-y-2">
            {links.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-lg text-base font-medium transition-colors hover:bg-slate-900 hover:text-white ${
                    isActive ? 'text-indigo-400 bg-indigo-500/5' : 'text-slate-300'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          <hr className="border-slate-900" />

          {/* Session Buttons (Mobile) */}
          <div className="px-3">
            {user ? (
              <div className="space-y-3">
                <div className="flex items-center space-x-2 text-slate-300 py-1">
                  <UserIcon className="h-5 w-5 text-indigo-400" />
                  <span className="text-base font-medium">{user.name}</span>
                  <span className="text-xs text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full capitalize">
                    {user.role}
                  </span>
                </div>

                {isAuthorizedAdmin ? (
                  <Link
                    to="/admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex w-full items-center justify-center space-x-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 py-2.5 hover:bg-indigo-500/20 transition-all font-semibold text-sm"
                  >
                    <LayoutDashboard className="h-4 w-4" />
                    <span>Admin Dashboard</span>
                  </Link>
                ) : (
                  <Link
                    to="/my-inquiries"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex w-full items-center justify-center rounded-lg border border-slate-800 text-slate-300 py-2.5 hover:bg-slate-900 text-sm font-semibold"
                  >
                    My Inquiries
                  </Link>
                )}

                <button
                  onClick={handleLogout}
                  className="flex w-full items-center justify-center space-x-2 rounded-lg border border-red-500/20 text-red-400 py-2.5 hover:bg-red-500/10 transition-colors cursor-pointer text-sm font-semibold"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout Session</span>
                </button>
              </div>
            ) : (
              <div className="flex flex-col space-y-2">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex w-full items-center justify-center rounded-lg border border-slate-800 text-slate-300 py-2.5 hover:bg-slate-900 hover:text-white transition-colors text-sm font-semibold"
                >
                  Sign In / Sign Up
                </Link>
                <Link
                  to="/admin-login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex w-full items-center justify-center rounded-lg bg-indigo-600 text-white py-2.5 hover:bg-indigo-500 transition-colors text-sm font-semibold shadow-md shadow-indigo-600/10"
                >
                  Admin Portal
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
