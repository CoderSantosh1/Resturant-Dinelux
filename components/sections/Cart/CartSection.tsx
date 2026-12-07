"use client";
import { useState } from "react";
import Link from "next/link";
import type { CartData } from "@/type/section";
import Img from "@/components/ui/Img";
import { useCart, type CartItem } from "@/components/common/Cart/CartContext";
import { Plus, Minus, Trash, Gift } from "@/components/ui/Icons";

export default function CartSection({ data: d }: { data: CartData }) {
  const coupons = d.coupons;
  const { items, setQty, remove, clear, subtotal, notify, ready } = useCart();
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState<string | null>(null);
  const [step, setStep] = useState<"cart" | "checkout" | "done">("cart");

  const discount = applied ? subtotal * coupons[applied] : 0;
  const delivery = subtotal - discount >= d.freeDeliveryMin || subtotal === 0 ? 0 : d.deliveryFee;
  const tax = (subtotal - discount) * d.taxRate;
  const total = subtotal - discount + delivery + tax;

  const apply = (e: React.FormEvent) => {
    e.preventDefault();
    const c = code.trim().toUpperCase();
    if (coupons[c]) { setApplied(c); notify(`Coupon ${c} applied`); }
    else notify("Invalid coupon code");
  };

  if (step === "done")
    return (
      <section className="container-x flex min-h-screen flex-col items-center justify-center pt-24 text-center">
        <div className="grid h-20 w-20 place-items-center rounded-full bg-gold text-4xl text-ink">✓</div>
        <h1 className="mt-6 font-serif text-4xl text-cream">{d.successTitle}</h1>
        <p className="mt-3 max-w-md text-cream/60">{d.successText}</p>
        <Link href={d.successBtnLink} className="btn-gold mt-8">{d.successBtnText}</Link>
      </section>
    );

  return (
    <section className="bg-cream pt-28 pb-20 text-ink">
      <div className="container-x">
        <h1 className="font-serif text-4xl font-bold sm:text-5xl">{step === "cart" ? d.title : d.checkoutTitle}</h1>
        <p className="mt-1 text-black/55">{step === "cart" ? d.subtitle : d.checkoutSubtitle}</p>

        {ready && items.length === 0 ? (
          <div className="mt-10 rounded-3xl bg-white p-12 text-center shadow-sm">
            <p className="font-serif text-2xl">{d.emptyTitle}</p>
            <p className="mt-2 text-black/55">{d.emptyText}</p>
            <Link href={d.emptyBtnLink} className="btn-gold mt-6">{d.emptyBtnText}</Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              {step === "cart" ? (
                <div className="space-y-3">
                  {items.map((i) => (
                    <div key={i.id} className="flex items-center gap-4 rounded-2xl bg-white p-3 shadow-sm sm:p-4">
                      {i.img ? <Img src={i.img} alt={i.name} className="h-16 w-16 shrink-0 rounded-xl object-cover sm:h-20 sm:w-20" /> : <span className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-ink text-gold sm:h-20 sm:w-20"><Gift className="h-8 w-8" /></span>}
                      <div className="min-w-0 flex-1">
                        <h3 className="truncate font-semibold">{i.name}</h3>
                        <p className="text-sm text-gold-dark">${i.price.toFixed(2)}</p>
                        <div className="mt-2 flex items-center gap-2 sm:hidden">
                          <Qty i={i} setQty={setQty} />
                        </div>
                      </div>
                      <div className="hidden sm:block"><Qty i={i} setQty={setQty} /></div>
                      <p className="w-16 text-right font-semibold sm:w-20">${(i.price * i.qty).toFixed(2)}</p>
                      <button onClick={() => remove(i.id)} aria-label={`Remove ${i.name}`} className="p-2 text-black/40 hover:text-red-600"><Trash /></button>
                    </div>
                  ))}
                  <div className="flex justify-between pt-2 text-sm">
                    <Link href={d.continueLink} className="text-gold-dark hover:underline">{d.continueText}</Link>
                    <button onClick={clear} className="text-black/50 hover:text-red-600">Clear cart</button>
                  </div>
                </div>
              ) : (
                <form id="checkout" className="grid gap-4 rounded-3xl bg-white p-6 shadow-sm sm:grid-cols-2 sm:p-8" onSubmit={(e) => { e.preventDefault(); clear(); setStep("done"); window.scrollTo(0, 0); }}>
                  <input className="input-light" placeholder="Full name" required autoComplete="name" />
                  <input className="input-light" type="tel" placeholder="Phone" required autoComplete="tel" />
                  <input className="input-light sm:col-span-2" placeholder="Street address" required autoComplete="street-address" />
                  <input className="input-light" placeholder="City" required />
                  <input className="input-light" placeholder="ZIP code" required />
                  <textarea className="input-light sm:col-span-2" rows={3} placeholder="Delivery instructions (optional)" />
                  <fieldset className="sm:col-span-2">
                    <legend className="mb-2 text-sm font-medium">Payment method</legend>
                    <div className="grid gap-2 sm:grid-cols-3">
                      {d.paymentMethods.map((m, idx) => (
                        <label key={m} className="flex cursor-pointer items-center gap-2 rounded-xl border border-black/10 p-3 text-sm has-[:checked]:border-gold has-[:checked]:bg-gold/10">
                          <input type="radio" name="pay" defaultChecked={idx === 0} className="accent-gold" />{m}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <button type="button" onClick={() => setStep("cart")} className="text-left text-sm text-gold-dark hover:underline">← Back to cart</button>
                </form>
              )}
            </div>

            <aside className="h-fit space-y-4 rounded-3xl bg-ink p-6 text-cream lg:sticky lg:top-28">
              <h2 className="font-serif text-2xl">{d.summaryTitle}</h2>
              {step === "cart" && (
                <form onSubmit={apply} className="flex gap-2">
                  <input value={code} onChange={(e) => setCode(e.target.value)} placeholder={d.couponPlaceholder} aria-label={d.couponPlaceholder} className="input !py-2.5" />
                  <button className="btn-outline !px-4 !py-2.5">Apply</button>
                </form>
              )}
              <dl className="space-y-2 text-sm">
                <Row l="Subtotal" v={subtotal} />
                {applied && <Row l={`Discount (${applied})`} v={-discount} accent />}
                <Row l="Delivery" v={delivery} free={delivery === 0} />
                <Row l={`Tax (${Math.round(d.taxRate * 100)}%)`} v={tax} />
              </dl>
              <div className="flex justify-between border-t border-white/10 pt-4 text-lg font-semibold"><span>Total</span><span className="text-gold">${total.toFixed(2)}</span></div>
              {step === "cart" ? (
                <button onClick={() => { setStep("checkout"); window.scrollTo(0, 0); }} className="btn-gold w-full">Proceed to Checkout</button>
              ) : (
                <button form="checkout" className="btn-gold w-full">Place Order</button>
              )}
              <p className="text-center text-xs text-cream/45">{d.freeDeliveryText}</p>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}

function Qty({ i, setQty }: { i: CartItem; setQty: (id: CartItem["id"], qty: number) => void }) {
  return (
    <div className="flex items-center rounded-full border border-black/10">
      <button onClick={() => setQty(i.id, i.qty - 1)} className="p-2 hover:text-gold-dark" aria-label="Decrease"><Minus className="h-4 w-4" /></button>
      <span className="w-6 text-center text-sm font-semibold">{i.qty}</span>
      <button onClick={() => setQty(i.id, i.qty + 1)} className="p-2 hover:text-gold-dark" aria-label="Increase"><Plus className="h-4 w-4" /></button>
    </div>
  );
}

function Row({ l, v, accent, free }: { l: string; v: number; accent?: boolean; free?: boolean }) {
  return (
    <div className="flex justify-between">
      <dt className="text-cream/65">{l}</dt>
      <dd className={accent ? "text-green-400" : ""}>{free ? "Free" : `${v < 0 ? "-" : ""}$${Math.abs(v).toFixed(2)}`}</dd>
    </div>
  );
}
