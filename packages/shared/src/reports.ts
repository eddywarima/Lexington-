import type { Booking, RevenueSnapshot, Room, RoomStatus } from "./types";

export function getBookingTotals(bookings: Booking[]) {
  const confirmed = bookings.filter((booking) =>
    ["confirmed", "checked_in", "checked_out"].includes(booking.status)
  );
  const directRevenueKes = confirmed
    .filter((booking) => booking.source === "direct")
    .reduce((total, booking) => total + booking.totalKes, 0);
  const totalRevenueKes = confirmed.reduce(
    (total, booking) => total + booking.totalKes,
    0
  );

  return {
    confirmedCount: confirmed.length,
    directRevenueKes,
    totalRevenueKes,
    directSharePercent:
      totalRevenueKes > 0 ? Math.round((directRevenueKes / totalRevenueKes) * 100) : 0
  };
}

export function getRoomStatusCounts(rooms: Room[]): Record<RoomStatus, number> {
  return rooms.reduce<Record<RoomStatus, number>>(
    (counts, room) => {
      counts[room.status] += 1;
      return counts;
    },
    {
      available: 0,
      occupied: 0,
      reserved: 0,
      cleaning: 0,
      maintenance: 0
    }
  );
}

export function getAverageOccupancy(snapshots: RevenueSnapshot[]): number {
  if (snapshots.length === 0) {
    return 0;
  }

  const total = snapshots.reduce(
    (sum, snapshot) => sum + snapshot.occupancyPercent,
    0
  );

  return Math.round(total / snapshots.length);
}
