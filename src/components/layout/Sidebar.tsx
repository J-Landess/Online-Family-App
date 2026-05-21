import { NavLink } from "react-router-dom";
import { NotificationBell } from "@/components/ops/NotificationBell";

const links = [
  { to: "/", label: "Dashboard" },
  { to: "/calendar", label: "Calendar" },
  { to: "/car", label: "Shared car" },
  { to: "/rides", label: "Ride requests" },
  { to: "/shopping", label: "Shopping" },
  { to: "/chores", label: "Chores" },
  { to: "/budget", label: "Budget" },
  { to: "/driving", label: "Driving" },
  { to: "/health", label: "Health" },
  { to: "/caregiver", label: "Caregiver" },
  { to: "/board", label: "Family board" },
  { to: "/settings", label: "Settings" },
] as const;

export function Sidebar() {
  return (
    <aside className="hidden w-56 shrink-0 border-r border-slate-200 bg-white md:block">
      <div className="flex h-14 items-center justify-between gap-2 border-b border-slate-100 px-4">
        <span className="text-sm font-semibold tracking-tight text-slate-900">Family Dispatch</span>
        <NotificationBell />
      </div>
      <nav className="p-3" aria-label="Sidebar">
        <ul className="space-y-1">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  [
                    "block rounded-lg px-3 py-2 text-sm font-medium text-slate-700",
                    isActive ? "bg-slate-900 text-white" : "hover:bg-slate-100",
                  ].join(" ")
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
