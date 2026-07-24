import { NavLink } from "react-router-dom";

const items = [
  { label: "Home", icon: "home", to: "/" },
  { label: "Report", icon: "add_circle", to: "/report-issue" },
  { label: "Dashboard", icon: "dashboard", to: "/dashboard" },
  { label: "Profile", icon: "person", to: "/profile" },
];

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-2 md:hidden bg-surface border-t border-outline-variant shadow-lg rounded-t-xl">
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            isActive
              ? "flex flex-col items-center justify-center text-primary font-bold"
              : "flex flex-col items-center justify-center text-on-surface-variant"
          }
        >
          <span className="material-symbols-outlined" data-icon={item.icon}>
            {item.icon}
          </span>
          <span className="text-label-md font-label-md">{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
