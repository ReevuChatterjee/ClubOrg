import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const LandingPage = () => {
  return (
    <div className="bg-surface text-on-surface selection:bg-primary-container min-h-screen flex flex-col">
      <Navbar variant="landing" />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-24 pb-32 px-6 md:px-12 max-w-screen-2xl mx-auto overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7">
              <span className="inline-block text-[10px] uppercase tracking-[0.2em] text-primary font-black mb-6 bg-primary/5 px-4 py-1.5 rounded-full border border-primary/10">Discovery Architecture / 24</span>
              <h1 className="text-6xl md:text-8xl font-black text-on-surface tracking-tighter leading-[0.9] mb-10">
                Find Your <br /> <span className="text-primary">Perfect</span> Club
              </h1>
              <p className="text-on-surface-variant text-lg leading-relaxed max-w-xl mb-12 font-medium opacity-80 italic">
                The definitive ecosystem for campus community. Join organizations that resonate with your ambition, from deep-tech collectives to artisanal creative guilds.
              </p>
              <div className="flex flex-col sm:flex-row gap-6">
                <div className="relative flex-grow max-w-md group">
                  <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-primary opacity-40 group-focus-within:opacity-100 transition-opacity">search</span>
                  <input className="w-full pl-14 pr-6 py-5 bg-white border border-outline-variant/20 rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary/40 outline-none transition-all shadow-xl shadow-on-surface/[0.02]" placeholder="Search by interest or name..." type="text" />
                </div>
                <Link to="/signup">
                   <button className="bg-primary text-on-primary px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-[11px] hover:opacity-90 transition-all shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95">Get Started</button>
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5 relative hidden lg:block group">
              <div className="aspect-[4/5] bg-surface-container rounded-[40px] overflow-hidden border border-outline-variant/10 shadow-2xl relative">
                <img alt="Student activity" className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYn3eKIRukTcqwk1gGaLvDrfoAhY1VSj_1N0QbKFLwWQenPUa3Zv8t23mUopnUVdoJiB6eI7U0X4rg6FqFvc7pu2GcMpo0JuXR5YywKGkSDwQviW8gAHYJQKrbB7PtDdwh7svvYoFkWMG6Rj50KzcDJvIJSDBBysgZpcYbHupbs5L2EnBPvNBVGxrmjZlE7ImAu40h0ypO50lD6HajvA-3bteaK6tsAJW8vFCbUjo00MlGUaNhe3wTVRAMsi46gfYXCXqx71SKG6o" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
              </div>
              <div className="absolute -bottom-10 -left-10 bg-white/90 backdrop-blur-xl p-8 shadow-2xl rounded-3xl border border-outline-variant/10 max-w-xs transform -rotate-2 hover:rotate-0 transition-transform duration-500">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-4">Live Statistics</p>
                <div className="flex -space-x-3 mb-4">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden shadow-sm">
                      <img src={`https://i.pravatar.cc/150?u=${i}`} />
                    </div>
                  ))}
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-white bg-primary text-[10px] font-black text-on-primary shadow-lg">+1.2k</div>
                </div>
                <p className="text-[11px] text-on-surface-variant font-bold leading-tight">Students active in 12 decentralized categories today.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-32 bg-surface-container-low/50">
          <div className="px-6 md:px-12 max-w-screen-2xl mx-auto">
            <div className="flex items-end justify-between mb-16 px-2">
              <div>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-4 block">Navigation / Taxonomy</span>
                <h2 className="text-4xl font-black text-on-surface tracking-tighter">Explore Categories</h2>
              </div>
              <Link className="text-[10px] font-black uppercase tracking-[0.2em] text-primary hover:underline underline-offset-8 border border-primary/10 px-6 py-3 rounded-xl hover:bg-primary hover:text-on-primary transition-all shadow-sm" to="/discovery">View Full Index</Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {[
                { icon: 'terminal', label: 'Technology', color: 'bg-blue-50 text-blue-600' },
                { icon: 'palette', label: 'Creative Arts', color: 'bg-rose-50 text-rose-600' },
                { icon: 'account_balance', label: 'Professional', color: 'bg-emerald-50 text-emerald-600' },
                { icon: 'fitness_center', label: 'Sports', color: 'bg-amber-50 text-amber-600' },
                { icon: 'volunteer_activism', label: 'Service', color: 'bg-purple-50 text-purple-600' },
                { icon: 'language', label: 'Cultural', color: 'bg-cyan-50 text-cyan-600' }
              ].map((category, idx) => (
                <div key={idx} className="group cursor-pointer bg-white p-8 rounded-3xl border border-outline-variant/10 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
                  <div className={`w-14 h-14 ${category.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-inner`}>
                    <span className="material-symbols-outlined text-3xl">{category.icon}</span>
                  </div>
                  <span className="text-[11px] font-black uppercase tracking-[0.1em] text-on-surface">{category.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Clubs Section */}
        <section className="py-32 px-6 md:px-12 max-w-screen-2xl mx-auto">
          <div className="mb-20 text-center">
            <span className="text-[10px] uppercase font-black tracking-[0.3em] text-primary mb-4 block">Curated Selection / 24</span>
            <h2 className="text-5xl font-black text-on-surface tracking-tighter">Featured Organizations</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-8 group relative overflow-hidden rounded-[40px] bg-surface-container h-[500px] md:h-[640px] shadow-2xl border border-outline-variant/10">
              <img alt="Club event" className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAogg4Jc6VSOQp3uz-u7LVQR73DupZHZ2Lo5npWCds7vHNzRMalz1pXXJLL5jiRLfgjYPulI24Siyo94RPo0oFf11xnYnpk7MG419JXN4T8adCEgQWBJro66taEkNIOAUAcUATV3zt01C3OS7NNJFIkNEsUtT1vrlA9U4UMh4id4eNl5KtrkNSt-WQd7Ih9_CH8NA-D7uAYpNpaSLkzGzsY9c_NdZBrtGVxyGn_iMNJQB3B6R4KfWWMkyzngWrrbvlPJ8MFdV2x2tk" />
              <div className="absolute inset-0 bg-gradient-to-t from-on-surface/90 via-on-surface/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-12 text-on-primary">
                <span className="bg-primary/20 backdrop-blur-xl px-4 py-2 rounded-xl text-[10px] uppercase tracking-[0.2em] font-black mb-6 inline-block border border-primary/20">Premier Residency</span>
                <h3 className="text-4xl font-black tracking-tighter mb-4">The Jazz Collective</h3>
                <p className="text-on-primary/70 text-base max-w-lg leading-relaxed font-medium">Exploring the frontiers of acoustic and electronic sound through weekly improvised ensemble sessions and heritage workshops.</p>
              </div>
            </div>
            <div className="md:col-span-4 flex flex-col gap-10">
              {[
                { icon: 'code', title: 'ACM Student Chapter', desc: 'Join the global computing community. High-stakes competitive programming, hackathons, and executive networking.', color: 'bg-primary' },
                { icon: 'chess', title: 'Strategic Minds', desc: 'Advanced game theory and grandmaster-level tournament play for ambitious university thinkers.', color: 'bg-on-surface' }
              ].map((club, idx) => (
                <div key={idx} className="group relative overflow-hidden rounded-[32px] bg-white p-10 flex flex-col justify-between border border-outline-variant/10 flex-grow hover:shadow-2xl hover:border-primary/20 transition-all duration-500">
                  <div>
                    <div className={`w-16 h-16 ${club.color} flex items-center justify-center rounded-2xl mb-8 shadow-xl group-hover:scale-110 transition-transform`}>
                      <span className="material-symbols-outlined text-3xl text-on-primary">{club.icon}</span>
                    </div>
                    <h3 className="text-2xl font-black tracking-tighter mb-4">{club.title}</h3>
                    <p className="text-on-surface-variant text-sm leading-relaxed font-medium opacity-80">{club.desc}</p>
                  </div>
                  <div className="mt-10 pt-10 border-t border-outline-variant/10">
                    <Link className="w-full text-left font-black text-[10px] uppercase tracking-[0.2em] flex items-center justify-between group text-primary pr-2" to="/discovery">
                      Explore Chapter
                      <span className="material-symbols-outlined group-hover:translate-x-3 transition-transform text-lg">arrow_forward</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-40 bg-on-surface text-surface overflow-hidden relative">
          <div className="px-6 md:px-12 max-w-screen-2xl mx-auto relative z-10">
            <div className="text-center mb-32">
              <span className="text-[10px] uppercase font-black tracking-[0.4em] text-primary mb-6 block">Onboarding Protocol</span>
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 leading-[0.8]">How it <span className="text-primary italic">Works</span></h2>
              <p className="text-surface/60 max-w-2xl mx-auto text-lg font-medium italic leading-relaxed">A seamless transition from individual student entry to high-impact community membership.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-24 relative">
              <div className="hidden md:block absolute top-20 left-[15%] right-[15%] h-[1px] bg-white/5 -z-0"></div>
              {[
                { step: '01', title: 'Discover Interests', desc: 'Browse our curated architecture of clubs. Filter by career trajectory or creative hobby.' },
                { step: '02', title: 'Connect & Interface', desc: 'Attend an orientation or trial session. Meet the members, lead, and shared vision.' },
                { step: '03', title: 'Commit & Ascend', desc: 'Secure your membership through the platform. Access high-priority exclusive events.' }
              ].map((item, idx) => (
                <div key={idx} className="text-center group">
                  <div className="w-32 h-32 bg-white/5 rounded-[40px] flex items-center justify-center mx-auto mb-10 relative border border-white/10 group-hover:bg-primary/20 group-hover:border-primary/40 transition-all duration-700 shadow-2xl">
                    <span className="text-3xl font-black tracking-tighter text-primary">{item.step}</span>
                  </div>
                  <h3 className="text-2xl font-black tracking-tighter mb-6">{item.title}</h3>
                  <p className="text-surface/50 text-sm leading-relaxed px-6 font-medium font-sans">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <span className="absolute -bottom-40 -left-40 text-[400px] font-black text-white/5 select-none pointer-events-none tracking-tighter">PROTOCOL</span>
        </section>

        {/* CTA Section */}
        <section className="py-32 px-6 md:px-12 max-w-screen-2xl mx-auto">
          <div className="bg-primary rounded-[60px] p-20 md:p-32 relative overflow-hidden shadow-[0_40px_100px_-20px_rgba(86,94,116,0.3)] group">
            <div className="relative z-10 text-center max-w-3xl mx-auto flex flex-col items-center">
              <span className="material-symbols-outlined text-6xl text-on-primary mb-10 group-hover:rotate-12 transition-transform duration-700">hub</span>
              <h2 className="text-4xl md:text-6xl font-black text-on-primary tracking-tighter mb-10 leading-tight">Ready to build your <br/>campus <span className="underline decoration-on-primary/30 underline-offset-8">legacy?</span></h2>
              <p className="text-on-primary/70 text-xl mb-14 font-medium italic">Whether you're starting a new organization or joining an established guild, ClubHub provides the elite infrastructure you need.</p>
              <div className="flex flex-col sm:flex-row justify-center gap-8 w-full sm:w-auto">
                <Link to="/admin">
                  <button className="bg-on-primary text-primary px-12 py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-[11px] hover:scale-105 transition-all shadow-2xl active:scale-95 w-full sm:w-auto">Launch Your Club</button>
                </Link>
                <Link to="/discovery">
                   <button className="bg-white/10 backdrop-blur-md border border-on-primary/20 text-on-primary px-12 py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-[11px] hover:bg-white/20 transition-all w-full sm:w-auto">Explore the Hub</button>
                </Link>
              </div>
            </div>
            
            <div className="absolute -right-20 -top-20 w-96 h-96 bg-white/5 rounded-full blur-[100px]"></div>
            <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-black/10 rounded-full blur-[80px]"></div>
          </div>
        </section>
      </main>

      <Footer variant="full" />
    </div>
  );
};

export default LandingPage;
