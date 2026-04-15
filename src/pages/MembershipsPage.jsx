import React from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';

const MembershipsPage = () => {
  const memberships = [
    { 
      title: 'Digital Photography Guild', 
      status: 'Expiring Soon', 
      desc: 'Membership expires in 4 days', 
      renewal: 'Renewal: Feb 16, 2024',
      icon: 'emergency',
      variant: 'error'
    },
    { 
      title: 'Modern Arts Collective', 
      status: 'Active', 
      desc: 'Studio & Exhibition Access', 
      renewal: 'Renewal: Nov 20, 2024',
      icon: 'palette',
      variant: 'success'
    },
    { 
      title: 'Python Developers Network', 
      status: 'Active', 
      desc: 'Coding workshops & Networking', 
      renewal: 'Renewal: Dec 05, 2024',
      icon: 'terminal',
      variant: 'success'
    },
    { 
      title: 'Grandmaster Chess Club', 
      status: 'Active', 
      desc: 'Tournament Play & Theory', 
      renewal: 'Renewal: Jan 15, 2025',
      icon: 'chess',
      variant: 'success'
    },
  ];

  return (
    <div className="bg-surface text-on-surface min-h-screen selection:bg-primary-fixed">
      <Sidebar variant="student" />
      <div className="ml-64 flex flex-col min-h-screen">
        <Navbar variant="app" />
        <main className="flex-1 pt-12 pb-12 px-12">
          <header className="mb-12">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-primary uppercase mb-2">Active Associations</p>
            <h2 className="text-4xl font-light tracking-tighter text-on-surface leading-none">Club Memberships</h2>
          </header>

          <div className="grid grid-cols-12 gap-8">
            {/* Featured Membership Card */}
            <div className="col-span-8 bg-surface-container-lowest p-8 rounded-xl relative overflow-hidden group transition-all duration-300 shadow-sm border border-outline-variant/10">
              <div className="absolute top-0 right-0 w-1/3 h-full bg-surface-container opacity-20 transform translate-x-12 -skew-x-12"></div>
              <div className="flex justify-between items-start relative z-10">
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 bg-surface-container rounded-lg flex items-center justify-center">
                    <span className="material-symbols-outlined text-4xl text-primary/40">rocket_launch</span>
                  </div>
                  <div>
                    <span className="inline-block px-2 py-0.5 bg-primary/10 text-primary text-[10px] font-bold tracking-widest uppercase rounded mb-3">Active</span>
                    <h3 className="text-2xl font-medium text-on-surface">Aerospace Engineering Society</h3>
                    <p className="text-sm text-on-surface-variant mt-1 leading-relaxed max-w-md">Dedicated to the study and promotion of aerospace technology and interstellar exploration.</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-widest text-primary/50 mb-1">Renewal Date</p>
                  <p className="text-lg font-medium">Sept 12, 2024</p>
                </div>
              </div>
              <div className="mt-12 flex items-end justify-between relative z-10">
                <div className="flex -space-x-2">
                  <img alt="Member" className="w-8 h-8 rounded-full border-2 border-surface-container-lowest object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjfPYz1GdNO4bgBEFhOjZK5xXxyadNG2vcLGarNjV9J3GToUF9cp_9dGaz1YDv0clddmeF83G-Vd6zN3IfToE9cuVmQBGY_OfrwO44uXEoWLgRj5KVjeoif94xrhjT-a72FVduW3tE095-rGo0VAql3cTnjSBRJVjQJ3QnGQ74Ra5sTmI9eVJvC0fsXG93nU_wQT7spBvv5TK6bm9BQke4nniRsV3Jyv4CVa-6wm6IKVdo6XWMNK9mBhnekfR-ItvTMVrWRhsXvY8"/>
                  <img alt="Member" className="w-8 h-8 rounded-full border-2 border-surface-container-lowest object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC6QF2W4Kq2WIl7wEvQW1ZV2FxIPZXeu4NbJYBhQ96ZchOvzuPmRiKzy4vI0GYyO-SzskLBOYq_T5HuHXceHwzYDjEj0haC_1lUQHW0e_jJODGSi9qRuUBMoBfABguAn3hbbuogLqBtCtbtsTGWjPK6lbt4S0YCHPx9OqccXV0S8qnylZw-49XJ2o29eTbr22RXZLXo7ALGLK0gxKlzGeFz9h6mdIRTXXRvpSoZvlxmT6QOvOTIsA1a8T3KGofa-2fHS_uI7FLzMJE"/>
                  <div className="w-8 h-8 rounded-full border-2 border-surface-container-lowest bg-surface-container flex items-center justify-center text-[10px] font-bold text-primary/60">+124</div>
                </div>
                <button className="flex items-center gap-2 px-6 py-2.5 bg-primary text-on-primary text-xs font-medium rounded hover:opacity-90 transition-opacity shadow-sm">
                  View Details
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </div>
            </div>

            {/* Stats Card */}
            <div className="col-span-4 bg-surface-container-low p-8 rounded-xl flex flex-col justify-between border border-outline-variant/5">
              <div>
                <span className="material-symbols-outlined text-primary/40 mb-4">analytics</span>
                <h4 className="text-sm font-medium text-on-surface">Engagement Score</h4>
                <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">Based on attendance and forum contributions.</p>
              </div>
              <div className="mt-8">
                <div className="flex justify-between items-end mb-2">
                  <span className="text-4xl font-light tracking-tighter text-on-surface">92<span className="text-sm text-primary/50">%</span></span>
                  <span className="text-[10px] text-primary font-bold uppercase tracking-widest">+4.2%</span>
                </div>
                <div className="w-full bg-surface-container-highest h-1 rounded-full overflow-hidden">
                  <div className="bg-primary h-full w-[92%]"></div>
                </div>
              </div>
            </div>

            {/* Memberships List Items */}
            {memberships.map((m, i) => (
              <div key={i} className="col-span-6 bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10 flex items-center justify-between shadow-sm hover:bg-surface-container-low transition-colors duration-200">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 ${m.variant === 'error' ? 'bg-error-container/10' : 'bg-surface-container'} rounded-full flex items-center justify-center`}>
                    <span className={`material-symbols-outlined ${m.variant === 'error' ? 'text-error' : 'text-primary'}`}>{m.icon}</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-on-surface">{m.title}</h4>
                    <p className="text-xs text-on-surface-variant">{m.desc}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <span className={`px-2 py-0.5 ${m.variant === 'error' ? 'bg-error-container/20 text-error' : 'bg-surface-container-high text-primary/70'} text-[10px] font-bold tracking-widest uppercase rounded`}>
                      {m.status}
                    </span>
                  </div>
                  <button className="text-primary text-xs font-medium hover:underline underline-offset-4 decoration-primary/30">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Recent Activity */}
          <section className="mt-16">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-light tracking-tight">Recent Activity</h3>
              <span className="h-[1px] flex-1 mx-8 bg-surface-container-high"></span>
              <button className="text-[10px] font-bold uppercase tracking-widest text-primary/50 hover:text-primary transition-colors">See Archive</button>
            </div>
            <div className="space-y-4">
              {[
                { time: '2 Hours Ago', msg: 'Aerospace Society: New study module released "Propulsion Theory"', active: true },
                { time: 'Yesterday', msg: 'Arts Collective: Membership fee auto-renewal successful', active: false },
                { time: 'July 20', msg: 'Photography Guild: Uploaded 4 new portfolio items to the gallery', active: false },
              ].map((act, i) => (
                <div key={i} className="flex items-start gap-6 group">
                  <div className="text-[10px] uppercase tracking-widest text-primary/30 pt-1 w-20">{act.time}</div>
                  <div className={`w-2 h-2 rounded-full ${act.active ? 'bg-primary' : 'bg-surface-container-high'} mt-2 group-hover:scale-125 transition-transform`}></div>
                  <div>
                    <p className="text-sm text-on-surface leading-none">{act.msg.split(': ')[0]}: <span className="text-on-surface-variant">{act.msg.split(': ')[1]}</span></p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default MembershipsPage;
