/** Single source of truth for domain types — Family Dispatch */

export type HouseholdId = "the_house" | "the_apt";

export type AppRole = "admin" | "caregiver" | "member" | "teen" | "elder";

export interface Household {
  id: HouseholdId;
  name: string;
  hasVehicle: boolean;
}

export interface User {
  id: string;
  displayName: string;
  age: number;
  householdId: HouseholdId;
  role: AppRole;
  accentClass: string;
  accentBgClass: string;
}

export interface Vehicle {
  id: string;
  name: string;
  householdId: HouseholdId;
}

export type EventPriority = "low" | "normal" | "high";

export interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  start: string;
  end: string;
  location?: string;
  assignedUserIds: string[];
  driverId?: string;
  needsRide: boolean;
  carRequired: boolean;
  householdId: HouseholdId;
  notes?: string;
  priority: EventPriority;
  recurringLabel?: string;
}

export type RideStatus = "pending" | "approved" | "completed" | "cancelled";

export interface RideRequest {
  id: string;
  requestedBy: string;
  pickup: string;
  destination: string;
  arrivalTime: string;
  notes?: string;
  status: RideStatus;
}

export type NotificationKind =
  | "event_assigned"
  | "ride_needed"
  | "driver_changed"
  | "event_time_changed"
  | "shopping_updated"
  | "chore_assigned"
  | "vehicle_conflict"
  | "driving_quiz_shared";

export interface Notification {
  id: string;
  kind: NotificationKind;
  title: string;
  body: string;
  createdAt: string;
  read: boolean;
}

export type ShoppingPriority = "low" | "normal" | "high";

export interface ShoppingItem {
  id: string;
  name: string;
  quantity: string;
  requestedBy: string;
  store?: string;
  priority: ShoppingPriority;
  neededBy?: string;
  purchased: boolean;
  householdId: HouseholdId;
  weeklyEssential?: boolean;
}

export interface Chore {
  id: string;
  title: string;
  assignedUserId: string;
  householdId: HouseholdId;
  dueDate: string;
  recurringLabel?: string;
  notes?: string;
  completed: boolean;
}

/* --- Slice 5: Health --- */

export type HealthVisibility = "private" | "shared" | "emergency_only";

export interface EmergencyContact {
  id: string;
  name: string;
  relationship: string;
  phone: string;
}

export interface HealthProfile {
  userId: string;
  preferredName?: string;
  birthdate?: string;
  bloodType?: string;
  heightCm?: number;
  weightKg?: number;
  allergies: string[];
  dietaryRestrictions: string[];
  mobilityNotes?: string;
  insuranceProvider?: string;
  insurancePolicyNumber?: string;
  preferredPharmacy?: string;
  pharmacyPhone?: string;
  emergencyContacts: EmergencyContact[];
  preferredHospital?: string;
  defaultVisibility: HealthVisibility;
}

export interface Medication {
  id: string;
  userId: string;
  name: string;
  dosage: string;
  frequency: string;
  prescribedFor?: string;
  prescribingDoctorId?: string;
  refillDate?: string;
  notes?: string;
  active: boolean;
}

export interface Doctor {
  id: string;
  userId: string;
  name: string;
  specialty?: string;
  clinic?: string;
  phone: string;
  address?: string;
  email?: string;
  notes?: string;
}

export interface HealthLog {
  id: string;
  userId: string;
  date: string;
  exercise?: string;
  waterOz?: number;
  dietNotes?: string;
  visibility: HealthVisibility;
}

export interface DrivingLesson {
  id: string;
  date: string;
  instructor: string;
  hours: number;
  topic: string;
  skillsCompleted: string[];
  notes?: string;
}

export interface DrivingQuizResult {
  id: string;
  userId: string;
  displayName: string;
  completedAt: string;
  questionCount: number;
  correctCount: number;
  percentCorrect: number;
  /** When true, visible to the whole family and surfaced in notifications */
  sharedWithFamily: boolean;
}

export type ExpenseCategory =
  | "groceries"
  | "gas"
  | "medical"
  | "utilities"
  | "school"
  | "household"
  | "transportation"
  | "free_items"
  | "personal";

export interface Expense {
  id: string;
  amount: number;
  category: ExpenseCategory;
  date: string;
  userId: string;
  householdId: HouseholdId;
  notes?: string;
  shared: boolean;
}

export interface FreeItem {
  id: string;
  title: string;
  description: string;
  location?: string;
  postedBy: string;
  claimedBy?: string;
}

export interface AnonymousPost {
  id: string;
  body: string;
  createdAt: string;
  /** Server-only in production; omitted in UI */
  authorId?: string;
}

export interface AnonymousComment {
  id: string;
  postId: string;
  body: string;
  createdAt: string;
  authorId?: string;
}
