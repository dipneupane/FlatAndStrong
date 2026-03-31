const dateOpts: Intl.DateTimeFormatOptions = {
  month: "short",
  day: "numeric",
  year: "numeric",
};
const datetimeOpts: Intl.DateTimeFormatOptions = {
  ...dateOpts,
  hour: "numeric",
  minute: "2-digit",
};

function toDate(v: Date | string) {
  return typeof v === "string" ? new Date(v) : v;
}

export function toDateInputValue(date: string | null | undefined): string {
  if (!date) return "";
  try {
    return new Date(date).toISOString().slice(0, 10);
  } catch {
    return "";
  }
}

export function formatDate(v: Date | string) {
  return toDate(v).toLocaleDateString("en-US", dateOpts);
}

export function formatDateTime(v: Date | string) {
  return toDate(v).toLocaleString("en-US", datetimeOpts);
}

export function sortByDateDesc<T>(items: T[], getDate: (item: T) => string) {
  return [...items].sort(
    (a, b) => toDate(getDate(b)).getTime() - toDate(getDate(a)).getTime()
  );
}

export function getTzNameAndTime(tz: string): {
  timezoneName: string;
  currentTime: string;
} {
  try {
    const now = new Date();
    const timeParts = new Intl.DateTimeFormat("en-US", {
      timeZone: tz,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).formatToParts(now);
    const hour = timeParts.find((p) => p.type === "hour")?.value ?? "—";
    const minute = timeParts.find((p) => p.type === "minute")?.value ?? "—";
    const currentTime = `${hour}:${minute}`;

    const tzParts = new Intl.DateTimeFormat("en-US", {
      timeZone: tz,
      timeZoneName: "long",
    }).formatToParts(now);
    const timezoneName =
      tzParts.find((p) => p.type === "timeZoneName")?.value ?? tz;

    return { timezoneName, currentTime };
  } catch {
    return { timezoneName: tz, currentTime: "—" };
  }
}
