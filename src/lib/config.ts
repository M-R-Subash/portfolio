/**
 * Centralized environment-driven portfolio status & work config.
 * Change these in .env / .env.local or your hosting dashboard without editing code.
 */
function toBool(value: string | undefined, fallback: boolean): boolean {
  if (value === undefined) return fallback;
  return value.trim().toLowerCase() === "true";
}

const isWorking = toBool(process.env.NEXT_PUBLIC_IS_WORKING, true);

export const clientConfig = {
  email: "mrsubash1615@gmail.com",
  isWorking,
  openToWork: !isWorking,
  availabilityText:
    process.env.NEXT_PUBLIC_AVAILABILITY_TEXT?.trim() ||
    (isWorking ? "Currently working" : "Open to work"),
  currentRole:
    process.env.NEXT_PUBLIC_CURRENT_ROLE?.trim() || "Full Stack Developer",
  currentCompany:
    process.env.NEXT_PUBLIC_CURRENT_COMPANY?.trim() ||
    "YS Innovation, Coimbatore",
  workExperience:
    process.env.NEXT_PUBLIC_WORK_EXPERIENCE?.trim() || "Jul 2026 - Present",
  lastUpdated: process.env.NEXT_PUBLIC_LAST_UPDATED?.trim() || "Dec 2026",
} as const;
