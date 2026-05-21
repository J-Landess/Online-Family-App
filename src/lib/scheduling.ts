import type { CalendarEvent } from "@/types";

export interface CarConflict {
  a: CalendarEvent;
  b: CalendarEvent;
}

/** Two car-required events overlap in time */
export function findCarConflicts(events: CalendarEvent[]): CarConflict[] {
  const carEvents = events.filter((e) => e.carRequired);
  const conflicts: CarConflict[] = [];
  for (let i = 0; i < carEvents.length; i++) {
    for (let j = i + 1; j < carEvents.length; j++) {
      const a = carEvents[i]!;
      const b = carEvents[j]!;
      const aStart = new Date(a.start).getTime();
      const aEnd = new Date(a.end).getTime();
      const bStart = new Date(b.start).getTime();
      const bEnd = new Date(b.end).getTime();
      if (aStart < bEnd && bStart < aEnd) {
        conflicts.push({ a, b });
      }
    }
  }
  return conflicts;
}

export function eventsForToday(events: CalendarEvent[]): CalendarEvent[] {
  const d = new Date().toISOString().slice(0, 10);
  return events.filter((e) => e.start.slice(0, 10) === d);
}

export function isOverdueChore(dueDate: string, completed: boolean): boolean {
  if (completed) return false;
  return dueDate < new Date().toISOString().slice(0, 10);
}
