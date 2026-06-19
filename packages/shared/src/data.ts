import type {
  Booking,
  CurrencyCode,
  GuestProfile,
  LocaleCode,
  NotificationTemplate,
  RatePlan,
  RevenueSnapshot,
  Review,
  Room,
  RoomType,
  SecurityControl
} from "./types";

export const hotelProfile = {
  name: "Lexington Hotel Narok",
  location: "Narok Town, Kenya",
  positioning:
    "A direct-booking hospitality system for Narok town guests, Maasai Mara transit travelers, corporate stays, conferences, and repeat local customers.",
  phone: "+254 700 000 000",
  email: "reservations@lexington-narok.example",
  checkIn: "14:00",
  checkOut: "10:00",
  defaultCurrency: "KES" satisfies CurrencyCode,
  supportedCurrencies: ["KES", "USD", "EUR", "GBP"] satisfies CurrencyCode[],
  supportedLanguages: ["en", "sw", "fr"] satisfies LocaleCode[]
};

export const roomTypes: RoomType[] = [
  {
    id: "standard-queen",
    name: "Standard Queen",
    shortName: "Standard",
    description:
      "Compact room for business, transit, and solo travelers who need a clean base in Narok town.",
    capacity: 2,
    beds: "1 queen bed",
    baseRateKes: 6200,
    inventory: 18,
    amenities: ["Wi-Fi", "Hot shower", "Desk", "Breakfast option"],
    tags: ["Best value", "Direct rate"],
    imageTone: "garden"
  },
  {
    id: "deluxe-twin",
    name: "Deluxe Twin",
    shortName: "Twin",
    description:
      "Flexible twin room for safari transfers, friends, guides, and family stopovers.",
    capacity: 2,
    beds: "2 twin beds",
    baseRateKes: 7800,
    inventory: 12,
    amenities: ["Wi-Fi", "Tea station", "Work desk", "Secure parking"],
    tags: ["Safari stopover", "Guide friendly"],
    imageTone: "savanna"
  },
  {
    id: "executive-suite",
    name: "Executive Suite",
    shortName: "Suite",
    description:
      "Larger room for senior guests, honeymooners, long stays, and VIP corporate bookings.",
    capacity: 3,
    beds: "1 king bed + lounge",
    baseRateKes: 12800,
    inventory: 6,
    amenities: ["Lounge", "Premium linen", "Mini fridge", "Priority support"],
    tags: ["Premium", "Long stay"],
    imageTone: "suite"
  },
  {
    id: "family-room",
    name: "Family Room",
    shortName: "Family",
    description:
      "Multi-guest room for families visiting Narok, the Mara, schools, or county events.",
    capacity: 4,
    beds: "1 queen bed + 2 twin beds",
    baseRateKes: 14500,
    inventory: 5,
    amenities: ["Wi-Fi", "Extra bedding", "Breakfast option", "Parking"],
    tags: ["Family", "Group value"],
    imageTone: "garden"
  }
];

export const rooms: Room[] = [
  {
    id: "r-101",
    number: "101",
    roomTypeId: "standard-queen",
    floor: "Ground",
    status: "available",
    housekeeping: "inspected",
    lastInspection: "2026-06-15"
  },
  {
    id: "r-104",
    number: "104",
    roomTypeId: "standard-queen",
    floor: "Ground",
    status: "occupied",
    housekeeping: "clean",
    lastInspection: "2026-06-14"
  },
  {
    id: "r-207",
    number: "207",
    roomTypeId: "deluxe-twin",
    floor: "First",
    status: "reserved",
    housekeeping: "inspected",
    lastInspection: "2026-06-15"
  },
  {
    id: "r-212",
    number: "212",
    roomTypeId: "deluxe-twin",
    floor: "First",
    status: "cleaning",
    housekeeping: "dirty",
    lastInspection: "2026-06-15"
  },
  {
    id: "r-301",
    number: "301",
    roomTypeId: "executive-suite",
    floor: "Second",
    status: "available",
    housekeeping: "inspected",
    lastInspection: "2026-06-15"
  },
  {
    id: "r-305",
    number: "305",
    roomTypeId: "family-room",
    floor: "Second",
    status: "maintenance",
    housekeeping: "blocked",
    lastInspection: "2026-06-13"
  }
];

export const ratePlans: RatePlan[] = [
  {
    id: "bed-breakfast",
    name: "Bed & Breakfast",
    mealPlan: "Breakfast included",
    cancellation: "Free change up to 48 hours before arrival",
    depositPercent: 35,
    seasonalMultiplier: 1
  },
  {
    id: "half-board",
    name: "Half Board",
    mealPlan: "Breakfast and dinner",
    cancellation: "Free change up to 72 hours before arrival",
    depositPercent: 45,
    seasonalMultiplier: 1.16
  },
  {
    id: "conference",
    name: "Conference Delegate",
    mealPlan: "Room, breakfast, tea breaks, and lunch",
    cancellation: "Group policy applies",
    depositPercent: 50,
    seasonalMultiplier: 1.28
  }
];

