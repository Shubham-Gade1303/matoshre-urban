import "./globals.css";
import "./site.css";
import { Shell } from "@/components/Site";
export const metadata = {
  title: {
    default: "मातोश्री अर्बन | Matoshree Urban, Vihamandwa",
    template: "%s | Matoshree Urban",
  },
  openGraph: {
    title: "मातोश्री अर्बन · Matoshree Urban",
    locale: "mr_IN",
    alternateLocale: ["en_IN"],
    siteName: "Matoshree Urban",
  },
  description:
    "विहामांडवा येथील महिला सहकारी पतसंस्था. Explore Matoshree Urban loans, deposits, digital services and calculators.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="mr">
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
