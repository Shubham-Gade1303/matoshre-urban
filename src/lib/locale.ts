import { guide } from "./guide";
import { published } from "./publications";
import mr from "../../messages/mr.json";
import type en from "../../messages/en.json";
import { products, pages } from "./routes";
export type Copy = typeof en;
export function title(t: Copy, slug: string) {
  const g = guide[t === mr ? "mr" : "en"];
  if (slug === "rates") return g.fees;
  return (
    [
      ...t.nav,
      t.transfer.title,
      t.fort,
      t.faq,
      ...t.calc,
      ...t.values,
      t.form,
      t.short[5],
      g.privacyTitle,
      g.complaintTitle,
      g.careers,
      ...published.map((key) => g.library[key]),
    ][pages.indexOf(slug)] ?? t.names[products.indexOf(slug)]
  );
}
