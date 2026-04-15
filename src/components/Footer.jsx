import React from 'react';
import { Link } from 'react-router-dom';

const Footer = ({ variant = 'simple' }) => {
  if (variant === 'simple') {
    return (
      <footer className="w-full py-8 bg-surface border-t border-surface-container-high px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-xs">
        <p>© 2024 ClubFlow Systems</p>
        <div className="flex gap-8">
          <Link className="hover:underline" to="#">Privacy</Link>
          <Link className="hover:underline" to="#">Terms</Link>
          <Link className="hover:underline" to="#">Support</Link>
        </div>
      </footer>
    );
  }

  return (
    <footer className="w-full py-16 bg-[#f7f9fb] border-t border-[#a9b4b9]/10 mt-auto">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start gap-4">
          <span className="text-xl font-bold tracking-tighter text-on-surface">ClubHub</span>
          <p className="font-inter text-[10px] uppercase tracking-widest text-[#565e74]">© 2024 Silent Architect Club Management. All rights reserved.</p>
        </div>
        <div className="flex gap-8">
          <Link className="font-inter text-[10px] uppercase tracking-widest text-slate-400 hover:text-[#565e74] underline underline-offset-4" to="#">Terms</Link>
          <Link className="font-inter text-[10px] uppercase tracking-widest text-slate-400 hover:text-[#565e74] underline underline-offset-4" to="#">Privacy</Link>
          <Link className="font-inter text-[10px] uppercase tracking-widest text-slate-400 hover:text-[#565e74] underline underline-offset-4" to="#">Accessibility</Link>
          <Link className="font-inter text-[10px] uppercase tracking-widest text-slate-400 hover:text-[#565e74] underline underline-offset-4" to="#">Contact</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
