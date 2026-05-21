import { useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { NotificationBell } from "@/components/ops/NotificationBell";
import { RideRequestCard } from "@/components/transport/RideRequestCard";
import { uid } from "@/data/mock/family";
import type { RideRequest, RideStatus } from "@/types";
import { useAppStore } from "@/store/appStore";

export function RidesPage() {
  const rideRequests = useAppStore((s) => s.rideRequests);
  const upsertRide = useAppStore((s) => s.upsertRide);
  const [pickup, setPickup] = useState("The Apt");
  const [destination, setDestination] = useState("");
  const [arrival, setArrival] = useState("");

  const addRide = () => {
    if (!destination || !arrival) return;
    const ride: RideRequest = {
      id: uid("ride"),
      requestedBy: "laura",
      pickup,
      destination,
      arrivalTime: arrival,
      status: "pending",
    };
    upsertRide(ride);
    setDestination("");
  };

  return (
    <div>
      <PageHeader title="Ride requests" right={<NotificationBell />} />
      <main className="mx-auto max-w-3xl space-y-6 px-4 py-6 md:max-w-5xl">
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">New request</h2>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            <label className="text-sm font-medium text-slate-700">
              Pickup
              <input
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
              />
            </label>
            <label className="text-sm font-medium text-slate-700">
              Destination
              <input
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
              />
            </label>
            <label className="text-sm font-medium text-slate-700 md:col-span-2">
              Arrive by
              <input
                type="datetime-local"
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
                value={arrival}
                onChange={(e) => setArrival(e.target.value)}
              />
            </label>
          </div>
          <button
            type="button"
            onClick={addRide}
            className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Submit
          </button>
        </section>

        <section className="space-y-3">
          {rideRequests.map((r) => (
            <div key={r.id} className="space-y-2">
              <RideRequestCard ride={r} />
              <div className="flex flex-wrap gap-2">
                {(["pending", "approved", "completed", "cancelled"] as RideStatus[]).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => upsertRide({ ...r, status: st })}
                    className="rounded-lg border border-slate-200 px-3 py-1 text-xs font-semibold uppercase text-slate-700 hover:bg-slate-50"
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
