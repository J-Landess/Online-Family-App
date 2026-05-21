import { eventsForToday } from "@/lib/scheduling";
import type { CalendarEvent } from "@/types";
import { UserChip } from "@/components/ui/UserChip";
import { HouseholdBadge } from "@/components/ui/HouseholdBadge";

export function TodayTransportPlan({ events }: { events: CalendarEvent[] }) {
  const today = eventsForToday(events);
  return (
    <div className="space-y-3">
      {today.length === 0 ? (
        <p className="text-sm text-slate-600">Nothing on the calendar for today.</p>
      ) : (
        today.map((e) => (
          <article
            key={e.id}
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-semibold text-slate-900">{e.title}</h3>
              <HouseholdBadge householdId={e.householdId} />
            </div>
            <p className="mt-1 text-sm text-slate-600">
              {new Date(e.start).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} –{" "}
              {new Date(e.end).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {e.needsRide ? (
                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-950">
                  Ride needed
                </span>
              ) : null}
              {e.carRequired ? (
                <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-semibold text-blue-950">
                  Car
                </span>
              ) : null}
            </div>
            <div className="mt-2 flex flex-wrap gap-1">
              {e.assignedUserIds.map((id) => (
                <UserChip key={id} userId={id} />
              ))}
            </div>
          </article>
        ))
      )}
    </div>
  );
}
