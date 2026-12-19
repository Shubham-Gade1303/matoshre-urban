export type LocalText = { en: string; mr: string };
type Approved = { source: string; date: string };
type Entry = Approved & { title: LocalText; body: LocalText };
type Library = {
  board: (Entry & { portrait?: string })[];
  news: Entry[];
  notices: Entry[];
  gallery: (Entry & { image: string })[];
  forms: (Entry & { file: LocalText })[];
};

// Only approved material belongs here. Keep drafts outside the public bundle.
export const library: Library = {
  board: [],
  news: [],
  notices: [],
  gallery: [],
  forms: [],
};
export type Collection = keyof Library;
export const published = (Object.keys(library) as Collection[]).filter(
  (key) => library[key].length > 0,
);
export const figures: (Approved & {
  label: LocalText;
  value: number;
  unit: LocalText;
})[] = [];
export const rateSchedule: (Entry & { product: string; charges: LocalText })[] =
  [];
export const requirements: Record<
  string,
  { eligibility: LocalText; documents: LocalText } & Approved
> = {};
