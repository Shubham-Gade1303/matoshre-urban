import { Site } from "@/components/Site";
import { routes } from "@/lib/routes";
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
  return {
    title: title(mr, slug) + " · " + title(en, slug),
    description:
      title(mr, slug) +
      " | Matoshree Urban, Vihamandwa · " +
      title(en, slug) +
      " · +91 9284699392",
  };
}
export default async function Page({ params }: Props) {
  return <Site slug={(await params).slug} />;
}
