import { Link } from "react-router-dom";

export default function IssueDetails() {
  return (
    <main className="max-w-container-max mx-auto px-gutter py-xl">
    {/* Breadcrumbs */}
    <nav className="flex items-center gap-xs mb-lg text-on-surface-variant font-caption text-caption">
    <a className="hover:text-primary" href="#">Dashboard</a>
    <span className="material-symbols-outlined text-[14px]">chevron_right</span>
    <Link className="hover:text-primary" to="/dashboard">Reports</Link>
    <span className="material-symbols-outlined text-[14px]">chevron_right</span>
    <span className="text-on-surface">Issue #CP-9421</span>
    </nav>
    {/* Hero Section */}
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg mb-2xl">
    {/* Large Image Container */}
    <div className="lg:col-span-8 group relative overflow-hidden rounded-xl bg-surface-container shadow-sm aspect-video">
    <div className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105" data-alt="A detailed wide shot of a damaged municipal water main in a clean urban environment. Water is pooling around a cracked pavement section on a modern city street. The lighting is crisp morning daylight with a professional architectural photography feel. The color palette is composed of soft blues, grays, and the vibrant blue of the city services logo nearby." style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCLDiQNQ-XarAjydDsLgl9NZIQajgmfSmJSrAiDYRI2c8o8UAGF5Kohmr7dy8OgYQUUenMaQ4hieC0RM8lLbAizOg44LwP9WTpdOPDcNwhlLfNSMF4ah37RS5qxI29KInsBFsGdKmo6tIOsgELVEXxpufbQoO_o4SNXzy_c7SNspOQC4RUsmGS-pahYjYmtoolqqoXL9hvSNqVufD1W-DxaNcFIfUxhy96c04HMf01asyx1b5KlaqeS')"}}></div>
    <div className="absolute top-md left-md">
    <span className="bg-secondary-container text-on-secondary-container px-md py-xs rounded-full text-label-md font-label-md flex items-center gap-xs">
    <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                            Verified
                        </span>
    </div>
    </div>
    {/* Header Info & Actions */}
    <div className="lg:col-span-4 flex flex-col gap-lg">
    <div className="space-y-sm">
    <h1 className="text-headline-lg font-headline-lg text-on-surface">Major Water Main Leak</h1>
    <p className="text-on-surface-variant font-body-lg text-body-lg">Reported at 1422 Oakwood Avenue, Downtown District</p>
    </div>
    {/* Action Panel */}
    <div className="bg-surface p-lg rounded-xl border border-outline-variant space-y-md">
    <p className="text-label-md font-label-md text-outline uppercase tracking-wider">Administrative Actions</p>
    <div className="grid grid-cols-1 gap-sm">
    <button className="flex items-center justify-center gap-sm bg-primary text-on-primary py-md rounded-lg font-label-md text-label-md hover:bg-primary/90 transition-colors">
    <span className="material-symbols-outlined">play_arrow</span>
                                Mark In Progress
                            </button>
    <button className="flex items-center justify-center gap-sm bg-secondary text-on-primary py-md rounded-lg font-label-md text-label-md hover:bg-secondary/90 transition-colors">
    <span className="material-symbols-outlined">check_circle</span>
                                Resolve
                            </button>
    <div className="grid grid-cols-2 gap-sm">
    <button className="flex items-center justify-center gap-sm bg-surface-container-highest text-on-surface-variant py-md rounded-lg font-label-md text-label-md hover:bg-surface-variant transition-colors border border-outline-variant">
    <span className="material-symbols-outlined">cancel</span>
                                    Reject
                                </button>
    <button className="flex items-center justify-center gap-sm bg-surface-container-highest text-on-surface-variant py-md rounded-lg font-label-md text-label-md hover:bg-surface-variant transition-colors border border-outline-variant">
    <span className="material-symbols-outlined">download</span>
                                    Export
                                </button>
    </div>
    </div>
    </div>
    {/* Reporter Info */}
    <div className="bg-surface-container-low p-lg rounded-xl flex items-center gap-md">
    <div className="w-12 h-12 rounded-full bg-outline-variant flex items-center justify-center text-on-surface-variant">
    <span className="material-symbols-outlined">person</span>
    </div>
    <div>
    <p className="text-label-md font-label-md text-on-surface">Reporter</p>
    <p className="text-body-md font-body-md text-on-surface-variant italic">Anonymous Citizen</p>
    </div>
    <div className="ml-auto text-right">
    <p className="text-label-md font-label-md text-on-surface">Date</p>
    <p className="text-body-md font-body-md text-on-surface-variant">Oct 24, 2023</p>
    </div>
    </div>
    </div>
    </div>
    {/* Bento Grid Details Section */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
    {/* Description & Timeline Column */}
    <div className="lg:col-span-2 flex flex-col gap-lg">
    {/* Description Card */}
    <div className="bg-surface p-xl rounded-xl border border-outline-variant shadow-sm">
    <h3 className="text-title-lg font-title-lg mb-md text-on-surface">Issue Description</h3>
    <p className="text-body-lg font-body-lg text-on-surface-variant leading-relaxed">
                            Significant water leakage observed coming from the pavement near the fire hydrant. The water flow is steady and has begun to erode a small section of the sidewalk. Local residents report a noticeable drop in water pressure over the last 4 hours. No immediate threat to structures, but the icing risk may increase as temperatures drop this evening.
                        </p>
    </div>
    {/* Timeline Section */}
    <div className="bg-surface p-xl rounded-xl border border-outline-variant shadow-sm relative overflow-hidden">
    <h3 className="text-title-lg font-title-lg mb-xl text-on-surface">Resolution Timeline</h3>
    <div className="flex justify-between items-start">
    {/* Step 1 */}
    <div className="timeline-step flex-1 flex flex-col items-center text-center relative z-10">
    <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-on-primary mb-sm">
    <span className="material-symbols-outlined">list_alt</span>
    </div>
    <p className="text-label-md font-label-md text-on-surface">Reported</p>
    <p className="text-caption font-caption text-on-surface-variant">Oct 24, 08:30 AM</p>
    </div>
    {/* Step 2 */}
    <div className="timeline-step flex-1 flex flex-col items-center text-center relative z-10">
    <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-on-primary mb-sm">
    <span className="material-symbols-outlined">verified</span>
    </div>
    <p className="text-label-md font-label-md text-on-surface">Verified</p>
    <p className="text-caption font-caption text-on-surface-variant">Oct 24, 09:15 AM</p>
    </div>
    {/* Step 3 */}
    <div className="timeline-step flex-1 flex flex-col items-center text-center relative z-10">
    <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center text-outline mb-sm border-2 border-outline-variant">
    <span className="material-symbols-outlined">engineering</span>
    </div>
    <p className="text-label-md font-label-md text-outline">Assigned</p>
    <p className="text-caption font-caption text-outline">Pending</p>
    </div>
    {/* Step 4 */}
    <div className="timeline-step flex-1 flex flex-col items-center text-center relative z-10">
    <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center text-outline mb-sm border-2 border-outline-variant">
    <span className="material-symbols-outlined">task_alt</span>
    </div>
    <p className="text-label-md font-label-md text-outline">Resolved</p>
    <p className="text-caption font-caption text-outline">Pending</p>
    </div>
    </div>
    </div>
    </div>
    {/* Map Column */}
    <div className="flex flex-col gap-lg">
    <div className="bg-surface rounded-xl border border-outline-variant shadow-sm overflow-hidden flex flex-col h-full min-h-[400px]">
    <div className="p-lg border-b border-outline-variant flex items-center justify-between">
    <h3 className="text-title-lg font-title-lg text-on-surface">Location Map</h3>
    <span className="text-label-md font-label-md text-primary bg-primary-fixed px-sm py-1 rounded">District 4</span>
    </div>
    <div className="flex-grow relative">
    <div className="w-full h-full bg-surface-container flex items-center justify-center" data-location="Downtown District, Oakwood Avenue" style={{}}>
    <div className="w-full h-full bg-cover bg-center" data-alt="A clean, minimalist vector map of a city intersection with a prominent blue location pin marking a specific spot. The map uses a neutral palette of light grays and off-whites, emphasizing public utility routes and district borders. High-quality professional mapping aesthetic with clear street names and civic boundaries." style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBfepZLduweMkml3qyTaU6w-8wmVKfawFdpcZnDKVqPrufFLBDlpkc-BXPRFlEYiceyBPYpVtctkigFdwst46jiAzmKpiWgHu8SMPr3VbfLDTi2lsrvr3LM0DsjvvjWGLksp8vlijKFnlz-IGw4EhXZ-WY_pYmsz4KDZORfHMrxI8Ono-g7uOM9XMyBWMcQcyjIwUuweYf7nw4nLC9uUTbOyjyzz_mPIgUBdzuRvsGNs5M9osCmVTaZ')"}}></div>
    </div>
    {/* Map Overlay Label */}
    <div className="absolute bottom-md left-md right-md bg-white/90 backdrop-blur-sm p-sm rounded-lg border border-outline-variant shadow-lg flex items-center gap-sm">
    <span className="material-symbols-outlined text-primary">location_on</span>
    <span className="text-caption font-caption text-on-surface">GPS: 40.7128° N, 74.0060° W</span>
    </div>
    </div>
    </div>
    </div>
    </div>
    </main>
  );
}
