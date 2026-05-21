import { useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { NotificationBell } from "@/components/ops/NotificationBell";
import { UserChip } from "@/components/ui/UserChip";
import { HouseholdBadge } from "@/components/ui/HouseholdBadge";
import { isOverdueChore } from "@/lib/scheduling";
import type { HouseholdId } from "@/types";
import { useAppStore } from "@/store/appStore";
import { users } from "@/data/mock/family";

export function ChoresPage() {
  const chores = useAppStore((s) => s.chores);
  const addChore = useAppStore((s) => s.addChore);
  const toggle = useAppStore((s) => s.toggleChoreComplete);
  const [filter, setFilter] = useState<"all" | "mine" | "overdue">("all");
  const [title, setTitle] = useState("");
  const [assignee, setAssignee] = useState("regan");
  const [householdId, setHouseholdId] = useState<HouseholdId>("the_apt");
  const [due, setDue] = useState(new Date().toISOString().slice(0, 10));

  const filtered = chores.filter((c) => {
    if (filter === "overdue") return isOverdueChore(c.dueDate, c.completed);
    if (filter === "mine") return c.assignedUserId === "laura";
    return true;
  });

  return (
    <div>
      <PageHeader title="Chores" right={<NotificationBell />} />
      <main className="mx-auto max-w-3xl space-y-6 px-4 py-6 md:max-w-5xl">
        <div className="flex flex-wrap gap-2">
          {(["all", "mine", "overdue"] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={[
                "rounded-full px-3 py-1 text-sm font-semibold capitalize",
                filter === f ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-800",
              ].join(" ")}
            >
              {f}
            </button>
          ))}
        </div>

        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Add chore</h2>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            <label className="text-sm font-medium text-slate-700 md:col-span-2">
              Title
              <input
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </label>
            <label className="text-sm font-medium text-slate-700">
              Assign
              <select
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
                value={assignee}
                onChange={(e) => setAssignee(e.target.value)}
              >
                {users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.displayName}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-sm font-medium text-slate-700">
              Due
              <input
                type="date"
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
                value={due}
                onChange={(e) => setDue(e.target.value)}
              />
            </label>
            <label className="text-sm font-medium text-slate-700 md:col-span-2">
              Household
              <select
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
                value={householdId}
                onChange={(e) => setHouseholdId(e.target.value as HouseholdId)}
              >
                <option value="the_house">The House</option>
                <option value="the_apt">The Apt</option>
              </select>
            </label>
          </div>
          <button
            type="button"
            className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
            onClick={() => {
              if (!title.trim()) return;
              addChore({
                title: title.trim(),
                assignedUserId: assignee,
                householdId,
                dueDate: due,
                completed: false,
              });
              setTitle("");
            }}
          >
            Add chore
          </button>
        </section>

        <ul className="space-y-2">
          {filtered.map((c) => (
            <li
              key={c.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div>
                <p className="font-semibold text-slate-900">{c.title}</p>
                <p className="mt-1 text-sm text-slate-600">
                  Due {c.dueDate}{" "}
                  {isOverdueChore(c.dueDate, c.completed) ? (
                    <span className="font-semibold text-rose-700">Overdue</span>
                  ) : null}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <UserChip userId={c.assignedUserId} />
                  <HouseholdBadge householdId={c.householdId} />
                </div>
              </div>
              <button
                type="button"
                onClick={() => toggle(c.id)}
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
              >
                {c.completed ? "Undo" : "Done"}
              </button>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
