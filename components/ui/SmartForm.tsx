"use client";
import { useState } from "react";
import type { FormField } from "@/type/section";
import { useCart } from "@/components/common/Cart/CartContext";

type Props = { fields: FormField[]; submitLabel: string; success: string; light?: boolean; className?: string };

/** Form rendered from data.json `fields`, shows a success state on submit (demo, no backend). */
export default function SmartForm({ fields, submitLabel, success, light = false, className = "" }: Props) {
  const { notify } = useCart();
  const [done, setDone] = useState(false);
  const cls = light ? "input-light" : "input";
  if (done)
    return (
      <div className={`rounded-2xl border border-gold/40 p-8 text-center ${light ? "bg-white text-ink" : "bg-white/5 text-cream"}`}>
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-gold text-2xl text-ink">✓</div>
        <p className="mt-4 font-serif text-xl">{success}</p>
        <button onClick={() => setDone(false)} className="btn-outline mt-5">Submit another</button>
      </div>
    );
  return (
    <form className={`grid gap-4 sm:grid-cols-2 ${className}`} onSubmit={(e) => { e.preventDefault(); setDone(true); notify("Submitted successfully"); }}>
      {fields.map((f) => (
        <label key={f.name} className={`block ${f.full ? "sm:col-span-2" : ""}`}>
          <span className={`mb-1.5 block text-xs font-medium ${light ? "text-black/60" : "text-cream/60"}`}>{f.label}</span>
          {f.type === "textarea" ? (
            <textarea name={f.name} rows={5} required={f.required !== false} placeholder={f.placeholder || f.label} className={cls} />
          ) : f.type === "select" ? (
            <select name={f.name} required={f.required !== false} className={cls} defaultValue="">
              <option value="" disabled>Select {f.label.toLowerCase()}</option>
              {f.options?.map((o) => <option key={o}>{o}</option>)}
            </select>
          ) : (
            <input name={f.name} type={f.type || "text"} min={f.min} required={f.required !== false} placeholder={f.placeholder || f.label} className={cls} />
          )}
        </label>
      ))}
      <div className="sm:col-span-2"><button className="btn-gold w-full sm:w-auto">{submitLabel}</button></div>
    </form>
  );
}
