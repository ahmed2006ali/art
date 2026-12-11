"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { contact } from "@/lib/content";

const links = [
  { href: "/services", label: "خدماتنا" },
  { href: "/#projects", label: "أعمالنا" },
  { href: "/#process", label: "طريقة العمل" },
  { href: "/#faq", label: "أسئلة شائعة" },
];

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const dark = solid || open;
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${dark ? "bg-sand/95 backdrop-blur border-b border-stone" : "bg-transparent"}`}>
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6">
        <Link href="/" className={`rounded-md px-3 py-2 ${dark ? "" : "bg-sand/95"}`}>
          <Image src="/logo-trim.webp" alt="Al Fanan ART — الفنان آرت" width={1000} height={176} className="h-8 w-auto sm:h-9" priority />
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className={`text-[15px] font-medium transition-colors hover:text-gold ${dark ? "text-ink" : "text-white"}`}>{l.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href={contact.tel} dir="ltr" className={`hidden text-sm font-semibold tabular-nums lg:block ${dark ? "text-ink" : "text-white"}`}>{contact.phone}</a>
          <Link href="/#quote" className="whitespace-nowrap rounded-full bg-gold px-4 py-2 text-sm font-semibold sm:px-5 sm:py-2.5 text-ink transition hover:bg-gold-soft">اطلب معاينة</Link>
          <button aria-label="القائمة" aria-expanded={open} onClick={() => setOpen(!open)} className={`md:hidden ${dark ? "text-ink" : "text-white"}`}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">{open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h10" />}</svg>
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-stone bg-sand px-4 pb-6 md:hidden">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block border-b border-stone py-4 font-display text-xl text-ink">{l.label}</a>
          ))}
        </nav>
      )}
    </header>
  );
}
