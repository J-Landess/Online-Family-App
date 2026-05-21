import { Link } from "react-router-dom";
import { PageHeader } from "@/components/layout/PageHeader";
import { useUiStore } from "@/store/uiStore";
import { isSupabaseConfigured } from "@/lib/supabase";
import { useAuth } from "@/features/auth/AuthProvider";

export function SettingsPage() {
  const { bigButtonMode, toggleBigButtonMode } = useUiStore();
  const auth = useAuth();

  return (
    <div>
      <PageHeader title="Settings" subtitle="Comfort and account" />
      <main className="mx-auto max-w-3xl space-y-6 px-4 py-6 md:max-w-5xl">
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Accessibility</h2>
          <label className="mt-4 flex items-center justify-between gap-4">
            <span className="text-sm font-medium text-slate-800">Big Button Mode</span>
            <button
              type="button"
              role="switch"
              aria-checked={bigButtonMode}
              onClick={toggleBigButtonMode}
              className={[
                "relative h-9 w-16 rounded-full transition-colors",
                bigButtonMode ? "bg-slate-900" : "bg-slate-300",
              ].join(" ")}
            >
              <span
                className={[
                  "absolute top-1 h-7 w-7 rounded-full bg-white shadow transition-transform",
                  bigButtonMode ? "left-8" : "left-1",
                ].join(" ")}
              />
            </button>
          </label>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Account</h2>
          <p className="mt-2 text-sm text-slate-600">
            Supabase: {isSupabaseConfigured() ? "configured" : "not configured (mock data)"}
          </p>
          {auth.user ? (
            <p className="mt-2 text-sm text-slate-800">Signed in as {auth.user.email}</p>
          ) : (
            <Link
              to="/login"
              className="mt-3 inline-block rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
            >
              Sign in
            </Link>
          )}
        </section>
      </main>
    </div>
  );
}
