import React from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ClubDiscoveryPage = () => {
  const clubs = [
    { id: 'turing', title: 'Turing Society', desc: 'A collective of developers and researchers focused on building open-source infrastructure for the student body.', category: 'Engineering', sub: 'Software', status: 'Open Now', icon: 'code' },
    { id: 'studio101', title: 'Studio 101', desc: 'Exploring the intersection of modern aesthetics and traditional craftsmanship. Weekly exhibitions and workshops.', category: 'Design', sub: 'Fine Arts', status: 'Open Now', icon: 'palette' },
    { id: 'venture', title: 'Venture Core', desc: 'Bridging the gap between academic theory and venture capital. Student-led investment analysis and networking.', category: 'Finance', sub: 'Business', status: 'Closed', icon: 'analytics' },
    { id: 'mun', title: 'Model UN', desc: 'Simulating international diplomacy. Training students in speech, negotiation, and global policy frameworks.', category: 'Politics', sub: 'Speech', status: 'Open Now', icon: 'public' },
    { id: 'philosophia', title: 'Philosophia', desc: 'Deep dive discussions into metaphysics and ethics. Weekly reading groups and coffee house debates.', category: 'Humanities', sub: 'Literature', status: 'Open Now', icon: 'history_edu' },
    { id: 'peaks', title: 'The Peaks', desc: 'Outdoor adventure club. Monthly excursions to national parks and local trail systems for hiking and climbing.', category: 'Adventure', sub: 'Social', status: 'Open Now', icon: 'fitness_center' },
  ];

  return (
    <div className="bg-surface text-on-surface min-h-screen flex selection:bg-primary-container">
      <Sidebar variant="student" />
      
      <main className="ml-64 flex-1 flex flex-col min-h-screen">
        <Navbar variant="app" />

        <div className="px-12 py-12 max-w-screen-2xl mx-auto w-full">
          <header className="mb-12">
            <div className="mb-2">
              <span className="text-[10px] uppercase tracking-[0.2em] text-on-surface-variant font-bold opacity-70">Ecosystem / Explorer</span>
            </div>
            <h1 className="text-5xl font-black tracking-tighter text-on-surface mb-4">Discovery</h1>
            <p className="text-sm text-on-surface-variant max-w-2xl leading-relaxed font-medium opacity-80 italic">Explore the diverse landscape of student organizations. Find your community, develop new skills, and shape your campus experience.</p>
          </header>

          {/* Search and Filter */}
          <section className="mb-16 space-y-8">
            <div className="relative max-w-3xl">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-primary opacity-50">search</span>
              <input className="w-full bg-white border border-outline-variant/10 rounded-2xl py-5 pl-14 pr-8 text-sm focus:ring-4 focus:ring-primary/5 focus:border-primary/40 outline-none transition-all shadow-xl shadow-on-surface/[0.02] placeholder:text-outline-variant/40" placeholder="Search by name, mission, or keywords..." type="text" />
            </div>
            <div className="flex flex-wrap items-center gap-10">
              <div className="flex items-center gap-6">
                <span className="text-[10px] uppercase tracking-widest text-on-surface-variant font-extrabold opacity-60">Categories</span>
                <div className="flex gap-2">
                  {['Technology', 'Creative Arts', 'Athletics', 'Academic'].map((cat, i) => (
                    <button key={i} className={`px-5 py-2 text-[10px] font-bold uppercase tracking-widest rounded-xl transition-all border ${i === 1 ? 'bg-primary text-on-primary border-primary shadow-lg shadow-primary/20 scale-105' : 'bg-white border-outline-variant/10 hover:bg-surface-container-low'}`}>{cat}</button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Club Grid */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-12">
            {clubs.map((club, idx) => (
              <article key={idx} className="bg-white border border-outline-variant/10 rounded-3xl p-8 hover:shadow-2xl hover:shadow-primary/[0.03] hover:-translate-y-1 transition-all duration-500 group flex flex-col">
                <div className="flex justify-between items-start mb-8">
                  <div className="w-14 h-14 bg-surface-container-low rounded-2xl flex items-center justify-center shadow-inner group-hover:bg-primary/5 transition-colors">
                    <span className="material-symbols-outlined text-primary text-2xl group-hover:scale-110 transition-transform">{club.icon}</span>
                  </div>
                  <span className={`text-[10px] uppercase tracking-[0.2em] font-black px-3 py-1.5 rounded-lg border ${club.status === 'Open Now' ? 'text-emerald-700 bg-emerald-50 border-emerald-100' : 'text-outline-variant bg-surface-container border-outline-variant/10 opacity-60 font-medium'}`}>
                    {club.status}
                  </span>
                </div>
                <h3 className="text-xl font-black mb-3 tracking-tight group-hover:text-primary transition-colors">{club.title}</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed mb-8 flex-grow font-medium opacity-80">{club.desc}</p>
                <div className="flex flex-wrap gap-2 mb-8">
                  <span className="text-[9px] px-3 py-1 rounded-lg bg-surface-container-low text-on-surface-variant font-black uppercase tracking-widest border border-outline-variant/5">{club.category}</span>
                  <span className="text-[9px] px-3 py-1 rounded-lg bg-surface-container-low text-on-surface-variant font-black uppercase tracking-widest border border-outline-variant/5">{club.sub}</span>
                </div>
                <div className="flex items-center justify-between pt-8 border-t border-outline-variant/10">
                  <Link className="text-[10px] font-black uppercase tracking-widest text-primary hover:underline underline-offset-8" to={`/club/${club.id}`}>View Details</Link>
                  <Link to={club.status === 'Open Now' ? `/apply/${club.id}` : '#'}>
                    <button className={`px-8 py-2.5 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all shadow-md group-hover:shadow-primary/10 ${club.status === 'Open Now' ? 'bg-primary text-on-primary hover:opacity-90 active:scale-95' : 'bg-surface-container-high text-on-surface-variant/40 cursor-not-allowed border border-outline-variant/10 shadow-none grayscale'}`}>
                      {club.status === 'Open Now' ? 'Apply Now' : 'Closed'}
                    </button>
                  </Link>
                </div>
              </article>
            ))}
          </section>
          
          <Footer variant="simple" />
        </div>
      </main>
    </div>
  );
};

export default ClubDiscoveryPage;
