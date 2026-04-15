import React from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';

const CreateEventPage = () => {
  return (
    <div className="bg-background text-on-surface min-h-screen flex selection:bg-primary-container">
      <Sidebar variant="admin" />
      <div className="ml-64 flex flex-col min-h-screen flex-1">
        <Navbar variant="app" />
        
        <main className="flex-1 mt-12 px-12 py-12 max-w-[960px] w-full">
          <div className="mb-12">
            <h1 className="text-4xl font-bold tracking-tighter text-on-surface mb-2">Create Event</h1>
            <p className="text-on-surface-variant font-body leading-relaxed max-w-lg opacity-80">Define the parameters for your next club gathering. All changes are saved as a draft until published.</p>
          </div>

          <form className="space-y-20" onSubmit={(e) => e.preventDefault()}>
            {/* Section 1: Basic Info */}
            <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-4">
                <h3 className="text-xs font-bold uppercase tracking-widest text-primary mb-1">Basic Info</h3>
                <p className="text-[13px] text-on-surface-variant leading-relaxed opacity-70">The identity and primary classification of your event.</p>
              </div>
              <div className="md:col-span-8 space-y-8">
                <div className="space-y-3">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-1">Event Name</label>
                  <input className="w-full bg-surface-container-lowest border border-outline-variant/10 ring-1 ring-primary/5 focus:ring-primary/40 rounded-xl px-4 py-3 text-sm placeholder:text-outline-variant/40 transition-all outline-none shadow-sm" placeholder="e.g. Annual Charity Gala 2024" type="text" />
                </div>
                <div className="space-y-3">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-1">Category</label>
                  <div className="relative">
                    <select className="w-full bg-surface-container-lowest border border-outline-variant/10 ring-1 ring-primary/5 focus:ring-primary/40 rounded-xl px-4 py-3 text-sm appearance-none outline-none shadow-sm cursor-pointer">
                      <option>Select a category</option>
                      <option>Social Gathering</option>
                      <option>Workshop</option>
                      <option>Finance Review</option>
                      <option>Fundraiser</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-outline-variant">expand_more</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 2: Schedule */}
            <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-4">
                <h3 className="text-xs font-bold uppercase tracking-widest text-primary mb-1">Schedule</h3>
                <p className="text-[13px] text-on-surface-variant leading-relaxed opacity-70">Set the timeline. Ensure time zones are adjusted for remote members.</p>
              </div>
              <div className="md:col-span-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3 md:col-span-2">
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-1">Event Date</label>
                    <div className="relative">
                      <input className="w-full bg-surface-container-lowest border border-outline-variant/10 ring-1 ring-primary/5 focus:ring-primary/40 rounded-xl px-4 py-3 text-sm outline-none shadow-sm" type="date" />
                      <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-outline-variant">calendar_month</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-1">Start Time</label>
                    <input className="w-full bg-surface-container-lowest border border-outline-variant/10 ring-1 ring-primary/5 focus:ring-primary/40 rounded-xl px-4 py-3 text-sm outline-none shadow-sm" type="time" />
                  </div>
                  <div className="space-y-3">
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-1">End Time</label>
                    <input className="w-full bg-surface-container-lowest border border-outline-variant/10 ring-1 ring-primary/5 focus:ring-primary/40 rounded-xl px-4 py-3 text-sm outline-none shadow-sm" type="time" />
                  </div>
                </div>
              </div>
            </section>

            {/* Section 3: Logistics */}
            <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-4">
                <h3 className="text-xs font-bold uppercase tracking-widest text-primary mb-1">Logistics</h3>
                <p className="text-[13px] text-on-surface-variant leading-relaxed opacity-70">Where will this take place? Physical venues or virtual link.</p>
              </div>
              <div className="md:col-span-8 space-y-6">
                <div className="flex items-center gap-4 p-1 bg-surface-container w-fit rounded-xl border border-outline-variant/10 shadow-inner">
                  <button className="px-6 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest bg-surface-container-lowest text-on-surface shadow-sm" type="button">Physical</button>
                  <button className="px-6 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest text-on-surface-variant hover:text-on-surface transition-colors" type="button">Virtual</button>
                </div>
                <div className="space-y-3">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-1">Address / Meeting Link</label>
                  <div className="relative">
                    <input className="w-full bg-surface-container-lowest border border-outline-variant/10 ring-1 ring-primary/5 focus:ring-primary/40 rounded-xl pl-12 pr-4 py-3 text-sm outline-none shadow-sm" placeholder="Enter street address or Zoom/Meet URL" type="text" />
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-primary/60">location_on</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 4: Details */}
            <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-4">
                <h3 className="text-xs font-bold uppercase tracking-widest text-primary mb-1">Details</h3>
                <p className="text-[13px] text-on-surface-variant leading-relaxed opacity-70">A compelling description to encourage attendance.</p>
              </div>
              <div className="md:col-span-8">
                <div className="bg-surface-container-lowest border border-outline-variant/10 ring-1 ring-primary/5 rounded-xl overflow-hidden shadow-sm">
                  <div className="flex items-center gap-2 px-4 py-2 border-b border-surface-container-high bg-surface-container-low">
                    {['format_bold', 'format_italic', 'format_list_bulleted', 'link'].map(icon => (
                      <button key={icon} className="p-1.5 hover:bg-surface-container rounded text-on-surface-variant transition-colors" type="button">
                        <span className="material-symbols-outlined text-lg">{icon}</span>
                      </button>
                    ))}
                  </div>
                  <textarea className="w-full bg-transparent border-none focus:ring-0 px-6 py-4 text-sm resize-none outline-none" placeholder="Describe the event purpose, speakers, and agenda..." rows="8"></textarea>
                </div>
              </div>
            </section>

            {/* Section 5: Media */}
            <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-24">
              <div className="md:col-span-4">
                <h3 className="text-xs font-bold uppercase tracking-widest text-primary mb-1">Media</h3>
                <p className="text-[13px] text-on-surface-variant leading-relaxed opacity-70">Visuals are key for engagement. Optimal ratio 16:9.</p>
              </div>
              <div className="md:col-span-8">
                <div className="relative group">
                  <div className="w-full aspect-video rounded-3xl border-2 border-dashed border-outline-variant/30 bg-surface-container-low flex flex-col items-center justify-center gap-4 cursor-pointer hover:bg-surface-container hover:border-primary/40 transition-all duration-300">
                    <div className="w-14 h-14 rounded-2xl bg-surface-container-lowest flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                      <span className="material-symbols-outlined text-primary text-3xl">cloud_upload</span>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-bold text-on-surface">Click to upload cover image</p>
                      <p className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant mt-2 opacity-60">PNG, JPG up to 10MB</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </form>

          {/* Sticky Footer Actions */}
          <div className="fixed bottom-0 left-64 right-0 py-8 px-12 bg-white/80 backdrop-blur-md border-t border-surface-container-high z-30">
            <div className="max-w-[960px] mx-auto flex justify-end items-center gap-8">
              <button className="text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant hover:text-on-surface transition-colors px-6 py-3" type="button">
                Discard Draft
              </button>
              <button className="bg-primary text-on-primary px-10 py-3.5 rounded-xl text-[10px] font-bold uppercase tracking-[0.2em] hover:opacity-90 transition-all flex items-center gap-3 shadow-xl active:scale-95" type="submit">
                Publish Event
                <span className="material-symbols-outlined text-sm font-bold">send</span>
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default CreateEventPage;
