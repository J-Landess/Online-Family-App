import { PageHeader } from "@/components/layout/PageHeader";
import { NotificationBell } from "@/components/ops/NotificationBell";
import { CalendarView } from "@/components/calendar/CalendarView";

export function CalendarPage() {
  return (
    <div>
      <PageHeader title="Calendar" subtitle="Shared family schedule" right={<NotificationBell />} />
      <main className="mx-auto max-w-5xl px-4 py-6">
        <CalendarView />
      </main>
    </div>
  );
}
