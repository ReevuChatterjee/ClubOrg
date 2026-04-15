import React from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const AdminDashboard = () => {
  const applications = [
    { name: 'Arthur Vance', tier: 'Grandmaster Tier', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDutXGX5WWzMWtBYPspGiuv5NEz16FlGfJqYh3l1ZbsANKuDYjMKAZcWRVABp0InQcKyP5q6PKDioFuXdOi-2wIeYzlZGyfY-Up0AVj8F4_peg_jkymPcbc_Dgvo7d5OTxouCceC2eWfEI3Y1aDpkvbmSA30KzI0eg4ldJagllv_Y0w_v0jIbcPqoq6hgyMzoFdCjZSPp2yCA7lJ0d5r4msRq2GLPjbVkWxP83XfoTBaz9qyvgKqE1TzIvEvGWPnOiAxQ7mfNk6QY4' },
    { name: 'Elena Rodriguez', tier: 'Student Membership', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCUKmRwQNijoHLv0TBag9yNWWSMFRnBGX5wnLF14T5KFQfJBtMGOWvY6uYJuW1xMWGbG9g-HK42MfgRrDHJSw7mEu6kLOqLk6c4Ax6JsLtkbQFm9c1dI10kyA97gTM9AgrinjGQYzQuE8Aecku2qU9H7H0Ee0pRSJyYjv6Y8FNXqDwFGbuaYn2_KkvmupfQFfE8d4OXIO9huwAUitMAeuGwRY-XKS6AFdA9yf_-T5_jyIlCAkZFeX0sOvXG46NhrPmL6PHMoAjVkG8' },
    { name: 'Marcus Thorne', tier: 'Standard Tier', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBDHlBXqP1QnJaoGup4lZfySR-1INegc5DjGgU20IlHTLhN4Nn0VQM0inK1G7aQ2XcIvT7d8mskvCFJijR8Zoe8e7P_YW8lqbl05Nj8iZM_E4M9-HrOxMgUh_kiMfSx3XCz4ysRhssO2-QrD0cgSRDryE3ThvIPsR4nZBRRpEu_cCb44Z7CuIrmf7qmLvMW_YbUO8V3xBUzD_hJS9b1wJ_ufNzfS-7HXTsmsA4nrGLhZWOntq24HF1kiTNd7r25cCi2fyw99qkn-uU' },
  ];

  return (
    <div className="bg-surface text-on-surface antialiased min-h-screen flex selection:bg-primary-container">
      <Sidebar variant="admin" />
      
      <main className="ml-64 flex-1 flex flex-col min-h-screen">
        <Navbar variant="app" />

        <div className="px-12 py-12 max-w-screen-2xl mx-auto w-full">
          <div className="mb-12">
            <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant mb-2 opacity-70">Club Overview / System Status</div>
            <h1 className="text-4xl font-extrabold tracking-tighter text-on-surface">Administrative Dashboard</h1>
          </div>

          <div className="grid grid-cols-12 gap-10">
            {/* Recent Applications */}
            <section className="col-span-12 lg:col-span-8 flex flex-col gap-6">
              <div className="bg-surface-container-lowest rounded-3xl p-8 shadow-xl border border-outline-variant/10">
                <div className="flex justify-between items-center mb-10">
                  <div>
                    <h2 className="text-xl font-bold text-on-background tracking-tight">Recent Applications</h2>
                    <p className="text-sm text-on-surface-variant opacity-80 mt-1 font-medium">Review and approve membership requests for the 2024 season.</p>
                  </div>
                  <span className="text-[10px] uppercase font-extrabold px-3 py-1.5 bg-primary/10 text-primary rounded-lg border border-primary/5">12 Pending</span>
                </div>
                <div className="flex flex-col gap-4">
                  {applications.map((app, idx) => (
                    <div key={idx} className="flex items-center justify-between p-5 bg-surface-container-low/30 rounded-2xl group transition-all hover:bg-white hover:shadow-lg border border-transparent hover:border-outline-variant/10">
                      <div className="flex items-center gap-5">
                        <div className="w-12 h-12 rounded-full overflow-hidden bg-surface-container-highest shadow-inner">
                          <img className="w-full h-full object-cover transition-transform group-hover:scale-110" src={app.img} alt={app.name} />
                        </div>
                        <div>
                          <h4 className="text-base font-bold text-on-surface tracking-tight">{app.name}</h4>
                          <p className="text-xs text-on-surface-variant font-medium mt-0.5 opacity-70">Applied for <span className="text-primary font-bold uppercase tracking-widest text-[10px] ml-1">{app.tier}</span></p>
                        </div>
                      </div>
                      <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                        <button className="px-5 py-2 text-xs font-bold uppercase tracking-widest text-error hover:bg-error/5 rounded-lg transition-colors">Decline</button>
                        <button className="px-6 py-2 text-xs font-bold uppercase tracking-widest bg-primary text-on-primary rounded-xl shadow-md hover:shadow-primary/20 transition-all active:scale-95">Review</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Growth Visualization */}
              <div className="bg-surface-container-low rounded-3xl p-10 min-h-[320px] flex items-end relative overflow-hidden shadow-inner border border-outline-variant/5">
                 <div className="relative z-10 w-full max-w-md">
                  <h3 className="text-3xl font-extrabold text-on-surface tracking-tighter mb-2">Member Engagement</h3>
                  <p className="text-sm text-on-surface-variant mb-8 font-medium leading-relaxed opacity-80">Tracking active involvement and contribution frequency across the club infrastructure.</p>
                  <div className="flex gap-10">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-bold uppercase tracking-widest opacity-50 mb-1">Active Now</span>
                      <span className="text-2xl font-black tracking-tighter">1,248</span>
                    </div>
                    <div className="w-[1px] bg-outline-variant/20 self-stretch"></div>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-bold uppercase tracking-widest opacity-50 mb-1">Retention</span>
                      <span className="text-2xl font-black tracking-tighter text-primary">94.2%</span>
                    </div>
                  </div>
                </div>
                <div className="absolute top-0 right-0 w-2/3 h-full opacity-10 pointer-events-none">
                  <img className="w-full h-full object-cover grayscale" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdoEOOKdSXtEmkOZDtWP7YN7uhUdtg2ed7vS_4iyYtgnm4NlWriUdB6f84TmKuX7ZACdJz6DsT4stZneiV6Ixrkd2V_BhFUOm4KWlhtzLelS7g5qd9TlkKsy9J-DdfIscS_lkkK4MI1FIg2Sf47wDzap642VD_DXRGS1uselMOM9taSmpNqcJLulGdpp6zPoppQIPO8cUSRiSePCq5GrMzjBVlYkrYbEaEYtqfkCOz_UaBz0UncUxr5b9f8WXqxgan_LGtvJpDZLA" alt="architecture" />
                </div>
              </div>
            </section>

            {/* Sidebar Widgets */}
            <aside className="col-span-12 lg:col-span-4 flex flex-col gap-8">
              <div className="bg-on-surface p-10 rounded-3xl border border-white/5 shadow-2xl relative overflow-hidden group">
                <div className="relative z-10">
                  <div className="text-[10px] font-black uppercase text-primary tracking-[0.2em] mb-4">Internal Tool / Action</div>
                  <h3 className="text-2xl font-extrabold text-surface tracking-tighter mb-8 leading-tight">Host Your Next <br/>Major Event</h3>
                  
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-surface/50 ml-1">Quick Draft Title</label>
                      <input className="w-full bg-white/5 border-0 ring-1 ring-white/10 focus:ring-primary rounded-xl text-sm p-4 text-surface placeholder:text-surface/20 outline-none transition-all" placeholder="e.g. Summer Championship" type="text" />
                    </div>
                    <Link to="/admin/create-event">
                      <button className="w-full bg-primary text-on-primary py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all mt-4" type="button">Initiate Protocol</button>
                    </Link>
                  </div>
                </div>
                <span className="material-symbols-outlined absolute -bottom-10 -right-10 text-[200px] text-white opacity-[0.02] rotate-12 group-hover:rotate-0 transition-transform duration-700">rocket_launch</span>
              </div>

              {/* System Health Widget */}
              <div className="bg-surface-container-low p-8 rounded-3xl border border-outline-variant/10">
                <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant mb-6">System Health</h3>
                <div className="space-y-6">
                  {[
                    { label: 'Cloud Database', status: 'Optimal', color: 'text-emerald-500' },
                    { label: 'Merchant Gateway', status: 'Connected', color: 'text-emerald-500' },
                    { label: 'Auth Middleware', status: 'Maintenance', color: 'text-amber-500' },
                  ].map(stat => (
                    <div key={stat.label} className="flex justify-between items-center">
                      <span className="text-sm font-medium text-on-surface-variant opacity-80">{stat.label}</span>
                      <span className={`text-[10px] font-black uppercase tracking-widest ${stat.color}`}>{stat.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
          
          <Footer variant="simple" />
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
