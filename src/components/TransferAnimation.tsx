"use client";

import { useEffect, useId, useRef, useState } from "react";
import "./transfer.css";

export type TransferLanguage = "en" | "mr";
type Props = { defaultLanguage?: TransferLanguage; autoPlay?: boolean };
const duration = 20;
const stepLength = duration / 5;
const money = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => clamp(n) ** 2 * (3 - 2 * clamp(n));
const ramp = (t: number, a: number, b: number) => ease((t - a) / (b - a));

import en from "../../messages/en.json";
import mr from "../../messages/mr.json";
const languages = { en: en.transfer, mr: mr.transfer };

function Signals({
  t,
  prefix,
  reduced,
}: {
  t: number;
  prefix: string;
  reduced: boolean;
}) {
  const line = "M 230 163 C 450 163 414 163 720 163 S 975 163 1210 163";
  const feedback = ramp(t, 16, 18.05);
  const advance = 0.5 * ramp(t, 5.1, 8.1) + 0.5 * ramp(t, 8.25, 12.35);
  const glow = t < 4 ? 0.36 : 0.95;
  const ongoing = (t > 4.8 && t < 12.4) || (t >= 16 && t < 18.07);
  const back = t >= 16;
  const x = back ? 1210 - 980 * feedback : 230 + 980 * advance;
  const ink = back ? "#7dfbd1" : "#ffc055";
  const tm = reduced ? 0 : t;
  return (
    <svg
      className="mu-track"
      viewBox="0 0 1440 328"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={prefix + "-tail"}>
          <stop stopColor={ink} stopOpacity="0" />
          <stop offset=".72" stopColor={ink} />
          <stop offset="1" stopColor="#fffce3" />
        </linearGradient>
        <radialGradient id={prefix + "-flare"}>
          <stop stopColor="white" />
          <stop offset=".1" stopColor={ink} />
          <stop offset="1" stopColor={ink} stopOpacity="0" />
        </radialGradient>
      </defs>
      {[-1, 1].map((side) => (
        <g
          key={side}
          transform={side === 1 ? "" : "translate(0 326) scale(1 -1)"}
        >
          {[0, 1, 2].map((i) => {
            const y = 100 - i * 30;
            const d =
              "M 225 " +
              (y - 18) +
              " H " +
              (369 + 22 * i) +
              " Q " +
              (384 + 22 * i) +
              " " +
              (y - 18) +
              " " +
              (394 + 22 * i) +
              " " +
              (y - 8) +
              " L " +
              (522 + 20 * i) +
              " " +
              (131 - i * 11) +
              " Q " +
              (532 + 20 * i) +
              " " +
              (141 - i * 11) +
              " " +
              (548 + 20 * i) +
              " " +
              (141 - i * 11) +
              " H " +
              (892 - 20 * i) +
              " Q " +
              (908 - 20 * i) +
              " " +
              (141 - i * 11) +
              " " +
              (918 - 20 * i) +
              " " +
              (131 - i * 11) +
              " L " +
              (1046 - 22 * i) +
              " " +
              (y - 8) +
              " Q " +
              (1056 - 22 * i) +
              " " +
              (y - 18) +
              " " +
              (1071 - 22 * i) +
              " " +
              (y - 18) +
              " H 1215";
            return (
              <g key={i}>
                <path
                  d={d}
                  fill="none"
                  stroke="#f09c76"
                  strokeWidth="1.3"
                  opacity={0.28 - 0.05 * i}
                />
                <path
                  fill="none"
                  d={d}
                  stroke={ink}
                  strokeDasharray="2 26"
                  strokeLinecap="round"
                  strokeDashoffset={-tm * 32 * side}
                  strokeWidth="2.1"
                  opacity={0.57 - i * 0.085}
                />
                <circle
                  cx={369 + 22 * i}
                  cy={y - 18}
                  r="3"
                  fill={ink}
                  opacity=".55"
                />
                <circle
                  cx={1071 - 22 * i}
                  cy={y - 18}
                  r="3"
                  fill={ink}
                  opacity=".55"
                />
              </g>
            );
          })}
        </g>
      ))}
      <path d={line} stroke="#fff2d3" strokeWidth="2" opacity=".32" />
      <path
        d={line}
        stroke={ink}
        strokeWidth="3"
        strokeDasharray="5 14"
        strokeLinecap="round"
        strokeDashoffset={(back ? 1 : -1) * tm * 36}
        opacity=".9"
      />
      {[13, 4, 1.5].map((w, i) => (
        <path
          key={i}
          d={back ? "M1210 163H230" : line}
          fill="none"
          stroke={i === 2 ? "#fff7df" : ink}
          strokeWidth={w}
          opacity={[0.12, 0.55, 1][i] * glow}
          pathLength="100"
          strokeDasharray={100 * (back ? feedback : advance) + " 101"}
        />
      ))}
      {!reduced && ongoing && (
        <g
          transform={
            "translate(" + x + " 163) scale(" + (back ? -1 : 1) + " 1)"
          }
        >
          <path
            fill={"url(#" + prefix + "-tail)"}
            d="M-210 0L-8 -4L0 0L-8 4Z"
          />
          <ellipse
            rx="83"
            ry="44"
            fill={"url(#" + prefix + "-flare)"}
            opacity=".52"
          />
          <circle r="8" fill="white" />
          {Array.from({ length: 16 }, (_, i) => (
            <circle
              key={i}
              cx={-((i * 19 + tm * 100) % 143)}
              cy={Math.sin(i * 25 + tm * 5) * i * 0.72}
              r={2 - i / 11}
              fill={ink}
            />
          ))}
        </g>
      )}
      {[0, 1, 2, 3].map((i) => (
        <g
          key={i}
          transform={
            "translate(" + (back ? 1194 - i * 42 : 246 + i * 42) + " 163)"
          }
        >
          <circle
            r={9 + ((tm * 32 + i * 7) % 42)}
            fill="none"
            stroke={ink}
            strokeWidth="2"
            opacity={0.3 * (1 - ((tm * 32 + i * 7) % 42) / 42)}
          />
        </g>
      ))}
    </svg>
  );
}

