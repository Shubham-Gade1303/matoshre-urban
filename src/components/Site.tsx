"use client";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, MotionConfig } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Globe,
  Phone,
  Menu,
  X,
  Coins,
  House,
  Car,
  UserRound,
  Tractor,
  Wheat,
  Users,
  Briefcase,
  FileLock,
  Wallet,
  HandCoins,
  PiggyBank,
  Landmark,
  UsersRound,
  MessageSquare,
  Fingerprint,
  Monitor,
  Smartphone,
  Zap,
  FileCheck,
  Calculator as Calc,
  Percent,
  MapPin,
  Goal,
  HeartHandshake,
  Eye,
  Plus,
} from "lucide-react";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetTitle,
  SheetClose,
} from "./ui/sheet";
import { pages, products, group, phone, whatsapp } from "@/lib/routes";
import { title } from "@/lib/locale";
import mr from "../../messages/mr.json";
import en from "../../messages/en.json";
import { guide } from "@/lib/guide";
import { published } from "@/lib/publications";
import { Album } from "./Album";
import { Guidance, Resources, Highlights } from "./Resources";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Calculator from "./Calculator";
import { Hero, Fort } from "./Hero";
import TransferAnimation from "./TransferAnimation";
const icons = [
  Coins,
  House,
  Car,
  UserRound,
  Tractor,
  Wheat,
  Users,
  Briefcase,
  FileLock,
  Wallet,
  HandCoins,
  PiggyBank,
  Landmark,
  UsersRound,
  MessageSquare,
  Fingerprint,
  Monitor,
  Smartphone,
  Zap,
  FileCheck,
];
const Locale = createContext(mr);
const url = (slug: string) => (slug ? "/" + slug + "/" : "/");
const mapUrl = "https://maps.app.goo.gl/7fsAWeL4Y9G3qp6D9";
const mapPin = "19.4558233,75.5789359";
const subscribe = (fn: () => void) => {
  window.addEventListener("storage", fn);
  window.addEventListener("mu-language", fn);
  return () => {
    window.removeEventListener("storage", fn);
    window.removeEventListener("mu-language", fn);
  };
};
function language() {
  try {
    return localStorage.getItem("mu-lang") === "en";
  } catch {
    return false;
  }
}
function Logo() {
  const t = useContext(Locale);
  return (
    <Link href="/" className="logo">
      <Image
        src="/matoshree-urban.svg"
        alt={t.full}
        width={216}
        height={51}
        preload
      />
    </Link>
  );
}
export function Shell({ children }: { children: React.ReactNode }) {
  const saved = useSyncExternalStore(subscribe, language, () => false);
  const [fallback, setFallback] = useState<boolean>();
  const english = fallback ?? saved,
    t = english ? en : mr;
  const [open, toggle] = useState(-1),
    [drawer, show] = useState(false);
  const g = guide[english ? "en" : "mr"];
  const path = usePathname();
  useEffect(() => {
    document.documentElement.lang = english ? "en" : "mr";
  }, [english]);
  useEffect(() => {
    function close(e: Event) {
      if (!(e.target as Element).closest(".drop")) toggle(-1);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") toggle(-1);
    }
    document.addEventListener("click", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  function leave() {
    show(false);
    toggle(-1);
  }
  function links(mobile = false) {
    const labels = !mobile && english ? guide.en.desktopNav : t.nav;
    return t.nav.map((x, i) =>
      i === 2 || i === 3 || i === 4 ? (
        <div
          key={i}
          className="drop"
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) toggle(-1);
          }}
        >
          <button
            aria-current={
              path === url(pages[i]) ||
              products.some((p, j) => group(j) === i && path === url(p))
                ? "page"
                : undefined
            }
            aria-expanded={open === i}
            onClick={() => toggle(open === i ? -1 : i)}
          >
            {labels[i]}
            <ChevronDown size={14} />
          </button>
          {open === i && (
            <div className="options">
              <Link href={url(pages[i])} onClick={leave}>
                {x}
                <ArrowRight />
              </Link>
              {products.map((s, j) => {
                const Icon = icons[j];
                return (
                  group(j) === i && (
                    <Link onClick={leave} href={url(s)} key={s}>
                      <Icon />
                      {t.names[j]}
                    </Link>
                  )
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <Link
          key={i}
          aria-current={path === url(pages[i]) ? "page" : undefined}
          href={url(pages[i])}
          onClick={mobile ? leave : undefined}
        >
          {labels[i]}
        </Link>
      ),
    );
  }
  const call = (
    <a className="btn red" href={"tel:" + phone}>
      <Phone />
      {t.call}
    </a>
  );
  return (
    <Locale.Provider value={t}>
      <MotionConfig reducedMotion="user">
        <header className="top">
          <div className="bar">
            <Logo />
            <nav aria-label={t.menu}>
              {links()}
              <Link
                href="/careers/"
                aria-current={path === "/careers/" ? "page" : undefined}
              >
                {g.careers}
              </Link>
            </nav>
            <div className="switch">
              <Globe size={16} />
              {["मराठी", "English"].map((x, i) => (
                <button
                  key={x}
                  aria-pressed={english === !!i}
                  onClick={() => {
                    try {
                      localStorage.setItem("mu-lang", i ? "en" : "mr");
                      setFallback(undefined);
                      window.dispatchEvent(new Event("mu-language"));
                    } catch {
                      setFallback(!!i);
                    }
                  }}
                >
                  {english === !!i && (
                    <motion.span
                      layoutId="selected"
                      transition={{ duration: 0.24 }}
                    />
                  )}
                  <b>{x}</b>
                </button>
              ))}
            </div>
            {call}
            <Sheet
              open={drawer}
              onOpenChange={(v) => {
                show(v);
                toggle(-1);
              }}
            >
              <SheetTrigger className="hamb" aria-label={t.menu}>
                <Menu />
              </SheetTrigger>
              <SheetContent
                showCloseButton={false}
                className="overflow-auto p-5"
              >
                <SheetTitle className="flex justify-between font-bold">
                  {t.menu}
                  <SheetClose aria-label={t.close}>
                    <X />
                  </SheetClose>
                </SheetTitle>
                <small>{t.full}</small>
                <div className="mobile">
                  {links(true)}
                  {["careers", "faq", "enquiry", "grievance", ...published].map(
                    (s) => (
                      <Link key={s} href={url(s)} onClick={leave}>
                        {title(t, s)}
                      </Link>
                    ),
                  )}
                </div>
                {call}
              </SheetContent>
            </Sheet>
          </div>
        </header>
        {children}
        <footer>
          <div className="wrap">
            <div>
              <Logo />
              <p>{t.full}</p>
            </div>
            <div>
              <strong>{g.links}</strong>
              {t.nav.slice(1, 5).map((x, i) => (
                <Link key={x} href={url(pages[i + 1])}>
                  {x}
                </Link>
              ))}
              {["careers", ...published].map((s) => (
                <Link key={s} href={url(s)}>
                  {title(t, s)}
                </Link>
              ))}
            </div>
            <div>
              <strong>{g.support}</strong>
              {[...pages.slice(5, 11), "enquiry", "privacy", "grievance"].map(
                (s) => (
                  <Link key={s} href={url(s)}>
                    {title(t, s)}
                  </Link>
                ),
              )}
            </div>
            <div>
              <strong>{g.office}</strong>
              <Contacts />
            </div>
          </div>
        </footer>
      </MotionConfig>
    </Locale.Provider>
  );
}
function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M12.05 1a11 11 0 0 0-9.53 16.5L1 23l5.65-1.48A11 11 0 1 0 12.05 1Zm0 1.9a9.1 9.1 0 1 1-4.8 16.83l-.34-.2-3.22.84.86-3.13-.23-.36A9.1 9.1 0 0 1 12.05 2.9Z"
      />
      <path d="M8.6 6.8c.3 0 .46.1.6.44l1.08 2.56c.1.26.04.49-.12.7l-.83 1.01c-.15.17-.16.32-.04.53a8.3 8.3 0 0 0 3.95 3.4c.24.1.4.07.56-.12l1.16-1.43c.17-.21.36-.25.62-.15l2.63 1.24c.25.13.33.22.3.53-.08 1.47-1.17 2.55-2.82 2.65-1.2.07-3.25-.65-5.25-2.17-2.06-1.56-4.13-4.23-4.13-6.22 0-1.2.49-2.02 1.13-2.63.24-.23.5-.34.82-.34Z" />
    </svg>
  );
}
function Contacts() {
  const t = useContext(Locale);
  return (
    <address>
      <a href={"tel:" + phone}>
        <Phone />
        +91 92846 99392
      </a>
      <a href={whatsapp}>
        <WhatsAppIcon />
        WhatsApp
      </a>
      <a href={mapUrl}>
        <MapPin />
        {t.address}
      </a>
    </address>
  );
}
function Enquiry() {
  const params = useSearchParams();
  const product = params.get("product") ?? "";
  const t = useContext(Locale),
    [status, update] = useState(0);
  const g = guide[t === mr ? "mr" : "en"];
  return (
    <form
      noValidate
      onChange={() => update(0)}
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const topic =
          t.names[products.indexOf(String(data.get("product")))] ?? g.general;
        const fields = t.inputs.map((_, i) =>
          String(data.get(String(i))).trim(),
        );
        if (
          !fields[0] ||
          !/^\d{10}$/.test(
            fields[1].replace(/[०-९]/g, (x) => String(x.charCodeAt(0) - 2406)),
          ) ||
          !fields[2]
        )
          return update(1);
        update(2);
        window.location.href =
          whatsapp +
          "?text=" +
          encodeURIComponent(
            [
              t.form + " – " + topic,
              ...fields.map((v, i) => t.inputs[i] + " – " + v),
            ].join("\n"),
          );
      }}
    >
      <h3>{t.form}</h3>
      <label>
        {g.product}
        <select
          name="product"
          key={product}
          defaultValue={products.includes(product) ? product : ""}
        >
          <option value="">{g.general}</option>
          {products.map((slug, i) => (
            <option value={slug} key={slug}>
              {t.names[i]}
            </option>
          ))}
        </select>
      </label>
      {t.inputs.map((x, i) => (
        <label key={i}>
          {x}
          {i === 2 ? (
            <textarea required maxLength={400} name="2" />
          ) : (
            <input
              required
              type={i ? "tel" : "text"}
              maxLength={i ? 10 : 80}
              name={String(i)}
            />
          )}
        </label>
      ))}
      <p>
        {t.privacy}{" "}
        <Link className="underline" href="/privacy/">
          {g.privacyTitle}
        </Link>
      </p>
      <button className="btn red">
        <WhatsAppIcon />
        {t.send}
      </button>
      <div role="status">
        {status === 1 ? (
          t.error
        ) : status === 2 ? (
          <a href={"tel:" + phone}>{t.fallback} +91 92846 99392</a>
        ) : null}
      </div>
    </form>
  );
}
function FortMonth() {
  const t = useContext(Locale);
  const month = useSyncExternalStore(
    subscribe,
    () => new Date().getMonth(),
    () => 0,
  );
  const [choice, pick] = useState<number>();
  const idx = choice ?? month;
  return (
    <div className="fort">
      <Fort />
      <div>
        <Link href="/fort/">{t.fort}</Link>
        <h2>{t.forts[idx]}</h2>
        <a
          href={
            "https://www.google.com/maps/search/?api=1&query=" +
            en.forts[idx] +
            "+fort+Maharashtra"
          }
        >
          {t.maps} ↗
        </a>
        <div className="months">
          {t.forts.map((x, i) => (
            <button
              key={i}
              aria-label={x}
              aria-pressed={idx === i}
              onClick={() => pick(i)}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
function Explorer() {
  const t = useContext(Locale),
    g = guide[t === mr ? "mr" : "en"];
  const [active, choose] = useState(2);
  const tabs = [2, 3, 4];
  return (
    <section className="wrap explorer">
      <span className="eyebrow">{g.choose}</span>
      <h2>{g.explore}</h2>
      <div className="choices" role="tablist" aria-label={g.explore}>
        {tabs.map((n, i) => (
          <button
            type="button"
            key={n}
            role="tab"
            id={"choice-" + n}
            aria-selected={active === n}
            tabIndex={active === n ? 0 : -1}
            aria-controls={"panel-" + n}
            onClick={() => choose(n)}
            onKeyDown={(e) => {
              const next = (
                {
                  ArrowRight: (i + 1) % 3,
                  ArrowLeft: (i + 2) % 3,
                  Home: 0,
                  End: 2,
                } as Record<string, number>
              )[e.key];
              if (next === undefined) return;
              e.preventDefault();
              choose(tabs[next]);
              document.getElementById("choice-" + tabs[next])?.focus();
            }}
          >
            {t.nav[n]}
          </button>
        ))}
      </div>
      <p className="topic-note">{g.topics}</p>
      {tabs.map((n) => (
        <div
          key={n}
          role="tabpanel"
          id={"panel-" + n}
          aria-labelledby={"choice-" + n}
          hidden={active !== n}
        >
          {active === n && <Catalog index={n} />}
        </div>
      ))}
    </section>
  );
}
function Catalog({ index }: { index: number }) {
  const t = useContext(Locale);
  return (
    <div className="catalog">
      {products.map((s, i) => {
        const Icon = icons[i];
        return (
          group(i) === index && (
            <motion.div
              key={s}
              initial={{ y: 14 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.07 }}
            >
              <Link className="tile" href={url(s)}>
                <Icon />
                <h3>{t.names[i]}</h3>
                <p>{t.description[i]}</p>
                <b>
                  {t.details}
                  <ArrowRight />
                </b>
              </Link>
            </motion.div>
          )
        );
      })}
    </div>
  );
}
export function Site({ slug }: { slug: string }) {
  const t = useContext(Locale),
    i = products.indexOf(slug),
    page = pages.indexOf(slug),
    home = !slug;
  const lang = t === mr ? "mr" : "en";
  const g = guide[lang];
  const show = (...ids: number[]) => home || ids.includes(page);
  const ask = (
    <a
      className="btn red"
      href={
        whatsapp +
        "?text=" +
        encodeURIComponent(t.form + " – " + (i >= 0 ? t.names[i] : g.general))
      }
    >
      <WhatsAppIcon /> {t.ask} · WhatsApp
    </a>
  );
  const heading = (n: number) => (
    <h2>
      <Link href={url(pages[n])}>{title(t, pages[n])}</Link>
    </h2>
  );
  const Icon = icons[i];
  return (
    <main className="site">
      {home ? (
        <>
          <Hero t={t} />
          <div className="wrap quick" aria-label={t.quick}>
            {[Coins, PiggyBank, Calc, Percent, Smartphone, MapPin].map(
              (Symbol, j) => (
                <Link
                  key={j}
                  href={url(
                    [
                      "gold-loan",
                      "daily-deposit",
                      "emi",
                      "rates",
                      "digital",
                      "location",
                    ][j],
                  )}
                >
                  <Symbol />
                  {t.short[j]}
                </Link>
              ),
            )}
          </div>
        </>
      ) : (
        <div className="banner">
          <div className="wrap">
            <Link href="/">{t.nav[0]}</Link> /{" "}
            {i >= 0 && (
              <Link href={url(pages[group(i)])}>{t.nav[group(i)]}</Link>
            )}
            <h1>{title(t, slug)}</h1>
          </div>
          <Fort />
        </div>
      )}
      {home && <Explorer />}
      {slug === "careers" && (
        <section className="wrap reading">
          <article className="rounded-3xl border border-rose-100 p-6 sm:p-10">
            <span className="eyebrow inline-flex items-center gap-2">
              <Briefcase size={18} aria-hidden /> {g.opening}
            </span>
            <h2>{g.role}</h2>
            <p>{g.roleDetails}</p>
            <a
              className="btn red"
              href={whatsapp + "?text=" + encodeURIComponent(g.jobMessage)}
            >
              <WhatsAppIcon /> {g.jobAction}
            </a>
          </article>
        </section>
      )}
      <Resources slug={slug} lang={lang} />
      {(slug === "privacy" || slug === "grievance") && (
        <>
          <Guidance slug={slug} lang={lang} />
          <div className="wrap reading">
            <Contacts />
          </div>
        </>
      )}
      {i >= 0 && (
        <section className="wrap product">
          <Icon />
          <p>{t.description[i]}</p>
          <Guidance slug={slug} lang={lang} />
          <h3>{t.before}</h3>
          <p>{t.terms}</p>
          <div className="actions">
            {ask}
            {(group(i) === 3 || slug === "fixed-deposit") && (
              <Link
                className="btn"
                href={group(i) === 3 ? "/emi/" : "/maturity/"}
              >
                {t.calc[+(slug === "fixed-deposit")]}
                <ArrowRight />
              </Link>
            )}
            {group(i) !== 4 && (
              <Link className="more" href="/rates/">
                {g.fees}
                <ArrowRight />
              </Link>
            )}
          </div>
        </section>
      )}
      {show(1, 13, 14, 15) && (
        <section className="wrap about">
          <div>
            <span className="eyebrow">{t.nav[1]}</span>
            <h2>{t.motto}</h2>
            <strong>{t.full}</strong>
            <p>{t.about}</p>
            {!home && <p>{g.aboutMore}</p>}
            {home ? (
              <Link href="/about/" className="more">
                {t.details}
                <ArrowRight />
              </Link>
            ) : (
              ask
            )}
          </div>
          <div>
            {[Eye, Goal, HeartHandshake].map((Symbol, j) => (
              <Link
                href={url(pages[j + 13])}
                key={j}
                aria-current={page === j + 13 ? "page" : undefined}
              >
                <Symbol />
                <div>
                  <h3>{t.values[j]}</h3>
                  <p>{t.principles[j]}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
      {show(1) && <Highlights lang={lang} />}
      {(home || slug === "about") && <Album lang={lang} preview />}
      {!home &&
        [3, 2, 4].map(
          (n) =>
            show(n) && (
              <div className={"band b" + n} key={n}>
                <section className="wrap">
                  <p className="topic-note">{g.topics}</p>
                  <Catalog index={n} />
                  <p className="mt-6">{t.terms}</p>
                </section>
              </div>
            ),
        )}
      {show(4, 8) && (
        <div className="wrap demo">
          <TransferAnimation defaultLanguage={t === mr ? "mr" : "en"} />
          <Link href="/transfer/">{t.sim}</Link>
        </div>
      )}
      {show(6, 11, 12) && (
        <section className="wrap">
          {home && heading(6)}
          <Calculator lang={lang} key={slug} t={t} start={+(page === 12)} />
        </section>
      )}
      {show(5) && (
        <div className="rates">
          <section className="wrap">
            <div>
              {home && heading(5)}
              <p>{t.rates}</p>
            </div>
            {ask}
          </section>
        </div>
      )}
      {page === 5 && <Guidance slug={slug} lang={lang} />}
      {show(9) && <FortMonth />}
      {show(10) && (
        <section className="wrap questions">
          {home ? heading(10) : <h2>{g.support}</h2>}
          <div>
            {t.questions.map((q, j) => (
              <details key={j}>
                <summary>
                  {q}
                  <Plus />
                </summary>
                <p>{t.answers[j]}</p>
              </details>
            ))}
          </div>
        </section>
      )}
      {show(7, 16, 17) && (
        <div className="band b3">
          <section className="wrap contact">
            <div>
              {home ? heading(7) : <h2>{g.office}</h2>}
              <Contacts />
              <iframe
                title={t.short[5]}
                loading="lazy"
                src={
                  "https://maps.google.com/maps?q=" +
                  mapPin +
                  "&z=17&hl=" +
                  (t === mr ? "mr" : "en") +
                  "&output=embed"
                }
              />
              <a className="more" href={mapUrl}>
                {t.maps}
                <ArrowUpRight />
              </a>
            </div>
            <Suspense fallback={<p>{t.form}</p>}>
              <Enquiry />
            </Suspense>
          </section>
        </div>
      )}
    </main>
  );
}
