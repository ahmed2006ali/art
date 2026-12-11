"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { googleReviewUrl, reviews } from "@/lib/content";

const Stars = ({ size = 14 }: { size?: number }) => (
  <div className="flex gap-1 text-gold" aria-label="5 من 5">
    {[...Array(5)].map((_, i) => (
      <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.9 7.1.6-5.4 4.7 1.7 7.3L12 17.8 5.7 21.5l1.7-7.3L2 9.5l7.1-.6z" /></svg>
    ))}
  </div>
);

const G = () => (
  <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg>
);

export default function Reviews() {
  const track = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const go = (i: number) => {
    const el = track.current; if (!el) return;
    const n = Math.max(0, Math.min(reviews.length - 1, i));
    (el.children[n] as HTMLElement).scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
    setIdx(n);
  };
  const onScroll = () => {
    const el = track.current; if (!el) return;
    const w = (el.children[0] as HTMLElement).offsetWidth + 20;
    setIdx(Math.round(Math.abs(el.scrollLeft) / w));
  };

  return (
    <section id="reviews" className="relative isolate overflow-hidden bg-ink text-sand">
      {/* garden wall backdrop; the wall area holds the content, the stone floor stays as a footing */}
      <Image src="/images/reviews-garden-wall.webp" alt="" fill sizes="100vw" className="-z-20 object-cover object-center" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/40 via-ink/30 to-ink/10 lg:from-ink/20 lg:via-transparent lg:to-transparent" aria-hidden />

      <div className="mx-auto max-w-6xl px-4 pb-44 pt-24 sm:px-6 sm:pb-52 lg:px-16 lg:pb-60 lg:pt-28">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <h2 className="font-display text-4xl leading-tight sm:text-5xl xl:text-6xl">نفخر بثقة عملائنا</h2>
            <p className="mt-4 max-w-[46ch] leading-relaxed text-sand/75">شهادات حقيقية من عملائنا حول جودة التنفيذ، والاحترافية، والاهتمام بالتفاصيل.</p>
          </div>
          {/* rating plaque */}
          <div className="flex shrink-0 items-center gap-6 self-start rounded-2xl border border-gold/50 bg-ink/55 px-7 py-5 backdrop-blur-sm sm:gap-8">
            <div className="text-center">
              <p className="font-display text-5xl leading-none text-gold tabular-nums sm:text-6xl">5.0</p>
              <p className="mt-2 text-sm text-sand/60">من 5 نجوم</p>
            </div>
            <div className="h-14 w-px bg-gold/40" aria-hidden />
            <div>
              <Stars size={20} />
              <p className="mt-2 flex items-center gap-2 text-sm text-sand/80"><G /><span><b className="text-sand tabular-nums">83</b> تقييم على Google</span></p>
            </div>
          </div>
        </div>

        <div ref={track} onScroll={onScroll} className="-mx-1 mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto px-1 pb-2 [scrollbar-width:none]">
          {reviews.map((r) => (
            <article key={r.name} className="flex w-[86%] shrink-0 snap-start flex-col rounded-2xl border border-gold/50 bg-ink/60 p-7 backdrop-blur-sm sm:w-[46%] lg:w-[calc((100%-48px)/3)]">
              <Stars />
              <p className="mt-5 flex-1 text-lg leading-[1.85] text-sand/90" dir="auto">«{r.text}»</p>
              <footer className="mt-7 flex items-center gap-3 border-t border-sand/15 pt-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gold font-display text-lg text-ink">{r.name[0]}</span>
                <div>
                  <p className="font-display text-lg">{r.name}</p>
                  <p className="text-sm text-sand/55">{r.when} · Google</p>
                </div>
              </footer>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <button onClick={() => go(idx - 1)} aria-label="السابق" className="grid h-12 w-12 place-items-center rounded-full border border-gold/60 bg-ink/40 text-gold transition hover:bg-gold hover:text-ink">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </button>
            <div className="flex gap-1.5">
              {reviews.map((_, i) => (
                <button key={i} onClick={() => go(i)} aria-label={`مراجعة ${i + 1}`} className={`h-1.5 rounded-full transition-all ${i === idx ? "w-7 bg-gold" : "w-1.5 bg-sand/35"}`} />
              ))}
            </div>
            <button onClick={() => go(idx + 1)} aria-label="التالي" className="grid h-12 w-12 place-items-center rounded-full border border-gold/60 bg-ink/40 text-gold transition hover:bg-gold hover:text-ink">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
            </button>
          </div>
          <a href={googleReviewUrl} target="_blank" className="inline-flex items-center gap-3 rounded-full bg-gold px-6 py-3 font-semibold text-ink transition hover:bg-gold-soft">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-white"><G /></span>
            اترك تقييمك على Google
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
          </a>
        </div>
      </div>
    </section>
  );
}
