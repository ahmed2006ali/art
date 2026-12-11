import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuoteForm from "@/components/QuoteForm";
import { Mark } from "@/components/ui";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "خدماتنا | الفنان آرت للديكور واللاندسكيب",
  description: "شلالات صخرية، شلالات حمامات سباحة، نوافير كاربون فايبر، بحيرات صناعية، برجولات، أكواخ، شوايات، وتصاميم مطاعم وكافيهات.",
};

export default function ServicesIndex() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-ink text-sand">
          <div className="mx-auto max-w-7xl px-4 pb-16 pt-32 sm:px-6 lg:pb-20 lg:pt-40">
            <nav aria-label="مسار التنقل" className="mb-10 text-sm text-sand/55">
              <Link href="/" className="hover:text-gold">الرئيسية</Link><span className="mx-2" aria-hidden>/</span><span className="text-sand/85">خدماتنا</span>
            </nav>
            <h1 className="max-w-[18ch] text-balance font-display text-4xl leading-[1.2] sm:text-6xl">ثماني حِرَف، وورشة واحدة تنفذها كلها.</h1>
            <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-sand/75">منذ 1999 ننحت الصخر ونشكّل الماء في القاهرة وكل محافظات مصر. اختر الخدمة لتقرأ الخامات والمقاسات ومدة التنفيذ والصيانة.</p>
          </div>
          <div className="chevrons h-3" aria-hidden />
        </section>

        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-24">
          <ul className="divide-y divide-stone border-y border-stone">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="group grid items-center gap-6 py-6 sm:grid-cols-[11rem_1fr_auto] sm:gap-10">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-stone">
                    <Image src={s.hero} alt="" fill sizes="(min-width:640px) 176px, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl text-ink transition group-hover:text-lapis sm:text-3xl">{s.name}</h2>
                    <p className="mt-2 max-w-[60ch] text-muted">{s.short}</p>
                    <p className="mt-3 text-sm text-ink/70">{s.facts.map((f) => `${f.k}: ${f.v}`).join("  ·  ")}</p>
                  </div>
                  <span className="hidden h-12 w-12 place-items-center rounded-full border border-stone text-gold transition group-hover:border-gold group-hover:bg-gold group-hover:text-ink sm:grid" aria-hidden>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section id="quote" className="border-t border-stone bg-stone/45">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.6fr]">
            <div>
              <Mark />
              <h2 className="font-display text-3xl text-ink sm:text-4xl">لست متأكدًا ما يناسب مكانك؟</h2>
              <p className="mt-4 max-w-[40ch] leading-relaxed text-muted">صف لنا المساحة، ونقترح عليك الأنسب بعد المعاينة.</p>
            </div>
            <QuoteForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
