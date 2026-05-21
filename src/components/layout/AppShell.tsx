import { Outlet } from "react-router-dom";
import { BottomNav } from "@/components/layout/BottomNav";
import { Sidebar } from "@/components/layout/Sidebar";
import { useUiStore } from "@/store/uiStore";
import { NotificationBell } from "@/components/ops/NotificationBell";
import { RealtimeBridge } from "@/features/supabase/RealtimeBridge";

export function AppShell() {
  const bigButtonMode = useUiStore((s) => s.bigButtonMode);

  return (
    <div
      className={[
        "flex min-h-dvh flex-col md:flex-row",
        bigButtonMode ? "text-lg md:text-xl" : "text-base",
      ].join(" ")}
    >
      <RealtimeBridge />
      <Sidebar />
      <div className="flex min-h-0 min-w-0 flex-1 flex-col pb-16 md:pb-0">
        <div className="sticky top-0 z-30 flex items-center justify-end border-b border-slate-200 bg-white/90 px-4 py-2 backdrop-blur md:hidden">
          <NotificationBell />
        </div>
        <Outlet />
      </div>
      <BottomNav />
    </div>
  );
}
