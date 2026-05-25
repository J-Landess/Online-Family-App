import { create } from "zustand";
import type {
  AnonymousComment,
  AnonymousPost,
  CalendarEvent,
  Chore,
  Doctor,
  DrivingLesson,
  DrivingQuizResult,
  Expense,
  FreeItem,
  HealthLog,
  HealthProfile,
  Medication,
  Notification,
  NotificationKind,
  RideRequest,
  ShoppingItem,
} from "@/types";
import {
  sampleAnonymousComments,
  sampleAnonymousPosts,
  sampleChores,
  sampleDoctors,
  sampleDrivingLessons,
  sampleEvents,
  sampleExpenses,
  sampleFreeItems,
  sampleHealthLogs,
  sampleHealthProfiles,
  sampleMedications,
  sampleNotifications,
  sampleRideRequests,
  sampleShoppingItems,
  uid,
} from "@/data/mock/family";

function pushNotification(
  notifications: Notification[],
  kind: NotificationKind,
  title: string,
  body: string,
): Notification[] {
  const n: Notification = {
    id: uid("n"),
    kind,
    title,
    body,
    createdAt: new Date().toISOString(),
    read: false,
  };
  return [n, ...notifications];
}

interface AppState {
  events: CalendarEvent[];
  rideRequests: RideRequest[];
  notifications: Notification[];
  shoppingItems: ShoppingItem[];
  chores: Chore[];
  healthProfiles: HealthProfile[];
  medications: Medication[];
  doctors: Doctor[];
  healthLogs: HealthLog[];
  drivingLessons: DrivingLesson[];
  drivingQuizResults: DrivingQuizResult[];
  expenses: Expense[];
  freeItems: FreeItem[];
  anonymousPosts: AnonymousPost[];
  anonymousComments: AnonymousComment[];
}

interface AppActions {
  setEvents: (events: CalendarEvent[]) => void;
  upsertEvent: (event: CalendarEvent) => void;
  removeEvent: (id: string) => void;
  setRideRequests: (rides: RideRequest[]) => void;
  upsertRide: (ride: RideRequest) => void;
  markNotificationRead: (id: string) => void;
  addShoppingItem: (item: Omit<ShoppingItem, "id">) => void;
  toggleShoppingPurchased: (id: string) => void;
  addChore: (chore: Omit<Chore, "id">) => void;
  toggleChoreComplete: (id: string) => void;
  addAnonymousPost: (body: string, authorId: string) => void;
  addAnonymousComment: (postId: string, body: string, authorId: string) => void;
  upsertHealthProfile: (p: HealthProfile) => void;
  addDrivingLesson: (lesson: Omit<DrivingLesson, "id">) => void;
  saveDrivingQuizResult: (result: Omit<DrivingQuizResult, "id">) => string;
  shareDrivingQuizResult: (id: string) => void;
  addExpense: (e: Omit<Expense, "id">) => void;
  addFreeItem: (f: Omit<FreeItem, "id">) => void;
}

