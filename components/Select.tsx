"use client";
import { useEffect, useId, useRef, useState } from "react";

// Branded listbox. Native <select> popups can't be styled, so this draws its own,
// with the keyboard behaviour people expect (arrows, Home/End, Enter, Esc, type-ahead).
// A hidden input carries the value into FormData.
type Props = {
  id: string;
  name: string;
  options: string[];
  placeholder?: string;
  defaultValue?: string;
  invalid?: boolean;
  describedBy?: string;
};

export default function Select({ id, name, options, placeholder = "اختر", defaultValue = "", invalid, describedBy }: Props) {
  const [value, setValue] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(Math.max(0, options.indexOf(defaultValue)));
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const typed = useRef({ text: "", t: 0 });
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const off = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("pointerdown", off);
    return () => document.removeEventListener("pointerdown", off);
  }, [open]);

  useEffect(() => {
    if (open) (list.current?.children[active] as HTMLElement | undefined)?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const choose = (i: number) => {
    setValue(options[i]);
    setActive(i);
    setOpen(false);
    btn.current?.focus();
  };

  const onKey = (e: React.KeyboardEvent) => {
    const last = options.length - 1;
    if (!open && ["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
      e.preventDefault();
      setOpen(true);
      return;
    }
    if (!open) return;
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(last, a + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
    else if (e.key === "Home") { e.preventDefault(); setActive(0); }
    else if (e.key === "End") { e.preventDefault(); setActive(last); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(active); }
    else if (e.key === "Escape") { e.preventDefault(); setOpen(false); }
    else if (e.key === "Tab") setOpen(false);
    else if (e.key.length === 1) {
      const now = Date.now();
      typed.current.text = (now - typed.current.t > 600 ? "" : typed.current.text) + e.key;
      typed.current.t = now;
      const i = options.findIndex((o) => o.startsWith(typed.current.text));
      if (i >= 0) setActive(i);
    }
  };

  return (
    <div ref={root} className="relative">
      <input type="hidden" name={name} value={value} />
      <button
        ref={btn}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onKey}
        className={`flex w-full items-center justify-between gap-3 rounded-sm border bg-white/70 px-4 py-3 text-right transition focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 ${
          invalid ? "border-red-700" : open ? "border-lapis bg-white" : "border-stone hover:border-lapis/50"
        }`}
      >
        <span className={value ? "text-ink" : "text-muted/80"}>{value || placeholder}</span>
        <svg className={`shrink-0 text-gold transition-transform duration-300 ease-out ${open ? "rotate-180" : ""}`} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      <ul
        ref={list}
        id={listId}
        role="listbox"
        aria-labelledby={id}
        className={`absolute inset-x-0 top-[calc(100%+6px)] z-30 max-h-72 origin-top overflow-auto rounded-sm border border-gold/40 bg-sand py-1.5 shadow-[0_18px_40px_-12px_rgba(11,35,24,0.35)] transition duration-200 ease-out [scrollbar-color:var(--color-gold)_transparent] [scrollbar-width:thin] ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
        }`}
      >
        {options.map((o, i) => {
          const selected = o === value;
          return (
            <li
              key={o}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={selected}
              onPointerEnter={() => setActive(i)}
              onClick={() => choose(i)}
              className={`mx-1.5 flex cursor-pointer items-center justify-between gap-3 rounded-sm px-3 py-2.5 transition-colors ${
                i === active ? "bg-ink text-sand" : "text-ink"
              } ${selected && i !== active ? "font-semibold text-lapis" : ""}`}
            >
              {o}
              {selected && (
                <svg className={i === active ? "text-gold" : "text-gold"} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
                  <path d="M5 12l5 5 9-10" />
                </svg>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
