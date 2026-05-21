import { Link } from "react-router-dom";
import { PageHeader } from "@/components/layout/PageHeader";
import { NotificationBell } from "@/components/ops/NotificationBell";
import { TodayTransportPlan } from "@/components/transport/TodayTransportPlan";
import { RideRequestCard } from "@/components/transport/RideRequestCard";
import { ConflictBanner } from "@/components/transport/ConflictBanner";
import { findCarConflicts } from "@/lib/scheduling";
import { useAppStore } from "@/store/appStore";
import { vehicles } from "@/data/mock/family";

export function DashboardPage() {
  const events = useAppStore((s) => s.events);
  const rides = useAppStore((s) => s.rideRequests);
  const shopping = useAppStore((s) => s.shoppingItems);
  const chores = useAppStore((s) => s.chores);
  const conflicts = findCarConflicts(events);
  const pendingRides = rides.filter((r) => r.status === "pending");

  const today = new Date().toISOString().slice(0, 10);
  const shopPreview = shopping.filter((s) => !s.purchased).slice(0, 4);
  const chorePreview = chores.filter((c) => !c.completed && c.dueDate <= today);

  return (
    <div>
      <PageHeader
        title="Today"
        subtitle={`${vehicles[0]?.name ?? "Car"} at The House · ${events.length} upcoming events`}
        right={<NotificationBell />}
      />
      <main className="mx-auto max-w-3xl space-y-6 px-4 py-6 md:max-w-5xl">
        <ConflictBanner conflicts={conflicts} />

        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-semibold text-slate-900">Transportation</h2>
            <Link
              to="/rides"
              className="rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white hover:bg-slate-800"
            >
              I need a ride
            </Link>
          </div>
          <div className="mt-4">
            <TodayTransportPlan events={events} />
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-semibold text-slate-900">Ride queue</h2>
            <span className="text-sm text-slate-600">{pendingRides.length} pending</span>
          </div>
          <div className="mt-4 space-y-3">
            {pendingRides.length === 0 ? (
              <p className="text-sm text-slate-600">No pending requests.</p>
            ) : (
              pendingRides.map((r) => <RideRequestCard key={r.id} ride={r} />)
            )}
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">Shopping</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              {shopPreview.length === 0 ? (
                <li>All caught up.</li>
              ) : (
                shopPreview.map((s) => (
                  <li key={s.id} className="flex justify-between gap-2">
                    <span>{s.name}</span>
                    <span className="text-slate-500">{s.quantity}</span>
                  </li>
                ))
              )}
            </ul>
            <Link to="/shopping" className="mt-3 inline-block text-sm font-semibold text-blue-700">
              Open list
            </Link>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">Chores due</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              {chorePreview.length === 0 ? (
                <li>No chores due today.</li>
              ) : (
                chorePreview.map((c) => <li key={c.id}>{c.title}</li>)
              )}
            </ul>
            <Link to="/chores" className="mt-3 inline-block text-sm font-semibold text-blue-700">
              Open chores
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
