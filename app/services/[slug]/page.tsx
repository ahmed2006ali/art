import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Faq from "@/components/Faq";
import QuoteForm from "@/components/QuoteForm";
import { Mark } from "@/components/ui";
import { getService, services } from "@/lib/services";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return { title: `${s.title} | الفنان آرت`, description: s.lede };
}

function Section({ id, title, first, children }: { id: string; title: string; first?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} className={`grid scroll-mt-24 gap-8 py-16 lg:grid-cols-[13rem_1fr] lg:gap-16 lg:py-24 ${first ? "" : "border-t border-stone"}`}>
      <div>
        <div className="lg:sticky lg:top-28">
          <Mark />
          <h2 className="text-balance font-display text-2xl leading-snug text-ink sm:text-3xl">{title}</h2>
        </div>
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const others = services.filter((o) => o.slug !== s.slug);

  const faqLd = s.faqs.length
    ? { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }
    : null;

  return (
    <>
      <Header />
      {faqLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />}
      <main>
        {/* HERO */}
        <section className="bg-ink text-sand">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 pb-16 pt-28 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:pb-20 lg:pt-36">
            <div>
              <nav aria-label="مسار التنقل" className="mb-10 text-sm text-sand/55">
                <Link href="/" className="hover:text-gold">الرئيسية</Link>
                <span className="mx-2" aria-hidden>/</span>
                <Link href="/services" className="hover:text-gold">خدماتنا</Link>
                <span className="mx-2" aria-hidden>/</span>
                <span className="text-sand/85" aria-current="page">{s.name}</span>
              </nav>
              <h1 className="max-w-[16ch] text-balance font-display text-4xl leading-[1.2] sm:text-5xl lg:text-6xl">{s.title}</h1>
              <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-sand/75">{s.lede}</p>
              <dl className="mt-10 grid grid-cols-1 divide-y divide-sand/15 border-y border-sand/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:divide-x-reverse">
                {s.facts.map((f) => (
                  <div key={f.k} className="flex items-baseline justify-between gap-4 py-4 sm:block sm:px-5 sm:py-6 sm:first:pr-0">
                    <dt className="text-sm text-sand/55">{f.k}</dt>
                    <dd className="font-display text-lg leading-snug text-gold-soft sm:mt-2 sm:text-xl">{f.v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#quote" className="rounded-full bg-gold px-7 py-3.5 font-semibold text-ink transition hover:bg-gold-soft">اطلب معاينة وعرض سعر</a>
                <a href="#specs" className="rounded-full border border-sand/35 px-7 py-3.5 font-semibold text-sand transition hover:bg-sand/10">المواصفات الفنية</a>
              </div>
            </div>
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[999px] border-4 border-gold/70">
              <Image src={s.hero} alt={s.title} fill priority sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            </div>
          </div>
          <div className="chevrons h-3" aria-hidden />
        </section>

        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="min-w-0">
            {/* OVERVIEW */}
            <Section id="overview" title="نظرة عامة" first>
              <div className="max-w-[68ch] space-y-5 text-lg leading-[1.9] text-text/85">
                {s.intro.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
              </div>
              {s.price && <p className="mt-8 max-w-[68ch] border-y border-gold/40 py-4 font-semibold text-ink">{s.price}</p>}

              <h3 className="mt-14 font-display text-xl text-ink">الأنواع والأساليب</h3>
              <dl className="mt-6 grid border-t border-stone sm:grid-cols-2 sm:gap-x-10">
                {s.types.map((t) => (
                  <div key={t.name} className="flex gap-4 border-b border-stone py-5">
                    <span className="mt-2.5 h-2 w-2 shrink-0 rotate-45 bg-gold" aria-hidden />
                    <div>
                      <dt className="font-display text-lg text-ink">{t.name}</dt>
                      <dd className="mt-1 text-muted">{t.desc}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </Section>

            {/* SPECS — the signature: an engineering spec sheet */}
            <Section id="specs" title="المواصفات الفنية">
              <div className="space-y-8">
                {s.specs.map((t) => (
                  <div key={t.title} className="border-2 border-ink">
                    <div className="flex items-center justify-between gap-4 bg-ink px-5 py-3 text-sand">
                      <h3 className="font-display text-lg">{t.title}</h3>
                      <span className="text-xs text-gold-soft" dir="ltr">AL FANAN ART</span>
                    </div>
                    <table className="w-full text-right">
                      <tbody>
                        {t.rows.map(([k, v]) => (
                          <tr key={k} className="border-t border-stone first:border-t-0 even:bg-stone/25">
                            <th scope="row" className="w-[34%] px-5 py-4 align-top text-sm font-semibold text-muted sm:w-1/4">{k}</th>
                            <td className="px-5 py-4 leading-relaxed text-ink tabular-nums">{v}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {t.note && <p className="border-t border-stone px-5 py-3 text-sm text-muted">{t.note}</p>}
                  </div>
                ))}
              </div>
            </Section>

            {/* TIMELINE */}
            {s.steps && (
              <Section id="timeline" title="مراحل التنفيذ">
                <ol className="mt-2 border-r-2 border-ink">
                  {s.steps.map((st, i) => (
                    <li key={st.name} className="relative pb-10 pr-10 last:pb-0">
                      <span className="absolute -right-[9px] top-1.5 h-4 w-4 rotate-45 border-2 border-ink bg-sand" aria-hidden />
                      <p className="text-sm text-muted tabular-nums">المرحلة {i + 1}{st.time && <> · <span className="font-semibold text-lapis">{st.time}</span></>}</p>
                      <h3 className="mt-1 font-display text-xl text-ink">{st.name}</h3>
                      {st.desc && <p className="mt-1 text-muted">{st.desc}</p>}
                    </li>
                  ))}
                </ol>
              </Section>
            )}

            {/* CARE */}
            {s.care && (
              <Section id="care" title="جدول الصيانة">
                <dl className="divide-y divide-stone border-y border-stone">
                  {s.care.map((c) => (
                    <div key={c.when} className="grid gap-1 py-5 sm:grid-cols-[10rem_1fr] sm:gap-8">
                      <dt className="font-display text-lg text-lapis">{c.when}</dt>
                      <dd className="leading-relaxed text-ink">{c.what}</dd>
                    </div>
                  ))}
                </dl>
              </Section>
            )}

            {/* GALLERY */}
            {s.gallery.length > 0 && (
              <Section id="gallery" title="من أعمالنا">
                <div className="columns-1 gap-4 sm:columns-2">
                  {s.gallery.map((g) => (
                    <figure key={g.src} className="mb-4 break-inside-avoid overflow-hidden rounded-sm bg-stone">
                      <Image src={g.src} alt={g.alt} width={1200} height={1200} sizes="(min-width:640px) 40vw, 100vw" className="h-auto w-full" />
                      <figcaption className="px-4 py-3 text-sm text-muted">{g.alt}</figcaption>
                    </figure>
                  ))}
                </div>
              </Section>
            )}

            {/* FAQ */}
            {s.faqs.length > 0 && (
              <Section id="faq" title="أسئلة شائعة">
                <div><Faq items={s.faqs} size="md" /></div>
              </Section>
            )}
          </div>
        </div>

        {/* QUOTE */}
        <section id="quote" className="scroll-mt-20 border-t border-stone bg-stone/45">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.6fr] lg:py-24">
            <div>
              <Mark />
              <h2 className="font-display text-3xl leading-tight text-ink sm:text-4xl">احجز معاينة فنية</h2>
              <p className="mt-4 max-w-[40ch] leading-relaxed text-muted">املأ البيانات وسيُفتح واتساب برسالة جاهزة. نحدد معك موعد المعاينة ونرسل عرض السعر بعدها.</p>
              <p className="mt-8 text-sm text-muted">أو اتصل مباشرة</p>
              <a href="tel:+201228248732" dir="ltr" className="block text-right font-display text-3xl text-ink tabular-nums">01228248732</a>
            </div>
            <QuoteForm defaultService={s.name} />
          </div>
        </section>

        {/* RELATED */}
        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="font-display text-2xl text-ink">خدمات أخرى</h2>
          <ul className="mt-6 grid border-t border-stone sm:grid-cols-2 lg:grid-cols-3 sm:gap-x-10">
            {others.map((o) => (
              <li key={o.slug} className="border-b border-stone">
                <Link href={`/services/${o.slug}`} className="group flex items-center justify-between gap-4 py-5">
                  <span>
                    <span className="block font-display text-lg text-ink transition group-hover:text-lapis">{o.name}</span>
                    <span className="mt-1 block text-sm text-muted">{o.short}</span>
                  </span>
                  <svg className="shrink-0 text-gold transition group-hover:-translate-x-1" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
