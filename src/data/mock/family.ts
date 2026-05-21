import type {
  AnonymousComment,
  AnonymousPost,
  CalendarEvent,
  Chore,
  Doctor,
  DrivingLesson,
  EmergencyContact,
  Expense,
  FreeItem,
  HealthLog,
  HealthProfile,
  Household,
  Medication,
  Notification,
  RideRequest,
  ShoppingItem,
  User,
  Vehicle,
} from "@/types";

export const households: Household[] = [
  { id: "the_house", name: "The House", hasVehicle: true },
  { id: "the_apt", name: "The Apt", hasVehicle: false },
];

export const users: User[] = [
  {
    id: "cully",
    displayName: "Cully",
    age: 82,
    householdId: "the_house",
    role: "elder",
    accentClass: "text-indigo-900",
    accentBgClass: "bg-indigo-100",
  },
  {
    id: "justin",
    displayName: "Justin",
    age: 42,
    householdId: "the_house",
    role: "admin",
    accentClass: "text-sky-900",
    accentBgClass: "bg-sky-100",
  },
  {
    id: "jason",
    displayName: "Jason",
    age: 80,
    householdId: "the_house",
    role: "elder",
    accentClass: "text-violet-900",
    accentBgClass: "bg-violet-100",
  },
  {
    id: "laura",
    displayName: "Laura",
    age: 48,
    householdId: "the_apt",
    role: "caregiver",
    accentClass: "text-amber-950",
    accentBgClass: "bg-amber-100",
  },
  {
    id: "regan",
    displayName: "Regan",
    age: 15,
    householdId: "the_apt",
    role: "teen",
    accentClass: "text-rose-900",
    accentBgClass: "bg-rose-100",
  },
];

export const vehicles: Vehicle[] = [
  { id: "family-car", name: "Family car", householdId: "the_house" },
];

function todayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

export const sampleEvents: CalendarEvent[] = [
  {
    id: "evt-1",
    title: "Jason — cardiology follow-up",
    description: "Bring insurance cards.",
    start: `${todayIsoDate()}T14:00:00`,
    end: `${todayIsoDate()}T15:30:00`,
    location: "Summerlin Medical",
    assignedUserIds: ["jason"],
    driverId: "justin",
    needsRide: true,
    carRequired: true,
    householdId: "the_house",
    notes: "Parking validated at front desk.",
    priority: "high",
  },
  {
    id: "evt-2",
    title: "Regan — school pickup",
    start: `${todayIsoDate()}T15:15:00`,
    end: `${todayIsoDate()}T15:45:00`,
    location: "West High School",
    assignedUserIds: ["regan", "laura"],
    driverId: "justin",
    needsRide: true,
    carRequired: true,
    householdId: "the_apt",
    priority: "normal",
  },
  {
    id: "evt-3",
    title: "Grocery run (Albertsons)",
    start: `${todayIsoDate()}T10:00:00`,
    end: `${todayIsoDate()}T11:00:00`,
    location: "Albertsons",
    assignedUserIds: ["laura"],
    driverId: "justin",
    needsRide: true,
    carRequired: true,
    householdId: "the_apt",
    priority: "normal",
  },
];

export const sampleRideRequests: RideRequest[] = [
  {
    id: "ride-1",
    requestedBy: "laura",
    pickup: "The Apt",
    destination: "Smith's — prescriptions",
    arrivalTime: `${todayIsoDate()}T16:30:00`,
    notes: "Drive-thru pharmacy preferred.",
    status: "pending",
  },
];

export const sampleNotifications: Notification[] = [
  {
    id: "n1",
    kind: "ride_needed",
    title: "Ride needed",
    body: "Laura requested a ride to Smith's.",
    createdAt: new Date().toISOString(),
    read: false,
  },
  {
    id: "n2",
    kind: "event_assigned",
    title: "You are driving",
    body: "Jason's appointment today at 2:00 PM.",
    createdAt: new Date().toISOString(),
    read: true,
  },
];

