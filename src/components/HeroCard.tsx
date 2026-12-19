import { useState } from "react";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { guide } from "@/lib/guide";
import type { Copy } from "@/lib/locale";
import mr from "../../messages/mr.json";

export default function HeroCard({ t }: { t: Copy }) {
  const g = guide[t === mr ? "mr" : "en"];
  const [move, setMove] = useState({ id: 0, incoming: false });
  const amount = t === mr ? "₹१,०००" : "₹1,000";
  return (
    <div className="showcase">
      <div className="sample-card">
        <div className="card-brand">
          <Image src="/matoshree-mark.svg" width={44} height={44} alt="" />
          {t.brand}
        </div>
        <Image
          className="card-bank"
          src="/transfer/sender.webp"
          width={320}
          height={320}
          loading="eager"
          alt=""
        />
        <div className="card-value" role="status">
          <small>
            {move.id ? (move.incoming ? g.received : g.sent) : g.demo}
          </small>
          <strong>
            {move.id ? (move.incoming ? "+" : "−") : ""}
            {amount}
          </strong>
        </div>
        <span
          key={move.id}
          className={
            "token " + (move.id ? (move.incoming ? "arrive" : "depart") : "")
          }
          aria-hidden="true"
        />
      </div>
      <div className="card-buttons">
        {[g.send, g.receive].map((text, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setMove({ id: move.id + 1, incoming: !!i })}
          >
            {i ? <ArrowDownLeft /> : <ArrowUpRight />}
            {text}
          </button>
        ))}
      </div>
      <small>{t.sim}</small>
    </div>
  );
}
