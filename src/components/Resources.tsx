import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { guide } from "@/lib/guide";
import {
  figures,
  library,
  published,
  rateSchedule,
  requirements,
} from "@/lib/publications";
import { loans } from "@/lib/routes";
type Lang = "mr" | "en";

function Counter({ value, lang }: { value: number; lang: Lang }) {
  const reduced = useReducedMotion();
  const [amount, set] = useState(0);
  return (
    <motion.strong
      initial={{ "--count": 0 }}
      whileInView={{ "--count": value }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      onUpdate={(v) => set(Number(v["--count"]))}
    >
      {(reduced ? value : amount).toLocaleString(lang + "-IN", {
        maximumFractionDigits: 4,
      })}
    </motion.strong>
  );
}
export function Highlights({ lang }: { lang: Lang }) {
  if (!figures.length) return null;
  const g = guide[lang];
  return (
    <section className="wrap">
      <h2>{g.figures}</h2>
      <div className="catalog">
        {figures.map((item) => (
          <article className="tile" key={item.label.en}>
            <h3>{item.label[lang]}</h3>
            <p>
              <Counter lang={lang} value={item.value} /> {item.unit[lang]}
            </p>
            <small>
              {item.date} · {g.source} {item.source}
            </small>
          </article>
        ))}
      </div>
    </section>
  );
}
export function Resources({ slug, lang }: { slug: string; lang: Lang }) {
  const g = guide[lang];
  const key = published.find((k) => k === slug);
  if (!key) return null;
  return (
    <section className="wrap catalog">
      {library[key].map((item) => (
        <article className="tile" key={item.title.en}>
          {"image" in item && typeof item.image === "string" && (
            <Image
              src={item.image}
              alt={item.title[lang]}
              width={640}
              height={420}
            />
          )}
          {"portrait" in item && item.portrait && (
            <Image
              src={item.portrait}
              alt={item.title[lang]}
              width={240}
              height={280}
            />
          )}
          <h3>{item.title[lang]}</h3>
          <p>{item.body[lang]}</p>
          <small>
            {item.date} · {g.source} {item.source}
          </small>
          {"file" in item && (
            <a className="more" download href={item.file[lang]}>
              {g.download}
            </a>
          )}
        </article>
      ))}
    </section>
  );
}
export function Guidance({ slug, lang }: { slug: string; lang: Lang }) {
  const g = guide[lang],
    i = loans.indexOf(slug);
  const info = requirements[slug];
  const items =
    slug === "rates"
      ? g.rateNotes
      : slug === "privacy"
        ? g.privacyText
        : slug === "grievance"
          ? g.complaintText
          : null;
  if (items)
    return (
      <section className="wrap reading">
        {items.map((line) => (
          <p key={line}>{line}</p>
        ))}
        {slug === "rates" &&
          rateSchedule.map((row) => (
            <article className="tile" key={row.product + row.title.en}>
              <h3>{row.title[lang]}</h3>
              <p>{row.body[lang]}</p>
              <p>{row.charges[lang]}</p>
              <small>
                {row.date} · {g.source} {row.source}
              </small>
            </article>
          ))}
      </section>
    );
  if (i < 0) return null;
  return (
    <div className="prepare">
      <div>
        <h3>{g.eligibility}</h3>
        <p>{info?.eligibility[lang] ?? g.questions[0]}</p>
      </div>
      <div>
        <h3>{g.documents}</h3>
        <p>{info?.documents[lang] ?? g.questions[1] + " " + g.specific[i]}</p>
      </div>
    </div>
  );
}
