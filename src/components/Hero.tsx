import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Landmark, Coins, MapPin } from "lucide-react";
import type { Copy } from "@/lib/locale";
export function Fort() {
  return (
    <svg
      className="ridge"
      viewBox="0 0 1440 240"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        opacity=".22"
        d="M0 110 100 150 220 120 400 190 560 148 720 170 940 100 1150 146 1440 34V240H0Z"
      />
      <path d="M0 80 50 74V55h8v5h8v-5h8v5h8v-5h6v22l70 24v-9h24v16l90 51 130 12 210 50 180-45 140-8 110-40 140 20 82-42 55-7V74h8v6h7v-6h7v6h7v-6h7v18l60-18V52h9v7h8v-7h9v7h8v-7h8v17l60-5V240H0Z" />
      <path d="M1354 54V2h2v52zm1-51 36 8-36 10Z" fill="#ffad32" />
    </svg>
  );
}
export function Hero({ t }: { t: Copy }) {
  return (
    <div
      className="hero"
      onPointerMove={(e) => {
        if (
          e.pointerType !== "mouse" ||
          matchMedia("(prefers-reduced-motion:reduce)").matches
        )
          return;
        const b = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty(
          "--dx",
          ((e.clientX - b.left) / b.width - 0.5) * 30 + "px",
        );
        e.currentTarget.style.setProperty(
          "--dy",
          ((e.clientY - b.top) / b.height - 0.5) * 22 + "px",
        );
      }}
    >
      <Fort />
      <div className="wrap stage">
        <div className="copy">
          <span className="tag">
            <MapPin size={16} />
            {t.tag}
          </span>
          <h1 key={t.hero}>
            {t.hero}
            <br />
            <em>{t.accent}</em>
          </h1>
          <p>{t.intro}</p>
          <div className="actions">
            <Link className="btn gold" href="/loans/">
              <Landmark />
              {t.loan}
              <ArrowRight />
            </Link>
            <Link className="btn glass" href="/deposits/">
              <Coins />
              {t.deposit}
            </Link>
          </div>
        </div>
        <div className="art" aria-hidden="true">
          <div className="halo" />
          <div className="base" />
          <Image
            src="/transfer/sender.webp"
            alt=""
            width={500}
            height={500}
            loading="eager"
            className="building"
          />
          <svg viewBox="0 0 600 500">
            {[
              "M-60 380 Q680 270 557 108 Q520 64 470 76",
              "M65 97 C-88 261 552 429 700 312",
            ].map((d) => (
              <g key={d}>
                <path d={d} />
                <path className="spark" d={d} />
              </g>
            ))}
            {Array.from({ length: 44 }, (_, i) => (
              <circle
                key={i}
                cx={(i * 173) % 610}
                cy={(i * i * 7) % 440}
                r={(i % 3) * 0.8 + 0.6}
              />
            ))}
          </svg>
          {[0, 1, 2, 3].map((i) => (
            <i key={i} className={"money c" + i} />
          ))}
        </div>
      </div>
    </div>
  );
}
