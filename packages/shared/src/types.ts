export type LocaleCode = "en" | "sw" | "fr";

export type CurrencyCode = "KES" | "USD" | "EUR" | "GBP";

export type RoomStatus =
  | "available"
  | "occupied"
  | "reserved"
  | "cleaning"
  | "maintenance";

export type HousekeepingStatus = "clean" | "dirty" | "inspected" | "blocked";

export type BookingStatus =
  | "draft"
  | "pending_payment"
  | "confirmed"
  | "checked_in"
  | "checked_out"
  | "cancelled";

export type PaymentProvider = "mpesa" | "pesapal" | "bank" | "cash";

export type PaymentStatus =
  | "not_started"
  | "authorization_pending"
  | "paid"
  | "failed"
  | "refunded";

export type GuestSegment =
  | "safari_transit"
  | "corporate"
  | "family"
  | "conference"
  | "repeat_guest";

export type NotificationChannel = "email" | "sms" | "whatsapp" | "staff";

export interface RoomType {
  id: string;
  name: string;
  shortName: string;
  description: string;
  capacity: number;
  beds: string;
  baseRateKes: number;
  inventory: number;
  amenities: string[];
  tags: string[];
  imageTone: "savanna" | "garden" | "suite";
}

export interface Room {
  id: string;
  number: string;
  roomTypeId: string;
  floor: string;
  status: RoomStatus;
  housekeeping: HousekeepingStatus;
  lastInspection: string;
}

export interface RatePlan {
  id: string;
  name: string;
  mealPlan: string;
  cancellation: string;
  depositPercent: number;
  seasonalMultiplier: number;
}

export interface Booking {
  id: string;
  guestName: string;
  guestPhone: string;
  guestEmail: string;
  roomTypeId: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  provider: PaymentProvider;
  source: "direct" | "walk_in" | "ota" | "corporate";
  totalKes: number;
}

export interface GuestProfile {
  id: string;
  name: string;
  phone: string;
  email: string;
  segment: GuestSegment;
  country: string;
  language: LocaleCode;
  lifetimeValueKes: number;
  lastStay: string;
  preferences: string[];
  consent: {
    marketing: boolean;
    sms: boolean;
    dataProcessing: boolean;
  };
}

export interface Review {
  id: string;
  guestName: string;
  rating: number;
  source: "direct" | "google" | "tripadvisor" | "booking";
  language: LocaleCode;
  quote: string;
  status: "published" | "pending" | "flagged";
}

export interface NotificationTemplate {
  id: string;
  event: string;
  channel: NotificationChannel;
  subject: string;
  body: string;
  enabled: boolean;
}

export interface SecurityControl {
  id: string;
  area: "ssl" | "pci" | "privacy" | "access" | "backup" | "audit";
  title: string;
  status: "ready" | "needs_config" | "policy_required";
  owner: string;
}

export interface RevenueSnapshot {
  label: string;
  directKes: number;
  otherKes: number;
  occupancyPercent: number;
}

export interface BookingQuote {
  nights: number;
  subtotalKes: number;
  depositKes: number;
  taxesKes: number;
  totalKes: number;
  convertedTotal: number;
  convertedDeposit: number;
  currency: CurrencyCode;
}
