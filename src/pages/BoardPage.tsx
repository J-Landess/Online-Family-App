import { useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { useAppStore } from "@/store/appStore";

export function BoardPage() {
  const posts = useAppStore((s) => s.anonymousPosts);
  const addPost = useAppStore((s) => s.addAnonymousPost);
  const [body, setBody] = useState("");

  return (
    <div>
      <PageHeader title="Family board" subtitle="Posts show as anonymous; admins moderate in Supabase." />
      <main className="mx-auto max-w-3xl space-y-6 px-4 py-6 md:max-w-5xl">
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">New post</h2>
          <textarea
            className="mt-2 min-h-[100px] w-full rounded-lg border border-slate-200 px-3 py-2"
            placeholder="Say something kind…"
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
          <button
            type="button"
            className="mt-3 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
            onClick={() => {
              if (!body.trim()) return;
              addPost(body.trim(), "local-user");
              setBody("");
            }}
          >
            Post anonymously
          </button>
        </section>

        <ul className="space-y-3">
          {posts.map((p) => (
            <li key={p.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Anonymous family member
              </p>
              <p className="mt-2 text-slate-900">{p.body}</p>
              <p className="mt-2 text-xs text-slate-500">{new Date(p.createdAt).toLocaleString()}</p>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
