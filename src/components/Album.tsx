import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  X,
  Expand,
  Images,
  Play,
  Pause,
} from "lucide-react";
import { library } from "@/lib/publications";
import styles from "./Album.module.css";

const photos = library.gallery;
export function Album({
  lang,
  preview = false,
}: {
  lang: "en" | "mr";
  preview?: boolean;
}) {
  const mr = lang === "mr";
  const [viewport, carousel] = useEmblaCarousel({
    loop: true,
    align: "start",
    duration: 38,
  });
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState<boolean | null>(null);
  const stopped = paused ?? !!reduced;
  useEffect(() => {
    if (!carousel || stopped) return;
    const timer = window.setInterval(() => {
      if (!document.hidden && !viewer.current?.open) carousel.scrollNext();
    }, 3500);
    return () => window.clearInterval(timer);
  }, [carousel, stopped]);
  const [index, setIndex] = useState(0);
  const viewer = useRef<HTMLDialogElement>(null);
  const start = useRef(0);
  const move = (step: number) =>
    setIndex((i) => (i + step + photos.length) % photos.length);
  const current = photos[index];
  const number = (n: number) => n.toLocaleString(lang);
  const heading = mr ? "उद्घाटन सोहळा" : "Opening Ceremony";
  return (
    <section className={`wrap ${styles.album}`}>
      <div className={styles.row}>
        <div>
          <span className="eyebrow">
            <Images size={17} /> {number(photos.length)}{" "}
            {mr ? "छायाचित्रे" : "photos"}
          </span>
          <h2>{heading}</h2>
        </div>
        {preview && (
          <div className={styles.actions}>
            <button
              type="button"
              aria-label={
                stopped
                  ? mr
                    ? "सुरू करा"
                    : "Play slideshow"
                  : mr
                    ? "थांबवा"
                    : "Pause slideshow"
              }
              onClick={() => setPaused(!stopped)}
            >
              {stopped ? <Play size={18} /> : <Pause size={18} />}
            </button>
            <Link className="more" href="/gallery/">
              {mr ? "सर्व छायाचित्रे पाहा" : "View full album"} <ArrowRight />
            </Link>
          </div>
        )}
      </div>
      <div
        ref={preview ? viewport : undefined}
        className={preview ? styles.viewport : undefined}
      >
        <div
          className={preview ? styles.track : styles.grid}
          onFocusCapture={(e) => {
            if (preview && e.target.matches(":focus-visible")) setPaused(true);
          }}
        >
          {photos.map((photo, i) => (
            <button
              key={photo.image}
              onClick={() => {
                setIndex(i);
                viewer.current?.showModal();
              }}
            >
              <Image
                src={photo.image}
                alt={photo.title[lang]}
                fill
                loading={!preview && i === 0 ? "eager" : "lazy"}
              />
              <Expand size={34} aria-hidden />
            </button>
          ))}
        </div>
      </div>
      <dialog
        className={styles.viewer}
        ref={viewer}
        aria-label={heading}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
        onTouchStart={(e) => (start.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - start.current;
          if (Math.abs(dx) > 55) move(dx < 0 ? 1 : -1);
        }}
      >
        <header>
          {heading}
          <button
            aria-label={mr ? "बंद करा" : "Close"}
            onClick={() => viewer.current?.close()}
          >
            <X />
          </button>
        </header>
        <div className={styles.frame}>
          <Image
            key={current.image}
            fill
            loading="eager"
            src={current.image}
            alt={current.title[lang]}
          />
        </div>
        <div className={styles.controls}>
          <button
            aria-label={mr ? "मागील" : "Previous"}
            onClick={() => move(-1)}
          >
            <ChevronLeft />
          </button>
          <div aria-live="polite">
            {current.title[lang]}
            <br />
            <small>
              {number(index + 1)} / {number(photos.length)}
            </small>
          </div>
          <button aria-label={mr ? "पुढील" : "Next"} onClick={() => move(1)}>
            <ChevronRight />
          </button>
        </div>
      </dialog>
    </section>
  );
}
