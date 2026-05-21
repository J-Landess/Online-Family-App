import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import type { DateSelectArg, EventClickArg } from "@fullcalendar/core";
import { useMemo, useState } from "react";
import type { CalendarEvent } from "@/types";
import { fromFullCalendarArg, toFullCalendarEvent } from "@/lib/calendarMap";
import { uid } from "@/data/mock/family";
import { useAppStore } from "@/store/appStore";

interface CalendarViewProps {
  onEdit?: (event: CalendarEvent) => void;
}

export function CalendarView({ onEdit }: CalendarViewProps) {
  const events = useAppStore((s) => s.events);
  const upsertEvent = useAppStore((s) => s.upsertEvent);

  const fcEvents = useMemo(() => events.map(toFullCalendarEvent), [events]);

  const [draft, setDraft] = useState<Partial<CalendarEvent> | null>(null);

  const handleSelect = (arg: DateSelectArg) => {
    setDraft({
      id: uid("evt"),
      title: "New event",
      start: arg.startStr,
      end: arg.endStr,
      assignedUserIds: [],
      needsRide: false,
      carRequired: false,
      householdId: "the_house",
      priority: "normal",
    });
  };

  const handleClick = (arg: EventClickArg) => {
    const raw = (arg.event.extendedProps as { raw?: CalendarEvent }).raw;
    if (raw) {
      setDraft({ ...raw });
      onEdit?.(raw);
    } else {
      setDraft(fromFullCalendarArg(arg.event) as CalendarEvent);
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-sm">
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="timeGridWeek"
        headerToolbar={{
          left: "prev,next today",
          center: "title",
          right: "dayGridMonth,timeGridWeek,timeGridDay",
        }}
        height="auto"
        selectable
        selectMirror
        dayMaxEvents
        events={fcEvents}
        select={handleSelect}
        eventClick={handleClick}
      />

      {draft ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-4 md:items-center"
          role="dialog"
          aria-modal="true"
          aria-label="Edit event"
        >
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-4 shadow-xl">
            <h2 className="text-lg font-semibold text-slate-900">Event</h2>
            <div className="mt-3 space-y-3">
              <label className="block text-sm font-medium text-slate-700">
                Title
                <input
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
                  value={draft.title ?? ""}
                  onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
                />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                Start
                <input
                  type="datetime-local"
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
                  value={(draft.start ?? "").slice(0, 16)}
                  onChange={(e) => setDraft((d) => ({ ...d, start: e.target.value }))}
                />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                End
                <input
                  type="datetime-local"
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
                  value={(draft.end ?? "").slice(0, 16)}
                  onChange={(e) => setDraft((d) => ({ ...d, end: e.target.value }))}
                />
              </label>
              <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <input
                  type="checkbox"
                  checked={Boolean(draft.carRequired)}
                  onChange={(e) => setDraft((d) => ({ ...d, carRequired: e.target.checked }))}
                />
                Car required
              </label>
              <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <input
                  type="checkbox"
                  checked={Boolean(draft.needsRide)}
                  onChange={(e) => setDraft((d) => ({ ...d, needsRide: e.target.checked }))}
                />
                Someone needs a ride
              </label>
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                onClick={() => setDraft(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
                onClick={() => {
                  if (draft.id && draft.title && draft.start && draft.end) {
                    upsertEvent({
                      ...(draft as CalendarEvent),
                      assignedUserIds: draft.assignedUserIds ?? [],
                      householdId: draft.householdId ?? "the_house",
                      priority: draft.priority ?? "normal",
                    });
                  }
                  setDraft(null);
                }}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
