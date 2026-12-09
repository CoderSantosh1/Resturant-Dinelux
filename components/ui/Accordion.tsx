"use client";
import { useState } from "react";
import type { FaqItem } from "@/type/section";
import { Plus } from "./Icons";

export default function Accordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="space-y-3">
      {items.map((f, i) => (
        <div key={f.question} className={`rounded-xl border bg-white transition ${open === i ? "border-gold shadow-md" : "border-black/10"}`}>
          <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-medium text-ink" aria-expanded={open === i}>
            {f.question}
            <Plus className={`h-5 w-5 shrink-0 text-gold-dark transition ${open === i ? "rotate-45" : ""}`} />
          </button>
          <div className={`grid transition-all duration-300 ${open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
            <p className="overflow-hidden px-5 text-sm leading-relaxed text-black/60"><span className="block pb-5">{f.answer}</span></p>
          </div>
        </div>
      ))}
    </div>
  );
}
