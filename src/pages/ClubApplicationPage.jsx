import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ClubApplicationPage = () => {
  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col selection:bg-primary-container">
      <Navbar variant="app" />
      
      <main className="max-w-7xl mx-auto px-8 py-12 w-full flex-grow">
        {/* Application Header */}
        <div className="mb-12 flex flex-col gap-2">
          <div className="flex items-center gap-4 mb-4">
            <Link className="group flex items-center gap-2 text-on-surface-variant hover:text-on-surface transition-colors" to="/discovery">
              <span className="material-symbols-outlined text-sm">arrow_back</span>
              <span className="text-xs uppercase tracking-widest font-bold">Back to Discovery</span>
            </Link>
          </div>
          <div>
            <h1 className="text-4xl font-bold tracking-tighter text-on-surface mb-2">Application: Photography Club</h1>
            <div className="flex items-center gap-2 text-on-surface-variant italic opacity-80">
              <span className="material-symbols-outlined text-base">auto_awesome</span>
              <span className="text-sm">Fall Recruitment Cycle • Applications close in 4 days</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Form Section */}
          <div className="lg:col-span-8">
            <form className="space-y-12" onSubmit={(e) => e.preventDefault()}>
              {/* Section: Essay */}
              <section className="space-y-8">
                <div className="space-y-8">
                  <label className="block">
                    <span className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-4 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                      Personal Statement
                    </span>
                    <textarea className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded-xl px-6 py-4 text-on-surface focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-outline/40 outline-none shadow-sm" placeholder="Tell us about your journey into photography..." rows="6"></textarea>
                    <span className="text-[10px] text-outline mt-3 block text-right font-medium italic">Suggested: 200-500 words</span>
                  </label>
                  
                  <label className="block">
                    <span className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-4 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/40"></span>
                      Relevant Experience
                    </span>
                    <textarea className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded-xl px-6 py-4 text-on-surface focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-outline/40 outline-none shadow-sm" placeholder="Previous clubs, freelance work, or workshops..." rows="4"></textarea>
                  </label>

                  <label className="block">
                    <span className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-4 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/40"></span>
                      Why do you want to join?
                    </span>
                    <textarea className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded-xl px-6 py-4 text-on-surface focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-outline/40 outline-none shadow-sm" placeholder="What attracts you to our community specifically?" rows="4"></textarea>
                  </label>
                </div>
              </section>

              {/* Section: Upload */}
              <section className="space-y-4">
                <span className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-4">Portfolio / Resume</span>
                <div className="relative group">
                  <input className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" type="file" />
                  <div className="border-2 border-dashed border-outline-variant/30 rounded-2xl p-12 flex flex-col items-center justify-center bg-surface-container-low group-hover:bg-surface-container-high group-hover:border-primary/30 transition-all duration-300">
                    <span className="material-symbols-outlined text-5xl text-outline mb-4 group-hover:scale-110 transition-transform">upload_file</span>
                    <p className="text-sm font-semibold text-on-surface mb-1">Click to upload or drag and drop</p>
                    <p className="text-[11px] text-on-surface-variant font-medium">PDF, PNG, or JPG (max. 10MB)</p>
                  </div>
                </div>
              </section>

              {/* Actions */}
              <div className="flex items-center justify-between pt-10 border-t border-surface-container-high">
                <button className="text-on-surface-variant hover:text-on-surface px-6 py-2 transition-all font-bold text-[11px] uppercase tracking-widest flex items-center gap-2 group" type="button">
                  <span className="material-symbols-outlined text-sm group-hover:-translate-y-0.5 transition-transform">save</span>
                  Save Draft
                </button>
                <div className="flex gap-4">
                   <Link to="/discovery" className="bg-surface-container-high text-on-surface px-8 py-3 rounded-xl font-bold text-sm hover:bg-outline-variant/20 transition-all active:scale-95">Cancel</Link>
                   <button className="bg-primary text-on-primary px-12 py-3 rounded-xl font-bold text-sm hover:opacity-90 transition-all shadow-lg active:scale-95" type="submit">
                    Submit Application
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Sidebar Info */}
          <aside className="lg:col-span-4 space-y-8">
            {/* Club Summary Card */}
            <div className="bg-surface-container-lowest rounded-3xl p-8 shadow-xl border border-outline-variant/10 sticky top-24">
              <div className="flex items-center gap-6 mb-10">
                <div className="w-20 h-20 rounded-2xl bg-surface-container flex items-center justify-center shadow-inner">
                  <span className="material-symbols-outlined text-4xl text-primary font-bold">photo_camera</span>
                </div>
                <div>
                  <h3 className="font-bold text-lg text-on-surface tracking-tight">Photography Club</h3>
                  <p className="text-[11px] text-on-surface-variant font-bold uppercase tracking-widest opacity-60">Arts & Media Department</p>
                </div>
              </div>
              
              <div className="space-y-8">
                <div>
                  <span className="block text-[10px] uppercase tracking-widest text-outline font-bold mb-4 opacity-70">Membership Details</span>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-on-surface-variant flex items-center gap-3 font-medium">
                        <span className="material-symbols-outlined text-lg opacity-40">payments</span>
                        Annual Fee
                      </span>
                      <span className="font-bold text-on-surface text-lg tracking-tighter">$25.00</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-on-surface-variant flex items-center gap-3 font-medium">
                        <span className="material-symbols-outlined text-lg opacity-40">schedule</span>
                        Meeting Time
                      </span>
                      <span className="font-bold text-on-surface text-right">Thu, 6:00 PM</span>
                    </div>
                  </div>
                </div>
                
                <div className="pt-8 border-t border-surface-container-high">
                  <span className="block text-[10px] uppercase tracking-widest text-outline font-bold mb-4 opacity-70">Core Values</span>
                  <div className="flex flex-wrap gap-2">
                    {['Creative Integrity', 'Community First', 'Visual Storytelling'].map(v => (
                      <span key={v} className="px-3 py-1 bg-surface-container text-on-surface-variant text-[11px] font-bold rounded-lg border border-outline-variant/5">{v}</span>
                    ))}
                  </div>
                </div>

                <div className="p-6 bg-surface-container-low rounded-2xl mt-8 border border-outline-variant/5">
                  <p className="text-[11px] leading-relaxed text-on-surface-variant italic font-light opacity-80">
                    "Our mission is to capture the essence of campus life through a diverse range of visual lenses, fostering a community of artists and storytellers."
                  </p>
                </div>
              </div>
            </div>

            {/* Guidance Note */}
            <div className="px-6 py-8 bg-primary/5 rounded-3xl border border-primary/10">
              <div className="flex gap-4 items-start">
                <span className="material-symbols-outlined text-primary text-2xl">lightbulb_circle</span>
                <div>
                  <h4 className="text-xs font-bold text-on-surface mb-2 uppercase tracking-widest">Application Tip</h4>
                  <p className="text-[11px] leading-relaxed text-on-surface-variant font-medium opacity-80">Mention specific projects from our Instagram feed to show you've done your research. We value passion over equipment!</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>
      
      <Footer variant="simple" />
    </div>
  );
};

export default ClubApplicationPage;
