import { NavLink } from "react-router-dom";

type MobileNavLink = {
  readonly to: string;
  readonly label: string;
  readonly end?: boolean;
};

const links: readonly MobileNavLink[] = [
  { to: "/", label: "Home", end: true },
  { to: "/calendar", label: "Calendar" },
  { to: "/car", label: "Car" },
  { to: "/rides", label: "Rides" },
  { to: "/shopping", label: "Shop" },
  { to: "/chores", label: "Chores" },
  { to: "/health", label: "Health" },
  { to: "/settings", label: "More" },
];

export function BottomNav() {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
      aria-label="Primary"
    >
      <ul className="mx-auto flex max-w-xl items-stretch justify-between gap-0.5 px-1 py-1">
        {links.map((link) => (
          <li key={link.to} className="min-w-0 flex-1">
            <NavLink
              to={link.to}
              end={Boolean(link.end)}
              className={({ isActive }) =>
                [
                  "flex flex-col items-center justify-center rounded-lg px-0.5 py-2 text-[10px] font-semibold leading-tight",
                  isActive ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100",
                ].join(" ")
              }
            >
              <span className="truncate">{link.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
