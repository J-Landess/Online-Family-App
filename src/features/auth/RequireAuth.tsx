import { Navigate, Outlet, useLocation } from "react-router-dom";
import { isSupabaseConfigured } from "@/lib/supabase";
import { useAuth } from "@/features/auth/AuthProvider";

export function RequireAuth() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (!isSupabaseConfigured()) {
    return <Outlet />;
  }
  if (loading) {
    return (
      <div className="flex min-h-dvh items-center justify-center text-slate-600">
        Loading…
      </div>
    );
  }
  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }
  return <Outlet />;
}
