import React from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';

const FinancialsPage = () => {
  const transactions = [
    { desc: 'Late Fee: Library Books', date: 'Feb 12, 2024', amount: '$2.50' },
    { desc: 'Chess Club Tournament Entry', date: 'Feb 05, 2024', amount: '$15.00' },
    { desc: 'Merchandise: Club T-Shirt', date: 'Jan 22, 2024', amount: '$20.00' },
    { desc: 'Workshop Material Fee', date: 'Jan 15, 2024', amount: '$35.00' },
  ];

  return (
    <div className="bg-surface text-on-surface min-h-screen selection:bg-primary-fixed">
      <Sidebar variant="student" />
      <div className="ml-64 flex flex-col min-h-screen">
        <Navbar variant="app" />
        <main className="flex-1 pt-12 pb-16 px-12 max-w-6xl">
          {/* Breadcrumb Context */}
          <nav className="mb-8">
            <span className="text-[10px] font-medium uppercase tracking-[0.1em] text-on-surface-variant">Financials / Summary</span>
          </nav>
          
          {/* Asymmetric Bento-style Header */}
          <div className="grid grid-cols-12 gap-6 mb-12">
            <div className="col-span-8 bg-surface-container-low rounded-xl p-8 flex flex-col justify-between h-56">
              <div>
                <h2 className="text-3xl font-light tracking-tight text-on-surface mb-2">Account Balance</h2>
                <p className="text-on-surface-variant text-sm font-light max-w-xs leading-relaxed">Your current standing across all registered clubs and activity fees for the Spring Semester.</p>
              </div>
              <div className="flex items-baseline gap-4">
                <span className="text-5xl font-medium tracking-tighter text-on-surface">$342.50</span>
                <span className="text-xs uppercase tracking-widest font-semibold text-error bg-error-container/20 px-2 py-1 rounded">Pending</span>
              </div>
            </div>
            <div className="col-span-4 bg-primary rounded-xl p-8 h-56 text-on-primary flex flex-col justify-between">
              <div>
                <span className="material-symbols-outlined text-3xl mb-4">account_balance_wallet</span>
                <h3 className="text-sm font-medium tracking-wide">Next Payment Due</h3>
                <p className="text-[10px] opacity-70 uppercase tracking-widest">March 15, 2024</p>
              </div>
              <div>
                <p className="text-2xl font-light">$120.00</p>
                <p className="text-xs opacity-80">Robotics Club Annual Dues</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Club Dues */}
            <section>
              <div className="flex items-center justify-between mb-8">
                <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-on-surface-variant">Active Club Dues</h4>
                <div className="w-12 h-px bg-surface-container-highest"></div>
              </div>
              <div className="space-y-8">
                <div className="flex justify-between items-start group">
                  <div>
                    <p className="text-sm font-medium text-on-surface">IEEE Student Branch</p>
                    <p className="text-xs text-on-surface-variant font-light mt-1">Professional Membership • Annual</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-on-surface">$45.00</p>
                    <p className="text-[10px] text-on-surface-variant uppercase tracking-wider mt-1">Paid Oct 2023</p>
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium text-on-surface">Design Collective</p>
                    <p className="text-xs text-on-surface-variant font-light mt-1">Studio Fee • Semi-Annual</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-on-surface">$120.00</p>
                    <p className="text-[10px] text-error uppercase tracking-wider font-semibold mt-1">Overdue</p>
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium text-on-surface">Intramural Soccer</p>
                    <p className="text-xs text-on-surface-variant font-light mt-1">League Participation • One-time</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-on-surface">$25.00</p>
                    <p className="text-[10px] text-on-surface-variant uppercase tracking-wider mt-1">Paid Jan 2024</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Recent Activity / History */}
            <section>
              <div className="flex items-center justify-between mb-8">
                <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-on-surface-variant">Transaction History</h4>
                <div className="w-12 h-px bg-surface-container-highest"></div>
              </div>
              <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm border border-outline-variant/10">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="text-[10px] uppercase tracking-widest text-on-surface-variant opacity-60 bg-surface-container-low">
                      <th className="py-4 px-6 font-medium">Description</th>
                      <th className="py-4 px-6 font-medium">Date</th>
                      <th className="py-4 px-6 font-medium text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {transactions.map((t, i) => (
                      <tr key={i} className="border-t-[0.5px] border-outline-variant/10 hover:bg-surface-container-low transition-colors">
                        <td className="py-5 px-6 font-light">{t.desc}</td>
                        <td className="py-5 px-6 text-on-surface-variant text-xs">{t.date}</td>
                        <td className="py-5 px-6 text-right font-medium text-on-surface">{t.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="p-6 text-center">
                  <button className="text-[10px] uppercase tracking-widest font-bold text-primary hover:opacity-70 transition-opacity">View Full Statement</button>
                </div>
              </div>
            </section>
          </div>

          {/* Pending Fees / Ledger Focus */}
          <div className="mt-16 bg-surface-container rounded-2xl p-10 relative overflow-hidden">
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="md:col-span-2">
                <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-on-surface-variant mb-6">Pending Item Ledger</h4>
                <div className="space-y-6">
                  <div className="flex items-center gap-6">
                    <span className="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center material-symbols-outlined text-primary">warning</span>
                    <div className="flex-1">
                      <div className="flex justify-between items-baseline">
                        <p className="text-sm font-medium">Unpaid: Tech Symposium Registration</p>
                        <p className="text-sm font-bold">$180.00</p>
                      </div>
                      <p className="text-xs text-on-surface-variant font-light mt-1">Due by EOD March 01, 2024</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <span className="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center material-symbols-outlined text-primary">inventory_2</span>
                    <div className="flex-1">
                      <div className="flex justify-between items-baseline">
                        <p className="text-sm font-medium">Equipment Rental: DSLR Kit #4</p>
                        <p className="text-sm font-bold">$0.00</p>
                      </div>
                      <p className="text-xs text-on-surface-variant font-light mt-1">Pending Return • Estimated Fee $0.00</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col justify-end">
                <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10">
                  <p className="text-[10px] uppercase tracking-widest text-on-surface-variant mb-2">Quick Tip</p>
                  <p className="text-xs text-on-surface leading-relaxed">Set up auto-pay for your recurring club memberships to avoid late fees on your student account.</p>
                </div>
              </div>
            </div>
            {/* Decorative Subtle Background Element */}
            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default FinancialsPage;
