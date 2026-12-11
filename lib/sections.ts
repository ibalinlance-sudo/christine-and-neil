// The movable sections of the page, in their default order. The hero always comes first and the footer last.
// `anchor` is the section's id on the page; `edit` is the dashboard tab that edits its content; `menu` is its label in the site menu / footer (omit to keep it out of the menu).
export const SECTIONS = [
  { key: "letter", label: "Personal letter", note: "Only shown on personal invite links", anchor: "letter", edit: "invites" },
  { key: "savedate", label: "Save the Date", anchor: "save-the-date", menu: "Save the Date", edit: "couple" },
  { key: "video", label: "Save the Date video", note: "YouTube film — set the link in Photos & Video", anchor: "video", menu: "Our Film", edit: "photos" },
  { key: "playlist", label: "Wedding playlist", note: "Favourite songs (YouTube) — add them in Music", anchor: "playlist", menu: "Playlist", edit: "music" },
  { key: "story", label: "Love story", note: "Timeline of chapters — edit in Love Story", anchor: "love-story", menu: "Love Story", edit: "story" },
  { key: "venues", label: "Ceremony & Reception", note: "With map QR codes and the day timeline", anchor: "details", menu: "Ceremony & Reception", edit: "venues" },
  { key: "stay", label: "Where to Stay", note: "Recommended hotels — edit in Where to Stay", anchor: "where-to-stay", menu: "Where to Stay", edit: "stay" },
  { key: "explore", label: "Explore (places to visit)", note: "Sights near the venues — edit in Where to Stay", anchor: "explore", menu: "Explore", edit: "stay" },
  { key: "dresscode", label: "Dress Code", anchor: "dress-code", menu: "Dress Code", edit: "dress" },
  { key: "entourage", label: "Entourage", anchor: "entourage", menu: "Entourage", edit: "entourage" },
  { key: "gallery", label: "Gallery & hashtag", anchor: "gallery", menu: "Gallery", edit: "photos" },
  { key: "snap", label: "Snap & Share", note: "Page QR code, share buttons and guest photo uploads", anchor: "snap-share", menu: "Snap & Share", edit: "snap" },
  { key: "moments", label: "Shared moments", note: "Appears once guests upload photos — manage them in Snap & Share", anchor: "shared-moments", menu: "Shared Moments", edit: "snap" },
  { key: "invitation", label: "“With grateful hearts” invitation", anchor: "invitation", edit: "messages" },
  { key: "rsvp", label: "RSVP", anchor: "rsvp", menu: "RSVP", edit: "responses" },
  { key: "wishes", label: "Messages from our loved ones", note: "Guests' messages from the RSVP form; invites guests to write one until the first arrives", anchor: "wishes", menu: "Messages", edit: "responses" },
  { key: "reminders", label: "FAQs", anchor: "reminders", menu: "FAQs", edit: "rsvp" },
  { key: "thanks", label: "Thank you note", anchor: "thanks", edit: "messages" },
  { key: "gifts", label: "Gifts", anchor: "gifts", menu: "Gifts", edit: "gifts" },
] as const;

export type SectionKey = (typeof SECTIONS)[number]["key"];
export const DEFAULT_ORDER = SECTIONS.map((s) => s.key) as SectionKey[];
const KNOWN = new Set<string>(DEFAULT_ORDER);

/** Saved order, cleaned: unknown keys dropped, duplicates removed, sections added since the save appended at their default spot. */
export function normalizeOrder(order: readonly string[] | undefined): SectionKey[] {
  const seen = new Set<string>();
  const out = (order ?? []).filter((k) => KNOWN.has(k) && !seen.has(k) && seen.add(k)) as SectionKey[];
  DEFAULT_ORDER.forEach((k, i) => {
    if (seen.has(k)) return;
    // insert after the nearest preceding default section that is present
    const prev = DEFAULT_ORDER.slice(0, i).reverse().find((p) => out.includes(p));
    out.splice(prev ? out.indexOf(prev) + 1 : 0, 0, k);
  });
  return out;
}

/** Ordered, visible sections that belong in the menu. */
export function menuSections(order: readonly string[] | undefined, hidden: readonly string[] | undefined) {
  const off = new Set(hidden ?? []);
  return normalizeOrder(order)
    .filter((k) => !off.has(k))
    .map((k) => SECTIONS.find((s) => s.key === k)!)
    .filter((s): s is Extract<(typeof SECTIONS)[number], { menu: string }> => "menu" in s);
}
