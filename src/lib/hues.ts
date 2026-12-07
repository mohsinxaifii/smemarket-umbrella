/**
 * The accent for each service. All four use the one brand green (Dec 2026): no other shades or colours sitewide.
 * Kept as a map so components can still ask for "the service's colour".
 */
const GREEN = "#d4ff3f";
export const HUE: Record<string, string> = {
  marketing: GREEN,
  advisory: GREEN,
  directory: GREEN,
  training: GREEN,
};
