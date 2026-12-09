"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import type { FormField } from "@/type/section";
import { useEnquiry } from "@/components/common/Enquiry/EnquiryContext";

type Props = { fields: FormField[]; submitLabel: string; success: string; light?: boolean; className?: string; prefill?: Record<string, string>; redirectTo?: string };

/** Form rendered from data.json `fields`. On submit it opens `redirectTo` (the thank-you page) or shows a success box (demo, no backend). */
export default function SmartForm({ fields, submitLabel, success, light = false, className = "", prefill, redirectTo }: Props) {
  const { notify } = useEnquiry();
  const router = useRouter();
  const [done, setDone] = useState(false);
  const cls = light ? "input-light" : "input";
  if (done)
    return (
      <div className={`rounded-2xl border border-gold/40 p-8 text-center ${light ? "bg-white text-ink" : "bg-ink/5 text-ink"}`}>
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-gold text-2xl text-ink">✓</div>
        <p className="mt-4 font-serif text-xl">{success}</p>
        <button onClick={() => setDone(false)} className="btn-outline mt-5">Submit another</button>
      </div>
    );
  return (
    <form className={`grid gap-4 sm:grid-cols-2 ${className}`} onSubmit={(e) => { e.preventDefault(); notify("Submitted successfully"); if (redirectTo) router.push(redirectTo); else setDone(true); }}>
      {fields.map((f) => (
        <label key={f.name} className={`block ${f.full ? "sm:col-span-2" : ""}`}>
          <span className={`mb-1.5 block text-xs font-medium ${light ? "text-black/60" : "text-ink/70"}`}>{f.label}</span>
          {f.type === "textarea" ? (
            <textarea name={f.name} defaultValue={prefill?.[f.name]} rows={5} required={f.required !== false} placeholder={f.placeholder || f.label} className={cls} />
          ) : f.type === "select" ? (
            <select name={f.name} required={f.required !== false} className={cls} defaultValue={prefill?.[f.name] ?? ""}>
              <option value="" disabled>Select {f.label.toLowerCase()}</option>
              {f.options?.map((o) => <option key={o}>{o}</option>)}
            </select>
          ) : (
            <input name={f.name} defaultValue={prefill?.[f.name]} type={f.type || "text"} min={f.min} required={f.required !== false} placeholder={f.placeholder || f.label} className={cls} />
          )}
        </label>
      ))}
      <div className="sm:col-span-2"><button className="btn-gold w-full sm:w-auto">{submitLabel}</button></div>
    </form>
  );
}
