import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="min-h-[calc(100vh-64px-120px)] flex items-center justify-center px-gutter py-2xl overflow-hidden relative">
    {/* Atmospheric Background Element */}
    <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
    <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[120px]"></div>
    <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] rounded-full bg-secondary/10 blur-[100px]"></div>
    </div>
    <div className="max-w-container-max w-full z-10">
    <div className="flex flex-col md:flex-row items-center justify-between gap-3xl">
    {/* Illustration & Large Text Section */}
    <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
    <div className="mb-lg relative">
    <div className="font-display-lg text-display-lg text-primary/10 select-none absolute -top-8 -left-8 md:-left-16 transform -rotate-12 scale-[2] pointer-events-none">
                                404
                            </div>
    <h1 className="font-display-lg text-display-lg text-on-surface leading-tight">
                                Lost in the <br/>
    <span className="text-primary">Civic Maze?</span>
    </h1>
    </div>
    <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md mb-xl">
                            The page you are looking for has been moved, archived, or was never part of the civic agenda. Let's get you back to the heart of the community.
                        </p>
    <div className="flex flex-wrap items-center justify-center md:justify-start gap-md">
    <Link className="inline-flex items-center gap-sm px-xl py-md bg-primary text-on-primary rounded-lg font-label-md text-label-md hover:shadow-lg transition-all active:scale-95 group" to="/">
    <span className="material-symbols-outlined" data-icon="home">home</span>
                                Go Home
                            </Link>
    <Link className="inline-flex items-center gap-sm px-xl py-md bg-surface-container border border-outline-variant text-on-surface rounded-lg font-label-md text-label-md hover:bg-surface-container-high transition-all active:scale-95" to="/report-issue">
    <span className="material-symbols-outlined" data-icon="flag">flag</span>
                                Report Issue
                            </Link>
    </div>
    </div>
    {/* Bento-Style Visual Feature */}
    <div className="w-full md:w-1/2 flex justify-center">
    <div className="relative w-full max-w-lg aspect-square">
    {/* Playful Floating Elements */}
    <div className="absolute inset-0 flex items-center justify-center">
    <div className="error-ghost w-64 h-64 md:w-80 md:h-80 bg-white rounded-3xl shadow-xl border border-outline-variant/30 flex items-center justify-center p-xl relative overflow-hidden">
    {/* Background grid for technical feel */}
    <div className="absolute inset-0 opacity-5 pointer-events-none" style={{backgroundImage: "radial-gradient(#004ac6 1px, transparent 1px)", backgroundSize: "20px 20px"}}></div>
    <div className="relative z-10 text-center">
    <div className="mb-md">
    <span className="material-symbols-outlined text-[80px] md:text-[120px] text-primary" data-icon="search_off">search_off</span>
    </div>
    <div className="px-md py-xs bg-primary-container text-on-primary-container rounded-full text-label-md font-label-md inline-block">
                                            Error Code: NOT_FOUND
                                        </div>
    </div>
    </div>
    </div>
    {/* Floating Micro-Cards */}
    <div className="absolute top-0 right-0 p-lg bg-surface-container-lowest rounded-xl shadow-lg border border-outline-variant transform translate-x-4 -translate-y-4 animate-bounce" style={{animationDuration: "4s"}}>
    <div className="flex items-center gap-sm">
    <div className="w-3 h-3 rounded-full bg-error"></div>
    <span className="font-label-md text-label-md text-on-surface">Path: /broken-link</span>
    </div>
    </div>
    <div className="absolute bottom-8 left-0 p-lg bg-secondary-container rounded-xl shadow-lg transform -translate-x-8 translate-y-4 animate-bounce" style={{animationDuration: "5s", animationDelay: "1s"}}>
    <div className="flex items-center gap-sm">
    <span className="material-symbols-outlined text-on-secondary-container" data-icon="help">help</span>
    <span className="font-label-md text-label-md text-on-secondary-container">Need Guidance?</span>
    </div>
    </div>
    </div>
    </div>
    </div>
    </div>
    </main>
  );
}
