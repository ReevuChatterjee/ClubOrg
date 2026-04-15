import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ variant = 'landing' }) => {
  return (
    <nav className="sticky top-0 w-full z-50 bg-[#f7f9fb] border-b border-[#a9b4b9]/20">
      <div className="flex justify-between items-center px-6 md:px-12 py-5 max-w-screen-2xl mx-auto">
        <div className="flex items-center gap-12">
          <Link className="text-xl font-medium tracking-tighter text-[#2a3439]" to="/">ClubHub</Link>
          {variant === 'landing' && (
            <div className="hidden md:flex gap-8">
              <Link className="text-[#2a3439] font-semibold border-b border-[#565e74] pb-1 font-inter text-sm tracking-tight leading-relaxed transition-colors duration-200" to="/discovery">Explore</Link>
              <Link className="text-[#565e74]/80 font-inter text-sm tracking-tight leading-relaxed hover:text-[#2a3439] transition-colors duration-200" to="/discovery">Clubs</Link>
              <Link className="text-[#565e74]/80 font-inter text-sm tracking-tight leading-relaxed hover:text-[#2a3439] transition-colors duration-200" to="/discovery">Events</Link>
              <Link className="text-[#565e74]/80 font-inter text-sm tracking-tight leading-relaxed hover:text-[#2a3439] transition-colors duration-200" to="/discovery">Resources</Link>
            </div>
          )}
        </div>
        <div className="flex items-center gap-6">
          {variant === 'landing' ? (
            <>
              <Link className="text-sm font-medium text-primary hover:text-on-surface transition-all" to="/role-selection">Sign In</Link>
              <Link to="/dashboard">
                <button className="bg-primary text-on-primary px-5 py-2 rounded-md text-sm font-medium scale-98 active:opacity-80 transition-all">Dashboard</button>
              </Link>
            </>
          ) : (
            <div className="flex items-center gap-4">
              <div className="relative group hidden sm:block">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
                <input className="bg-surface-container-low border-none rounded-lg pl-10 pr-4 py-1.5 w-64 focus:ring-1 focus:ring-primary text-xs outline-none" placeholder="Quick search..." type="text" />
              </div>
              <button className="p-2 text-slate-600 hover:bg-slate-100 transition-colors rounded-lg">
                <span className="material-symbols-outlined">notifications</span>
              </button>
              <div className="w-8 h-8 rounded-full overflow-hidden ml-2 border border-outline-variant/20">
                <img alt="User profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUGxg489iyoriU28R1n6YvWS0mvkWQJG78sKml8lD2HwCSHM_YOAxaiZ8-Kup85kGlF-MaGUvQ9L12dTt2GpB4KbFfejC44ESPauKVnUHDobes7oAt6blnLs7WsyVgeI9i2WSvKU8pnN0whjc6M7dFvKzuAuBuaKy8Cl0-XWLah2PUFYp6yh023mwB4bslG5fPFCFz-6CzAXs1ZqG-Aj0qCVtJse6AiUNSwwtP73RK-ETB5PO2GvOJcvt88bSasmYe2JbF5Buf9QI" />
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
