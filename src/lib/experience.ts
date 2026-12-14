/**
 * Formats an ISO date string into "Mon YYYY" (e.g., "Jan 2025").
 */
export function formatMonthYear(isoDate: string): string {
  const parts = isoDate.split("-").map(Number);
  const year = parts[0] || 2025;
  const monthIndex = Math.max(0, Math.min(11, (parts[1] || 1) - 1));
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  return `${months[monthIndex]} ${year}`;
}

/**
 * Computes human-readable tenure duration between startDate and endDate (or referenceDate).
 */
export function calculateExperienceDuration(
  startDateIso: string,
  endDateIso?: string | null,
  referenceDate: Date = new Date()
): string {
  const [startY, startM = 1, startD = 1] = startDateIso.split("-").map(Number);
  const start = new Date(startY, startM - 1, startD);

  let end = referenceDate;
  if (endDateIso) {
    const [endY, endM = 1, endD = 1] = endDateIso.split("-").map(Number);
    end = new Date(endY, endM - 1, endD);
  }

  if (end < start) {
    return "Less than a month";
  }

  let totalMonths =
    (end.getFullYear() - start.getFullYear()) * 12 +
    (end.getMonth() - start.getMonth());

  if (end.getDate() >= start.getDate()) {
    totalMonths += 1;
  }

  totalMonths = Math.max(1, totalMonths);
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const parts: string[] = [];
  if (years > 0) {
    parts.push(`${years} ${years === 1 ? "yr" : "yrs"}`);
  }
  if (months > 0) {
    parts.push(`${months} ${months === 1 ? "mo" : "mos"}`);
  }

  return parts.join(" ") || "1 mo";
}
