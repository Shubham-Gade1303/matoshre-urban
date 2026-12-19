import { useState, type CSSProperties } from "react";
import { RotateCcw } from "lucide-react";
import type { Copy } from "@/lib/locale";
const limits = [
  [1, 100000000, 1],
  [0, 50, 0.1],
  [1, 360, 1],
];
const initial = ["100000", "", "12"];
export default function Calculator({
  t,
  start = 0,
}: {
  t: Copy;
  start?: number;
}) {
  const [mode, setMode] = useState(start),
    [values, setValues] = useState(initial);
  const [p, r, n] = values.map(Number);
  const valid =
    values.every(
      (x, i) => x !== "" && +x >= limits[i][0] && +x <= limits[i][1],
    ) && Number.isInteger(n);
  const monthly = r / 1200;
  const emi = r ? (p * monthly) / -Math.expm1(-n * Math.log1p(monthly)) : p / n;
  const total = mode
    ? p * (1 + r / 400) ** Math.floor(n / 3) * (1 + monthly * (n % 3))
    : emi * n;
  const money = (x: number) =>
    valid
      ? "₹" +
        x.toLocaleString(t.calc[0] === "Loan EMI" ? "en-IN" : "mr-IN", {
          maximumFractionDigits: 2,
        })
      : "—";
  return (
    <div className="calculator">
      <div>
        <div className="tabs">
          {t.calc.map((x, i) => (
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
                <span>{min}</span>
                {max.toLocaleString("en-IN")}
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
              "--share": valid ? (100 * p) / total + "%" : "0%",
              background: valid ? undefined : "#ffffff33",
            } as CSSProperties
          }
        >
          ₹
        </div>
        {t.results[mode]}
        <strong key={money(mode ? total : emi)}>
          {money(mode ? total : emi)}
        </strong>
        {[p, total - p, ...(mode ? [] : [total])].map((v, i) => (
          <div className="flex justify-between gap-2" key={i}>
            <span>{t.results[i + 2]}</span>
            <b>{money(v)}</b>
          </div>
        ))}
        <p>
          {!valid && values[1] !== "" ? t.invalid : t.hint} {t.method[mode]}
        </p>
      </div>
    </div>
  );
}
