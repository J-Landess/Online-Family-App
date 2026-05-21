import type { CalendarEvent } from "@/types";
import { UserChip } from "@/components/ui/UserChip";
import { HouseholdBadge } from "@/components/ui/HouseholdBadge";

export function VehicleSchedule({ events }: { events: CalendarEvent[] }) {
  const car = events.filter((e) => e.carRequired).sort((a, b) => a.start.localeCompare(b.start));
  return (
    <div className="space-y-3">
      {car.length === 0 ? (
        <p className="text-sm text-slate-600">No car reservations yet.</p>
      ) : (
        car.map((e) => (
          <article
            key={e.id}
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-semibold text-slate-900">{e.title}</h3>
              <HouseholdBadge householdId={e.householdId} />
            </div>
            <p className="mt-1 text-sm text-slate-600">
              {new Date(e.start).toLocaleString()} – {new Date(e.end).toLocaleString()}
            </p>
            {e.driverId ? (
              <p className="mt-2 text-sm text-slate-700">
                Driver: <UserChip userId={e.driverId} />
              </p>
            ) : (
              <p className="mt-2 text-sm text-amber-800">No driver assigned</p>
            )}
          </article>
        ))
      )}
    </div>
  );
}
