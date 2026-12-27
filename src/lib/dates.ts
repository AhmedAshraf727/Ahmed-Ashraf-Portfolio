const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** "2026-08" becomes "Aug 2026"; "2026" stays "2026". */
export function monthYear(date: string): string {
  const [year, month] = date.split('-');
  return month ? `${MONTHS[Number(month) - 1].slice(0, 3)} ${year}` : year;
}

export const range = (start: string, end?: string) => `${monthYear(start)} to ${end ? monthYear(end) : 'present'}`;

/** Position of a month on a continuous year axis, e.g. 2026-07 is 2026.5. */
export function toYear(date: string, edge: 'start' | 'end' = 'start'): number {
  const [year, month = '1'] = date.split('-');
  return Number(year) + (Number(month) - (edge === 'start' ? 1 : 0)) / 12;
}
