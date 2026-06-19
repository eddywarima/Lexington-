import type { LocaleCode } from "./types";

type TranslationKey =
  | "bookDirect"
  | "checkAvailability"
  | "rooms"
  | "dashboard"
  | "crm"
  | "reviews"
  | "security"
  | "payments"
  | "notifications"
  | "reports";

export const translations: Record<LocaleCode, Record<TranslationKey, string>> = {
  en: {
    bookDirect: "Book direct",
    checkAvailability: "Check availability",
    rooms: "Rooms",
    dashboard: "Dashboard",
    crm: "CRM",
    reviews: "Reviews",
    security: "Security",
    payments: "Payments",
    notifications: "Notifications",
    reports: "Reports"
  },
  sw: {
    bookDirect: "Weka nafasi moja kwa moja",
    checkAvailability: "Angalia vyumba",
    rooms: "Vyumba",
    dashboard: "Dashibodi",
    crm: "Wateja",
    reviews: "Maoni",
    security: "Usalama",
    payments: "Malipo",
    notifications: "Ujumbe",
    reports: "Ripoti"
  },
  fr: {
    bookDirect: "Reserver en direct",
    checkAvailability: "Verifier la disponibilite",
    rooms: "Chambres",
    dashboard: "Tableau de bord",
    crm: "CRM",
    reviews: "Avis",
    security: "Securite",
    payments: "Paiements",
    notifications: "Notifications",
    reports: "Rapports"
  }
};

export function t(locale: LocaleCode, key: TranslationKey): string {
  return translations[locale][key];
}
