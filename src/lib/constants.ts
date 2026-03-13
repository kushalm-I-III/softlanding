export const GUIDE_CATEGORIES = [
  "Housing",
  "Banking",
  "ID & Documents",
  "Campus Life",
  "Clubs",
  "Food & Places",
] as const;

export const EVENT_CATEGORIES = [
  "Hackathon",
  "Competition",
  "Workshop",
  "Social",
  "Cultural",
] as const;

export type GuideCategory = (typeof GUIDE_CATEGORIES)[number];
export type EventCategory = (typeof EVENT_CATEGORIES)[number];
