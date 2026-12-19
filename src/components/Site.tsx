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
  Mail,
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
import { pages, products, group, phone, email } from "@/lib/routes";
import { title } from "@/lib/locale";
import mr from "../../messages/mr.json";
import en from "../../messages/en.json";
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
const maps = encodeURIComponent(en.address);
const subscribe = (fn: () => void) => {
  window.addEventListener("storage", fn);
  return () => window.removeEventListener("storage", fn);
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
        priority
      />
    </Link>
  );
}
export function Shell({ children }: { children: React.ReactNode }) {
  const saved = useSyncExternalStore(subscribe, language, () => false);
  const [preferred, set] = useState<boolean>();
  const english = preferred ?? saved,
    t = english ? en : mr;
  const [open, toggle] = useState(-1),
    [drawer, show] = useState(false);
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
    return t.nav.map((x, i) =>
      i === 2 || i === 3 ? (
        <div key={i} className="drop">
          <button
            aria-expanded={open === i}
            onClick={() => toggle(open === i ? -1 : i)}
          >
            {x}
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
          {x}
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
            <nav>{links()}</nav>
            <div className="switch">
              <Globe size={16} />
              {["मराठी", "English"].map((x, i) => (
                <button
                  key={x}
                  aria-pressed={english === !!i}
                  onClick={() => {
                    set(!!i);
                    try {
                      localStorage.setItem("mu-lang", i ? "en" : "mr");
                    } catch {}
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
                <div className="mobile">{links(true)}</div>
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
              {t.nav.slice(1, 5).map((x, i) => (
                <Link key={x} href={url(pages[i + 1])}>
                  {x}
                </Link>
              ))}
            </div>
            <div>
              {pages.slice(5, 11).map((s) => (
                <Link key={s} href={url(s)}>
                  {title(t, s)}
                </Link>
              ))}
            </div>
            <Contacts />
          </div>
        </footer>
      </MotionConfig>
    </Locale.Provider>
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
      <a href={"mailto:" + email}>
        <Mail />
        {email}
      </a>
      <a href={"https://www.google.com/maps/search/?api=1&query=" + maps}>
        <MapPin />
        {t.address}
      </a>
    </address>
  );
}
function Enquiry() {
  const t = useContext(Locale),
    [status, update] = useState(0);
  return (
    <form
      noValidate
      onChange={() => update(0)}
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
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
          "mailto:" +
          email +
          "?subject=" +
          encodeURIComponent(t.form) +
          "&body=" +
          encodeURIComponent(
            fields.map((v, i) => t.inputs[i] + " – " + v).join("\n"),
          );
      }}
    >
      <h3>{t.form}</h3>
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
      <p>{t.privacy}</p>
      <button className="btn red">
        <Mail />
        {t.send}
      </button>
      <div role="status">
        {status === 1 ? (
          t.error
        ) : status === 2 ? (
          <a href={"mailto:" + email}>
            {t.fallback} {email}
          </a>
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
  const show = (...ids: number[]) => home || ids.includes(page);
  const ask = (
    <Link className="btn red" href="/enquiry/">
      {t.ask}
      <ArrowUpRight />
    </Link>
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
      {i >= 0 && (
        <section className="wrap product">
          <Icon />
          <p>{t.description[i]}</p>
          <h3>{t.before}</h3>
          <p>{t.terms}</p>
          <div className="actions">
            {ask}
            {i < 14 && (
              <Link className="btn" href={i < 11 ? "/emi/" : "/maturity/"}>
                {t.calc[+(i >= 11)]}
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
      {[3, 2, 4].map(
        (n) =>
          show(n) && (
            <div className={"band b" + n} key={n}>
              <section className="wrap">
                {home && heading(n)}
                <Catalog index={n} />
                {!home && <p className="mt-6">{t.terms}</p>}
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
          <Calculator t={t} start={+(page === 12)} />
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
      {show(9) && <FortMonth />}
      {show(10) && (
        <section className="wrap questions">
          {home && heading(10)}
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
              {heading(7)}
              <Contacts />
              <iframe
                title={t.short[5]}
                loading="lazy"
                src={
                  "https://maps.google.com/maps?q=" +
                  maps +
                  "&hl=" +
                  (t === mr ? "mr" : "en") +
                  "&output=embed"
                }
              />
              <a
                className="more"
                href={"https://www.google.com/maps/search/?api=1&query=" + maps}
              >
                {t.maps}
                <ArrowUpRight />
              </a>
            </div>
            <Enquiry />
          </section>
        </div>
      )}
    </main>
  );
}