export const bookings: Booking[] = [
  {
    id: "LX-1028",
    guestName: "Amina Mwikali",
    guestPhone: "+254711000001",
    guestEmail: "amina@example.com",
    roomTypeId: "deluxe-twin",
    checkIn: "2026-06-18",
    checkOut: "2026-06-20",
    adults: 2,
    children: 0,
    status: "confirmed",
    paymentStatus: "paid",
    provider: "mpesa",
    source: "direct",
    totalKes: 18096
  },
  {
    id: "LX-1029",
    guestName: "David Otieno",
    guestPhone: "+254722000002",
    guestEmail: "david@example.com",
    roomTypeId: "executive-suite",
    checkIn: "2026-06-19",
    checkOut: "2026-06-22",
    adults: 1,
    children: 0,
    status: "pending_payment",
    paymentStatus: "authorization_pending",
    provider: "pesapal",
    source: "corporate",
    totalKes: 44544
  },
  {
    id: "LX-1030",
    guestName: "Claire M.",
    guestPhone: "+33600000003",
    guestEmail: "claire@example.com",
    roomTypeId: "family-room",
    checkIn: "2026-07-04",
    checkOut: "2026-07-06",
    adults: 2,
    children: 2,
    status: "confirmed",
    paymentStatus: "paid",
    provider: "pesapal",
    source: "direct",
    totalKes: 33640
  }
];

export const guests: GuestProfile[] = [
  {
    id: "g-001",
    name: "Amina Mwikali",
    phone: "+254711000001",
    email: "amina@example.com",
    segment: "repeat_guest",
    country: "Kenya",
    language: "en",
    lifetimeValueKes: 95200,
    lastStay: "2026-06-10",
    preferences: ["Quiet room", "Late checkout", "M-Pesa receipt"],
    consent: { marketing: true, sms: true, dataProcessing: true }
  },
  {
    id: "g-002",
    name: "Claire Moreau",
    phone: "+33600000003",
    email: "claire@example.com",
    segment: "safari_transit",
    country: "France",
    language: "fr",
    lifetimeValueKes: 33640,
    lastStay: "2026-07-06",
    preferences: ["Family room", "Early breakfast", "Mara transfer"],
    consent: { marketing: false, sms: true, dataProcessing: true }
  },
  {
    id: "g-003",
    name: "Narok County Workshop",
    phone: "+254733000004",
    email: "events@example.com",
    segment: "conference",
    country: "Kenya",
    language: "sw",
    lifetimeValueKes: 212000,
    lastStay: "2026-05-28",
    preferences: ["Projector", "Tea breaks", "Invoice billing"],
    consent: { marketing: true, sms: true, dataProcessing: true }
  }
];

export const reviews: Review[] = [
  {
    id: "rev-1",
    guestName: "Peter K.",
    rating: 5,
    source: "direct",
    language: "en",
    quote:
      "Fast direct booking, helpful reception, and an easy stop before our morning drive.",
    status: "published"
  },
  {
    id: "rev-2",
    guestName: "Naserian",
    rating: 4,
    source: "google",
    language: "sw",
    quote:
      "Huduma ilikuwa ya haraka na ujumbe wa malipo ulifika mara moja.",
    status: "published"
  },
  {
    id: "rev-3",
    guestName: "Jean L.",
    rating: 5,
    source: "direct",
    language: "fr",
    quote:
      "Reservation simple, confirmation rapide et bon point de depart vers le Mara.",
    status: "pending"
  }
];

export const notificationTemplates: NotificationTemplate[] = [
  {
    id: "booking-confirmed-email",
    event: "Booking confirmed",
    channel: "email",
    subject: "Your Lexington Hotel Narok booking is confirmed",
    body:
      "Hello {{guestName}}, your booking {{bookingId}} is confirmed for {{checkIn}}.",
    enabled: true
  },
  {
    id: "payment-link-sms",
    event: "Deposit required",
    channel: "sms",
    subject: "Payment request",
    body:
      "Lexington Hotel: Pay your deposit for {{bookingId}} using {{paymentProvider}}.",
    enabled: true
  },
  {
    id: "arrival-staff-task",
    event: "Arrival tomorrow",
    channel: "staff",
    subject: "Prepare arrival",
    body:
      "{{guestName}} arrives tomorrow. Preferences: {{preferences}}.",
    enabled: true
  }
];

export const securityControls: SecurityControl[] = [
  {
    id: "tls",
    area: "ssl",
    title: "HTTPS-only deployment with HSTS",
    status: "needs_config",
    owner: "Engineering"
  },
  {
    id: "tokenized-card",
    area: "pci",
    title: "Card data handled only by hosted payment provider",
    status: "ready",
    owner: "Finance"
  },
  {
    id: "consent",
    area: "privacy",
    title: "Guest consent stored per channel",
    status: "ready",
    owner: "Reservations"
  },
  {
    id: "mfa",
    area: "access",
    title: "MFA required for admin and finance roles",
    status: "policy_required",
    owner: "Management"
  },
  {
    id: "backup",
    area: "backup",
    title: "Daily encrypted database backup",
    status: "needs_config",
    owner: "Engineering"
  },
  {
    id: "audit-log",
    area: "audit",
    title: "Immutable log for bookings, rates, payments, and refunds",
    status: "needs_config",
    owner: "Engineering"
  }
];

export const revenueSnapshots: RevenueSnapshot[] = [
  { label: "Mon", directKes: 128000, otherKes: 54000, occupancyPercent: 62 },
  { label: "Tue", directKes: 146000, otherKes: 51000, occupancyPercent: 68 },
  { label: "Wed", directKes: 138000, otherKes: 62000, occupancyPercent: 71 },
  { label: "Thu", directKes: 181000, otherKes: 74000, occupancyPercent: 76 },
  { label: "Fri", directKes: 224000, otherKes: 92000, occupancyPercent: 84 },
  { label: "Sat", directKes: 246000, otherKes: 87000, occupancyPercent: 88 },
  { label: "Sun", directKes: 176000, otherKes: 48000, occupancyPercent: 73 }
];
