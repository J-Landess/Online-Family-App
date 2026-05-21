import type { CarConflict } from "@/lib/scheduling";

export function ConflictBanner({ conflicts }: { conflicts: CarConflict[] }) {
  if (conflicts.length === 0) return null;
  return (
    <div
      className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-rose-950"
      role="alert"
    >
      <p className="font-semibold">Car double-booked</p>
      <ul className="mt-2 list-inside list-disc text-sm">
        {conflicts.map((c, i) => (
          <li key={i}>
            {c.a.title} overlaps {c.b.title}
          </li>
        ))}
      </ul>
    </div>
  );
}
