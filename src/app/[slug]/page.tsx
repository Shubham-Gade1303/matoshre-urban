import { Site } from "@/components/Site";
import { products, routes } from "@/lib/routes";
import { title } from "@/lib/locale";
import en from "../../../messages/en.json";
import mr from "../../../messages/mr.json";
export const dynamicParams = false;
export function generateStaticParams() {
  return routes.map((slug) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const name = title(mr, slug) + " · " + title(en, slug);
  const index = products.indexOf(slug);
  const description =
    index >= 0
      ? name +
        " — " +
        mr.description[index].split(/[.।] /)[0] +
        " · " +
        en.description[index].split(". ")[0]
      : name +
        " | " +
        mr.brand +
        " · " +
        en.brand +
        ", Vihamandwa · +91 9284699392";
  return {
    title: name,
    description,
    openGraph: {
      title: name,
      description,
      locale: "mr_IN",
      alternateLocale: ["en_IN"],
      siteName: en.brand,
    },
  };
}
export default async function Page({ params }: Props) {
  return <Site slug={(await params).slug} />;
}
