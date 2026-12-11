// Icons for the "Order of the Day" timeline (line drawings in /public/images/timeline, made from public/weddingtimeline).
// A moment can name its icon (`icon: "cake"`); otherwise it is picked from the moment's words, so moments added in the
// dashboard get one too. No match = a plain dot.

export const TIMELINE_ICONS = [
  "arrival", "guests-arrive", "entourage-call", "ceremony", "photos", "cocktail", "program",
  "entrance", "feast", "cake", "dance", "speeches", "sendoff", "car",
] as const;
export type TimelineIcon = (typeof TIMELINE_ICONS)[number];

// first match wins, so the more specific words come first
const RULES: [RegExp, TimelineIcon][] = [
  [/entourage|call\s*time|assembl/, "entourage-call"],
  [/exit|departure|end of (the )?program/, "car"],
  [/send[\s-]*off|after[\s-]*party|farewell/, "sendoff"],
  [/cocktail|drinks|aperitif/, "cocktail"],
  [/cake/, "cake"],
  [/dance|dancing/, "dance"],
  [/speech|toast|message/, "speeches"],
  [/photo|picture|portrait/, "photos"],
  [/entrance|newlywed|grand|introduc/, "entrance"],
  [/feast|dinner|lunch|meal|food|buffet/, "feast"],
  [/program|welcome|reception/, "program"],
  [/ceremony|vows|wedding|mass|i do/, "entrance"], // bride & groom
  [/arriv|registration|guests/, "guests-arrive"],
];

export function timelineIcon(item: { label: string; icon?: string }): string | null {
  const own = (item.icon ?? "").trim();
  if (own === "none") return null;
  if ((TIMELINE_ICONS as readonly string[]).includes(own)) return `/images/timeline/${own}.webp`;
  const text = item.label.toLowerCase();
  const hit = RULES.find(([re]) => re.test(text));
  return hit ? `/images/timeline/${hit[1]}.webp` : null;
}
