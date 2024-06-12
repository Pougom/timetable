/**
 * Formats a Date object into a string in the format hh:mm.
 * @param date - The Date object to format.
 * @returns A string representing the time in hh:mm format.
 */
export function formatTime(date: Date): string {
  let hours: number | string = date.getHours();
  let minutes: number | string = date.getMinutes();

  // Add leading zeros if necessary
  if (hours < 10) {
    hours = "0" + hours;
  }
  if (minutes < 10) {
    minutes = "0" + minutes;
  }

  return `${hours}:${minutes}`;
}
