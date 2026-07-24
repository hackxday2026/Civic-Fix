import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <main className="pt-16 pb-3xl">
    {/* Hero Section */}
    <section className="hero-gradient relative py-2xl overflow-hidden">
    <div className="max-w-container-max mx-auto px-gutter grid grid-cols-1 lg:grid-cols-2 gap-2xl items-center">
    <div className="space-y-xl z-10">
    <div className="inline-flex items-center gap-xs bg-secondary-container text-on-secondary-container px-md py-xs rounded-full">
    <span className="material-symbols-outlined text-[16px]">verified</span>
    <span className="text-label-md font-bold uppercase tracking-wider">Community First</span>
    </div>
    <h1 className="text-display-lg font-display-lg text-on-surface leading-tight">
                            Report Local Issues. <br/>
    <span className="text-primary">Build Better Communities.</span>
    </h1>
    <p className="text-body-lg text-on-surface-variant max-w-lg">
                            Notice a pothole or a broken streetlight? Report it in seconds. CivicPulse connects citizens directly with local officials to fix community issues faster.
                        </p>
    <div className="flex flex-col sm:flex-row gap-md">
    <button className="bg-primary text-white px-xl py-md rounded-lg font-title-lg shadow-lg hover:shadow-xl transition-all" onClick={() => navigate("/report-issue")}>
                                Report an Issue
                            </button>
    <button className="bg-white border border-outline-variant text-on-surface px-xl py-md rounded-lg font-title-lg hover:bg-surface-container transition-all" onClick={() => navigate("/dashboard")}>
                                View Dashboard
                            </button>
    </div>
    </div>
    <div className="relative lg:h-[500px] flex items-center justify-center">
    <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform rotate-2">
    <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrioeU50UaBRlhcFoDXU7CPnXp5UW1D1SaVV3amlr_tR45WJGDEpvCIwzN_LdWAvIBKfZUIVK9G-ktnb52j53zq3Smct_ImriMirIUelgdK7WuK9FX7s_4THcVFfWlJ8-ioOHVgosBUfrXnsB78vdoiJt-p8NbM6fmuzhcz5TLLZtwQdWbW1dJLTELTsSfsPFfp7wZh6wveCdbsezR8WXaOrItocSulvrX6D2jeLVqw-2HkkngN3Un"/>
    </div>
    {/* Decorative floating element */}
    <div className="absolute -bottom-8 -left-8 bg-white p-md rounded-xl shadow-xl border border-outline-variant max-w-[200px] animate-bounce">
    <div className="flex items-center gap-sm">
    <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center">
    <span className="material-symbols-outlined text-on-secondary-container text-sm">check_circle</span>
    </div>
    <span className="text-label-md font-bold text-on-surface">Resolved: 2m ago</span>
    </div>
    </div>
    </div>
    </div>
    </section>
    {/* Stats Section */}
    <section className="max-w-container-max mx-auto px-gutter py-2xl">
    <div className="grid grid-cols-2 md:grid-cols-4 gap-md md:gap-lg">
    <div className="stat-card bg-white p-lg rounded-xl border border-outline-variant text-center">
    <p className="text-caption text-on-surface-variant mb-xs">Total Reports</p>
    <h3 className="text-headline-lg font-headline-lg text-primary">12,482</h3>
    </div>
    <div className="stat-card bg-white p-lg rounded-xl border border-outline-variant text-center">
    <p className="text-caption text-on-surface-variant mb-xs">Resolved</p>
    <h3 className="text-headline-lg font-headline-lg text-secondary">8,210</h3>
    </div>
    <div className="stat-card bg-white p-lg rounded-xl border border-outline-variant text-center">
    <p className="text-caption text-on-surface-variant mb-xs">Pending</p>
    <h3 className="text-headline-lg font-headline-lg text-tertiary">4,272</h3>
    </div>
    <div className="stat-card bg-white p-lg rounded-xl border border-outline-variant text-center">
    <p className="text-caption text-on-surface-variant mb-xs">Communities</p>
    <h3 className="text-headline-lg font-headline-lg text-on-surface">142</h3>
    </div>
    </div>
    </section>
    {/* How It Works */}
    <section className="bg-surface-container py-3xl">
    <div className="max-w-container-max mx-auto px-gutter">
    <div className="text-center mb-2xl">
    <h2 className="text-headline-lg font-headline-lg mb-sm">How It Works</h2>
    <p className="text-body-lg text-on-surface-variant">Simple steps to make your voice heard</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-2xl">
    <div className="text-center space-y-md">
    <div className="w-16 h-16 bg-primary-container text-white rounded-full flex items-center justify-center mx-auto text-headline-md mb-md">1</div>
    <h4 className="text-title-lg font-title-lg">Capture</h4>
    <p className="text-body-md text-on-surface-variant">Take a photo of the issue directly through our app or website.</p>
    </div>
    <div className="text-center space-y-md">
    <div className="w-16 h-16 bg-primary-container text-white rounded-full flex items-center justify-center mx-auto text-headline-md mb-md">2</div>
    <h4 className="text-title-lg font-title-lg">Locate</h4>
    <p className="text-body-md text-on-surface-variant">Tag the precise location on our map so crews know exactly where to go.</p>
    </div>
    <div className="text-center space-y-md">
    <div className="w-16 h-16 bg-primary-container text-white rounded-full flex items-center justify-center mx-auto text-headline-md mb-md">3</div>
    <h4 className="text-title-lg font-title-lg">Report</h4>
    <p className="text-body-md text-on-surface-variant">Submit your report and track real-time progress until it's resolved.</p>
    </div>
    </div>
    </div>
    </section>
    {/* Categories Grid (Bento Style) */}
    <section className="max-w-container-max mx-auto px-gutter py-3xl">
    <div className="flex flex-col md:flex-row justify-between items-end gap-md mb-xl">
    <div>
    <h2 className="text-headline-lg font-headline-lg">Common Issues</h2>
    <p className="text-body-lg text-on-surface-variant">Quickly report standard community problems</p>
    </div>
    <button className="text-primary font-label-md flex items-center gap-xs hover:underline" onClick={() => navigate("/dashboard")}>
                        View all categories <span className="material-symbols-outlined">arrow_forward</span>
    </button>
    </div>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-md">
    <div className="bg-white border border-outline-variant p-lg rounded-xl flex flex-col items-center justify-center text-center group cursor-pointer hover:border-primary transition-all">
    <span className="material-symbols-outlined text-4xl text-on-surface-variant group-hover:text-primary mb-md transition-colors">lightbulb</span>
    <span className="font-title-lg">Street Lights</span>
    </div>
    <div className="bg-white border border-outline-variant p-lg rounded-xl flex flex-col items-center justify-center text-center group cursor-pointer hover:border-primary transition-all">
    <span className="material-symbols-outlined text-4xl text-on-surface-variant group-hover:text-primary mb-md transition-colors">minor_crash</span>
    <span className="font-title-lg">Potholes</span>
    </div>
    <div className="bg-white border border-outline-variant p-lg rounded-xl flex flex-col items-center justify-center text-center group cursor-pointer hover:border-primary transition-all">
    <span className="material-symbols-outlined text-4xl text-on-surface-variant group-hover:text-primary mb-md transition-colors">delete</span>
    <span className="font-title-lg">Garbage</span>
    </div>
    <div className="bg-white border border-outline-variant p-lg rounded-xl flex flex-col items-center justify-center text-center group cursor-pointer hover:border-primary transition-all">
    <span className="material-symbols-outlined text-4xl text-on-surface-variant group-hover:text-primary mb-md transition-colors">water_drop</span>
    <span className="font-title-lg">Leaks</span>
    </div>
    </div>
    </section>
    {/* Recent Reports List */}
    <section className="max-w-container-max mx-auto px-gutter pb-3xl">
    <h2 className="text-headline-lg font-headline-lg mb-xl">Recent Activity</h2>
    <div className="bg-white border border-outline-variant rounded-2xl overflow-hidden divide-y divide-outline-variant">
    {/* Report Item 1 */}
    <div className="p-md md:p-lg flex flex-col md:flex-row items-start md:items-center gap-md hover:bg-surface-container-low transition-colors">
    <div className="w-16 h-16 rounded-lg bg-surface-container-highest overflow-hidden flex-shrink-0">
    <img className="w-full h-full object-cover" data-alt="A close-up high-quality photo of a large asphalt pothole on a residential street during a bright overcast day. The surrounding road shows cracks and weathering, emphasizing a need for civic maintenance. The image follows a professional, clean, urban-utility aesthetic with muted tones and sharp focus." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDloWFB0cH4TsdrYklB1NXVWRWuKBk-2kDFDwTSz-gwNvzpiUscVTbgUVluFw2xjcSFMO6GZvjhScOapMGuxPnMff9_-z9Z_U4JaZUroxQ6iMXws-ZwNMr0BGxo4CRY7NU371DsUI02Ihdxzr4PxNlRcHbxjEScKNWREHqKIGG1TYKZ9tRk-vIKHchS0tA-udny8daSjCPFhqFvKoJooO4Va7_-tvrRCeJ7jS-KA9E7EduT-oecAgg4"/>
    </div>
    <div className="flex-grow">
    <h5 className="text-title-lg font-title-lg">Deep Pothole on Oak Street</h5>
    <p className="text-body-md text-on-surface-variant">Reported near Central Park entrance • 2 hours ago</p>
    </div>
    <div className="flex items-center gap-md w-full md:w-auto justify-between md:justify-end">
    <span className="px-md py-xs bg-error-container text-on-error-container rounded-full text-label-md font-bold uppercase">Pending</span>
    <button className="material-symbols-outlined text-on-surface-variant">chevron_right</button>
    </div>
    </div>
    {/* Report Item 2 */}
    <div className="p-md md:p-lg flex flex-col md:flex-row items-start md:items-center gap-md hover:bg-surface-container-low transition-colors">
    <div className="w-16 h-16 rounded-lg bg-surface-container-highest overflow-hidden flex-shrink-0">
    <img className="w-full h-full object-cover" data-alt="A brightly lit urban scene featuring a modern metal trash bin overflowing with cardboard boxes and clean recyclables. The background shows a clean city sidewalk with soft bokeh lighting. The overall mood is utilitarian and civic-focused, maintaining a clean light-mode design language with high contrast and clear details." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9otRgJCcdEj5ci9xpf6IcQJ3ucJZ92XYcq4-tB4JMK4go-JLqutuXmoQsU6ZPHS_wRaRas6g7AWCBqjMr2mInoNCMam7F51WedmqOFQu3TTk8-W5ChZRcbUQFvVdSQJSQv-SRMsaxrtV_g4D5aTHdDmANbAOg-p49FhTYWnqDj3r-O-RmOLq-2jan8-XnkI8_N9qattyIlhinfFh-bbJQXlGNqUOwdwW_T389588wUDVhVXyJTHY7"/>
    </div>
    <div className="flex-grow">
    <h5 className="text-title-lg font-title-lg">Overflowing Public Bin</h5>
    <p className="text-body-md text-on-surface-variant">Corner of 5th and Madison • 4 hours ago</p>
    </div>
    <div className="flex items-center gap-md w-full md:w-auto justify-between md:justify-end">
    <span className="px-md py-xs bg-secondary-container text-on-secondary-container rounded-full text-label-md font-bold uppercase">Resolved</span>
    <button className="material-symbols-outlined text-on-surface-variant">chevron_right</button>
    </div>
    </div>
    {/* Report Item 3 */}
    <div className="p-md md:p-lg flex flex-col md:flex-row items-start md:items-center gap-md hover:bg-surface-container-low transition-colors">
    <div className="w-16 h-16 rounded-lg bg-surface-container-highest overflow-hidden flex-shrink-0">
    <img className="w-full h-full object-cover" data-alt="A daytime shot of a tall, modern minimalist streetlight in a suburban neighborhood that appears damaged or leaning slightly. The sky is a clear pale blue. The image style is professional architectural photography with a focus on community infrastructure and public safety, using a bright and crisp visual palette." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDILRG_ImdRQ9ZouGrK4Zk27akshDW7d0vW61gHdgzti-JIrJ4a2lr8ZVonOHGw2ULVMwWjWQq9t8faBhAMfTY5p6TJLJ9DRHRFj_VsyXACuweMy-K0wv_jhF2YhcSR6O089AT5BAsl7A2UEGLMI4YG9SpUnrMM7E-0Pvgv1AvL0E3rKh5ORAxq3A896m7csOYzAnB5e6DXZPk3BbxHazCCjySgl7pJkYH06gxGOrKzjeOVkBUjrkEI"/>
    </div>
    <div className="flex-grow">
    <h5 className="text-title-lg font-title-lg">Flickering Streetlight</h5>
    <p className="text-body-md text-on-surface-variant">Sunset Blvd Residential Area • 1 day ago</p>
    </div>
    <div className="flex items-center gap-md w-full md:w-auto justify-between md:justify-end">
    <span className="px-md py-xs bg-surface-container-high text-on-surface-variant rounded-full text-label-md font-bold uppercase">In Progress</span>
    <button className="material-symbols-outlined text-on-surface-variant">chevron_right</button>
    </div>
    </div>
    </div>
    <div className="mt-md text-center">
    <button className="bg-white border border-outline-variant text-primary px-xl py-sm rounded-lg font-label-md hover:bg-surface-container transition-all" onClick={() => navigate("/dashboard")}>
                        View All Recent Activity
                    </button>
    </div>
    </section>
    </main>
  );
}
