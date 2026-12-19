import type en from "../../messages/en.json";
import { products, pages } from "./routes";
export type Copy = typeof en;
export function title(t: Copy, slug: string) {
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
    ][pages.indexOf(slug)] ?? t.names[products.indexOf(slug)]
  );
}
