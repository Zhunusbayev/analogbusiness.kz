export type RubricId =
  | "startups"
  | "fintech"
  | "paper"
  | "markets"
  | "management"
  | "interview";

export type Badge =
  | "ЭКСКЛЮЗИВ ПО ФАКСУ"
  | "НА БУМАГЕ"
  | "РАССЛЕДОВАНИЕ"
  | "ИНТЕРВЬЮ"
  | "МНЕНИЕ";

export type IllustrationId =
  | "ledger"
  | "printer"
  | "bus"
  | "stamp"
  | "queue"
  | "container"
  | "coffee"
  | "tea"
  | "afternoon"
  | "fax";

export type Placement = "lead" | "grid" | "strip";

export interface Section {
  heading: string;
  paragraphs: string[];
}

export interface Article {
  slug: string;
  title: string;
  dek: string;
  rubric: RubricId;
  badge: Badge;
  author: string;
  authorRole: string;
  /** ISO date, used only for sorting. */
  date: string;
  dateLabel: string;
  readingMinutes: number;
  place: string;
  illustration: IllustrationId;
  /** Photo from public/photos, the same one as on the Instagram post. Falls back to the illustration. */
  photo?: string;
  /** Partner note under the standfirst, for barter or sponsored stories. */
  partnerNote?: string;
  artCaption: string;
  pullQuote: string;
  sections: Section[];
  /** Slugs of related stories. Two is enough. */
  related: string[];
  /** Front-page slot. New stories usually belong in "grid". */
  placement: Placement;
}

export interface Rubric {
  id: RubricId | "all";
  label: string;
}

export interface TickerItem {
  name: string;
  value: string;
  change?: string;
}

export interface FaxItem {
  time: string;
  place: string;
  text: string;
}
