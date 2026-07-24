import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <main className="max-w-container-max mx-auto px-gutter py-xl">
    {/* Header & Search/Filters Section */}
    <div className="flex flex-col gap-lg mb-2xl">
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-md">
    <div>
    <h1 className="font-headline-lg text-headline-lg text-on-surface">Community Dashboard</h1>
    <p className="text-body-lg text-on-surface-variant mt-xs">Real-time status of civic improvements and issue resolutions.</p>
    </div>
    <div className="flex gap-sm">
    <button className="bg-surface border border-outline-variant text-on-surface-variant px-md py-sm rounded-lg flex items-center gap-xs hover:bg-surface-container-low transition-colors">
    <span className="material-symbols-outlined text-[20px]">download</span>
    <span className="text-label-md font-label-md">Export CSV</span>
    </button>
    </div>
    </div>
    {/* Bento Filter Bar */}
    <div className="grid grid-cols-1 md:grid-cols-12 gap-md items-center bg-white p-md rounded-xl border border-outline-variant shadow-sm">
    <div className="md:col-span-4 relative">
    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">search</span>
    <input className="w-full pl-10 pr-4 py-sm border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary focus:border-primary bg-surface-bright text-body-md outline-none" placeholder="Search by ID or description..." type="text"/>
    </div>
    <div className="md:col-span-2">
    <select className="w-full py-sm border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary bg-surface-bright text-body-md font-label-md outline-none px-3">
    <option>All Status</option>
    <option>Pending</option>
    <option>In Progress</option>
    <option>Resolved</option>
    </select>
    </div>
    <div className="md:col-span-2">
    <select className="w-full py-sm border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary bg-surface-bright text-body-md font-label-md outline-none px-3">
    <option>All Categories</option>
    <option>Pothole</option>
    <option>Lighting</option>
    <option>Waste</option>
    <option>Infrastructure</option>
    </select>
    </div>
    <div className="md:col-span-2">
    <select className="w-full py-sm border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary bg-surface-bright text-body-md font-label-md outline-none px-3">
    <option>All Wards</option>
    <option>Ward 1 (Downtown)</option>
    <option>Ward 2 (North)</option>
    <option>Ward 3 (East)</option>
    </select>
    </div>
    <div className="md:col-span-2">
    <select className="w-full py-sm border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary bg-surface-bright text-body-md font-label-md outline-none px-3">
    <option>Sort by: Newest</option>
    <option>Oldest</option>
    <option>High Priority</option>
    </select>
    </div>
    </div>
    </div>
    {/* Stats Grid */}
    <div className="grid grid-cols-2 md:grid-cols-4 gap-lg mb-2xl">
    <div className="bg-white p-lg rounded-xl border border-outline-variant shadow-sm flex flex-col gap-xs transition-transform hover:scale-[1.02]">
    <div className="flex items-center justify-between">
    <span className="text-on-surface-variant font-label-md text-label-md">Pending</span>
    <span className="material-symbols-outlined text-outline text-[20px]">schedule</span>
    </div>
    <span className="font-headline-lg text-headline-lg text-on-surface">124</span>
    <span className="text-caption font-caption text-error flex items-center gap-xs">
    <span className="material-symbols-outlined text-[14px]">trending_up</span>
                        +12% this week
                    </span>
    </div>
    <div className="bg-white p-lg rounded-xl border border-outline-variant shadow-sm flex flex-col gap-xs transition-transform hover:scale-[1.02]">
    <div className="flex items-center justify-between">
    <span className="text-on-surface-variant font-label-md text-label-md">In Progress</span>
    <span className="material-symbols-outlined text-primary text-[20px]">engineering</span>
    </div>
    <span className="font-headline-lg text-headline-lg text-on-surface">42</span>
    <span className="text-caption font-caption text-secondary flex items-center gap-xs">
    <span className="material-symbols-outlined text-[14px]">check</span>
                        Active efforts
                    </span>
    </div>
    <div className="bg-white p-lg rounded-xl border border-outline-variant shadow-sm flex flex-col gap-xs transition-transform hover:scale-[1.02]">
    <div className="flex items-center justify-between">
    <span className="text-on-surface-variant font-label-md text-label-md">Resolved</span>
    <span className="material-symbols-outlined text-secondary text-[20px]">verified</span>
    </div>
    <span className="font-headline-lg text-headline-lg text-on-surface">892</span>
    <span className="text-caption font-caption text-secondary flex items-center gap-xs">
    <span className="material-symbols-outlined text-[14px]">arrow_upward</span>
                        98% success rate
                    </span>
    </div>
    <div className="bg-white p-lg rounded-xl border border-outline-variant shadow-sm flex flex-col gap-xs transition-transform hover:scale-[1.02]">
    <div className="flex items-center justify-between">
    <span className="text-on-surface-variant font-label-md text-label-md">Total Reports</span>
    <span className="material-symbols-outlined text-outline text-[20px]">database</span>
    </div>
    <span className="font-headline-lg text-headline-lg text-on-surface">1,058</span>
    <span className="text-caption font-caption text-on-surface-variant">Lifetime issues</span>
    </div>
    </div>
    {/* Main Content: Data Table */}
    <div className="bg-white rounded-xl border border-outline-variant shadow-sm overflow-hidden">
    <div className="p-lg border-b border-outline-variant flex justify-between items-center bg-surface-bright">
    <h2 className="font-title-lg text-title-lg text-on-surface">Recent Reports</h2>
    <div className="flex gap-sm">
    <button className="p-xs hover:bg-surface-container rounded-full text-on-surface-variant">
    <span className="material-symbols-outlined">refresh</span>
    </button>
    <button className="p-xs hover:bg-surface-container rounded-full text-on-surface-variant">
    <span className="material-symbols-outlined">more_vert</span>
    </button>
    </div>
    </div>
    <div className="overflow-x-auto custom-scrollbar">
    <table className="w-full text-left border-collapse">
    <thead className="bg-surface-container-lowest text-on-surface-variant uppercase text-[11px] font-bold tracking-wider">
    <tr>
    <th className="px-lg py-md border-b border-outline-variant">Photo</th>
    <th className="px-lg py-md border-b border-outline-variant">Issue Description</th>
    <th className="px-lg py-md border-b border-outline-variant">Category</th>
    <th className="px-lg py-md border-b border-outline-variant">Ward</th>
    <th className="px-lg py-md border-b border-outline-variant">Date Reported</th>
    <th className="px-lg py-md border-b border-outline-variant">Status</th>
    <th className="px-lg py-md border-b border-outline-variant text-center">Priority</th>
    <th className="px-lg py-md border-b border-outline-variant text-right">Action</th>
    </tr>
    </thead>
    <tbody className="divide-y divide-outline-variant">
    {/* Table Row 1 */}
    <tr className="hover:bg-surface-container-low transition-colors group">
    <td className="px-lg py-md">
    <div className="w-12 h-12 rounded-lg bg-surface overflow-hidden border border-outline-variant">
    <img className="w-full h-full object-cover" data-alt="A detailed, close-up photograph of a deep pothole on an asphalt urban street, showing rough textures and crumbled edges. The lighting is bright afternoon sun, creating high contrast. Professional civic documentation style, using a clean blue and white palette consistent with a modern city dashboard." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDA0C2eHRe0PNT6277AgqB2j5d8o0-9-RpmA5g7g1JWWtSFlwlnSMofOYdiprOhFGItWwhlw7qSd6pk3IRvnFA6Tn_RX_qoZTIdyVg6fw5R2YGJB_usA8xXVMnVOs4vJP8b_Oh2beu4fAVSctRM4fECrwITw-Lg311cCz5mluByZlHf5gQflc-Em_Jvqx6SAnRfTottrSPi0WMOUm9R2WvOWqm_pbqTmD1tpOMgxbHP2D8VhNUa3X2"/>
    </div>
    </td>
    <td className="px-lg py-md">
    <div className="flex flex-col">
    <span className="font-semibold text-on-surface">Pothole on Main St.</span>
    <span className="text-caption text-on-surface-variant truncate max-w-[200px]">Severe road damage near crossing...</span>
    </div>
    </td>
    <td className="px-lg py-md">
    <span className="bg-surface-container-high text-on-surface px-sm py-xs rounded-full text-[12px] font-medium">Roads</span>
    </td>
    <td className="px-lg py-md text-on-surface-variant">Ward 1</td>
    <td className="px-lg py-md text-on-surface-variant">Oct 24, 2023</td>
    <td className="px-lg py-md">
    <span className="bg-[#ffdad6] text-[#ba1a1a] px-sm py-xs rounded-full text-[12px] font-bold flex items-center w-fit gap-xs">
    <span className="w-1.5 h-1.5 rounded-full bg-[#ba1a1a]"></span>
                                        Pending
                                    </span>
    </td>
    <td className="px-lg py-md">
    <div className="flex justify-center">
    <span className="text-error font-bold text-label-md">High</span>
    </div>
    </td>
    <td className="px-lg py-md text-right">
    <button className="text-primary font-bold hover:underline" onClick={() => navigate("/issue-details")}>View</button>
    </td>
    </tr>
    {/* Table Row 2 */}
    <tr className="hover:bg-surface-container-low transition-colors group">
    <td className="px-lg py-md">
    <div className="w-12 h-12 rounded-lg bg-surface overflow-hidden border border-outline-variant">
    <img className="w-full h-full object-cover" data-alt="A modern LED street lamp post in a clean suburban park at dusk, with its light flickering against a soft violet sky. The scene is shot with a shallow depth of field, emphasizing the sleek industrial design of the civic infrastructure. Corporate minimalist aesthetic with soft lighting." src="https://lh3.googleusercontent.com/aida-public/AB6AXuA952EwFA_zGiiyceyvWaX81OdVOcc85ZwZUiyToawsYGj1ahujNrgRfHz6KdOK0L4v96R3msIEHNe5o32YEPI9tF9ir-yr8jCbm_qIReQeBfQWCKMe46AU4i-sJ99z-IY2UHIxxCqna3XWsvUJ1li7b65T-0jwFptbCbzJUu3LtzgT3NKf0YcfnWm0OhE6cctpOsQmPxyGJQDNqXbtcC1iwUIny9Ty5uL9EpWAzTaz-nT7jBO0WqQs"/>
    </div>
    </td>
    <td className="px-lg py-md">
    <div className="flex flex-col">
    <span className="font-semibold text-on-surface">Broken Street Light</span>
    <span className="text-caption text-on-surface-variant truncate max-w-[200px]">Flickering lamp near playground area.</span>
    </div>
    </td>
    <td className="px-lg py-md">
    <span className="bg-surface-container-high text-on-surface px-sm py-xs rounded-full text-[12px] font-medium">Utilities</span>
    </td>
    <td className="px-lg py-md text-on-surface-variant">Ward 3</td>
    <td className="px-lg py-md text-on-surface-variant">Oct 22, 2023</td>
    <td className="px-lg py-md">
    <span className="bg-surface-container text-primary px-sm py-xs rounded-full text-[12px] font-bold flex items-center w-fit gap-xs">
    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                                        In Progress
                                    </span>
    </td>
    <td className="px-lg py-md">
    <div className="flex justify-center">
    <span className="text-tertiary font-bold text-label-md">Medium</span>
    </div>
    </td>
    <td className="px-lg py-md text-right">
    <button className="text-primary font-bold hover:underline" onClick={() => navigate("/issue-details")}>View</button>
    </td>
    </tr>
    {/* Table Row 3 */}
    <tr className="hover:bg-surface-container-low transition-colors group">
    <td className="px-lg py-md">
    <div className="w-12 h-12 rounded-lg bg-surface overflow-hidden border border-outline-variant">
    <img className="w-full h-full object-cover" data-alt="A tidy, green public space with a newly emptied and cleaned waste bin, surrounded by lush green grass in a public park. The morning sun illuminates the scene with warm, soft light. High-end civic photography showing a well-maintained urban environment in a professional blue-tinted style." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSDxf8B9IhY24ALTeICQCLXmzKFVaq-BST411HqTA6zGhA8NcL6FmMstnK5GwvAsnHAX2SSbeUAdkaeOlKU5_DouWcgpycvmVUVeB9PX5ouBQDoZ5S-MmxJjXNVLovqwf8PhIhC7k2E2zQ1HiFxfW2HCt_JCjiBntIUk6XgPdFYgaKcZ8pz-iSf-2ww-IfgfYd6NDrzOa0ccAvQd5OeMeC2CreSHnUuDyyPJja1Xr6vfwEbFPx0-eR"/>
    </div>
    </td>
    <td className="px-lg py-md">
    <div className="flex flex-col">
    <span className="font-semibold text-on-surface">Overflowing Trash</span>
    <span className="text-caption text-on-surface-variant truncate max-w-[200px]">Regular pickup missed at Central Park.</span>
    </div>
    </td>
    <td className="px-lg py-md">
    <span className="bg-surface-container-high text-on-surface px-sm py-xs rounded-full text-[12px] font-medium">Waste</span>
    </td>
    <td className="px-lg py-md text-on-surface-variant">Ward 1</td>
    <td className="px-lg py-md text-on-surface-variant">Oct 20, 2023</td>
    <td className="px-lg py-md">
    <span className="bg-secondary-container text-on-secondary-container px-sm py-xs rounded-full text-[12px] font-bold flex items-center w-fit gap-xs">
    <span className="w-1.5 h-1.5 rounded-full bg-on-secondary-container"></span>
                                        Resolved
                                    </span>
    </td>
    <td className="px-lg py-md">
    <div className="flex justify-center">
    <span className="text-secondary font-bold text-label-md">Low</span>
    </div>
    </td>
    <td className="px-lg py-md text-right">
    <button className="text-primary font-bold hover:underline" onClick={() => navigate("/issue-details")}>View</button>
    </td>
    </tr>
    {/* Table Row 4 */}
    <tr className="hover:bg-surface-container-low transition-colors group">
    <td className="px-lg py-md">
    <div className="w-12 h-12 rounded-lg bg-surface overflow-hidden border border-outline-variant">
    <img className="w-full h-full object-cover" data-alt="A colorful graffiti mural on a concrete wall in a vibrant urban neighborhood, showing detailed artistic brushstrokes. The image is captured with professional clarity and balanced lighting, emphasizing the details of the paint. The aesthetic is clean and documentary-style, suitable for a government dashboard." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDthYARCyqe_j6wWJmyC22ACpdnruX_LBL63jlLGQmNz7rB-WStXed6ABo7ftadpc7kJ_Ox6ny6KnLU5AqMUaRpmj49FqD_DNzi-p0TGqM7g66GH4d61zwnG302ZofLmQrwR2QE8dmj6NwmLXWDOSZWtJXG0wGKnsoSQtcyxAnHIQIv0a_JcZbXzDgNea2DGiix07tocRYqaFVezj6VJTVfx239Z8SDKXphw2CesLVKcfyCY1gQnEId"/>
    </div>
    </td>
    <td className="px-lg py-md">
    <div className="flex flex-col">
    <span className="font-semibold text-on-surface">Graffiti Removal</span>
    <span className="text-caption text-on-surface-variant truncate max-w-[200px]">New tags on community center wall.</span>
    </div>
    </td>
    <td className="px-lg py-md">
    <span className="bg-surface-container-high text-on-surface px-sm py-xs rounded-full text-[12px] font-medium">Sanitation</span>
    </td>
    <td className="px-lg py-md text-on-surface-variant">Ward 2</td>
    <td className="px-lg py-md text-on-surface-variant">Oct 19, 2023</td>
    <td className="px-lg py-md">
    <span className="bg-[#ffdad6] text-[#ba1a1a] px-sm py-xs rounded-full text-[12px] font-bold flex items-center w-fit gap-xs">
    <span className="w-1.5 h-1.5 rounded-full bg-[#ba1a1a]"></span>
                                        Pending
                                    </span>
    </td>
    <td className="px-lg py-md">
    <div className="flex justify-center">
    <span className="text-tertiary font-bold text-label-md">Medium</span>
    </div>
    </td>
    <td className="px-lg py-md text-right">
    <button className="text-primary font-bold hover:underline" onClick={() => navigate("/issue-details")}>View</button>
    </td>
    </tr>
    </tbody>
    </table>
    </div>
    {/* Pagination */}
    <div className="px-lg py-md flex items-center justify-between bg-surface-container-lowest border-t border-outline-variant">
    <span className="text-caption text-on-surface-variant">Showing 1 to 4 of 1,058 results</span>
    <div className="flex gap-xs">
    <button className="px-md py-xs rounded-lg border border-outline-variant text-label-md font-label-md hover:bg-surface-container-low transition-colors disabled:opacity-50" disabled="">
                            Previous
                        </button>
    <button className="px-md py-xs rounded-lg bg-primary text-on-primary text-label-md font-label-md hover:opacity-90 transition-all">
                            1
                        </button>
    <button className="px-md py-xs rounded-lg border border-outline-variant text-label-md font-label-md hover:bg-surface-container-low transition-colors">
                            2
                        </button>
    <button className="px-md py-xs rounded-lg border border-outline-variant text-label-md font-label-md hover:bg-surface-container-low transition-colors">
                            3
                        </button>
    <button className="px-md py-xs rounded-lg border border-outline-variant text-label-md font-label-md hover:bg-surface-container-low transition-colors">
                            Next
                        </button>
    </div>
    </div>
    </div>
    </main>
  );
}
