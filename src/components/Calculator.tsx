import { useState, type CSSProperties } from "react";
import { RotateCcw } from "lucide-react";
import type { Copy } from "@/lib/locale";
import { calculate } from "@/lib/calculation";
const limits = [
  [1, 100000000, 1],
  [0, 50, 0.1],
  [1, 360, 1],
];
const initial = ["100000", "", "12"];
export default function Calculator({
  t,
  lang,
  start = 0,
}: {
  t: Copy;
  lang: string;
  start?: number;
}) {
  const [mode, setMode] = useState(start),
    [values, setValues] = useState(initial);
  const [p, r, n] = values.map(Number);
  const valid =
    values.every(
      (x, i) => x !== "" && +x >= limits[i][0] && +x <= limits[i][1],
    ) && Number.isInteger(n);
  const simple = mode === 2;
  const { principal, emi, interest, total } = valid
    ? calculate(mode, p, r, n)
    : { principal: 0, emi: 0, interest: 0, total: 0 };
  const locale = lang + "-IN";
  const money = (x: number) =>
    valid
      ? "₹" +
        x.toLocaleString(locale, {
          maximumFractionDigits: 2,
        })
      : "—";
  return (
    <div className="calculator">
      <div>
        <div className="tabs">
          {[...t.calc, t.simple].map((x, i) => (
            <button
              key={i}
              aria-pressed={mode === i}
              onClick={() => setMode(i)}
            >
              {x}
            </button>
          ))}
        </div>
        {values.map((x, i) => {
          const [min, max, step] = limits[i];
          function update(value: string) {
            setValues(values.map((old, j) => (j === i ? value : old)));
          }
          return (
            <div className="field" key={i}>
              <label>
                {t.fields[i]}
                <input
                  type="number"
                  min={min}
                  max={max}
                  step={i === 2 ? 1 : "any"}
                  value={x}
                  onChange={(e) => update(e.target.value)}
                />
              </label>
              <input
                type="range"
                aria-label={t.fields[i]}
                min={min}
                max={max}
                step={step}
                value={x || min}
                onChange={(e) => update(e.target.value)}
              />
              <small className="flex justify-between">
                <span>{min.toLocaleString(locale)}</span>
                {max.toLocaleString(locale)}
              </small>
            </div>
          );
        })}
        <button
          className="inline-flex items-center gap-2"
          onClick={() => setValues(initial)}
        >
          <RotateCcw size={16} />
          {t.reset}
        </button>
      </div>
      <div className="summary" aria-live="polite">
        <div
          className="ring"
          aria-hidden="true"
          style={
            {
              "--share": valid ? (100 * principal) / total + "%" : "0%",
              background: valid ? undefined : "#ffffff33",
            } as CSSProperties
          }
        >
          ₹
        </div>
        {simple ? t.simpleTotal : t.results[mode]}
        <strong key={money(mode ? total : emi)}>
          {money(mode ? total : emi)}
        </strong>
        {[principal, interest, ...(mode ? [] : [total])].map((v, i) => (
          <div className="flex justify-between gap-2" key={i}>
            <span>{t.results[i + 2]}</span>
            <b>{money(v)}</b>
          </div>
        ))}
        <p>
          {!valid && values[1] !== "" ? t.invalid : t.hint}{" "}
          {simple ? t.simpleMethod : t.method[mode]}
        </p>
      </div>
    </div>
  );
}
