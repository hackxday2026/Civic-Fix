import { NavLink, useNavigate } from "react-router-dom";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Report Issue", to: "/report-issue" },
  { label: "Dashboard", to: "/dashboard" },
  { label: "About", to: "/about" },
  { label: "Admin", to: "/admin-dashboard" },
];

export default function Header() {
  const navigate = useNavigate();

  return (
    <header className="bg-surface border-b border-outline-variant fixed top-0 z-50 w-full">
      <nav className="flex justify-between items-center w-full px-gutter max-w-container-max mx-auto h-16">
        <div className="flex items-center gap-md">
          <span className="text-headline-md font-headline-md font-bold text-primary">
            CivicFix
          </span>
        </div>
        <div className="hidden md:flex items-center gap-xl">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                isActive
                  ? "text-primary border-b-2 border-primary pb-1 font-label-md"
                  : "text-on-surface-variant hover:text-primary transition-colors font-label-md"
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
        <div className="flex items-center gap-md">
          <button
            className="bg-primary text-white px-md py-sm rounded-lg font-label-md hover:opacity-90 active:scale-95 transition-all"
            onClick={() => navigate("/report-issue")}
          >
            Report an Issue
          </button>
        </div>
      </nav>
    </header>
  );
}
