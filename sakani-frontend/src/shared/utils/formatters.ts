/**
 * Formats a numeric MAD price with US thousand separators matching the Stitch UI.
 * @param price Monthly rent amount in MAD.
 * @returns Formatted currency string (e.g., "2,500 MAD").
 * @example formatMAD(2500) // "2,500 MAD"
 */
export function formatMAD(price: number): string {
  return `${price.toLocaleString("en-US")} MAD`;
}

/**
 * Formats a property surface area in square meters.
 * @param area Numeric surface area.
 * @returns Formatted area string (e.g., "75 m²").
 * @example formatArea(75) // "75 m²"
 */
export function formatArea(area: number): string {
  return `${area} m²`;
}

/**
 * Builds uppercase two-letter avatar initials from first and last name.
 * @param firstName User first name.
 * @param lastName User last name.
 * @returns Two-letter uppercase initials string.
 * @example getInitials("Aymane", "Youssfi") // "AY"
 */
export function getInitials(firstName: string, lastName: string): string {
  const first = firstName.trim().charAt(0).toUpperCase();
  const last = lastName.trim().charAt(0).toUpperCase();
  return `${first}${last}` || "SK";
}

/**
 * Joins conditional class names cleanly without external dependencies.
 * @param classes List of class strings or falsy values.
 * @returns Single space-delimited class string.
 * @example cn("px-4", isActive && "bg-primary")
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
