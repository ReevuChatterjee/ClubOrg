import React from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';

const CalendarPage = () => {
  const agenda = [
    { date: '19', month: 'Oct', type: 'Meeting', title: 'Chess Club Finals Prep', loc: 'Student Center, Room 402', color: 'text-primary' },
    { date: '22', month: 'Oct', type: 'Deadline', title: 'Research Grant Apps', loc: 'Online Portal Submission', color: 'text-error' },
    { date: '24', month: 'Oct', type: 'Event', title: 'Varsity Debate Night', loc: 'Auditorium A', color: 'text-primary' },
  ];

  const calendarDays = [
    { day: 25, current: false }, { day: 26, current: false }, { day: 27, current: false }, { day: 28, current: false }, { day: 29, current: false }, { day: 30, current: false },
    { day: 1, current: true }, { day: 2, current: true }, { day: 3, current: true }, 
    { day: 4, current: true, event: 'IEEE Workshop', eventColor: 'text-primary' },
    { day: 5, current: true }, { day: 6, current: true }, { day: 7, current: true }, { day: 8, current: true }, { day: 9, current: true }, { day: 10, current: true }, { day: 11, current: true },
    { day: 12, current: true, event: 'Project Proposal', eventColor: 'text-error' },
    { day: 13, current: true }, { day: 14, current: true }, { day: 15, current: true }, { day: 16, current: true },
    { day: 17, current: true, event: 'Today', eventColor: 'text-primary', today: true },
    { day: 18, current: true }, { day: 19, current: true }, { day: 20, current: true }, { day: 21, current: true }, { day: 22, current: true }, { day: 23, current: true },
    { day: 24, current: true, event: 'Debate Night', eventColor: 'text-primary' },
    { day: 25, current: true }, { day: 26, current: true }, { day: 27, current: true }, { day: 28, current: true }, { day: 29, current: true },
  ];

  return (
    <div className="bg-surface text-on-surface min-h-screen selection:bg-primary-fixed">
      <Sidebar variant="student" />
      <div className="ml-64 flex flex-col min-h-screen">
        <Navbar variant="app" />
        <main className="flex-1 px-12 py-10 max-w-7xl">
          {/* Breadcrumb Header Area */}
          <div className="mb-12">
            <p className="text-[10px] font-inter tracking-widest uppercase text-on-surface-variant mb-2">Schedule Overview</p>
            <h2 className="text-3xl font-medium tracking-tight text-on-surface">Your Academic Social Pulse</h2>
          </div>

          <div className="grid grid-cols-12 gap-8">
            {/* Left Column: The Monthly Visual */}
            <div className="col-span-12 lg:col-span-8">
              <div className="bg-surface-container-lowest rounded-xl p-8 transition-all shadow-sm border border-outline-variant/10">
                <div className="flex items-center justify-between mb-10">
                  <h3 className="text-lg font-medium text-on-surface">October 2023</h3>
                  <div className="flex gap-2">
                    <button className="p-2 hover:bg-surface-container rounded-lg transition-colors border border-outline-variant/20">
                      <span className="material-symbols-outlined text-sm">chevron_left</span>
                    </button>
                    <button className="p-2 hover:bg-surface-container rounded-lg transition-colors border border-outline-variant/20">
                      <span className="material-symbols-outlined text-sm">chevron_right</span>
                    </button>
                  </div>
                </div>

                {/* Calendar Header */}
                <div className="grid grid-cols-7 mb-4">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                    <div key={day} className="text-center text-[10px] font-semibold text-on-surface-variant tracking-widest uppercase">{day}</div>
                  ))}
                </div>

                {/* Calendar Cells */}
                <div className="grid grid-cols-7 gap-1 bg-outline-variant/10 border border-outline-variant/10 rounded-lg overflow-hidden">
                  {calendarDays.map((d, i) => (
                    <div key={i} className={`h-28 p-3 bg-surface ${d.current ? 'text-on-surface' : 'text-on-surface-variant/30'} text-xs font-medium ${d.event ? `border-l-2 ${d.eventColor === 'text-error' ? 'border-error' : 'border-primary'}` : ''} ${d.today ? 'bg-surface-container-high' : ''}`}>
                      {d.day}
                      {d.event && (
                        <div className={`mt-2 text-[10px] leading-tight ${d.eventColor} font-bold truncate`}>{d.event}</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Agenda & Highlights */}
            <div className="col-span-12 lg:col-span-4 space-y-8">
              {/* Upcoming Agenda */}
              <div className="bg-surface-container p-8 rounded-xl border border-outline-variant/5">
                <div className="flex items-center justify-between mb-8">
                  <h4 className="text-xs font-semibold tracking-widest uppercase text-on-surface-variant">Upcoming</h4>
                  <span className="text-[10px] text-primary font-medium cursor-pointer hover:underline">View All</span>
                </div>
                <div className="space-y-6">
                  {agenda.map((item, idx) => (
                    <div key={idx} className="flex gap-4 group">
                      <div className="flex-none w-12 text-center">
                        <span className="block text-lg font-bold text-on-surface leading-none">{item.date}</span>
                        <span className="text-[10px] text-on-surface-variant uppercase tracking-tighter">{item.month}</span>
                      </div>
                      <div className="flex-1 border-l border-outline-variant/30 pl-4 py-1">
                        <p className={`text-[10px] font-bold ${item.color} tracking-widest uppercase mb-1`}>{item.type}</p>
                        <h5 className="text-sm font-medium text-on-surface group-hover:text-primary transition-colors cursor-pointer">{item.title}</h5>
                        <p className="text-on-surface-variant text-[11px] mt-1">{item.loc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Participation Stats */}
              <div className="bg-surface-container-highest p-8 rounded-xl overflow-hidden relative group border border-outline-variant/10">
                <div className="relative z-10">
                  <h4 className="text-xs font-semibold tracking-widest uppercase text-on-surface-variant mb-6">Participation</h4>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-on-surface">Clubs Engaged</span>
                      <span className="text-sm font-bold text-primary">04</span>
                    </div>
                    <div className="w-full bg-outline-variant/20 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-primary h-full w-[65%]"></div>
                    </div>
                    <p className="text-[11px] text-on-surface-variant mt-2 leading-relaxed italic opacity-80">
                      "You have 3 more meetings this month compared to September. Keep track of your commitments."
                    </p>
                  </div>
                </div>
                <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-primary/5 rounded-full blur-2xl"></div>
              </div>

              {/* Deadline Card */}
              <div className="bg-on-surface p-8 rounded-xl text-surface shadow-lg">
                <span className="material-symbols-outlined text-tertiary-fixed text-3xl mb-4">auto_awesome</span>
                <h4 className="text-lg font-medium leading-tight mb-2">Focus on Applications</h4>
                <p className="text-xs text-surface/70 leading-relaxed mb-6">
                  Three membership renewals are due in the next 10 days. Ensure your financials are in order.
                </p>
                <div className="flex items-center gap-2 group cursor-pointer border-b border-tertiary-fixed/30 pb-1 w-fit">
                  <span className="text-xs font-bold tracking-widest uppercase text-tertiary-fixed">Review Tasks</span>
                  <span className="material-symbols-outlined text-xs transition-transform group-hover:translate-x-1">arrow_forward</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section: Focus/Bento Moment */}
          <section className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 relative h-56 rounded-xl overflow-hidden group shadow-md">
              <img alt="Collaboration Space" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHTtLbFGLB1-l5kWGPptNfCP7A8XnEUmVqdVQFrGzrFexAkfMeOr2EP8Nr2svufx87bvhx5HYdY_yHT068estcKDZemNGhWYCrMXfqRMhSrqlX2ptNpPaGCDgg67EtxaaqlVec_tCnfnRG09vfLoCCPwk5adqXuSwhN8R8iEQJzi2V0l5k_U1DgZQwnq17IvJHF2DXRbjWXNjQQbAQ6AXKk5i0tgi_cYLp1NW2C0LQIGsTscLiDnFQKv6dMwvFpFBAqHVJ3uK0Hjk"/>
              <div className="absolute inset-0 bg-on-surface/50 border border-white/10 flex flex-col justify-end p-8">
                <p className="text-[10px] font-bold tracking-widest uppercase text-primary-fixed mb-1">Campus Spotlight</p>
                <h3 className="text-2xl font-medium text-surface tracking-tight">Annual Tech Symposium is next week.</h3>
              </div>
            </div>
            <div className="bg-surface-container-low p-8 rounded-xl flex flex-col justify-center border border-outline-variant/10">
              <h4 className="text-xs font-bold tracking-widest uppercase text-on-surface-variant mb-6">Availability</h4>
              <div className="flex items-end gap-1.5 mb-2">
                <div className="w-2.5 h-8 bg-primary/20 rounded-full"></div>
                <div className="w-2.5 h-12 bg-primary/40 rounded-full"></div>
                <div className="w-2.5 h-6 bg-primary/20 rounded-full"></div>
                <div className="w-2.5 h-16 bg-primary rounded-full"></div>
                <div className="w-2.5 h-10 bg-primary/30 rounded-full"></div>
                <div className="w-2.5 h-4 bg-primary/10 rounded-full"></div>
                <div className="w-2.5 h-12 bg-primary/40 rounded-full"></div>
              </div>
              <p className="text-[11px] text-on-surface-variant mt-2 font-medium">Peak schedule density: <span className="text-primary uppercase tracking-wider font-bold">Thursdays</span></p>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default CalendarPage;
