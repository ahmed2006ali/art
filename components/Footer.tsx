import { contact, socials } from "@/lib/content";

export default function Footer() {
  return (
    <>
      <footer className="bg-ink text-sand/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-2xl text-sand">الفنان آرت للديكور</p>
            <p className="mt-1 text-sm">Al Fanan ART — Landscape & Waterfalls, Egypt</p>
          </div>
          <ul className="flex flex-wrap gap-5 text-sm">
            {socials.map((s) => <li key={s.name}><a href={s.href} target="_blank" className="hover:text-gold">{s.name}</a></li>)}
          </ul>
        </div>
        <div className="border-t border-sand/10 py-5 text-center text-xs">© {new Date().getFullYear()} Al Fanan ART</div>
      </footer>

      <a href={contact.whatsapp} target="_blank" aria-label="واتساب" className="fixed bottom-5 left-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z" /></svg>
      </a>
    </>
  );
}
