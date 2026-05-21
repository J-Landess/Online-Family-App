import { Link } from "react-router-dom";
import { PageHeader } from "@/components/layout/PageHeader";
import { UserChip } from "@/components/ui/UserChip";
import { useAppStore } from "@/store/appStore";
import { users } from "@/data/mock/family";

export function HealthPage() {
  const meds = useAppStore((s) => s.medications);

  return (
    <div>
      <PageHeader title="Health" subtitle="Optional profiles and medications" />
      <main className="mx-auto max-w-3xl space-y-6 px-4 py-6 md:max-w-5xl">
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Family members</h2>
          <ul className="mt-3 space-y-2">
            {users.map((u) => (
              <li key={u.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-100 px-3 py-2">
                <div className="flex items-center gap-2">
                  <UserChip userId={u.id} />
                  <span className="text-sm text-slate-600">Age {u.age}</span>
                </div>
                <Link
                  to={`/health/emergency/${u.id}`}
                  className="text-sm font-semibold text-blue-700"
                >
                  Emergency card
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Medications (sample)</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {meds.map((m) => (
              <li key={m.id} className="rounded-lg border border-slate-100 px-3 py-2">
                <span className="font-semibold">{m.name}</span>{" "}
                <span className="text-slate-600">
                  {m.dosage} · {m.frequency}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