export const sampleShoppingItems: ShoppingItem[] = [
  {
    id: "s1",
    name: "Milk",
    quantity: "1 gal",
    requestedBy: "regan",
    store: "Albertsons",
    priority: "normal",
    neededBy: todayIsoDate(),
    purchased: false,
    householdId: "the_apt",
    weeklyEssential: true,
  },
  {
    id: "s2",
    name: "Bananas",
    quantity: "1 bunch",
    requestedBy: "laura",
    store: "Albertsons",
    priority: "low",
    purchased: false,
    householdId: "the_apt",
    weeklyEssential: true,
  },
];

export const sampleChores: Chore[] = [
  {
    id: "c1",
    title: "Take trash bins to curb",
    assignedUserId: "justin",
    householdId: "the_house",
    dueDate: todayIsoDate(),
    recurringLabel: "Weekly — Thursday",
    completed: false,
  },
  {
    id: "c2",
    title: "Load dishwasher",
    assignedUserId: "regan",
    householdId: "the_apt",
    dueDate: todayIsoDate(),
    completed: false,
  },
];

const ecJason: EmergencyContact = {
  id: "ec1",
  name: "Justin",
  relationship: "Son",
  phone: "(702) 555-0100",
};

export const sampleHealthProfiles: HealthProfile[] = users.map((u) => ({
  userId: u.id,
  preferredName: u.displayName,
  bloodType: u.id === "jason" ? "O+" : u.id === "regan" ? "A+" : undefined,
  allergies: u.id === "jason" ? ["Penicillin"] : [],
  dietaryRestrictions: [],
  emergencyContacts: u.id === "jason" ? [ecJason] : [],
  defaultVisibility: "shared" as const,
}));

export const sampleMedications: Medication[] = [
  {
    id: "m1",
    userId: "jason",
    name: "Lisinopril",
    dosage: "10mg",
    frequency: "Daily AM",
    prescribedFor: "Blood pressure",
    prescribingDoctorId: "d1",
    refillDate: "2025-06-01",
    active: true,
  },
];

export const sampleDoctors: Doctor[] = [
  {
    id: "d1",
    userId: "jason",
    name: "Dr. Patel",
    specialty: "Cardiology",
    clinic: "Summerlin Medical",
    phone: "(702) 555-0142",
    address: "Las Vegas, NV",
  },
];

export const sampleDrivingLessons: DrivingLesson[] = [
  {
    id: "dl1",
    date: todayIsoDate(),
    instructor: "Justin",
    hours: 1,
    topic: "Parking lot — starts/stops",
    skillsCompleted: ["Mirror check", "Smooth braking"],
    notes: "Great focus.",
  },
];

export const sampleExpenses: Expense[] = [
  {
    id: "e1",
    amount: 48.2,
    category: "groceries",
    date: todayIsoDate(),
    userId: "laura",
    householdId: "the_apt",
    notes: "Weekly run",
    shared: true,
  },
];

export const sampleFreeItems: FreeItem[] = [
  {
    id: "f1",
    title: "Moving boxes (medium)",
    description: "Flat-packed, ~15 boxes.",
    location: "The House — garage",
    postedBy: "justin",
  },
];

export const sampleAnonymousPosts: AnonymousPost[] = [
  {
    id: "ap1",
    body: "Thanks for covering pickup yesterday — it helped a lot.",
    createdAt: new Date().toISOString(),
    authorId: "hidden",
  },
];

export const sampleAnonymousComments: AnonymousComment[] = [];

export const sampleHealthLogs: HealthLog[] = [
  {
    id: "hl1",
    userId: "regan",
    date: todayIsoDate(),
    exercise: "Walk 20 min",
    waterOz: 48,
    visibility: "shared",
  },
];

export function getUserById(id: string): User | undefined {
  return users.find((u) => u.id === id);
}

export function getHouseholdById(id: string) {
  return households.find((h) => h.id === id);
}

export function uid(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}
