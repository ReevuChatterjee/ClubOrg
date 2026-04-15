import React from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';

const ResourceHubPage = () => {
  const documents = [
    { title: 'Constitution Template', type: 'PDF Document • 1.2 MB', date: 'Mar 12, 2024', icon: 'picture_as_pdf', color: 'bg-red-50 text-red-600' },
    { title: 'Budget Sheet', type: 'XLSX Spreadsheet • 456 KB', date: 'Jan 28, 2024', icon: 'table_chart', color: 'bg-green-50 text-green-600' },
    { title: 'Marketing Assets', type: 'ZIP Archive • 124.8 MB', date: 'Feb 05, 2024', icon: 'image', color: 'bg-blue-50 text-blue-600' },
  ];

  return (
    <div className="bg-surface text-on-surface min-h-screen selection:bg-primary-container">
      <Sidebar variant="student" />
      <div className="ml-64 flex flex-col min-h-screen">
        <Navbar variant="app" />
        <main className="flex-1 flex gap-8 px-8 py-10 max-w-[1600px] mx-auto overflow-hidden">
          {/* Main Content Area */}
          <div className="flex-1 min-w-0">
            {/* Context Breadcrumb */}
            <div className="mb-6">
              <span className="text-[0.65rem] font-bold uppercase tracking-widest text-on-surface-variant">Resources / Core Modules</span>
            </div>

            {/* Core Resources: Bento Grid */}
            <section className="mb-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="group relative overflow-hidden rounded-xl bg-surface-container-lowest border border-outline-variant/20 p-8 transition-all hover:bg-white hover:shadow-xl hover:shadow-on-surface/[0.02]">
                  <div className="flex flex-col h-full justify-between gap-12">
                    <div>
                      <span className="material-symbols-outlined text-primary mb-4 text-3xl">menu_book</span>
                      <h3 className="text-xl font-medium tracking-tight text-on-surface mb-2">Club Handbook 2024</h3>
                      <p className="text-sm text-on-surface-variant leading-relaxed max-w-xs">The definitive guide for leadership transitions, compliance, and governance.</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <button className="bg-primary text-on-primary px-4 py-2 rounded text-xs font-medium uppercase tracking-wider hover:opacity-90 active:scale-95 transition-all">Download PDF</button>
                      <span className="text-[11px] text-outline italic">Updated 2 days ago</span>
                    </div>
                  </div>
                  <div className="absolute -right-8 -bottom-8 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity">
                    <span className="material-symbols-outlined text-[160px]">library_books</span>
                  </div>
                </div>
                <div className="group relative overflow-hidden rounded-xl bg-surface-container-lowest border border-outline-variant/20 p-8 transition-all hover:bg-white hover:shadow-xl hover:shadow-on-surface/[0.02]">
                  <div className="flex flex-col h-full justify-between gap-12">
                    <div>
                      <span className="material-symbols-outlined text-primary mb-4 text-3xl">calendar_today</span>
                      <h3 className="text-xl font-medium tracking-tight text-on-surface mb-2">Event Planning 101</h3>
                      <p className="text-sm text-on-surface-variant leading-relaxed max-w-xs">Standardized workflows for venue booking, risk assessment, and logistics.</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <button className="bg-surface-container-high text-on-surface px-4 py-2 rounded text-xs font-medium uppercase tracking-wider hover:opacity-90 active:scale-95 transition-all">View Guide</button>
                      <span className="text-[11px] text-outline italic">12.4 MB</span>
                    </div>
                  </div>
                  <div className="absolute -right-8 -bottom-8 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity">
                    <span className="material-symbols-outlined text-[160px]">celebration</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Document Library */}
            <section className="bg-surface-container-low rounded-xl p-8 border border-outline-variant/10">
              <div className="flex justify-between items-end mb-8">
                <div>
                  <h2 className="text-lg font-medium tracking-tight text-on-surface">Document Library</h2>
                  <p className="text-xs text-on-surface-variant mt-1">Foundational templates for club operations</p>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 text-primary hover:bg-white rounded-md transition-colors"><span className="material-symbols-outlined">grid_view</span></button>
                  <button className="p-2 bg-white text-primary rounded-md shadow-sm cursor-default"><span className="material-symbols-outlined">list</span></button>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                {documents.map((doc, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-lg border border-outline-variant/10 hover:translate-x-1 transition-transform cursor-pointer group shadow-sm">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded ${doc.color} flex items-center justify-center font-bold`}>
                        <span className="material-symbols-outlined text-lg">{doc.icon}</span>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-on-surface group-hover:text-primary transition-colors">{doc.title}</h4>
                        <p className="text-[10px] text-outline uppercase tracking-wider mt-0.5">{doc.type}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <span className="text-[11px] text-on-surface-variant hidden md:block">{doc.date}</span>
                      <button className="material-symbols-outlined text-outline hover:text-on-surface transition-colors">more_vert</button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Sidebar: Quick Search & Campus Directory */}
          <aside className="hidden xl:flex flex-col w-72 shrink-0 gap-8">
            {/* Search Widget */}
            <div className="bg-surface-container rounded-xl p-6 border border-outline-variant/5">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-4">Quick Search</h3>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-2.5 text-outline text-lg">search</span>
                <input className="w-full bg-surface-container-lowest border-0 rounded-lg pl-10 py-2 text-sm focus:ring-1 focus:ring-primary/20 placeholder:text-outline/50 transition-shadow outline-none" placeholder="Search resources..." type="text" />
              </div>
            </div>

            {/* Campus Directory Widget */}
            <div className="bg-surface-container-lowest border border-outline-variant/10 rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Campus Directory</h3>
                <span className="material-symbols-outlined text-sm text-outline">lan</span>
              </div>
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-primary/60 uppercase">Administration</span>
                  <div className="flex flex-col gap-2 mt-2">
                    {['Student Life Office', 'Finance & Treasury', 'Campus Security'].map(item => (
                      <div key={item}>
                        <a className="group flex items-center justify-between py-1 cursor-pointer" href="#">
                          <span className="text-sm text-on-surface group-hover:text-primary transition-colors">{item}</span>
                          <span className="material-symbols-outlined text-xs text-outline opacity-0 group-hover:opacity-100">open_in_new</span>
                        </a>
                        <div className="h-[0.5px] w-full bg-surface-container"></div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-primary/60 uppercase">Facilities</span>
                  <div className="flex flex-col gap-2 mt-2">
                    {['Room Bookings', 'AV Support'].map(item => (
                      <div key={item}>
                        <a className="group flex items-center justify-between py-1 cursor-pointer" href="#">
                          <span className="text-sm text-on-surface group-hover:text-primary transition-colors">{item}</span>
                          <span className="material-symbols-outlined text-xs text-outline opacity-0 group-hover:opacity-100">open_in_new</span>
                        </a>
                        <div className="h-[0.5px] w-full bg-surface-container"></div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <button className="w-full mt-8 py-2 text-[10px] font-bold uppercase tracking-widest text-outline hover:text-primary border-t border-outline-variant/10 pt-4 transition-colors">
                View Full Directory
              </button>
            </div>

            {/* Ad-hoc Info Card */}
            <div className="rounded-xl bg-primary p-6 text-on-primary shadow-lg relative overflow-hidden">
              <span className="material-symbols-outlined text-3xl mb-4 text-surface/80">auto_awesome</span>
              <h4 className="text-sm font-semibold mb-2">Need a custom form?</h4>
              <p className="text-[11px] opacity-80 leading-relaxed mb-4">Request specific templates or legal reviews from the central hub team.</p>
              <a className="text-[11px] font-bold underline underline-offset-4 decoration-on-primary/40 hover:text-surface transition-colors cursor-pointer">Open Request Portal</a>
              <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-white/10 rounded-full"></div>
            </div>
          </aside>
        </main>
      </div>
    </div>
  );
};

export default ResourceHubPage;
