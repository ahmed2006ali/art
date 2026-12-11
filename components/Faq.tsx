"use client";
import { useId, useState } from "react";

// Accordion: height animates via grid-template-rows 0fr → 1fr, the answer fades and settles in.
export default function Faq({ items, size = "lg" }: { items: { q: string; a: string }[]; size?: "lg" | "md" }) {
  const [open, setOpen] = useState<number | null>(null);
  const base = useId();
  return (
    <div className="divide-y divide-stone border-y border-stone">
      {items.map((f, i) => {
        const isOpen = open === i;
        const id = `${base}-${i}`;
        return (
          <div key={f.q}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={id}
                onClick={() => setOpen(isOpen ? null : i)}
                className={`flex w-full items-center justify-between gap-6 py-5 text-right font-display text-ink transition-colors duration-200 hover:text-lapis focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${size === "lg" ? "text-xl" : "text-lg"}`}
              >
                {f.q}
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-300 ease-out ${isOpen ? "rotate-45 border-gold bg-gold text-ink" : "border-stone text-gold"}`} aria-hidden>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M12 5v14M5 12h14" /></svg>
                </span>
              </button>
            </h3>
            <div
              id={id}
              role="region"
              className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden" inert={!isOpen}>
                <p className={`max-w-[68ch] pb-6 leading-relaxed text-muted transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${isOpen ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"}`}>{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
