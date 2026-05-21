import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { PageHeader } from "@/components/layout/PageHeader";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  const submit = async () => {
    if (!isSupabaseConfigured()) {
      setMsg("Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env first.");
      return;
    }
    const sb = getSupabaseClient();
    const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: window.location.origin } });
    if (error) setMsg(error.message);
    else setMsg("Check your email for the magic link.");
  };

  return (
    <div className="min-h-dvh bg-slate-50">
      <PageHeader title="Sign in" subtitle="Magic link via Supabase" />
      <main className="mx-auto max-w-md px-4 py-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <label className="block text-sm font-medium text-slate-700">
            Email
            <input
              type="email"
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </label>
          <button
            type="button"
            onClick={submit}
            className="mt-4 w-full rounded-lg bg-slate-900 py-3 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Send link
          </button>
          {msg ? <p className="mt-3 text-sm text-slate-700">{msg}</p> : null}
          <Link to="/" className="mt-4 block text-center text-sm font-semibold text-blue-700">
            Back home
          </Link>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="mt-2 w-full text-sm text-slate-500"
          >
            Cancel
          </button>
        </div>
      </main>
    </div>
  );
}
