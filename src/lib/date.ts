const MONTH_ABBR = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

export function formatMonthYear(dateStr: string): string {
  if (!dateStr) return "";
  const [year, month] = dateStr.split("-");
  if (!month || !year) return dateStr;
  const m = parseInt(month, 10);
  if (isNaN(m) || m < 1 || m > 12) return dateStr;
  return `${MONTH_ABBR[m - 1]} ${year}`;
}
