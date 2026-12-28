export type LocalText = { en: string; mr: string };
type Approved = { source: string; date: string };
type Entry = Approved & { title: LocalText; body: LocalText };
type Library = {
  board: (Entry & { portrait?: string })[];
  news: Entry[];
  notices: Entry[];
  gallery: { image: string; title: LocalText }[];
  forms: (Entry & { file: LocalText })[];
};

// Only approved material belongs here. Keep drafts outside the public bundle.
export const library: Library = {
  board: [],
  news: [],
  notices: [],
  gallery: [
    [
      "Cutting the pink ribbon at the entrance",
      "प्रवेशद्वारावर गुलाबी फीत कापतानाचा क्षण",
    ],
    [
      "The entrance decorated with balloons and garlands",
      "फुगे आणि फुलांच्या माळांनी सजवलेले प्रवेशद्वार",
    ],
    [
      "Guests gather for a group photograph",
      "उद्घाटन सोहळ्यातील सामूहिक छायाचित्र",
    ],
    [
      "Ceremony at the threshold beside the rangoli",
      "रांगोळीजवळ प्रवेशद्वारावर विधी",
    ],
    ["Guests prepare for the ribbon cutting", "फीत कापण्याची तयारी"],
    ["A ceremonial tray at the doorway", "प्रवेशद्वारावर पूजेचे ताट"],
    ["Guests watch the ribbon cutting", "फीत कापताना उपस्थित पाहुणे"],
    ["Welcoming a guest with a rose", "गुलाबाचे फूल देऊन पाहुण्यांचे स्वागत"],
    [
      "A group photograph by the service counter",
      "सेवा कक्षाजवळ सामूहिक छायाचित्र",
    ],
    ["Guests seated outside the office", "कार्यालयाबाहेर बसलेले पाहुणे"],
  ].map(([en, mr], i) => ({
    image: `/opening/${i + 1}.webp`,
    title: { en, mr },
  })),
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
