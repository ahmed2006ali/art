"use client";
import Image from "next/image";
import { useState } from "react";
import { categories, projects, type Category } from "@/lib/content";

export default function Projects() {
  const [cat, setCat] = useState<Category>("الكل");
  const list = cat === "الكل" ? projects : projects.filter((p) => p.cat === cat);
  return (
    <>
      <div className="mb-10 flex flex-wrap gap-2">
        {categories.map((c) => {
          const n = c === "الكل" ? projects.length : projects.filter((p) => p.cat === c).length;
          return (
            <button key={c} onClick={() => setCat(c)}
              className={`rounded-full border px-4 py-2 text-sm transition ${cat === c ? "border-ink bg-ink text-sand" : "border-stone text-ink hover:border-ink"}`}>
              {c} <span className="opacity-50 tabular-nums">{n}</span>
            </button>
          );
        })}
      </div>
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {list.map((p) => (
          <figure key={p.title} className="group relative mb-4 break-inside-avoid overflow-hidden rounded-sm">
            <Image src={p.img} alt={p.title} width={1200} height={p.tall ? 1500 : 900}
              sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
              className={`w-full object-cover transition duration-700 group-hover:scale-[1.04] ${p.tall ? "aspect-[4/5]" : "aspect-[4/3]"}`} />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent p-5 pt-16 text-sand">
              <span className="text-xs text-gold-soft">{p.cat} · {p.place}</span>
              <p className="font-display text-xl">{p.title}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
