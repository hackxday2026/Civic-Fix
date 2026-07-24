export default function Profile() {
  return (
    <main className="pt-24 pb-32 px-gutter max-w-container-max mx-auto">
    {/* Profile Header Section */}
    <div className="mb-xl">
    <h1 className="text-headline-lg font-headline-lg text-on-surface">Citizen Profile</h1>
    <p className="text-body-lg text-on-surface-variant">Manage your identity and app preferences.</p>
    </div>
    {/* Bento Layout */}
    <div className="grid grid-cols-1 md:grid-cols-12 gap-lg">
    {/* Profile Info Card */}
    <div className="md:col-span-8 bg-surface border border-outline-variant rounded-xl p-lg shadow-sm">
    <div className="flex flex-col md:flex-row gap-xl items-start md:items-center">
    <div className="relative">
    <div className="w-32 h-32 rounded-full border-4 border-surface-container overflow-hidden">
    <img className="w-full h-full object-cover" data-alt="A professional studio portrait of a friendly middle-aged man in business casual attire against a clean, soft-lit blue background. The photography style is modern and sharp, conveying reliability and civic engagement. High-key lighting with soft shadows emphasizes a trustworthy and approachable persona for a civic dashboard." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCNrf4_Rn0S3k_rWg7HIwkkzPIsUC7HjbsvoknTtSLmZ_SKeP5cINC7v9C84zVX0oQuocWcqDlYO7Q_8aOWQjY_nsKapzbdITxmP6NdJiwkzb9en5QW9ggJvt-v89OSuemfvY5J9JGW8HoSKgoVIn4eU2EGxK9neQOhOXf4edtl2Qy8EI58oVq2eVIBtHWBshlFpTqEHAuZ_jJ99qXAYgQAV_Nm25XgcrHxoCB3dVg-vED7HJA2iHxi"/>
    </div>
    <button className="absolute bottom-0 right-0 bg-primary text-on-primary p-xs rounded-full border-4 border-surface active:scale-90 transition-transform">
    <span className="material-symbols-outlined text-[20px]">edit</span>
    </button>
    </div>
    <div className="flex-1 space-y-md">
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
    <div>
    <label className="text-label-md font-label-md text-on-surface-variant block mb-xs">Full Name</label>
    <div className="text-title-lg font-title-lg text-on-surface">Marcus Thorne</div>
    </div>
    <div>
    <label className="text-label-md font-label-md text-on-surface-variant block mb-xs">Email Address</label>
    <div className="text-body-lg text-on-surface">m.thorne@example.gov</div>
    </div>
    <div>
    <label className="text-label-md font-label-md text-on-surface-variant block mb-xs">Primary Ward</label>
    <div className="text-body-lg text-on-surface">District 4 - Riverside</div>
    </div>
    <div>
    <label className="text-label-md font-label-md text-on-surface-variant block mb-xs">Member Since</label>
    <div className="text-body-lg text-on-surface">January 2023</div>
    </div>
    </div>
    </div>
    </div>
    </div>
    {/* Stats Column */}
    <div className="md:col-span-4 flex flex-col gap-md">
    <div className="bg-primary-container text-on-primary-container p-lg rounded-xl flex items-center justify-between shadow-sm">
    <div>
    <div className="text-label-md font-label-md opacity-80">Reports Submitted</div>
    <div className="text-display-lg font-display-lg">24</div>
    </div>
    <span className="material-symbols-outlined text-[48px] opacity-30">description</span>
    </div>
    <div className="bg-secondary-container text-on-secondary-container p-lg rounded-xl flex items-center justify-between shadow-sm">
    <div>
    <div className="text-label-md font-label-md opacity-80">Resolved Issues</div>
    <div className="text-display-lg font-display-lg">18</div>
    </div>
    <span className="material-symbols-outlined text-[48px] opacity-30">check_circle</span>
    </div>
    </div>
    {/* Settings Section */}
    <div className="md:col-span-12">
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
    {/* Preferences Card */}
    <div className="bg-surface border border-outline-variant rounded-xl p-lg flex flex-col gap-lg">
    <div className="flex items-center gap-sm">
    <span className="material-symbols-outlined text-primary">settings</span>
    <h2 className="text-title-lg font-title-lg">App Preferences</h2>
    </div>
    <div className="space-y-md">
    <div className="flex items-center justify-between py-xs">
    <div>
    <div className="text-body-lg font-title-lg">Dark Mode</div>
    <div className="text-caption text-on-surface-variant">Adjust UI for low-light environments</div>
    </div>
    <button className="relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none bg-outline-variant" id="dark-mode-toggle" onClick={() => document.documentElement.classList.toggle('dark')} role="switch">
    <span aria-hidden="true" className="pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out translate-x-0" id="dark-mode-slider"></span>
    </button>
    </div>
    <div className="space-y-sm">
    <label className="text-label-md font-label-md text-on-surface-variant block">Language</label>
    <select className="w-full bg-surface border border-outline rounded-lg px-md py-sm text-body-md focus:ring-2 focus:ring-primary focus:border-primary transition-all">
    <option>English (US)</option>
    <option>Spanish</option>
    <option>French</option>
    <option>Mandarin</option>
    </select>
    </div>
    </div>
    </div>
    {/* Notifications Card */}
    <div className="bg-surface border border-outline-variant rounded-xl p-lg flex flex-col gap-lg">
    <div className="flex items-center gap-sm">
    <span className="material-symbols-outlined text-primary">notifications</span>
    <h2 className="text-title-lg font-title-lg">Notifications</h2>
    </div>
    <div className="space-y-md">
    <label className="flex items-center justify-between cursor-pointer group">
    <div>
    <div className="text-body-md font-semibold">Push Notifications</div>
    <div className="text-caption text-on-surface-variant">Status updates on submitted reports</div>
    </div>
    <input defaultChecked className="w-5 h-5 text-primary rounded focus:ring-primary" type="checkbox"/>
    </label>
    <label className="flex items-center justify-between cursor-pointer group">
    <div>
    <div className="text-body-md font-semibold">Email Alerts</div>
    <div className="text-caption text-on-surface-variant">Weekly civic summaries &amp; news</div>
    </div>
    <input className="w-5 h-5 text-primary rounded focus:ring-primary" type="checkbox"/>
    </label>
    <label className="flex items-center justify-between cursor-pointer group">
    <div>
    <div className="text-body-md font-semibold">Community Comments</div>
    <div className="text-caption text-on-surface-variant">Alert when others vote on your issue</div>
    </div>
    <input defaultChecked className="w-5 h-5 text-primary rounded focus:ring-primary" type="checkbox"/>
    </label>
    </div>
    </div>
    {/* Security & Privacy */}
    <div className="bg-surface border border-outline-variant rounded-xl p-lg flex flex-col gap-lg">
    <div className="flex items-center gap-sm">
    <span className="material-symbols-outlined text-primary">security</span>
    <h2 className="text-title-lg font-title-lg">Account Security</h2>
    </div>
    <div className="space-y-md">
    <button className="w-full flex items-center justify-between p-md rounded-lg border border-outline-variant hover:bg-surface-container-low transition-colors">
    <span className="text-body-md">Change Password</span>
    <span className="material-symbols-outlined">chevron_right</span>
    </button>
    <button className="w-full flex items-center justify-between p-md rounded-lg border border-outline-variant hover:bg-surface-container-low transition-colors">
    <span className="text-body-md">Two-Factor Authentication</span>
    <span className="text-caption text-primary font-bold">DISABLED</span>
    </button>
    <button className="w-full p-md text-error text-center font-bold border border-error/20 rounded-lg hover:bg-error/5 transition-colors mt-lg">
                                    Delete Account
                                </button>
    </div>
    </div>
    </div>
    </div>
    </div>
    </main>
  );
}
