import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = ({ variant = 'student' }) => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const studentLinks = [
    { name: 'Dashboard', icon: 'grid_view', path: '/dashboard' },
    { name: 'Discover', icon: 'explore', path: '/discovery' },
    { name: 'Memberships', icon: 'group', path: '/memberships' },
    { name: 'Financials', icon: 'payments', path: '/financials' },
    { name: 'Calendar', icon: 'calendar_today', path: '/calendar' },
    { name: 'Resource Hub', icon: 'folder', path: '/resource-hub' },
  ];

  const adminLinks = [
    { name: 'Admin Dashboard', icon: 'grid_view', path: '/admin' },
    { name: 'Memberships', icon: 'group', path: '/memberships' },
    { name: 'Financials', icon: 'account_balance_wallet', path: '/financials' },
    { name: 'Calendar', icon: 'calendar_today', path: '/calendar' },
    { name: 'Create Event', icon: 'add_circle', path: '/admin/create-event' },
  ];

  const links = variant === 'admin' ? adminLinks : studentLinks;

  return (
    <aside className="h-screen w-64 fixed left-0 top-0 bg-[#f0f4f7] flex flex-col gap-2 p-6 z-40 transition-all duration-300">
      <div className="flex items-center gap-3 mb-8">
        <Link className="w-10 h-10 bg-on-surface rounded-lg flex items-center justify-center text-surface text-lg font-bold" to="/">CH</Link>
        <div>
          <h2 className="text-lg font-bold text-[#2a3439] tracking-tight leading-tight">
            {variant === 'admin' ? 'Admin Portal' : 'Alex Vance'}
          </h2>
          <p className="text-[0.875rem] text-[#565e74] opacity-70">
            {variant === 'admin' ? 'Chess Club' : 'Student Portal'}
          </p>
        </div>
      </div>
      <nav className="flex-1 flex flex-col gap-1">
        {links.map((link) => (
          <Link
            key={link.path}
            className={`${
              isActive(link.path)
                ? 'bg-[#ffffff] text-[#2a3439] shadow-sm'
                : 'text-[#565e74] opacity-70 hover:bg-[#e8eff3]'
            } rounded-md font-medium p-3 flex items-center gap-3 transition-all`}
            to={link.path}
          >
            <span className="material-symbols-outlined">{link.icon}</span>
            <span>{link.name}</span>
          </Link>
        ))}
      </nav>
      {variant === 'student' && (
        <Link to="/discovery">
          <button className="bg-primary text-on-primary py-3 px-4 rounded-lg font-medium flex items-center justify-center gap-2 mb-6 hover:opacity-90 transition-all w-full">
            <span className="material-symbols-outlined text-sm">add</span>
            New Application
          </button>
        </Link>
      )}
      <div className="mt-auto border-t border-outline-variant/10 pt-4">
        <Link className="text-[#565e74] p-3 opacity-70 flex items-center gap-3 hover:bg-[#e8eff3] transition-all rounded-md" to="/role-selection">
          <span className="material-symbols-outlined">logout</span>
          <span>Sign Out</span>
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;
