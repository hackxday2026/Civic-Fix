import { useNavigate } from "react-router-dom";

export default function ReportSubmitted() {
  const navigate = useNavigate();

  return (
    <main className="flex-grow pt-32 pb-xl px-gutter relative min-h-screen">
      <div className="success-blob"></div>
      <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
        {/* Animated Success Icon Container */}
        <div className="relative mb-xl">
          <div className="w-24 h-24 bg-secondary-container rounded-full flex items-center justify-center animate-bounce">
            <span 
              className="material-symbols-outlined text-[48px] text-on-secondary-container"
              data-icon="check_circle"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              check_circle
            </span>
          </div>
          <div className="absolute inset-0 w-24 h-24 border-4 border-secondary rounded-full animate-ping opacity-25"></div>
        </div>

        <h1 className="font-headline-lg text-headline-lg mb-sm text-on-surface">Thank You!</h1>
        <p className="text-body-lg font-body-lg text-on-surface-variant mb-xl">
          Your civic report has been successfully submitted and logged in our system. Together, we're
          building a better city.
        </p>

        {/* Bento Detail Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-md w-full text-left mb-2xl">
          {/* ID & Status Card */}
          <div className="bento-card p-lg flex flex-col justify-between shadow-sm">
            <div>
              <span className="font-label-md text-label-md text-outline uppercase tracking-wider">
                Report Identity
              </span>
              <h3 className="font-title-lg text-title-lg mt-xs">#CP-88429-2024</h3>
            </div>
            <div className="mt-lg">
              <div className="inline-flex items-center px-md py-xs rounded-full bg-secondary-container text-on-secondary-container font-label-md text-label-md">
                <span className="w-2 h-2 rounded-full bg-secondary mr-sm"></span>
                Pending Review
              </div>
            </div>
          </div>

          {/* Timeline Card */}
          <div className="bento-card p-lg shadow-sm">
            <span className="font-label-md text-label-md text-outline uppercase tracking-wider">
              Expected Timeline
            </span>
            <div className="mt-md space-y-md">
              <div className="flex items-center gap-md">
                <span className="material-symbols-outlined text-primary" data-icon="timer">
                  timer
                </span>
                <div>
                  <p className="font-body-md font-bold">24-48 Hours</p>
                  <p className="text-caption text-on-surface-variant">Estimated initial assessment</p>
                </div>
              </div>
              <div className="flex items-center gap-md">
                <span className="material-symbols-outlined text-primary" data-icon="visibility">
                  visibility
                </span>
                <div>
                  <p className="font-body-md font-bold">Priority Status</p>
                  <p className="text-caption text-on-surface-variant">Assigned to Municipal Works</p>
                </div>
              </div>
            </div>
          </div>

          {/* Location Map Card */}
          <div className="bento-card p-lg md:col-span-2 overflow-hidden h-64 relative group shadow-sm">
            <div className="absolute top-lg left-lg z-10">
              <span className="font-label-md text-label-md text-outline uppercase tracking-wider bg-white/80 backdrop-blur px-sm py-1 rounded">
                Incident Location
              </span>
              <h4 className="font-body-lg font-bold text-on-surface mt-xs drop-shadow-sm">
                Ratna Park, Kathmandu
              </h4>
            </div>
            <div className="absolute inset-0 w-full h-full grayscale-[0.5] group-hover:grayscale-0 transition-all duration-700">
              <iframe
                title="incident-location-map"
                className="w-full h-full border-0 pointer-events-none"
                loading="lazy"
                src="https://www.openstreetmap.org/export/embed.html?bbox=85.3050,27.7000,85.3200,27.7100&layer=mapnik&marker=27.7050,85.3130"
              />
            </div>
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-md w-full justify-center">
          <button
            className="bg-primary text-on-primary px-xl py-md rounded-lg font-title-lg flex items-center justify-center gap-sm hover:bg-primary-container transition-all active:scale-95"
            onClick={() => navigate("/issue-details")}
          >
            <span className="material-symbols-outlined" data-icon="query_stats">
              query_stats
            </span>
            Track Report
          </button>
          <button
            className="bg-surface border border-outline-variant text-on-surface px-xl py-md rounded-lg font-title-lg flex items-center justify-center gap-sm hover:bg-surface-container transition-all active:scale-95"
            onClick={() => navigate("/report-issue")}
          >
            <span className="material-symbols-outlined" data-icon="add_box">
              add_box
            </span>
            Report Another
          </button>
          <button
            className="bg-transparent text-on-surface-variant px-xl py-md rounded-lg font-title-lg flex items-center justify-center gap-sm hover:text-primary transition-all active:scale-95"
            onClick={() => navigate("/")}
          >
            <span className="material-symbols-outlined" data-icon="home">
              home
            </span>
            Back Home
          </button>
        </div>
      </div>
    </main>
  );
}