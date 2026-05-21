// src/pages/AdminDashboard.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { apiFetch } from '../context/AuthContext';
import { LayoutDashboard, MessageSquare, Users, Calendar, Image as ImageIcon, ArrowRight, HelpCircle } from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    total_inquiries: 0,
    pending_inquiries: 0,
    in_progress_inquiries: 0,
    resolved_inquiries: 0,
    total_users: 0,
    total_events: 0,
    total_gallery: 0
  });
  const [latestInquiries, setLatestInquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // 1. Fetch Stats
      const statsRes = await apiFetch('/admin/dashboard-stats');
      const statsData = await statsRes.json();
      if (statsData.success) {
        setStats(statsData.stats);
      }

      // 2. Fetch Inquiries to show latest
      const inquiriesRes = await apiFetch('/admin/inquiries');
      const inquiriesData = await inquiriesRes.json();
      if (inquiriesData.success) {
        setLatestInquiries((inquiriesData.inquiries || []).slice(0, 3));
      }
    } catch (e) {
      console.error("Dashboard loading error: ", e);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: "Total Inquiries",
      value: stats.total_inquiries,
      icon: MessageSquare,
      color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
      link: "/admin/inquiries"
    },
    {
      title: "Pending Reviews",
      value: stats.pending_inquiries,
      icon: HelpCircle,
      color: "text-amber-400 bg-amber-500/10 border-amber-500/20",
      link: "/admin/inquiries"
    },
    {
      title: "Registered Users",
      value: stats.total_users,
      icon: Users,
      color: "text-violet-400 bg-violet-500/10 border-violet-500/20",
      link: "/admin/users"
    },
    {
      title: "Active Events",
      value: stats.total_events,
      icon: Calendar,
      color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
      link: "/admin/events"
    }
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-12">
      
      {/* Header */}
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold tracking-tight text-white font-outfit flex items-center space-x-2">
            <LayoutDashboard className="h-7 w-7 text-indigo-500" />
            <span>Admin Hub</span>
          </h1>
          <p className="text-xs text-slate-500 font-inter">
            Monitor client inquiries, schedule technology events, and edit image portfolios.
          </p>
        </div>

        {/* Dynamic Admin Navigation shortcuts */}
        <div className="flex flex-wrap gap-2">
          <Link to="/admin/inquiries" className="rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-300 font-outfit">
            Inquiries
          </Link>
          <Link to="/admin/events" className="rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-300 font-outfit">
            Events
          </Link>
          <Link to="/admin/gallery" className="rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-300 font-outfit">
            Gallery
          </Link>
          <Link to="/admin/users" className="rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-300 font-outfit">
            Users
          </Link>
        </div>
      </section>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent"></div>
        </div>
      ) : (
        <div className="space-y-12 animate-in fade-in duration-300">
          
          {/* Stat Cards */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {statCards.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.title}
                  to={card.link}
                  className="rounded-2xl border border-slate-900 bg-slate-950/40 p-6 flex items-center justify-between shadow-lg hover:border-indigo-500/20 transition-all backdrop-blur-sm"
                >
                  <div className="space-y-2">
                    <span className="text-xs text-slate-500 font-medium font-inter">{card.title}</span>
                    <h3 className="text-3xl font-extrabold text-white font-outfit">{card.value}</h3>
                  </div>
                  <div className={`h-12 w-12 rounded-xl flex items-center justify-center border ${card.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                </Link>
              );
            })}
          </section>

          {/* Grid: SVG Chart & Latest Inquiries */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left: Custom SVG Dashboard Analytics */}
            <div className="lg:col-span-7 rounded-2xl border border-slate-900 bg-slate-950/40 p-6 shadow-xl space-y-6">
              <div className="space-y-1">
                <h3 className="text-base font-bold text-white font-outfit">Inquiry Growth</h3>
                <p className="text-[10px] text-slate-500 font-inter">Visual inquiry trends parsed from historical db months (Mock Data).</p>
              </div>

              {/* Responsive SVG Chart */}
              <div className="w-full flex items-center justify-center pt-2">
                <svg className="w-full h-48" viewBox="0 0 500 200">
                  {/* Grid lines */}
                  <line x1="50" y1="20" x2="480" y2="20" stroke="#1e293b" strokeDasharray="4" />
                  <line x1="50" y1="70" x2="480" y2="70" stroke="#1e293b" strokeDasharray="4" />
                  <line x1="50" y1="120" x2="480" y2="120" stroke="#1e293b" strokeDasharray="4" />
                  <line x1="50" y1="170" x2="480" y2="170" stroke="#0f172a" strokeWidth="2" />
                  
                  {/* Left scale values */}
                  <text x="20" y="25" fill="#64748b" className="text-[10px] font-mono">15</text>
                  <text x="20" y="75" fill="#64748b" className="text-[10px] font-mono">10</text>
                  <text x="20" y="125" fill="#64748b" className="text-[10px] font-mono">5</text>
                  <text x="20" y="175" fill="#64748b" className="text-[10px] font-mono">0</text>

                  {/* Chart bars */}
                  {/* Month 1: 3 */}
                  <rect x="90" y="140" width="30" height="30" rx="3" fill="#6366f1" className="opacity-40 hover:opacity-100 transition-opacity" />
                  <text x="98" y="190" fill="#64748b" className="text-[9px] font-mono font-bold">JAN</text>
                  
                  {/* Month 2: 7 */}
                  <rect x="170" y="100" width="30" height="70" rx="3" fill="#6366f1" className="opacity-60 hover:opacity-100 transition-opacity" />
                  <text x="178" y="190" fill="#64748b" className="text-[9px] font-mono font-bold">FEB</text>

                  {/* Month 3: 12 */}
                  <rect x="250" y="50" width="30" height="120" rx="3" fill="#8b5cf6" className="opacity-80 hover:opacity-100 transition-opacity" />
                  <text x="258" y="190" fill="#64748b" className="text-[9px] font-mono font-bold">MAR</text>

                  {/* Month 4: 15 (Max) */}
                  <rect x="330" y="20" width="30" height="150" rx="3" fill="url(#violetGrad)" className="hover:opacity-90 transition-opacity" />
                  <text x="338" y="190" fill="#64748b" className="text-[9px] font-mono font-bold">APR</text>

                  {/* Month 5: stats.total_inquiries (Dynamic) */}
                  {/* Assuming height translates to (stats.total_inquiries / 15) * 150 */}
                  {(() => {
                    const value = stats.total_inquiries;
                    const maxVal = Math.max(value, 15);
                    const calculatedHeight = Math.min((value / maxVal) * 150, 150) || 10;
                    const calculatedY = 170 - calculatedHeight;
                    return (
                      <>
                        <rect x="410" y={calculatedY} width="30" height={calculatedHeight} rx="3" fill="#10b981" />
                        <text x="418" y="190" fill="#10b981" className="text-[9px] font-mono font-bold">LIVE</text>
                        <text x="420" y={calculatedY - 8} fill="#ffffff" className="text-[9px] font-bold font-mono text-center">{value}</text>
                      </>
                    );
                  })()}

                  <defs>
                    <linearGradient id="violetGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#8b5cf6" />
                      <stop offset="100%" stopColor="#6366f1" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>

            {/* Right: Latest 3 Inquiries */}
            <div className="lg:col-span-5 rounded-2xl border border-slate-900 bg-slate-950/40 p-6 shadow-xl space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-white font-outfit">Latest Inquiries</h3>
                <Link to="/admin/inquiries" className="text-[10px] font-semibold text-indigo-400 hover:text-indigo-300 flex items-center space-x-1">
                  <span>View All</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {latestInquiries.length === 0 ? (
                <div className="text-center py-6 text-xs text-slate-500 font-inter leading-relaxed">
                  No inquiries recorded inside database yet.
                </div>
              ) : (
                <div className="space-y-4">
                  {latestInquiries.map((inq) => (
                    <div 
                      key={inq.id} 
                      className="rounded-xl border border-slate-900 bg-slate-950 p-4 space-y-2 flex flex-col justify-between"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white font-outfit">{inq.name}</span>
                        <span className={`text-[8px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full border ${
                          inq.status === 'pending' 
                            ? 'bg-amber-500/10 border-amber-500/20 text-amber-400'
                            : inq.status === 'in_progress'
                            ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'
                            : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                        }`}>
                          {inq.status}
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-400 font-mono">{inq.company_name} ({inq.country})</p>
                      <p className="text-[10px] text-slate-400 line-clamp-1 italic font-inter">"{inq.job_details}"</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
