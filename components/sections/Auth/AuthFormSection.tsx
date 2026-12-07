"use client";
import { useState } from "react";
import type { AuthData } from "@/type/section";
import Img from "@/components/ui/Img";
import { useCart } from "@/components/common/Cart/CartContext";

export default function AuthFormSection({ data }: { data: AuthData }) {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [show, setShow] = useState(false);
  const { notify } = useCart();
  const isLogin = mode === "login";
  const t = isLogin ? data.login : data.register;
  return (
    <section className="relative min-h-screen pt-28 pb-16">
      <Img src={data.bgImage} alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" />
      <div className="absolute inset-0 bg-ink/70" />
      <div className="container-x relative grid overflow-hidden rounded-3xl border border-white/10 bg-coal/90 p-0 shadow-2xl lg:grid-cols-2">
        <div className="p-6 sm:p-10">
          <div className="mb-8 flex rounded-full bg-white/5 p-1">
            {(["login", "register"] as const).map((m) => (
              <button key={m} onClick={() => setMode(m)} className={`flex-1 rounded-full py-2.5 text-sm font-semibold transition ${mode === m ? "bg-gold text-ink" : "text-cream/70"}`}>{data[m].tab}</button>
            ))}
          </div>
          <h1 className="font-serif text-4xl font-bold text-cream">{t.title}</h1>
          <p className="mt-2 text-cream/60">{t.subtitle}</p>
          <form className="mt-8 space-y-4" onSubmit={(e) => { e.preventDefault(); notify(t.successMessage); }}>
            {!isLogin && <input className="input" placeholder="Full name" aria-label="Full name" required autoComplete="name" />}
            <input className="input" type="email" placeholder="Email address" aria-label="Email address" required autoComplete="email" />
            <div className="relative">
              <input className="input pr-16" type={show ? "text" : "password"} placeholder="Password" aria-label="Password" required minLength={6} autoComplete={isLogin ? "current-password" : "new-password"} />
              <button type="button" onClick={() => setShow((v) => !v)} className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gold">{show ? "Hide" : "Show"}</button>
            </div>
            {isLogin ? (
              <div className="flex items-center justify-between text-sm text-cream/60">
                <label className="flex items-center gap-2"><input type="checkbox" className="accent-gold" /> {data.login.rememberText}</label>
                <button type="button" className="text-gold hover:underline">{data.login.forgotText}</button>
              </div>
            ) : (
              <label className="flex items-start gap-2 text-sm text-cream/60"><input type="checkbox" required className="mt-1 accent-gold" /> <span>{data.register.agreeText}</span></label>
            )}
            <button className="btn-gold w-full">{t.submitText}</button>
          </form>
          <p className="mt-6 text-center text-sm text-cream/60">
            {t.switchText}{" "}
            <button onClick={() => setMode(isLogin ? "register" : "login")} className="font-semibold text-gold hover:underline">{t.switchLabel}</button>
          </p>
        </div>
        <div className="relative hidden lg:block">
          <Img src={data.sideImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30" />
          <div className="absolute bottom-0 p-10"><p className="font-serif text-3xl text-cream">{data.promoText}</p></div>
        </div>
      </div>
    </section>
  );
}
