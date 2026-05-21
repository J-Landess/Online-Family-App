import { useState } from "react";
import { useAppStore } from "@/store/appStore";

export function NotificationBell() {
  const notifications = useAppStore((s) => s.notifications);
  const markRead = useAppStore((s) => s.markNotificationRead);
  const [open, setOpen] = useState(false);
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="relative rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 shadow-sm hover:bg-slate-50"
        aria-expanded={open}
        aria-haspopup="dialog"
      >
        Alerts
        {unread > 0 ? (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-600 px-1 text-[10px] font-bold text-white">
            {unread > 9 ? "9+" : unread}
          </span>
        ) : null}
      </button>
      {open ? (
        <div
          className="absolute right-0 z-50 mt-2 w-[min(100vw-2rem,22rem)] rounded-xl border border-slate-200 bg-white p-2 shadow-lg"
          role="dialog"
          aria-label="Notifications"
        >
          <div className="max-h-72 space-y-1 overflow-y-auto">
            {notifications.length === 0 ? (
              <p className="px-2 py-4 text-center text-sm text-slate-500">No notifications yet.</p>
            ) : (
              notifications.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => {
                    if (!n.read) markRead(n.id);
                  }}
                  className={[
                    "w-full rounded-lg px-3 py-2 text-left text-sm",
                    n.read ? "text-slate-600" : "bg-slate-50 font-medium text-slate-900",
                  ].join(" ")}
                >
                  <div className="text-xs uppercase tracking-wide text-slate-400">{n.kind}</div>
                  <div>{n.title}</div>
                  <div className="text-xs text-slate-500">{n.body}</div>
                </button>
              ))
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
