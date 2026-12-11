"use client";
import { useState } from "react";
import { services } from "@/lib/services";
import Select from "@/components/Select";

const WA = "201228248732";
const places = ["فيلا", "شقة / روف", "حديقة منزل", "مطعم أو كافيه", "فندق أو منتجع", "كمبوند / مشروع", "أخرى"];
const areas = ["القاهرة", "الجيزة", "الشيخ زايد / أكتوبر", "التجمع / القاهرة الجديدة", "الإسكندرية", "الساحل الشمالي", "العين السخنة", "محافظة أخرى"];

type Errors = Partial<Record<"name" | "phone" | "service", string>>;

const field = "w-full rounded-sm border border-stone bg-white/70 px-4 py-3 text-ink placeholder:text-muted/70 transition focus:border-lapis focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/40 aria-[invalid=true]:border-red-700";
const label = "mb-2 block text-sm font-semibold text-ink";

export default function QuoteForm({ defaultService = "", compact = false }: { defaultService?: string; compact?: boolean }) {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    const err: Errors = {};
    if (v("name").length < 2) err.name = "اكتب اسمك حتى نعرف كيف نخاطبك.";
    if (!/^(\+?20|0)?1[0125]\d{8}$/.test(v("phone").replace(/[\s-]/g, ""))) err.phone = "رقم الموبايل غير صحيح. مثال: 01012345678";
    if (!v("service")) err.service = "اختر الخدمة المطلوبة.";
    setErrors(err);
    if (Object.keys(err).length) {
      (e.currentTarget.querySelector("[aria-invalid=true]") as HTMLElement | null)?.focus();
      return;
    }
    const lines = [
      "طلب معاينة / عرض سعر — من الموقع",
      `الاسم: ${v("name")}`,
      `الموبايل: ${v("phone")}`,
      `الخدمة: ${v("service")}`,
      v("place") && `نوع المكان: ${v("place")}`,
      v("area") && `المنطقة: ${v("area")}`,
      v("size") && `المساحة التقريبية: ${v("size")}`,
      v("contact") && `طريقة التواصل المفضلة: ${v("contact")}`,
      v("details") && `التفاصيل: ${v("details")}`,
    ].filter(Boolean);
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
    setSent(true);
  }

  if (sent)
    return (
      <div role="status" className="border-t-2 border-gold bg-white/60 p-8">
        <p className="font-display text-2xl text-ink">تم تجهيز طلبك على واتساب.</p>
        <p className="mt-3 leading-relaxed text-muted">اضغط «إرسال» في واتساب ليصلنا الطلب، ونرد عليك لتحديد موعد المعاينة. إن لم يفتح واتساب، اتصل بنا مباشرة على <a href="tel:+201228248732" dir="ltr" className="font-semibold text-lapis underline decoration-gold underline-offset-4">01228248732</a>.</p>
        <button onClick={() => setSent(false)} className="mt-6 text-sm font-semibold text-lapis underline decoration-gold underline-offset-4">تعديل الطلب</button>
      </div>
    );

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="q-name" className={label}>الاسم <span className="text-red-700">*</span></label>
        <input id="q-name" name="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby="q-name-e" />
        {errors.name && <p id="q-name-e" className="mt-1.5 text-sm text-red-700">{errors.name}</p>}
      </div>
      <div>
        <label htmlFor="q-phone" className={label}>رقم الموبايل / واتساب <span className="text-red-700">*</span></label>
        <input id="q-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" placeholder="01xxxxxxxxx" className={`${field} text-right`} aria-invalid={!!errors.phone} aria-describedby="q-phone-e" />
        {errors.phone && <p id="q-phone-e" className="mt-1.5 text-sm text-red-700">{errors.phone}</p>}
      </div>
      <div className={compact ? "sm:col-span-2" : ""}>
        <label htmlFor="q-service" className={label}>الخدمة <span className="text-red-700">*</span></label>
        <Select id="q-service" name="service" placeholder="اختر الخدمة" defaultValue={defaultService} options={[...services.map((x) => x.name), "لاندسكيب متكامل", "غير متأكد — أحتاج استشارة"]} invalid={!!errors.service} describedBy="q-service-e" />
        {errors.service && <p id="q-service-e" className="mt-1.5 text-sm text-red-700">{errors.service}</p>}
      </div>
      {!compact && (
        <>
          <div>
            <label htmlFor="q-place" className={label}>نوع المكان</label>
            <Select id="q-place" name="place" placeholder="اختر نوع المكان" options={places} />
          </div>
          <div>
            <label htmlFor="q-area" className={label}>المنطقة</label>
            <Select id="q-area" name="area" placeholder="اختر المنطقة" options={areas} />
          </div>
          <div>
            <label htmlFor="q-size" className={label}>المساحة التقريبية</label>
            <input id="q-size" name="size" placeholder="مثال: حائط 3×2 م أو حديقة 150 م²" className={field} />
          </div>
        </>
      )}
      <fieldset className="sm:col-span-2">
        <legend className={label}>تفضّل التواصل عبر</legend>
        <div className="flex flex-wrap gap-2">
          {["واتساب", "مكالمة هاتفية"].map((c, i) => (
            <label key={c} className="cursor-pointer">
              <input type="radio" name="contact" value={c} defaultChecked={i === 0} className="peer sr-only" />
              <span className="inline-block rounded-full border border-stone px-4 py-2 text-sm text-ink transition peer-checked:border-ink peer-checked:bg-ink peer-checked:text-sand peer-focus-visible:ring-2 peer-focus-visible:ring-gold">{c}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="sm:col-span-2">
        <label htmlFor="q-details" className={label}>تفاصيل المشروع</label>
        <textarea id="q-details" name="details" rows={compact ? 3 : 4} placeholder="صف المكان والفكرة. يمكنك إرسال صور المكان بعد فتح واتساب." className={field} />
      </div>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-ink px-8 py-3.5 font-semibold text-sand transition hover:bg-lapis focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z" /></svg>
          أرسل الطلب عبر واتساب
        </button>
        <p className="text-sm text-muted">نرد خلال ساعات العمل. المعاينة بموعد مسبق.</p>
      </div>
    </form>
  );
}
