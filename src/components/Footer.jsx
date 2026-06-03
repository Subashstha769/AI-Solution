// src/components/Footer.jsx
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-900 bg-black text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        
        {/* Footer Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Fictional corporate summary */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <img
                src="/ai-solution/ai-solution%20logo.png"
                alt="AI Solution"
                className="h-7 w-7 rounded-full object-cover"
              />
              <span className="logo-shine text-lg font-bold font-outfit">AI Solution</span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 font-inter">
              Fictional AI start-up based in Sunderland. Enhancing the digital employee experience, amplifying business intelligence, and executing premium rapid prototyping solutions.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200 font-outfit">Company</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link to="/about" className="hover:text-indigo-400 transition-colors">About Story</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-indigo-400 transition-colors">Services Breakdown</Link>
              </li>
              <li>
                <Link to="/portfolio" className="hover:text-indigo-400 transition-colors">Project Portfolio</Link>
              </li>
              <li>
                <Link to="/articles" className="hover:text-indigo-400 transition-colors">Tech Articles</Link>
              </li>
            </ul>
          </div>

          {/* Resource Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200 font-outfit">Services</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li className="flex items-center space-x-1 hover:text-indigo-400 cursor-pointer">
                <span>AI Conversational Bots</span>
                <ArrowUpRight className="h-3 w-3" />
              </li>
              <li className="flex items-center space-x-1 hover:text-indigo-400 cursor-pointer">
                <span>Rapid Prototyping</span>
                <ArrowUpRight className="h-3 w-3" />
              </li>
              <li className="flex items-center space-x-1 hover:text-indigo-400 cursor-pointer">
                <span>Employee Automation</span>
                <ArrowUpRight className="h-3 w-3" />
              </li>
              <li className="flex items-center space-x-1 hover:text-indigo-400 cursor-pointer">
                <span>Enterprise Consulting</span>
                <ArrowUpRight className="h-3 w-3" />
              </li>
            </ul>
          </div>

          {/* Sunderland HQ Address Details */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200 font-outfit">Sunderland HQ</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start space-x-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
                <span>Sunderland Software Centre, Sunderland, SR1 1PB, United Kingdom</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4 shrink-0 text-indigo-500" />
                <span>+44 191 123 4567</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 shrink-0 text-indigo-500" />
                <span>info@ai-solution.com</span>
              </li>
            </ul>
          </div>
        </div>

        <hr className="mt-12 border-slate-900" />

        {/* Footer Bottom bar */}
        <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {currentYear} AI-Solution. All Rights Reserved. (Fictional Start-up Educational Prototype).</p>
          <div className="flex space-x-4">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Charter</span>
            <span>&bull;</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
            <span>&bull;</span>
            <Link to="/admin-login" className="hover:text-indigo-400">Admin Login</Link>
          </div>
          <p className="mt-4 text-[10px] text-slate-600 font-inter leading-relaxed">
            This site is protected by reCAPTCHA and the Google{' '}
            <a href="https://policies.google.com/privacy" className="underline hover:text-slate-400" target="_blank" rel="noopener noreferrer">Privacy Policy</a>
            {' '}and{' '}
            <a href="https://policies.google.com/terms" className="underline hover:text-slate-400" target="_blank" rel="noopener noreferrer">Terms of Service</a> apply.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
