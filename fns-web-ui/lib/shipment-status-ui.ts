/** Maps API shipment status strings to next-intl keys under `Pages.*.shipmentStatus`. */
export type ShipmentStatusLocaleKey = "inTransit" | "checkedIn" | "other";

export function shipmentStatusLocaleKey(raw: string): ShipmentStatusLocaleKey {
  const u = raw.trim().toUpperCase();
  if (u === "IN TRANSIT") return "inTransit";
  if (u === "CHECKED IN") return "checkedIn";
  return "other";
}
