import type { HouseholdId } from "@/types";

const styles: Record<HouseholdId, string> = {
  the_house: "bg-blue-100 text-blue-950 ring-blue-200",
  the_apt: "bg-amber-100 text-amber-950 ring-amber-200",
};

const labels: Record<HouseholdId, string> = {
  the_house: "The House",
  the_apt: "The Apt",
};

export function HouseholdBadge({
  householdId,
  className = "",
}: {
  householdId: HouseholdId;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${styles[householdId]} ${className}`}
    >
      {labels[householdId]}
    </span>
  );
}
