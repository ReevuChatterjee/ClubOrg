import React from 'react';
import { Link } from 'react-router-dom';

const RoleSelectionPage = () => {
  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col selection:bg-primary-fixed">
      <main className="flex-grow flex flex-col lg:flex-row items-stretch overflow-hidden">
        {/* Left Column */}
        <div className="hidden lg:flex lg:w-1/2 bg-surface-container-low p-16 flex-col justify-between relative overflow-hidden">
          <div className="z-10">
            <span className="text-primary font-bold tracking-tighter text-2xl uppercase">ClubFlow</span>
            <h1 className="mt-24 text-5xl font-medium text-on-surface leading-tight tracking-tighter max-w-md">
              Building the digital <span className="text-primary-dim">infrastructure</span> for university life.
            </h1>
          </div>
          <div className="z-10 flex gap-4 items-center">
            <div className="w-12 h-[1px] bg-outline-variant opacity-40"></div>
            <p className="text-xs font-label uppercase tracking-[0.2em] text-on-surface-variant">Version 4.0.2 // Autumn 2024</p>
          </div>
          <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-surface-container-highest rounded-full blur-[100px] opacity-50"></div>
        </div>

        {/* Right Column */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-24 bg-surface-container-lowest">
          <div className="w-full max-w-md space-y-12">
            <section className="space-y-8">
              <div className="space-y-2">
                <p className="text-xs font-label uppercase tracking-[0.1em] text-primary">Access Control</p>
                <h2 className="text-2xl font-medium tracking-tight text-on-surface">Welcome Back</h2>
              </div>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-1.5">
                  <label className="text-xs font-label uppercase tracking-widest text-on-surface-variant ml-1" htmlFor="email">University Email</label>
                  <input className="w-full h-12 px-4 bg-surface-container-lowest border-[0.5px] border-outline-variant/30 rounded-md focus:ring-0 focus:border-primary transition-all text-sm" id="email" placeholder="name@university.edu" type="email" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-label uppercase tracking-widest text-on-surface-variant ml-1" htmlFor="password">Password</label>
                  <input className="w-full h-12 px-4 bg-surface-container-lowest border-[0.5px] border-outline-variant/30 rounded-md focus:ring-0 focus:border-primary transition-all text-sm" id="password" placeholder="••••••••" type="password" />
                </div>
                <Link to="/dashboard">
                  <button className="w-full h-12 bg-primary text-on-primary rounded-md font-medium text-sm hover:opacity-90 active:opacity-80 transition-all tracking-tight mt-6" type="submit">
                    Sign In to Dashboard
                  </button>
                </Link>
                <div className="flex justify-center pt-2">
                  <button className="text-xs font-label uppercase tracking-widest text-on-surface-variant hover:text-on-surface transition-colors" type="button">Forgot Password?</button>
                </div>
                <div className="flex justify-center pt-2">
                  <p className="text-xs font-label uppercase tracking-widest text-outline-variant">Don't have an account? <Link className="text-on-surface-variant hover:text-on-surface transition-colors font-medium" to="/signup">Create one</Link></p>
                </div>
              </form>
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-8 bg-surface border-t border-surface-container-high px-12 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-slate-400">© 2024 ClubFlow Systems</p>
        <div className="flex gap-8">
          <a className="text-xs text-slate-400 hover:underline" href="#">Privacy</a>
          <a className="text-xs text-slate-400 hover:underline" href="#">Terms</a>
          <a className="text-xs text-slate-400 hover:underline" href="#">Support</a>
        </div>
      </footer>
    </div>
  );
};

export default RoleSelectionPage;
