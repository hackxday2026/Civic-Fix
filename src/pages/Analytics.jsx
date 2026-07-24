export default function Analytics() {
  return (
    <main className="max-w-container-max mx-auto px-gutter py-xl">
    {/* Header & Filter */}
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-2xl gap-md">
    <div>
    <h1 className="font-headline-lg text-headline-lg text-on-surface">Analytics Dashboard</h1>
    <p className="text-body-md font-body-md text-on-surface-variant">Real-time insights for city infrastructure and civic performance.</p>
    </div>
    <div className="flex items-center bg-surface border border-outline-variant rounded-lg p-1">
    <button className="px-md py-sm bg-surface-container-high text-primary font-label-md text-label-md rounded-md">Weekly</button>
    <button className="px-md py-sm text-on-surface-variant font-label-md text-label-md hover:bg-surface-container-low rounded-md transition-all">Monthly</button>
    <button className="px-md py-sm text-on-surface-variant font-label-md text-label-md hover:bg-surface-container-low rounded-md transition-all">Quarterly</button>
    </div>
    </div>
    {/* Metric Cards */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg mb-2xl">
    {/* Issues This Week */}
    <div className="glass-card p-lg rounded-xl shadow-sm hover:shadow-md transition-all border border-outline-variant/30 flex flex-col justify-between">
    <div>
    <div className="flex justify-between items-start mb-sm">
    <span className="text-label-md font-label-md text-on-surface-variant">Issues this week</span>
    <span className="material-symbols-outlined text-primary" data-icon="troubleshoot">troubleshoot</span>
    </div>
    <div className="text-headline-md font-headline-md text-on-surface">1,284</div>
    </div>
    <div className="mt-md flex items-center gap-xs">
    <span className="material-symbols-outlined text-secondary text-sm" data-icon="trending_up">trending_up</span>
    <span className="text-secondary font-label-md text-label-md">+12.5%</span>
    <span className="text-on-surface-variant font-caption text-caption">vs last week</span>
    </div>
    </div>
    {/* Avg Resolution Time */}
    <div className="glass-card p-lg rounded-xl shadow-sm hover:shadow-md transition-all border border-outline-variant/30 flex flex-col justify-between">
    <div>
    <div className="flex justify-between items-start mb-sm">
    <span className="text-label-md font-label-md text-on-surface-variant">Avg. resolution time</span>
    <span className="material-symbols-outlined text-primary" data-icon="timer">timer</span>
    </div>
    <div className="text-headline-md font-headline-md text-on-surface">3.2 Days</div>
    </div>
    <div className="mt-md flex items-center gap-xs">
    <span className="material-symbols-outlined text-secondary text-sm" data-icon="trending_down">trending_down</span>
    <span className="text-secondary font-label-md text-label-md">-0.8 Days</span>
    <span className="text-on-surface-variant font-caption text-caption">faster than avg</span>
    </div>
    </div>
    {/* Most Common Issue */}
    <div className="glass-card p-lg rounded-xl shadow-sm hover:shadow-md transition-all border border-outline-variant/30 flex flex-col justify-between">
    <div>
    <div className="flex justify-between items-start mb-sm">
    <span className="text-label-md font-label-md text-on-surface-variant">Most common issue</span>
    <span className="material-symbols-outlined text-primary" data-icon="priority_high">priority_high</span>
    </div>
    <div className="text-headline-md font-headline-md text-on-surface">Potholes</div>
    </div>
    <div className="mt-md flex items-center gap-xs">
    <span className="bg-secondary-container text-on-secondary-container px-2 py-0.5 rounded-full text-caption font-label-md uppercase">Critical</span>
    </div>
    </div>
    {/* Resolution Rate */}
    <div className="glass-card p-lg rounded-xl shadow-sm hover:shadow-md transition-all border border-outline-variant/30 flex flex-col justify-between">
    <div>
    <div className="flex justify-between items-start mb-sm">
    <span className="text-label-md font-label-md text-on-surface-variant">Resolution rate</span>
    <span className="material-symbols-outlined text-primary" data-icon="check_circle">check_circle</span>
    </div>
    <div className="text-headline-md font-headline-md text-on-surface">94.2%</div>
    </div>
    <div className="mt-md w-full bg-surface-container h-1.5 rounded-full overflow-hidden">
    <div className="bg-secondary h-full rounded-full" style={{width: "94.2%"}}></div>
    </div>
    </div>
    </div>
    {/* Charts Grid (Bento Style) */}
    <div className="bento-grid">
    {/* Monthly Trend - Line Chart */}
    <div className="col-span-12 lg:col-span-8 glass-card p-lg rounded-xl border border-outline-variant/30">
    <div className="flex justify-between items-center mb-xl">
    <div>
    <h3 className="text-title-lg font-title-lg text-on-surface">Report Trends</h3>
    <p className="text-caption text-on-surface-variant">Monthly volume of reported issues</p>
    </div>
    <button className="p-2 hover:bg-surface-container rounded-lg"><span className="material-symbols-outlined" data-icon="more_vert">more_vert</span></button>
    </div>
    <div className="chart-container flex items-end justify-between gap-2 px-4">
    {/* Simulated Line Chart with DIVs */}
    <div className="flex-1 bg-primary/20 rounded-t-sm h-[30%] relative group">
    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-inverse-surface text-inverse-on-surface px-2 py-1 rounded text-caption opacity-0 group-hover:opacity-100 transition-opacity">120</div>
    </div>
    <div className="flex-1 bg-primary/30 rounded-t-sm h-[45%] relative group"></div>
    <div className="flex-1 bg-primary/40 rounded-t-sm h-[60%] relative group"></div>
    <div className="flex-1 bg-primary/50 rounded-t-sm h-[55%] relative group"></div>
    <div className="flex-1 bg-primary/60 rounded-t-sm h-[80%] relative group"></div>
    <div className="flex-1 bg-primary h-[95%] relative group"></div>
    <div className="flex-1 bg-primary/80 rounded-t-sm h-[75%] relative group"></div>
    <div className="flex-1 bg-primary/60 rounded-t-sm h-[65%] relative group"></div>
    <div className="flex-1 bg-primary/40 rounded-t-sm h-[50%] relative group"></div>
    <div className="flex-1 bg-primary/30 rounded-t-sm h-[40%] relative group"></div>
    <div className="flex-1 bg-primary/20 rounded-t-sm h-[35%] relative group"></div>
    <div className="flex-1 bg-primary/10 rounded-t-sm h-[20%] relative group"></div>
    </div>
    <div className="flex justify-between mt-md px-4 text-caption font-caption text-on-surface-variant">
    <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
    </div>
    </div>
    {/* Reports by Category - Pie/Doughnut */}
    <div className="col-span-12 lg:col-span-4 glass-card p-lg rounded-xl border border-outline-variant/30">
    <h3 className="text-title-lg font-title-lg text-on-surface mb-xl">By Category</h3>
    <div className="flex flex-col items-center justify-center gap-lg">
    {/* Custom SVG Donut */}
    <svg className="w-48 h-48 transform -rotate-90" viewBox="0 0 36 36">
    <circle cx="18" cy="18" fill="transparent" r="16" stroke="#eff4ff" strokeWidth="4"></circle>
    <circle cx="18" cy="18" fill="transparent" r="16" stroke="#004ac6" strokeDasharray="40 100" strokeWidth="4"></circle>
    <circle cx="18" cy="18" fill="transparent" r="16" stroke="#006c49" strokeDasharray="25 100" strokeDashoffset="-40" strokeWidth="4"></circle>
    <circle cx="18" cy="18" fill="transparent" r="16" stroke="#784b00" strokeDasharray="20 100" strokeDashoffset="-65" strokeWidth="4"></circle>
    <circle cx="18" cy="18" fill="transparent" r="16" stroke="#ba1a1a" strokeDasharray="15 100" strokeDashoffset="-85" strokeWidth="4"></circle>
    </svg>
    <div className="w-full space-y-sm">
    <div className="flex items-center justify-between">
    <div className="flex items-center gap-sm">
    <span className="w-3 h-3 rounded-full bg-primary"></span>
    <span className="text-body-md font-body-md text-on-surface-variant">Infrastructure</span>
    </div>
    <span className="text-body-md font-title-lg text-on-surface">40%</span>
    </div>
    <div className="flex items-center justify-between">
    <div className="flex items-center gap-sm">
    <span className="w-3 h-3 rounded-full bg-secondary"></span>
    <span className="text-body-md font-body-md text-on-surface-variant">Sanitation</span>
    </div>
    <span className="text-body-md font-title-lg text-on-surface">25%</span>
    </div>
    <div className="flex items-center justify-between">
    <div className="flex items-center gap-sm">
    <span className="w-3 h-3 rounded-full bg-tertiary"></span>
    <span className="text-body-md font-body-md text-on-surface-variant">Lighting</span>
    </div>
    <span className="text-body-md font-title-lg text-on-surface">20%</span>
    </div>
    <div className="flex items-center justify-between">
    <div className="flex items-center gap-sm">
    <span className="w-3 h-3 rounded-full bg-error"></span>
    <span className="text-body-md font-body-md text-on-surface-variant">Others</span>
    </div>
    <span className="text-body-md font-title-lg text-on-surface">15%</span>
    </div>
    </div>
    </div>
    </div>
    {/* Reports by Ward - Bar Chart */}
    <div className="col-span-12 lg:col-span-7 glass-card p-lg rounded-xl border border-outline-variant/30">
    <div className="flex justify-between items-center mb-xl">
    <h3 className="text-title-lg font-title-lg text-on-surface">Distribution by Ward</h3>
    <select className="bg-surface border border-outline-variant rounded-md text-caption py-1 px-2 focus:ring-primary focus:border-primary">
    <option>Current Year</option>
    <option>Last Year</option>
    </select>
    </div>
    <div className="space-y-md">
    <div className="space-y-xs">
    <div className="flex justify-between text-label-md font-label-md">
    <span>Ward 04 (Downtown)</span>
    <span>412 reports</span>
    </div>
    <div className="w-full bg-surface-container h-2 rounded-full">
    <div className="bg-primary h-full rounded-full" style={{width: "85%"}}></div>
    </div>
    </div>
    <div className="space-y-xs">
    <div className="flex justify-between text-label-md font-label-md">
    <span>Ward 12 (Northside)</span>
    <span>328 reports</span>
    </div>
    <div className="w-full bg-surface-container h-2 rounded-full">
    <div className="bg-primary h-full rounded-full opacity-80" style={{width: "70%"}}></div>
    </div>
    </div>
    <div className="space-y-xs">
    <div className="flex justify-between text-label-md font-label-md">
    <span>Ward 07 (Central)</span>
    <span>285 reports</span>
    </div>
    <div className="w-full bg-surface-container h-2 rounded-full">
    <div className="bg-primary h-full rounded-full opacity-60" style={{width: "60%"}}></div>
    </div>
    </div>
    <div className="space-y-xs">
    <div className="flex justify-between text-label-md font-label-md">
    <span>Ward 01 (Eastside)</span>
    <span>198 reports</span>
    </div>
    <div className="w-full bg-surface-container h-2 rounded-full">
    <div className="bg-primary h-full rounded-full opacity-40" style={{width: "45%"}}></div>
    </div>
    </div>
    <div className="space-y-xs">
    <div className="flex justify-between text-label-md font-label-md">
    <span>Ward 09 (Waterfront)</span>
    <span>124 reports</span>
    </div>
    <div className="w-full bg-surface-container h-2 rounded-full">
    <div className="bg-primary h-full rounded-full opacity-20" style={{width: "30%"}}></div>
    </div>
    </div>
    </div>
    </div>
    {/* Status Distribution */}
    <div className="col-span-12 lg:col-span-5 glass-card p-lg rounded-xl border border-outline-variant/30">
    <h3 className="text-title-lg font-title-lg text-on-surface mb-xl">Live Status distribution</h3>
    <div className="grid grid-cols-2 gap-md">
    <div className="p-md bg-surface-container rounded-lg border border-outline-variant/20">
    <span className="text-label-md font-label-md text-on-surface-variant block mb-xs">Active</span>
    <span className="text-headline-md font-headline-md text-primary">248</span>
    <div className="text-caption text-primary flex items-center mt-xs">
    <span className="material-symbols-outlined text-sm mr-1" data-icon="sync">sync</span> In Progress
                            </div>
    </div>
    <div className="p-md bg-secondary-container/20 rounded-lg border border-secondary/20">
    <span className="text-label-md font-label-md text-on-surface-variant block mb-xs">Completed</span>
    <span className="text-headline-md font-headline-md text-secondary">892</span>
    <div className="text-caption text-secondary flex items-center mt-xs">
    <span className="material-symbols-outlined text-sm mr-1" data-icon="task_alt">task_alt</span> Verified
                            </div>
    </div>
    <div className="p-md bg-error-container/20 rounded-lg border border-error/20">
    <span className="text-label-md font-label-md text-on-surface-variant block mb-xs">Overdue</span>
    <span className="text-headline-md font-headline-md text-error">12</span>
    <div className="text-caption text-error flex items-center mt-xs">
    <span className="material-symbols-outlined text-sm mr-1" data-icon="warning">warning</span> Escalated
                            </div>
    </div>
    <div className="p-md bg-surface-container-low rounded-lg border border-outline-variant/20">
    <span className="text-label-md font-label-md text-on-surface-variant block mb-xs">Pending</span>
    <span className="text-headline-md font-headline-md text-on-surface">64</span>
    <div className="text-caption text-on-surface-variant flex items-center mt-xs">
    <span className="material-symbols-outlined text-sm mr-1" data-icon="schedule">schedule</span> Awaiting Review
                            </div>
    </div>
    </div>
    <div className="mt-lg pt-lg border-t border-outline-variant/30 text-center">
    <button className="text-primary font-label-md text-label-md hover:underline">Download Detailed CSV Report</button>
    </div>
    </div>
    </div>
    </main>
  );
}
