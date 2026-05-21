import { PageHeader } from "@/components/layout/PageHeader";
import { NotificationBell } from "@/components/ops/NotificationBell";
import { VehicleSchedule } from "@/components/transport/VehicleSchedule";
import { ConflictBanner } from "@/components/transport/ConflictBanner";
import { findCarConflicts } from "@/lib/scheduling";
import { useAppStore } from "@/store/appStore";
import { vehicles } from "@/data/mock/family";

export function CarPage() {
  const events = useAppStore((s) => s.events);
  const conflicts = findCarConflicts(events);

  return (
    <div>
      <PageHeader
        title="Shared car"
        subtitle={vehicles[0]?.name ?? "Vehicle"}
        right={<NotificationBell />}
      />
      <main className="mx-auto max-w-3xl space-y-4 px-4 py-6 md:max-w-5xl">
        <ConflictBanner conflicts={conflicts} />
        <VehicleSchedule events={events} />
      </main>
    </div>
  );
}
