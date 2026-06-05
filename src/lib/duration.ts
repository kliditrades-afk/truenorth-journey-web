/**
 * Convert a decimal hours value into the most logical human-readable unit.
 * Examples:
 *   0.0139 -> "50s"
 *   0.5    -> "30m"
 *   2.25   -> "2h 15m"
 *   26     -> "1d 2h"
 */
export function formatHours(hours: number | null | undefined): string {
  if (hours == null || isNaN(hours as number)) return "—";
  const totalSeconds = Math.round(Math.abs(hours) * 3600);
  if (totalSeconds < 60) return `${totalSeconds}s`;
  if (totalSeconds < 3600) {
    const m = Math.round(totalSeconds / 60);
    return `${m}m`;
  }
  if (totalSeconds < 86400) {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.round((totalSeconds % 3600) / 60);
    return m ? `${h}h ${m}m` : `${h}h`;
  }
  const d = Math.floor(totalSeconds / 86400);
  const h = Math.round((totalSeconds % 86400) / 3600);
  return h ? `${d}d ${h}h` : `${d}d`;
}