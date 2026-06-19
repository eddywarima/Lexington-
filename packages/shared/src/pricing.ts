import type { BookingQuote, CurrencyCode, RatePlan, RoomType } from "./types";

const MS_PER_DAY = 24 * 60 * 60 * 1000;
const TAX_PERCENT = 8;

export const exchangeRatesFromKes: Record<CurrencyCode, number> = {
  KES: 1,
  USD: 0.0077,
  EUR: 0.0071,
  GBP: 0.006
};

export function getNights(checkIn: string, checkOut: string): number {
  const start = new Date(`${checkIn}T00:00:00`);
  const end = new Date(`${checkOut}T00:00:00`);
  const nights = Math.round((end.getTime() - start.getTime()) / MS_PER_DAY);

  return Number.isFinite(nights) && nights > 0 ? nights : 1;
}

export function getOccupancySurcharge(adults: number, children: number): number {
  const guestCount = adults + Math.max(children - 1, 0);

  if (guestCount >= 4) {
    return 1.18;
  }

  if (guestCount === 3) {
    return 1.1;
  }

  return 1;
}

export function quoteBooking(params: {
  roomType: RoomType;
  ratePlan: RatePlan;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  currency: CurrencyCode;
}): BookingQuote {
  const nights = getNights(params.checkIn, params.checkOut);
  const occupancySurcharge = getOccupancySurcharge(params.adults, params.children);
  const subtotalKes = Math.round(
    params.roomType.baseRateKes *
      params.ratePlan.seasonalMultiplier *
      occupancySurcharge *
      nights
  );
  const taxesKes = Math.round(subtotalKes * (TAX_PERCENT / 100));
  const totalKes = subtotalKes + taxesKes;
  const depositKes = Math.round(totalKes * (params.ratePlan.depositPercent / 100));
  const rate = exchangeRatesFromKes[params.currency];

  return {
    nights,
    subtotalKes,
    taxesKes,
    totalKes,
    depositKes,
    convertedTotal: Math.round(totalKes * rate),
    convertedDeposit: Math.round(depositKes * rate),
    currency: params.currency
  };
}

export function formatMoney(value: number, currency: CurrencyCode): string {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency,
    maximumFractionDigits: currency === "KES" ? 0 : 2
  }).format(value);
}
