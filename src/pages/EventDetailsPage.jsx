import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const EventDetailsPage = () => {
  const speakers = [
    { name: 'Dr. Elena Vance', role: 'Head of Ethic Research at Cyberdyne', bio: 'Pioneer in algorithmic bias detection with over 15 years of experience in cognitive computing and social impact studies.', img: 'https://i.pravatar.cc/150?u=elena' },
    { name: 'Marcus Thorne', role: 'Policy Director, Open AI Alliance', bio: 'Specializes in the regulatory landscape of emerging technologies and international standards for AI safety.', img: 'https://i.pravatar.cc/150?u=marcus' },
  ];

  const relatedEvents = [
    { date: 'Dec 02', title: 'Data Privacy Workshop' },
    { date: 'Dec 09', title: 'Club Winter Gala 2024' },
    { date: 'Jan 15', title: 'Quantum Computing Intro' },
  ];

  return (
    <div className="bg-background text-on-surface min-h-screen flex flex-col selection:bg-primary-container">
      <Navbar variant="app" />
      
      <main className="flex-grow max-w-7xl mx-auto w-full px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column: Content */}
        <div className="lg:col-span-8 space-y-12">
          {/* Hero Header Section */}
          <section className="space-y-6">
            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-[0.1em] text-on-surface-variant font-bold">Seminar Series / 2024</span>
              <h1 className="text-5xl font-bold tracking-tighter text-on-surface leading-tight">AI Ethics Seminar: The Invisible Hand in the Machine</h1>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
              <div className="flex flex-col gap-1 p-5 bg-surface-container-low rounded-xl border border-outline-variant/10 shadow-sm">
                <span className="material-symbols-outlined text-primary mb-2">calendar_today</span>
                <span className="text-[10px] uppercase tracking-widest text-on-surface-variant">Date</span>
                <span className="text-sm font-semibold">November 14, 2024</span>
              </div>
              <div className="flex flex-col gap-1 p-5 bg-surface-container-low rounded-xl border border-outline-variant/10 shadow-sm">
                <span className="material-symbols-outlined text-primary mb-2">schedule</span>
                <span className="text-[10px] uppercase tracking-widest text-on-surface-variant">Time</span>
                <span className="text-sm font-semibold">18:00 — 20:30 GMT</span>
              </div>
              <div className="flex flex-col gap-1 p-5 bg-surface-container-low rounded-xl border border-outline-variant/10 shadow-sm">
                <span className="material-symbols-outlined text-primary mb-2">location_on</span>
                <span className="text-[10px] uppercase tracking-widest text-on-surface-variant">Location</span>
                <span className="text-sm font-semibold text-wrap">Main Hall & Virtual Stream</span>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4">
              <button className="bg-primary text-on-primary px-10 py-3.5 rounded-lg font-bold text-sm transition-all hover:opacity-90 active:scale-95 shadow-md">
                RSVP for this event
              </button>
              <button className="text-primary hover:bg-surface-container-high px-8 py-3.5 rounded-lg font-bold text-sm transition-colors border border-primary/20">
                Add to Calendar
              </button>
            </div>
          </section>

          {/* Description */}
          <section className="space-y-6">
            <h3 className="text-xl font-bold tracking-tight border-l-4 border-primary pl-6 py-1">About the Event</h3>
            <div className="text-on-surface-variant leading-relaxed space-y-4 text-base italic font-light">
              <p>"As artificial intelligence becomes increasingly integrated into our socio-economic fabric, the ethical implications of automated decision-making reach beyond code. This seminar explores the intersection of algorithmic transparency, bias mitigation, and human accountability."</p>
              <p>"We will delve into the philosophical foundations of machine learning ethics and discuss practical frameworks for club members to implement responsible AI practices in their own professional domains. The evening includes a keynote address followed by a moderated panel discussion and networking."</p>
            </div>
          </section>

          {/* Speaker Profile Bento */}
          <section className="space-y-8">
            <h3 className="text-xl font-bold tracking-tight uppercase text-on-surface-variant text-[11px] border-b border-surface-container-high pb-4">Featured Speakers</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {speakers.map((s, idx) => (
                <div key={idx} className="bg-surface-container-lowest border border-outline-variant/10 p-8 rounded-2xl flex flex-col gap-6 shadow-sm hover:shadow-md transition-shadow">
                  <img alt={s.name} className="w-24 h-24 rounded-full object-cover grayscale hover:grayscale-0 transition-all duration-500 border border-outline-variant/20 shadow-inner" src={s.img} />
                  <div>
                    <h4 className="text-lg font-bold tracking-tight">{s.name}</h4>
                    <p className="text-[11px] font-bold text-primary uppercase tracking-widest mt-1">{s.role}</p>
                  </div>
                  <p className="text-sm text-on-surface-variant leading-relaxed opacity-80">{s.bio}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Sidebar */}
        <aside className="lg:col-span-4 space-y-12">
          <div className="bg-surface-container-low p-8 rounded-3xl space-y-8 border border-outline-variant/5 shadow-inner">
            <h3 className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">Event Logistics</h3>
            <div className="space-y-8">
              <div className="flex gap-4">
                <span className="material-symbols-outlined text-primary/60">map</span>
                <div className="text-sm">
                  <p className="font-bold">The Nexus Plaza</p>
                  <p className="text-on-surface-variant opacity-80 italic">42 Innovation Way, Floor 4<br/>London, EC1A 1BB</p>
                  <a className="text-primary font-bold underline underline-offset-4 mt-4 inline-block text-[11px] uppercase tracking-widest" href="#">View on Map</a>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="material-symbols-outlined text-primary/60">group</span>
                <div className="text-sm">
                  <p className="font-bold">Capacity</p>
                  <p className="text-on-surface-variant opacity-80">120 Attendees (45 spots left)</p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="material-symbols-outlined text-primary/60">confirmation_number</span>
                <div className="text-sm">
                  <p className="font-bold">Entry</p>
                  <p className="text-on-surface-variant opacity-80">Member access only. Guest passes available upon request.</p>
                </div>
              </div>
            </div>
            <div className="pt-8 border-t border-outline-variant/10">
              <img alt="Map location" className="w-full h-40 object-cover rounded-2xl opacity-80 grayscale hover:grayscale-0 transition-all shadow-md" src="https://lh3.googleusercontent.com/aida-public/AB6AXuASg5pZ0icwo4WHQWOOeuBsFOEuoxr1H166Cy_cAIEdu6krj0r5MJHaYlCNi6-S0Wvs5k5-D56zQrg1YF7WfPNuNd2ptjMBouaYfQAeitBUIoumKI8inABuBz5GjSr2KkE4vrk9H5n__aKkFzg1hYWJCtAbneTXbr-CEBbwR25-DmTSCY8O4Ef7h3TWGLeyAhKD5XCC3KwE_SWcfyeqFg73G_MnlLiVXnCi_L-kTgLYW7xNOR8iNygva-C0S2G-UTJQiLCbdoEbbGg"/>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">Related Events</h3>
            <div className="space-y-4">
              {relatedEvents.map((e, idx) => (
                <a key={idx} className="group block p-6 bg-surface-container-lowest border border-outline-variant/10 rounded-2xl hover:bg-surface-container-high hover:scale-[1.02] transition-all shadow-sm" href="#">
                  <span className="text-[10px] font-bold text-primary tracking-widest uppercase">{e.date}</span>
                  <h4 className="font-bold text-sm mt-1 transition-colors">{e.title}</h4>
                </a>
              ))}
            </div>
          </div>

          <div className="p-8 border border-dashed border-outline-variant rounded-3xl text-center space-y-6 bg-surface/50 backdrop-blur-sm">
            <p className="text-sm text-on-surface-variant font-medium">Can't make it in person?</p>
            <button className="w-full py-3.5 border-2 border-primary text-primary rounded-xl text-sm font-bold uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-all active:scale-95">
              Register for Live Stream
            </button>
          </div>
        </aside>
      </main>

      <Footer variant="simple" />
    </div>
  );
};

export default EventDetailsPage;
