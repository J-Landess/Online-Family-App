import type { CalendarEvent } from "@/types";
import type { EventInput } from "@fullcalendar/core";

export function toFullCalendarEvent(e: CalendarEvent): EventInput {
  return {
    id: e.id,
    title: e.title,
    start: e.start,
    end: e.end,
    extendedProps: { raw: e },
    backgroundColor: e.carRequired ? "#1d4ed8" : "#64748b",
    borderColor: e.priority === "high" ? "#b91c1c" : "#1d4ed8",
  };
}

export function fromFullCalendarArg(arg: {
  id: string;
  title: string;
  startStr: string;
  endStr?: string;
  extendedProps?: { raw?: CalendarEvent };
}): Partial<CalendarEvent> {
  const raw = arg.extendedProps?.raw;
  return {
    id: arg.id,
    title: arg.title,
    start: arg.startStr,
    end: arg.endStr ?? arg.startStr,
    ...raw,
  };
}
