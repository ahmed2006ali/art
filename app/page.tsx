import Image from "next/image";
import { Mark } from "@/components/ui";
import Header from "@/components/Header";
import Projects from "@/components/Projects";
import Reviews from "@/components/Reviews";
import Footer from "@/components/Footer";
import Faq from "@/components/Faq";
import QuoteForm from "@/components/QuoteForm";
import { services as svc } from "@/lib/services";
import Link from "next/link";
import { contact, faqs, heroImage, stats, steps } from "@/lib/content";


const WaIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z" /></svg>
);

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        {/* HERO */}
        <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink">
          <Image src={heroImage} alt="شلال صخري بين الأشجار" fill priority sizes="100vw" className="object-cover opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />
          <div className="relative mx-auto w-full max-w-7xl px-4 pb-14 pt-32 sm:px-6 lg:pb-20">
            <h1 className="max-w-4xl font-display text-[2.6rem] leading-[1.15] text-sand sm:text-6xl lg:text-7xl">
              نحوّل حديقتك<br /> <span className="text-gold">إلى تحفة من الماء والحجر.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-sand/80">
              شلالات صناعية، بحيرات، وبرجولات — نصممها وننفذها بأيدينا لتصبح حديقتك أجمل غرفة في البيت.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={contact.whatsapp} target="_blank" className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-ink transition hover:bg-gold-soft"><WaIcon />اطلب معاينة على واتساب</a>
              <a href="#projects" className="rounded-full border border-sand/40 px-7 py-3.5 font-semibold text-sand transition hover:border-sand hover:bg-sand/10">شاهد أعمالنا</a>
            </div>
            <dl className="mt-14 grid grid-cols-2 gap-y-6 border-t border-sand/20 pt-8 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-3xl text-sand tabular-nums sm:text-4xl" dir="ltr" style={{ textAlign: "right" }}>{s.value}</dd>
                  <dd className="mt-1 text-sm text-sand/60">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* MARQUEE */}
        <div className="overflow-hidden border-y-4 border-gold bg-ink py-4" aria-hidden>
          <div className="marquee flex w-max gap-10 whitespace-nowrap font-display text-xl text-gold-soft">
            {[...Array(2)].flatMap((_, k) =>
              ["شلالات صخرية", "نوافير مودرن", "بحيرات صناعية", "برجولات منحوتة", "أكواخ وكهوف", "شلالات حمامات السباحة", "تصميم كافيهات"].map((t) => (
                <span key={t + k} className="flex items-center gap-10">{t}<span className="text-gold">◆</span></span>
              ))
            )}
          </div>
        </div>

        {/* SERVICES */}
        <section id="services" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-32">
          <div className="mb-14 grid gap-6 lg:grid-cols-2 lg:items-end">
            <div>
              <Mark />
              <h2 className="font-display text-4xl leading-tight text-ink sm:text-5xl">ثماني حِرَف،<br />وورشة واحدة تنفّذها كلها.</h2>
            </div>
            <p className="max-w-md text-lg leading-relaxed text-muted lg:justify-self-end">
              لا نبيع منتجًا جاهزًا. كل صخرة تُشكَّل في موقعها، وكل شلال يُصمم على مقاس المكان والضوء وطريقة جلوسك.
            </p>
          </div>
          <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {svc.map((x) => (
              <li key={x.slug}>
                <Link href={`/services/${x.slug}`} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-stone">
                    <Image src={x.hero} alt={x.name} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                  <h3 className="mt-5 font-display text-xl text-ink transition group-hover:text-lapis">{x.name}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{x.short}</p>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/services" className="mt-14 inline-block font-semibold text-lapis underline decoration-gold decoration-2 underline-offset-8 hover:text-ink">كل الخدمات بالمواصفات الفنية</Link>
        </section>

        {/* SIGNATURE: OUTDOOR LIVING */}
        <section className="relative overflow-hidden bg-ink text-sand">
          <div className="chevrons h-3" aria-hidden />
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 py-24 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:py-32 xl:gap-24">
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] ring-1 ring-gold/70 ring-offset-[10px] ring-offset-ink">
                <Image src="/images/pergola-lounge.webp" alt="برجولة خشبية فوق جلسة خارجية من الترافرتين بجوار مجرى مائي" fill sizes="(min-width:1024px) 45vw, 90vw" className="object-cover" />
              </div>
            </div>
            <div>
              <Mark light />
              <h2 className="font-display text-4xl leading-[1.3] sm:text-5xl lg:text-[2.6rem] xl:text-[3.4rem]">
                <span className="block lg:whitespace-nowrap">مساحتك الخارجية..</span>
                <span className="block text-gold lg:whitespace-nowrap">بتصميم يليق بك.</span>
              </h2>
              <p className="mt-8 max-w-[52ch] text-lg leading-[1.95] text-sand/75">
                نحوّل المساحات المفتوحة إلى أماكن استثنائية تجمع بين جمال الطبيعة وراحة التصميم. من البرجولات والجلسات الخارجية إلى تنسيق الحدائق والإضاءة والنوافير، نصمم وننفذ كل تفصيلة لتناسب رؤيتك.
              </p>
              <ul className="mt-12 grid max-w-[52ch] grid-cols-2 border-t border-sand/15 text-sand/85 sm:grid-cols-3">
                {["برجولات", "جلسات خارجية", "تنسيق حدائق", "إضاءة ليلية", "نوافير وشلالات", "أحواض زراعة"].map((t) => (
                  <li key={t} className="border-b border-sand/15 py-4 font-display text-lg">{t}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="chevrons h-3" aria-hidden />
        </section>

        {/* PROJECTS */}
        <section id="projects" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-32">
          <Mark />
          <h2 className="mb-10 font-display text-4xl text-ink sm:text-5xl">مشاريع من أرض الواقع</h2>
          <Projects />
        </section>

        {/* PROCESS */}
        <section id="process" className="border-y border-stone bg-stone/50">
          <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
            <Mark />
            <h2 className="mb-14 font-display text-4xl text-ink sm:text-5xl">من الفكرة إلى صوت الماء</h2>
            <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s) => (
                <li key={s.n} className="border-t-2 border-ink pt-6">
                  <span className="font-display text-5xl text-gold tabular-nums">{s.n}</span>
                  <h3 className="mt-4 font-display text-2xl text-ink">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Reviews />

        {/* FAQ */}
        <section id="faq" className="mx-auto grid max-w-7xl gap-12 px-4 py-24 lg:py-32 scroll-mt-20 sm:px-6 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <Mark />
            <h2 className="font-display text-4xl leading-tight text-ink">إجابات تهمّك<br />قبل بدء مشروعك</h2>
            <p className="mt-4 max-w-[36ch] leading-relaxed text-muted">جمعنا هنا أكثر ما يسألنا عنه عملاؤنا. ولأي استفسار آخر، يسعدنا تواصلك معنا.</p>
          </div>
          <Faq items={faqs} />
        </section>

        {/* QUOTE */}
        <section id="quote" className="scroll-mt-20 border-t border-stone bg-stone/45">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 py-24 sm:px-6 lg:grid-cols-[1fr_1.6fr]">
            <div>
              <Mark />
              <h2 className="font-display text-4xl leading-tight text-ink sm:text-5xl">عندك مساحة؟<br /><span className="text-lapis">احجز معاينة.</span></h2>
              <p className="mt-4 max-w-[40ch] leading-relaxed text-muted">املأ البيانات وسيُفتح واتساب برسالة جاهزة، وأرسل معها صور المكان.</p>
              <p className="mt-8 text-sm text-muted">أو اتصل مباشرة</p>
              <a href={contact.tel} dir="ltr" className="block text-right font-display text-3xl text-ink tabular-nums">{contact.phone}</a>
            </div>
            <QuoteForm />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
