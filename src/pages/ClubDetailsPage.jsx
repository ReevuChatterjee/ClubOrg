import React from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ClubDetailsPage = () => {
  const events = [
    { type: 'Workshop', date: 'OCT 24', title: 'Neural Network Architecture', desc: 'Deep dive into transformer models for computer vision applications.', variant: 'primary' },
    { type: 'Seminar', date: 'NOV 02', title: 'The Future of Automation', desc: 'Guest lecture by Dr. Aris Thorne on ethical robotics in public spaces.', variant: 'tertiary' },
    { type: 'Lab Day', date: 'NOV 15', title: 'Drone Flight Testing', desc: 'Testing swarm coordination algorithms at the North Campus Field.', variant: 'primary' },
  ];

  return (
    <div className="bg-background text-on-surface min-h-screen flex flex-col selection:bg-primary-container">
      <Sidebar variant="student" />
      <div className="ml-64 flex flex-col min-h-screen">
        <Navbar variant="app" />
        <main className="flex-1">
          {/* Page Content */}
          <div className="px-12 py-10 max-w-7xl mx-auto">
            {/* Context Breadcrumb */}
            <div className="mb-8">
              <span className="font-sans text-[11px] tracking-[0.05em] uppercase text-on-surface-variant">Members / Organizations / The Robotics Collective</span>
            </div>

            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full border border-emerald-100/50 shadow-sm">Active</span>
                  <span className="text-on-surface-variant font-sans text-xs tracking-tight">Est. 2021</span>
                </div>
                <h2 className="text-5xl font-medium text-on-surface tracking-[-0.04em] mb-4">The Robotics Collective</h2>
                <p className="text-on-surface-variant text-lg max-w-2xl leading-relaxed">Pioneering the intersection of mechanical engineering and artificial intelligence through hands-on collaborative projects.</p>
              </div>
              <div className="flex gap-4">
                <button className="px-8 py-3 bg-surface-container-highest text-on-surface font-medium rounded-lg hover:bg-slate-200 transition-all border border-outline-variant/10">Save for Later</button>
                <button className="px-8 py-3 bg-primary text-on-primary font-medium rounded-lg hover:opacity-90 transition-all shadow-md active:scale-95">Apply to Join</button>
              </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-12 gap-12">
              {/* Left Column: About & Gallery */}
              <div className="col-span-12 lg:col-span-8 space-y-16">
                {/* About Section */}
                <section>
                  <h3 className="font-sans text-[11px] tracking-[0.08em] uppercase text-on-surface-variant mb-6 border-b border-surface-container-high pb-2">About the Organization</h3>
                  <div className="bg-surface-container-low p-8 rounded-xl border border-outline-variant/20 leading-relaxed text-on-surface shadow-sm italic font-light">
                    <p className="mb-4">"The Robotics Collective is a multidisciplinary hub for students and professionals dedicated to the advancement of autonomous systems. Our mission is to provide the resources, mentorship, and collaborative environment necessary to transition theoretical concepts into physical reality."</p>
                    <p>"From drone swarm optimization to surgical robotic arms, our members work across a spectrum of cutting-edge applications. We prioritize open-source collaboration and ethical development in all our technical pursuits."</p>
                  </div>
                </section>

                {/* Member Gallery Bento */}
                <section>
                  <h3 className="font-sans text-[11px] tracking-[0.08em] uppercase text-on-surface-variant mb-6 border-b border-surface-container-high pb-2">Member Gallery</h3>
                  <div className="grid grid-cols-3 gap-4 h-[400px]">
                    <div className="col-span-2 row-span-2 relative overflow-hidden rounded-xl group">
                      <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrtPD0EBJnIfUBBJICpVThQP5lX4ojbb3Cq3NxFO6TcxHV30yPd2s3sM1ceiY-4b5iGw9F2LVDbd4Q3FLwGh3zrJH9xFPKiJ8Pbe-kLvSu4jnPk30xixEuA-6l1mroXjSDsigP8AW7U5G8ya_G8cKsS0ty-j8ulMrfKNJZ0j9WR7_TWEhNTWUGeOrRjEdyRSqoiwJ9Fv9_RAobwjCTSKMW1gsnsMOa-09oMk4RtqmKhWt0pT__F_0hg8sD_eRMteIACRskJmMkwpM"/>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </div>
                    <div className="relative overflow-hidden rounded-xl group">
                      <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCr97O1X2V0-HUwxKchjEVTLPIsKvQIN2Vg1aJBPkx_2vO_vLDHKjoisHnkIT4If1HCww1tRJ3504UF0j-YczV0AqWJh3Y67S7ujpo4qEy6y8CqRs9ntFf9Yv57pbH5XMqEA9lEnH6GuIyQmonqg1rmnAEy_5II3IDdFYrmVvvcT72x09RT7P_5UbYUIvVgpT_Zs9Tg48NIZ3rj-P_jyOkmbRN9nGIMbpyYFtScx0rWv7RZmxFtcGJ8HCG9MyaCQquH3-PJdMd6LxI"/>
                    </div>
                    <div className="relative overflow-hidden rounded-xl group">
                      <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8fxEP4iRyFQ0rmzn8D9YBkDAPyFBy95lHpAHtBtxMgVL8E4EuNJ7DG1axbXHFm_DLA_XJyHbY2SZeZ57Hflmrf6Pz3HZvjk0gbUcYdUmlrTeRwd3Ymu_4AN1WJNXxHQt9UQx9rO4v5IypUaMvMdYEDL4U5Q--4oOQoAhCs8W6bsv2Uz1i3AH44DOWGqU4OUktCOl1Q_g1xRbUXfKA0EhfCG1dNmjAf-8rhGBJ1tf5Tv9ITiT56SGDfl1biim4fTedWRHOIUc9_b4"/>
                    </div>
                  </div>
                </section>
              </div>

              {/* Right Column: Events & Info */}
              <div className="col-span-12 lg:col-span-4 space-y-12">
                {/* Events List */}
                <section>
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="font-sans text-[11px] tracking-[0.08em] uppercase text-on-surface-variant">Upcoming Events</h3>
                    <button className="text-primary text-xs font-medium hover:underline">View All</button>
                  </div>
                  <div className="space-y-4">
                    {events.map((e, idx) => (
                      <div key={idx} className="group bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/10 hover:shadow-md transition-all cursor-pointer">
                        <div className="flex justify-between items-start mb-3">
                          <span className={`text-[10px] font-bold tracking-widest uppercase ${e.variant === 'primary' ? 'bg-primary-container text-primary' : 'bg-tertiary-container text-tertiary'} px-2 py-0.5 rounded`}>{e.type}</span>
                          <span className="text-[11px] text-on-surface-variant font-medium tracking-wider">{e.date}</span>
                        </div>
                        <h4 className="font-medium text-on-surface mb-2 group-hover:text-primary transition-colors text-sm">{e.title}</h4>
                        <p className="text-[11px] text-on-surface-variant leading-normal opacity-80">{e.desc}</p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Organization Stats Card */}
                <section className="bg-on-surface p-8 rounded-2xl text-on-primary shadow-xl border border-white/5 relative overflow-hidden">
                  <h3 className="font-sans text-[11px] tracking-[0.1em] uppercase opacity-60 mb-8 font-bold">At a Glance</h3>
                  <div className="space-y-8">
                    <div className="flex items-center justify-between">
                      <span className="text-sm opacity-70">Total Members</span>
                      <span className="text-xl font-semibold tracking-tighter">142</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm opacity-70">Active Projects</span>
                      <span className="text-xl font-semibold tracking-tighter">18</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm opacity-70">Founded</span>
                      <span className="text-xl font-semibold tracking-tighter">2021</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm opacity-70">Tier</span>
                      <span className="text-xl font-semibold tracking-tighter">Elite Member</span>
                    </div>
                  </div>
                  <div className="mt-10 pt-8 border-t border-white/10">
                    <div className="flex -space-x-3">
                      {[1, 2, 3].map(i => (
                        <img key={i} className="h-10 w-10 rounded-full border-2 border-on-surface object-cover" src={`https://i.pravatar.cc/150?u=${i+10}`} />
                      ))}
                      <div className="h-10 w-10 rounded-full border-2 border-on-surface bg-primary flex items-center justify-center text-[10px] font-bold shadow-inner">+139</div>
                    </div>
                  </div>
                  <div className="absolute -top-12 -right-12 w-32 h-32 bg-white/5 rounded-full blur-3xl"></div>
                </section>
              </div>
            </div>
          </div>
          <Footer variant="simple" />
        </main>
      </div>
    </div>
  );
};

export default ClubDetailsPage;
