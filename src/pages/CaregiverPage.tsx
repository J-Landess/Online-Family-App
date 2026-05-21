import { PageHeader } from "@/components/layout/PageHeader";
import { TodayTransportPlan } from "@/components/transport/TodayTransportPlan";
import { RideRequestCard } from "@/components/transport/RideRequestCard";
import { useAppStore } from "@/store/appStore";
import { users } from "@/data/mock/family";
import { eventsForToday } from "@/lib/scheduling";

export function CaregiverPage() {
  const events = useAppStore((s) => s.events);
  const rides = useAppStore((s) => s.rideRequests);
  const meds = useAppStore((s) => s.medications);
  const chores = useAppStore((s) => s.chores);
  const elders = users.filter((u) => u.role === "elder");
  const todayEvents = eventsForToday(events);
  const elderEvents = todayEvents.filter((e) =>
    e.assignedUserIds.some((id) => elders.some((el) => el.id === id)),
  );
  const pendingRides = rides.filter((r) => r.status === "pending");
  const activeMeds = meds.filter((m) => m.active && elders.some((e) => e.id === m.userId));
  const overdueChores = chores.filter((c) => !c.completed && c.dueDate < new Date().toISOString().slice(0, 10));

  return (
    <div>
      <PageHeader title="Caregiver dashboard" subtitle="Elders, rides, meds, chores" />
      <main className="mx-auto max-w-3xl space-y-6 px-4 py-6 md:max-w-5xl">
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Elders today</h2>
          <div className="mt-3">
            <TodayTransportPlan events={elderEvents} />
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Medications due / active</h2>
          <ul className="mt-3 list-disc pl-5 text-sm text-slate-800">
            {activeMeds.map((m) => (
              <li key={m.id}>
                {m.name} ({m.userId}) — refill {m.refillDate ?? "n/a"}
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Ride queue</h2>
          <div className="mt-3 space-y-3">
            {pendingRides.map((r) => (
              <RideRequestCard key={r.id} ride={r} />
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Overdue chores</h2>
          <ul className="mt-3 list-disc pl-5 text-sm">
            {overdueChores.length === 0 ? <li>None</li> : null}
            {overdueChores.map((c) => (
              <li key={c.id}>{c.title}</li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
