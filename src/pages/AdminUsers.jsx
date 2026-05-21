// src/pages/AdminUsers.jsx
import React, { useState, useEffect } from 'react';
import { apiFetch, useAuth } from '../context/AuthContext';
import { Users, ArrowLeft, Trash2, Shield, User as UserIcon, Search, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminUsers = () => {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  // Primary admin email constraint
  const PRIMARY_ADMIN_EMAIL = 'subashstha769@gmail.com';

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await apiFetch('/admin/users');
      const data = await res.json();
      if (data.success) {
        setUsers(data.users || []);
      } else {
        setError(data.message || 'Failed to retrieve registered users.');
      }
    } catch (e) {
      console.error("Failed to load users: ", e);
      setError('A secure networking error occurred. Verify database/XAMPP credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, email) => {
    // Double safety check
    if (email === PRIMARY_ADMIN_EMAIL) {
      alert("Safety Lockout Protection: The primary administrator account cannot be deleted.");
      return;
    }
    if (currentUser && intVal(id) === intVal(currentUser.id)) {
      alert("Safety Lockout Protection: You cannot delete your own active administrator account.");
      return;
    }

    if (!window.confirm(`Are you sure you want to permanently delete the user account "${email}"? This action cannot be undone.`)) {
      return;
    }

    try {
      const res = await apiFetch(`/admin/users/${id}`, {
        method: 'DELETE'
      });
      const data = await res.json();
      if (data.success) {
        setMessage('User account successfully removed.');
        setUsers(users.filter(u => u.id !== id));
        setTimeout(() => setMessage(''), 3000);
      } else {
        setError(data.message || 'Failed to remove user account.');
        setTimeout(() => setError(''), 3000);
      }
    } catch (e) {
      console.error("Failed to delete user: ", e);
      setError('A secure networking error occurred.');
      setTimeout(() => setError(''), 3000);
    }
  };

  const intVal = (val) => {
    return parseInt(val, 10);
  };

  // Filter users based on query
  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (user.phone && user.phone.includes(searchQuery))
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-8 animate-in fade-in duration-300">
      
      {/* Navigation & Header */}
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-900 pb-6">
        <div className="space-y-1">
          <Link to="/admin" className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center space-x-1.5 mb-2 cursor-pointer">
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return to Dashboard</span>
          </Link>
          <h1 className="text-3xl font-extrabold text-white font-outfit flex items-center space-x-2">
            <Users className="h-7 w-7 text-indigo-500" />
            <span>Manage Users</span>
          </h1>
          <p className="text-xs text-slate-500 font-inter">
            Audit registered customer listings, check dynamic MFA status, and securely delete client profiles.
          </p>
        </div>
      </section>

      {/* Global Alerts */}
      {error && (
        <div className="rounded-xl bg-red-500/10 border border-red-500/20 p-4 text-center text-xs font-semibold text-red-400">
          {error}
        </div>
      )}
      {message && (
        <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/20 p-4 text-center text-xs font-semibold text-emerald-400">
          {message}
        </div>
      )}

      {/* Toolbar */}
      <section className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4">
        {/* Search */}
        <div className="relative max-w-md w-full">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-500" />
          </span>
          <input
            type="text"
            placeholder="Search by name, email, or phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-slate-800 bg-slate-950/40 text-white placeholder-slate-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 focus:outline-none backdrop-blur-sm"
          />
        </div>

        {/* Total stats */}
        <div className="flex items-center space-x-2 rounded-xl bg-slate-950/40 border border-slate-900 px-4 py-2.5 text-xs font-semibold text-slate-400 backdrop-blur-sm sm:self-center self-start">
          <UserIcon className="h-4 w-4 text-indigo-400" />
          <span>Total Records: <strong className="text-white">{filteredUsers.length}</strong></span>
        </div>
      </section>

      {/* Table view */}
      {loading ? (
        <div className="flex justify-center py-20">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent"></div>
        </div>
      ) : filteredUsers.length === 0 ? (
        <div className="text-center py-16 rounded-2xl border border-slate-900 bg-slate-950/20 p-8 max-w-md mx-auto">
          <Users className="mx-auto h-12 w-12 text-slate-800 mb-3" />
          <h3 className="text-slate-400 font-bold font-outfit">No users found</h3>
          <p className="text-xs text-slate-500 mt-2 font-inter leading-relaxed">
            There are no users matching your criteria in the system database.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-900 bg-slate-950/20 shadow-xl backdrop-blur-sm">
          <table className="w-full text-left border-collapse text-xs font-inter">
            <thead>
              <tr className="border-b border-slate-900 bg-slate-950/60 font-outfit text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Email</th>
                <th className="px-6 py-4">Phone</th>
                <th className="px-6 py-4">System Role</th>
                <th className="px-6 py-4">MFA Status</th>
                <th className="px-6 py-4">Joined Date</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900/60">
              {filteredUsers.map((u) => {
                const isPrimaryAdmin = u.email === PRIMARY_ADMIN_EMAIL;
                const isSelf = currentUser && intVal(u.id) === intVal(currentUser.id);
                const showLockIcon = isPrimaryAdmin || isSelf;

                const joinedDate = new Date(u.created_at).toLocaleDateString('en-GB', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric'
                });

                return (
                  <tr 
                    key={u.id} 
                    className={`hover:bg-slate-900/25 transition-all ${showLockIcon ? 'bg-slate-950/25' : ''}`}
                  >
                    <td className="px-6 py-4 font-bold text-white font-outfit flex items-center space-x-2">
                      <span>{u.name}</span>
                      {isPrimaryAdmin && (
                        <span className="flex items-center text-[9px] font-bold text-amber-400 bg-amber-400/10 border border-amber-400/20 px-1.5 py-0.5 rounded">
                          <ShieldCheck className="h-3 w-3 mr-0.5" />
                          PRIMARY
                        </span>
                      )}
                      {isSelf && !isPrimaryAdmin && (
                        <span className="text-[9px] font-bold text-indigo-400 bg-indigo-400/10 border border-indigo-400/20 px-1.5 py-0.5 rounded">
                          YOU
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-slate-300 font-mono">{u.email}</td>
                    <td className="px-6 py-4 text-slate-400">{u.phone || 'N/A'}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-0.5 text-[10px] font-bold font-outfit uppercase tracking-wider rounded-md border ${
                        u.role === 'admin' 
                          ? 'bg-red-500/10 border-red-500/20 text-red-400' 
                          : 'bg-slate-900 border-slate-800 text-slate-400'
                      }`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-0.5 text-[10px] font-bold font-outfit uppercase tracking-wider rounded-md border ${
                        u.mfa_enabled 
                          ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                          : 'bg-amber-500/10 border-amber-500/20 text-amber-400'
                      }`}>
                        {u.mfa_enabled ? 'Enabled' : 'Disabled'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-400">{joinedDate}</td>
                    <td className="px-6 py-4 text-right">
                      {showLockIcon ? (
                        <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest flex items-center justify-end space-x-1">
                          <Shield className="h-3 w-3" />
                          <span>Protected</span>
                        </span>
                      ) : (
                        <button
                          onClick={() => handleDelete(u.id, u.email)}
                          className="p-2 text-red-400 hover:text-red-300 rounded-lg hover:bg-red-500/5 border border-transparent hover:border-red-500/10 transition-all cursor-pointer inline-flex items-center justify-center"
                          title="Delete User Account"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminUsers;
