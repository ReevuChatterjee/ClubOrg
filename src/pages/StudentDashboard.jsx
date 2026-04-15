import React from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';

const StudentDashboard = () => {
  const applications = [
    { org: 'Strategic Consulting', role: 'Junior Analyst', date: 'Sep 24, 2024', status: 'INTERVIEW STAGE', color: 'bg-secondary-container text-on-secondary-container' },
    { org: 'Venture Lab', role: 'Cohort 12 Founder', date: 'Sep 28, 2024', status: 'UNDER REVIEW', color: 'bg-tertiary-container text-on-tertiary-container' },
    { org: 'Data Analytics Org', role: 'Backend Engineer', date: 'Oct 02, 2024', status: 'APPLIED', color: 'bg-surface-container-high text-on-surface-variant' },
  ];

  return (
    <div className="bg-surface text-on-surface min-h-screen selection:bg-primary-fixed selection:text-on-primary-fixed flex">
      <Sidebar variant="student" />
      
      <main className="ml-64 flex-1 flex flex-col min-h-screen">
        <Navbar variant="app" />

        <div className="px-12 py-12 max-w-screen-2xl mx-auto w-full">
          <div className="mb-12">
            <span className="text-on-surface-variant uppercase tracking-widest text-[10px] font-bold mb-2 block opacity-70">Student Workspace</span>
            <h2 className="text-4xl font-extrabold tracking-tighter text-on-surface">Discovery & Track</h2>
          </div>

          <div className="grid grid-cols-12 gap-8 mb-12">
            {/* Recommended Section */}
            <div className="col-span-12 lg:col-span-8">
              <div className="flex justify-between items-end mb-6">
                <h3 className="text-lg font-bold tracking-tight">Recommended Clubs</h3>
                <Link className="text-sm font-medium text-primary hover:underline underline-offset-4" to="/discovery">Browse All</Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { id: 'robotics', title: 'Robotics Collective', tag: 'Engineering', tagCol: 'bg-primary-container text-on-primary-container', desc: 'Building the next generation of autonomous vehicles and drones.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3ggE1ObQHygPGkCvJeanohmcT9mhjQdpxtjEsvu6tvJvs8kYSPtqQx0rXbdq-KOC_RJxfFwCdrqjui5hMUl7V-T0A9Z3819oneg6j3vG-z5SYGLzcd4SzUypwq6WY8eEyhZvFQAEjPwXITYe2aucov0sFNg9aWNO2QbWbtMFdn8eIiIJNcDtWtAa6uRfuAUu3PQaW9umCF-Mu7g_07u9WYj23wb8w_4LC-TsL8tY4mhTK0kIbtxOeEqH42UDJH2kg_lSiR-_ix_A' },
                  { id: 'venture', title: 'Venture Lab', tag: 'Entrepreneurship', tagCol: 'bg-tertiary-container text-on-tertiary-container', desc: 'Incubating student startups with mentorship and resources.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDI70dXTcfVYTIbrws0qZMcWkrBV13Zn7EZgn1UQqLrhT6EiwMgiqo8ezTZm8IMR9HbQ7eOaNB_LwvoSI32SQs0p6K6Z3gXxvaGo6R5FbryjDrMvrxFSYVbBPIJCia9nwcvBwgLno-Um77YWzPApeultpOhgwWzhejZ59E63G3WHqAV7v1VZipml814kQMU9EWF_v2sg8DTEU2pu0ZJiuBc18dsDbTftyAM2d0W7M74D-rBty2Ij7iM-FCQJcN6RyhijcwGm1HVvx8' }
                ].map(club => (
                  <Link key={club.id} to={`/club/${club.id}`} className="bg-surface-container-lowest p-6 rounded-2xl group hover:bg-white hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 border border-outline-variant/10">
                    <div className="h-44 w-full rounded-xl mb-4 overflow-hidden border border-outline-variant/5">
                      <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src={club.img} />
                    </div>
                    <div className="flex justify-between items-start mb-2">
                      <span className={`${club.tagCol} px-2.5 py-1 rounded-lg text-[9px] font-bold uppercase tracking-widest`}>{club.tag}</span>
                      <span className="material-symbols-outlined text-outline-variant text-xl cursor-pointer hover:text-primary transition-colors">bookmark</span>
                    </div>
                    <h4 className="font-bold text-on-surface text-lg mb-1">{club.title}</h4>
                    <p className="text-xs text-on-surface-variant leading-relaxed mb-4 opacity-80">{club.desc}</p>
                  </Link>
                ))}
              </div>
            </div>

            {/* Interviews Section */}
            <div className="col-span-12 lg:col-span-4">
              <h3 className="text-lg font-bold tracking-tight mb-6">Upcoming Interviews</h3>
              <div className="flex flex-col gap-4">
                <div className="p-6 rounded-2xl border border-outline-variant/10 bg-surface-container-lowest flex gap-4 items-center shadow-sm">
                  <div className="w-14 h-14 rounded-xl bg-secondary-container text-on-secondary-container flex flex-col items-center justify-center border border-white/20">
                    <span className="text-[10px] font-bold uppercase leading-none opacity-60">Oct</span>
                    <span className="text-2xl font-extrabold leading-none tracking-tighter">14</span>
                  </div>
                  <div className="flex-1">
                    <h5 className="font-bold text-sm">Strategic Consulting</h5>
                    <p className="text-[11px] text-on-surface-variant font-medium">Round 1: Technical</p>
                  </div>
                  <span className="material-symbols-outlined text-primary/40 text-2xl">video_call</span>
                </div>
                
                <div className="mt-4 p-8 rounded-3xl bg-on-surface text-surface relative overflow-hidden shadow-xl border border-white/5">
                  <h4 className="text-sm font-bold mb-2 uppercase tracking-widest text-primary-fixed">Interview Prep Session</h4>
                  <p className="text-xs opacity-70 mb-6 leading-relaxed">Join our high-impact workshop tomorrow at 6 PM to master behavioral rounds.</p>
                  <button className="text-[10px] font-extrabold uppercase tracking-widest border-b-2 border-primary/40 pb-1 hover:border-primary transition-colors">Register Now</button>
                  <span className="material-symbols-outlined absolute -bottom-4 -right-4 text-8xl opacity-10">school</span>
                </div>
              </div>
            </div>
          </div>

          {/* Applications Table */}
          <div className="bg-surface-container-lowest rounded-3xl overflow-hidden border border-outline-variant/10 shadow-sm">
            <div className="p-8 border-b border-surface-container-high bg-surface-container-low/30">
              <h3 className="text-lg font-bold tracking-tight">My Active Applications</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-surface-container-low/50 text-on-surface-variant border-b border-outline-variant/5">
                    <th className="px-10 py-5 text-[10px] font-bold uppercase tracking-widest">Organization</th>
                    <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest">Role</th>
                    <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest">Date Applied</th>
                    <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container-high transition-all">
                  {applications.map((app, idx) => (
                    <tr key={idx} className="hover:bg-surface-container-low/40 transition-colors group cursor-pointer">
                      <td className="px-10 py-6">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-surface-container-highest flex items-center justify-center font-bold text-xs shadow-inner">{app.org.substring(0, 2).toUpperCase()}</div>
                          <span className="font-bold text-sm tracking-tight">{app.org}</span>
                        </div>
                      </td>
                      <td className="px-8 py-6 text-sm font-medium">{app.role}</td>
                      <td className="px-8 py-6 text-sm text-on-surface-variant opacity-70 font-medium">{app.date}</td>
                      <td className="px-8 py-6">
                        <span className={`inline-flex items-center px-3 py-1 rounded-lg text-[9px] font-extrabold tracking-widest ${app.color} shadow-sm border border-white/5`}>{app.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;
