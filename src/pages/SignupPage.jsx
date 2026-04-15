import React from 'react';
import { Link } from 'react-router-dom';

const SignupPage = () => {
  return (
    <div className="bg-background text-on-surface antialiased min-h-screen flex flex-col selection:bg-primary-fixed">
      <main className="flex-grow flex items-center justify-center p-6 md:p-12 lg:p-24">
        <div className="w-full max-w-[1100px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Branding & Messaging */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary flex items-center justify-center rounded-lg">
                <span className="material-symbols-outlined text-on-primary">hub</span>
              </div>
              <span className="text-2xl font-extrabold tracking-tighter text-on-surface">ClubFlow</span>
            </div>
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-medium tracking-tight leading-tight text-on-surface">
                The quiet engine for your <span className="text-primary-dim">university ecosystem.</span>
              </h1>
              <p className="text-lg text-on-surface-variant leading-relaxed max-w-md">
                Join a curated space where administration meets inspiration. Manage, discover, and scale your campus impact without the noise.
              </p>
            </div>
            {/* Subtle Decorative Element */}
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="bg-surface-container-low p-6 rounded-xl space-y-2">
                <span className="material-symbols-outlined text-primary">groups</span>
                <p className="text-[13px] font-medium tracking-wide uppercase text-on-surface-variant">500+ Clubs</p>
              </div>
              <div className="bg-surface-container-low p-6 rounded-xl space-y-2">
                <span className="material-symbols-outlined text-primary">verified</span>
                <p className="text-[13px] font-medium tracking-wide uppercase text-on-surface-variant">Verified Docs</p>
              </div>
            </div>
          </div>

          {/* Right Column: Signup Form */}
          <div className="lg:col-span-7 bg-surface-container-lowest p-8 md:p-12 rounded-2xl shadow-lg border border-outline-variant/10">
            <div className="mb-10">
              <span className="text-[11px] font-semibold tracking-[0.1em] uppercase text-outline mb-2 block">Registration</span>
              <h2 className="text-2xl font-semibold text-on-surface">Create your account</h2>
            </div>
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              {/* Role Toggle */}
              <div className="space-y-3">
                <label className="text-[11px] font-semibold tracking-[0.05em] uppercase text-on-surface-variant">Account Type</label>
                <div className="flex p-1 bg-surface-container rounded-lg w-fit">
                  <button className="px-6 py-2 text-sm font-medium rounded-md bg-surface-container-lowest text-on-surface shadow-sm transition-all" type="button">Student</button>
                  <button className="px-6 py-2 text-sm font-medium text-on-surface-variant hover:text-on-surface transition-colors" type="button">Admin</button>
                </div>
              </div>

              {/* Personal Info Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[11px] font-semibold tracking-[0.05em] uppercase text-on-surface-variant" htmlFor="full_name">Full Name</label>
                  <input className="w-full bg-surface-container-lowest border-[0.5px] border-outline-variant/30 focus:border-primary focus:ring-0 rounded-lg py-3 px-4 text-sm transition-all outline-none" id="full_name" placeholder="Elias Thorne" type="text" />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-semibold tracking-[0.05em] uppercase text-on-surface-variant" htmlFor="email">University Email</label>
                  <input className="w-full bg-surface-container-lowest border-[0.5px] border-outline-variant/30 focus:border-primary focus:ring-0 rounded-lg py-3 px-4 text-sm transition-all outline-none" id="email" placeholder="e.thorne@university.edu" type="email" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-semibold tracking-[0.05em] uppercase text-on-surface-variant" htmlFor="password">Password</label>
                <div className="relative">
                  <input className="w-full bg-surface-container-lowest border-[0.5px] border-outline-variant/30 focus:border-primary focus:ring-0 rounded-lg py-3 px-4 text-sm transition-all outline-none" id="password" placeholder="••••••••" type="password" />
                  <button className="absolute right-4 top-1/2 -translate-y-1/2 text-outline-variant" type="button">
                    <span className="material-symbols-outlined text-lg">visibility_off</span>
                  </button>
                </div>
              </div>

              {/* Interests Multi-select */}
              <div className="space-y-3">
                <label className="text-[11px] font-semibold tracking-[0.05em] uppercase text-on-surface-variant">Interests</label>
                <div className="flex flex-wrap gap-2">
                  {['Tech', 'Arts', 'Music', 'Sports', 'Finance'].map((interest, idx) => (
                    <button key={idx} className={`px-4 py-2 rounded-full border-[0.5px] border-outline-variant/40 text-xs font-medium flex items-center gap-2 ${idx % 2 === 0 ? 'bg-primary text-on-primary' : 'bg-surface-container-low text-on-surface-variant'} transition-colors`} type="button">
                      {interest} {idx % 2 === 0 && <span className="material-symbols-outlined text-xs">close</span>}
                    </button>
                  ))}
                  <button className="px-4 py-2 rounded-full border-[0.5px] border-outline-variant/40 bg-surface-container-low text-on-surface-variant text-xs font-medium hover:bg-surface-container-high transition-colors" type="button">
                    <span className="material-symbols-outlined text-xs">add</span> Add More
                  </button>
                </div>
              </div>

              {/* Footer CTA Section */}
              <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-6">
                <p className="text-xs text-on-surface-variant">
                  Already have an account? <Link className="text-primary font-semibold hover:underline decoration-1 underline-offset-4" to="/role-selection">Log in</Link>
                </p>
                <Link to="/dashboard">
                  <button className="w-full md:w-auto px-10 py-4 bg-primary text-on-primary font-medium rounded-lg hover:bg-on-primary-fixed transition-all flex items-center justify-center gap-3 shadow-sm active:scale-[0.98]" type="submit">
                    Complete Setup
                    <span className="material-symbols-outlined text-lg">arrow_forward</span>
                  </button>
                </Link>
              </div>
            </form>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="flex justify-between items-center px-12 mt-auto w-full py-8 bg-surface-container-low border-t border-outline-variant/10">
        <div className="flex gap-6">
          <a className="text-xs text-slate-400 hover:text-slate-600 transition-colors" href="#">Privacy</a>
          <a className="text-xs text-slate-400 hover:text-slate-600 transition-colors" href="#">Terms</a>
          <a className="text-xs text-slate-400 hover:text-slate-600 transition-colors" href="#">Support</a>
        </div>
        <div className="text-xs text-slate-400">
          © 2024 ClubFlow Systems
        </div>
      </footer>
    </div>
  );
};

export default SignupPage;