type SceneProps = {
  time: number;
  language: TransferLanguage;
  reduced?: boolean;
  onStep?: (step: number) => void;
  onToggle?: () => void;
  onLanguage?: (locale: TransferLanguage) => void;
  playing?: boolean;
  onReplay?: () => void;
};
export function TransferFrame({
  time: t,
  language: lang,
  reduced = false,
  onStep,
  onToggle,
  onLanguage,
  playing,
  onReplay,
}: SceneProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const l = languages[lang],
    step = Math.min(4, Math.floor(t / stepLength)),
    introDone = ramp(t, 0, 1.25);
  const tm = reduced ? 0 : t,
    paid = ramp(t, 5, 6.2),
    paidIn = ramp(t, 12.35, 13.55),
    confirmed = ramp(t, 17.9, 18.4);
  const format = (n: number) =>
    lang === "mr"
      ? money(n).replace(/[0-9]/g, (s) => "०१२३४५६७८९"[Number(s)])
      : money(n);
  const coinMotion =
    ramp(tm, 1, 2.75) +
    ramp(tm, 6.85, 9.85) +
    ramp(tm, 10.2, 12.85) +
    ramp(tm, 16, 17.8);
  const frame = Math.round(coinMotion * 36) % 36;
  const renderBank = (sender: boolean) => {
    const delta = sender ? paid : paidIn;
    const active = sender ? t < 8 || t > 17.4 : t >= 11.5;
    const height = sender
      ? Math.sin(Math.PI * ramp(tm, 4, 7))
      : Math.sin(Math.PI * ramp(tm, 11.2, 14.9));
    const label = sender ? l.left : l.right;
    return (
      <div
        className={
          "mu-bank " +
          (sender ? "mu-sender" : "mu-receiver") +
          (active ? " mu-lit" : "")
        }
      >
        <div className="mu-model" aria-hidden="true">
          <div className="mu-pool" style={{ opacity: active ? 0.85 : 0.37 }} />
          {/* eslint-disable-next-line @next/next/no-img-element -- locally sized animation layer */}
          <img
            alt=""
            src={"/transfer/" + (sender ? "sender" : "receiver") + ".webp"}
            style={{ transform: "translateY(" + -4 * height + "%)" }}
          />
          {sender && t < 5 && (
            <span
              className="mu-delta mu-review"
              style={{
                opacity: ramp(t, 1.55, 2.3) * (1 - ramp(t, 4.2, 5)),
                transform: "translateX(-50%)",
              }}
            >
              ✓ {l.approved}
            </span>
          )}
          <span
            className={"mu-delta " + (!sender ? "mu-in" : "")}
            style={{
              opacity: delta,
              transform:
                "translate(-50%," + (reduced ? 0 : (1 - delta) * 14) + "px)",
            }}
          >
            {sender ? "−" : "+"}
            {format(1000)} {sender ? l.sent : l.received}
          </span>
        </div>
        <div className="mu-info">
          <div className="mu-role">{label}</div>
          <div className="mu-balance">
            {l.bal}{" "}
            <b>{format(sender ? 8500 - 1000 * delta : 3000 + 1000 * delta)}</b>
          </div>
        </div>
      </div>
    );
  };
  return (
    <section
      className={"mu-transfer " + (onToggle ? "mu-interactive" : "mu-film")}
      lang={lang}
      aria-label={l.title}
    >
      <div className="mu-view">
        <div className="mu-grid" aria-hidden="true" />
        <div className="mu-top">
          {/* eslint-disable-next-line @next/next/no-img-element -- locally sized animation layer */}
          <img
            className="mu-logo"
            src="/transfer/wordmark.svg"
            alt="मातोश्री अर्बन"
          />
          {onLanguage && (
            <div className="mu-lang" role="group" aria-label="Language / भाषा">
              <button
                type="button"
                lang="en"
                aria-pressed={lang === "en"}
                onClick={() => onLanguage("en")}
              >
                English
              </button>
              <button
                type="button"
                lang="mr"
                aria-pressed={lang === "mr"}
                onClick={() => onLanguage("mr")}
              >
                मराठी
              </button>
            </div>
          )}
          {!onToggle && <span className="mu-demo">{l.demo}</span>}
        </div>
        <header className="mu-head">
          <h2>{l.title}</h2>
          <p>{l.sub}</p>
        </header>
        <div className="mu-scene">
          <div className="mu-dust" aria-hidden="true">
            {Array.from({ length: 46 }, (_, i) => (
              <i
                key={i}
                style={{
                  left: ((i * 37.57) % 99) + "%",
                  top: 10 + ((i * 19.2 + 99 - tm * (1 + (i % 3))) % 82) + "%",
                  opacity: 0.32 + 0.27 * Math.sin(tm * 2 + i * 11),
                }}
              />
            ))}
          </div>
          <Signals t={t} prefix={"mu" + id} reduced={reduced} />
          {renderBank(true)}
          {renderBank(false)}
          <div className={"mu-network" + (t > 17.9 ? " mu-done" : "")}>
            <div
              className="mu-orbit"
              aria-hidden="true"
              style={{ transform: "rotate(" + tm * 26 + "deg)" }}
            >
              <i />
              <i />
            </div>
            <div
              className="mu-orbit mu-outer"
              aria-hidden="true"
              style={{ transform: "rotate(" + -tm * 16 + "deg)" }}
            >
              <i />
              <i />
            </div>
            <div
              className="mu-coin"
              aria-hidden="true"
              style={{
                backgroundPosition:
                  (frame % 6) * 20 + "% " + Math.floor(frame / 6) * 20 + "%",
                opacity: 1 - confirmed,
                transform:
                  "translateY(" +
                  Math.sin(tm * 2.8) * 3 +
                  "%) scale(" +
                  (reduced
                    ? 1
                    : 0.93 +
                      introDone * 0.07 +
                      Math.sin(tm * 2.7) * 0.019 -
                      confirmed * 0.35) +
                  ")",
              }}
            />
            <div
              className="mu-check"
              style={{
                opacity: confirmed,
                transform: "scale(" + (0.7 + 0.3 * confirmed) + ")",
              }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 60 60">
                <path
                  d="M13 31L25 43L49 17"
                  strokeWidth="6"
                  stroke="#081d19"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                  pathLength="1"
                  strokeDasharray="1"
                  strokeDashoffset={1 - ramp(t, 18.15, 18.78)}
                />
              </svg>
            </div>
          </div>
          <div className="mu-mid">
            <span className="mu-role">{l.via}</span>
            <span className={confirmed > 0.5 ? "mu-ok" : ""}>
              {confirmed > 0.5 ? l.success : format(1000)}
            </span>
          </div>
        </div>
        <div className="mu-bottom">
          <div className="mu-steps" role="group" aria-label={l.stage}>
            {l.steps.map(([name], i) => {
              const progress = clamp((t + 0.01) / stepLength - i);
              const bar = (
                <span className="mu-bar">
                  <span style={{ transform: "scaleX(" + progress + ")" }} />
                </span>
              );
              return onStep ? (
                <button
                  type="button"
                  key={name}
                  className="mu-seek"
                  title={name}
                  aria-current={step === i ? "step" : undefined}
                  aria-label={l.step + " " + (i + 1) + " — " + name}
                  onClick={() => onStep(i)}
                >
                  {bar}
                </button>
              ) : (
                <div className="mu-seek" key={name}>
                  {bar}
                </div>
              );
            })}
          </div>
          <div className="mu-description" aria-live="polite" aria-atomic="true">
            <h3>
              <strong>
                {l.step} {step + 1}
              </strong>
              {l.steps[step][0]}
            </h3>
            <p>{l.steps[step][1]}</p>
          </div>
        </div>
        {onToggle && (
          <div className="mu-tools">
            <div className="mu-actions">
              <button type="button" className="mu-player" onClick={onToggle}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {playing ? (
                    <path d="M6 4h4v16H6zM14 4h4v16h-4z" />
                  ) : (
                    <path d="M6 3L21 12L6 21Z" />
                  )}
                </svg>
                {playing ? l.pause : t >= duration ? l.replay : l.play}
              </button>
              {t < duration && (
                <button
                  className="mu-restart"
                  type="button"
                  onClick={onReplay}
                  title={l.replay}
                  aria-label={l.replay}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      d="M4 5v6h6M4 11a8.3 8.3 0 1 1 2 7"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                  </svg>
                </button>
              )}
            </div>
            <span className="mu-demo">{l.demo}</span>
          </div>
        )}
      </div>
    </section>
  );
}

export default function TransferAnimation({
  defaultLanguage = "en",
  autoPlay = true,
}: Props) {
  const language = defaultLanguage;
  const [time, seek] = useState(0);
  const [running, run] = useState(false);
  const [visible, show] = useState(false);
  const [reduced, reduce] = useState(false);
  const holder = useRef<HTMLDivElement>(null),
    cursor = useRef(0);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    function motion() {
      reduce(mq.matches);
      if (mq.matches) run(false);
    }
    const init = requestAnimationFrame(() => {
      motion();
      run(autoPlay && !mq.matches);
    });
    mq.addEventListener("change", motion);
    const observer = new IntersectionObserver(
      ([entry]) => show(entry.isIntersecting),
      { threshold: 0 },
    );
    if (holder.current) observer.observe(holder.current);
    return () => {
      mq.removeEventListener("change", motion);
      cancelAnimationFrame(init);
      observer.disconnect();
    };
  }, [autoPlay]);
  useEffect(() => {
    if (!running || !visible) return;
    let previous = 0,
      handle = 0;
    function tick(now: number) {
      if (previous !== 0 && now - previous < 32) {
        handle = requestAnimationFrame(tick);
        return;
      }
      const dt = previous ? Math.min(0.12, (now - previous) / 1000) : 0;
      previous = now;
      cursor.current = Math.min(duration, cursor.current + dt);
      seek(cursor.current);
      if (cursor.current >= duration) run(false);
      else handle = requestAnimationFrame(tick);
    }
    handle = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(handle);
  }, [running, visible]);
  function go(t: number, play: boolean) {
    cursor.current = t;
    seek(t);
    run(play);
  }
  return (
    <div ref={holder}>
      <TransferFrame
        time={time}
        language={language}
        reduced={reduced}

        playing={running}
        onToggle={() => (time >= duration ? go(0, true) : run(!running))}
        onReplay={() => go(0, true)}
        onStep={(i) => go(i * stepLength + 3.2, false)}
      />
    </div>
  );
}