export const useAppStore = create<AppState & AppActions>((set) => ({
  events: sampleEvents,
  rideRequests: sampleRideRequests,
  notifications: sampleNotifications,
  shoppingItems: sampleShoppingItems,
  chores: sampleChores,
  healthProfiles: sampleHealthProfiles,
  medications: sampleMedications,
  doctors: sampleDoctors,
  healthLogs: sampleHealthLogs,
  drivingLessons: sampleDrivingLessons,
  drivingQuizResults: [],
  expenses: sampleExpenses,
  freeItems: sampleFreeItems,
  anonymousPosts: sampleAnonymousPosts,
  anonymousComments: sampleAnonymousComments,

  setEvents: (events) => set({ events }),

  upsertEvent: (event) =>
    set((state) => {
      const exists = state.events.some((e) => e.id === event.id);
      const events = exists
        ? state.events.map((e) => (e.id === event.id ? event : e))
        : [...state.events, event];
      let notifications = state.notifications;
      notifications = pushNotification(
        notifications,
        "event_time_changed",
        "Event updated",
        event.title,
      );
      if (event.driverId) {
        notifications = pushNotification(
          notifications,
          "driver_changed",
          "Driver / schedule",
          `${event.title}`,
        );
      }
      return { events, notifications };
    }),

  removeEvent: (id) =>
    set((state) => ({
      events: state.events.filter((e) => e.id !== id),
    })),

  setRideRequests: (rideRequests) => set({ rideRequests }),

  upsertRide: (ride) =>
    set((state) => {
      const exists = state.rideRequests.some((r) => r.id === ride.id);
      const rideRequests = exists
        ? state.rideRequests.map((r) => (r.id === ride.id ? ride : r))
        : [...state.rideRequests, ride];
      let notifications = state.notifications;
      if (ride.status === "pending") {
        notifications = pushNotification(
          notifications,
          "ride_needed",
          "New ride request",
          `${ride.pickup} → ${ride.destination}`,
        );
      }
      return { rideRequests, notifications };
    }),

  markNotificationRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n,
      ),
    })),

  addShoppingItem: (item) =>
    set((state) => ({
      shoppingItems: [
        ...state.shoppingItems,
        { ...item, id: uid("shop") },
      ],
      notifications: pushNotification(
        state.notifications,
        "shopping_updated",
        "Shopping list",
        `Added: ${item.name}`,
      ),
    })),

  toggleShoppingPurchased: (id) =>
    set((state) => ({
      shoppingItems: state.shoppingItems.map((s) =>
        s.id === id ? { ...s, purchased: !s.purchased } : s,
      ),
    })),

  addChore: (chore) =>
    set((state) => ({
      chores: [...state.chores, { ...chore, id: uid("chore") }],
      notifications: pushNotification(
        state.notifications,
        "chore_assigned",
        "Chore assigned",
        chore.title,
      ),
    })),

  toggleChoreComplete: (id) =>
    set((state) => ({
      chores: state.chores.map((c) =>
        c.id === id ? { ...c, completed: !c.completed } : c,
      ),
    })),

  addAnonymousPost: (body, authorId) =>
    set((state) => ({
      anonymousPosts: [
        {
          id: uid("post"),
          body,
          createdAt: new Date().toISOString(),
          authorId,
        },
        ...state.anonymousPosts,
      ],
    })),

  addAnonymousComment: (postId, body, authorId) =>
    set((state) => ({
      anonymousComments: [
        ...state.anonymousComments,
        {
          id: uid("cmt"),
          postId,
          body,
          createdAt: new Date().toISOString(),
          authorId,
        },
      ],
    })),

  upsertHealthProfile: (p) =>
    set((state) => ({
      healthProfiles: state.healthProfiles.some((h) => h.userId === p.userId)
        ? state.healthProfiles.map((h) => (h.userId === p.userId ? p : h))
        : [...state.healthProfiles, p],
    })),

  addDrivingLesson: (lesson) =>
    set((state) => ({
      drivingLessons: [{ ...lesson, id: uid("dl") }, ...state.drivingLessons],
    })),

  saveDrivingQuizResult: (result) => {
    const id = uid("quiz");
    set((state) => ({
      drivingQuizResults: [{ ...result, id }, ...state.drivingQuizResults],
    }));
    return id;
  },

  shareDrivingQuizResult: (id) =>
    set((state) => {
      const target = state.drivingQuizResults.find((r) => r.id === id);
      if (!target || target.sharedWithFamily) return state;
      const updated: DrivingQuizResult = { ...target, sharedWithFamily: true };
      return {
        drivingQuizResults: state.drivingQuizResults.map((r) =>
          r.id === id ? updated : r,
        ),
        notifications: pushNotification(
          state.notifications,
          "driving_quiz_shared",
          "Driving practice quiz",
          `${updated.displayName} scored ${updated.correctCount}/${updated.questionCount} (${updated.percentCorrect}%) on the handbook quiz.`,
        ),
      };
    }),

  addExpense: (e) =>
    set((state) => ({
      expenses: [{ ...e, id: uid("exp") }, ...state.expenses],
    })),

  addFreeItem: (f) =>
    set((state) => ({
      freeItems: [{ ...f, id: uid("free") }, ...state.freeItems],
    })),
}));
