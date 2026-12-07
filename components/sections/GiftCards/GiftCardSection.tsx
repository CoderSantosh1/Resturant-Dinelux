"use client";
import { useState } from "react";
import type { GiftCardsData, HeaderData } from "@/type/section";
import { useCart } from "@/components/common/Cart/CartContext";
import { Logo } from "@/components/ui/Icons";

export default function GiftCardSection({ data, brand }: { data: GiftCardsData; brand: Pick<HeaderData, "logoText" | "logoAccent"> }) {
  const { add } = useCart();
  const [amt, setAmt] = useState(data.defaultAmount);
  const [to, setTo] = useState("");
  const [msg, setMsg] = useState("");
  return (
    <section className="pt-28 pb-20">
      <div className="container-x">
        <div className="mb-12 text-center">
          <p className="eyebrow">{data.tagline}</p>
          <h1 className="mt-3 font-serif text-5xl font-bold text-cream">{data.title}</h1>
          <p className="mx-auto mt-4 max-w-lg text-cream/65">{data.description}</p>
        </div>
    <div className="grid items-center gap-10 lg:grid-cols-2">
      <div className="relative mx-auto aspect-[1.6/1] w-full max-w-lg -rotate-3 overflow-hidden rounded-3xl bg-gradient-to-br from-char via-ink to-coal p-6 shadow-2xl shadow-gold/10 ring-1 ring-gold/40 sm:p-8">
        <div className="absolute -right-10 top-0 h-full w-24 bg-gradient-to-b from-gold-light via-gold to-gold-dark opacity-90" />
        <div className="absolute left-0 top-1/2 h-10 w-full -translate-y-1/2 bg-gradient-to-r from-gold-dark via-gold to-gold-light opacity-90" />
        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-center gap-2 text-gold"><Logo /><span className="font-serif text-2xl font-bold text-cream">{brand.logoText}<span className="text-gold">{brand.logoAccent}</span></span></div>
          <div className="mt-auto">
            <p className="text-xs uppercase tracking-widest text-cream/60">{to ? `For ${to}` : data.cardLabel}</p>
            <p className="font-serif text-5xl font-bold text-gold">${amt}</p>
            {msg && <p className="mt-1 line-clamp-1 font-script text-2xl text-cream">{msg}</p>}
          </div>
        </div>
      </div>
      <div className="card-dark space-y-5 p-6 sm:p-8">
        <div>
          <p className="mb-2 text-sm text-cream/70">{data.amountLabel}</p>
          <div className="grid grid-cols-4 gap-2">
            {data.amounts.map((a) => (
              <button key={a} onClick={() => setAmt(a)} className={`rounded-xl border py-3 font-semibold transition ${amt === a ? "border-gold bg-gold text-ink" : "border-white/15 text-cream hover:border-gold"}`}>${a}</button>
            ))}
          </div>
        </div>
        <input className="input" placeholder={data.recipientPlaceholder} aria-label={data.recipientPlaceholder} value={to} onChange={(e) => setTo(e.target.value)} maxLength={30} />
        <input className="input" placeholder={data.messagePlaceholder} aria-label={data.messagePlaceholder} value={msg} onChange={(e) => setMsg(e.target.value)} maxLength={40} />
        <button onClick={() => add({ id: `gift-${amt}`, name: `${data.cardLabel} $${amt}`, price: amt, img: "" })} className="btn-gold w-full">{data.btnText}</button>
        <p className="text-xs text-cream/45">{data.note}</p>
      </div>
    </div>
      </div>
    </section>
  );
}
