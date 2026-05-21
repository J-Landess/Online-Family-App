import type { RideRequest } from "@/types";
import { UserChip } from "@/components/ui/UserChip";

export function RideRequestCard({ ride }: { ride: RideRequest }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-wide text-slate-400">
          {ride.status}
        </span>
        <UserChip userId={ride.requestedBy} />
      </div>
      <p className="mt-2 font-medium text-slate-900">
        {ride.pickup} → {ride.destination}
      </p>
      <p className="mt-1 text-sm text-slate-600">
        Arrive by {new Date(ride.arrivalTime).toLocaleString()}
      </p>
      {ride.notes ? <p className="mt-2 text-sm text-slate-600">{ride.notes}</p> : null}
    </article>
  );
}
