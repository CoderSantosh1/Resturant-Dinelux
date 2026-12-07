"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { HeaderData } from "@/type/section";
import { useCart } from "@/components/common/Cart/CartContext";
import { Cart, Menu, Close, Logo, Chevron } from "@/components/ui/Icons";

export default function Header({ data }: { data: HeaderData }) {
  const path = usePathname();
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const [more, setMore] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lastPath, setLastPath] = useState(path);
  const links = data.navigation.filter((n) => !n.dropdown);
  const dropdowns = data.navigation.filter((n) => n.dropdown);

  // close menus when the route changes
  if (path !== lastPath) {
    setLastPath(path);
    setOpen(false);
    setMore(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? "bg-ink/95 shadow-lg shadow-black/40 backdrop-blur" : "bg-gradient-to-b from-black/70 to-transparent"}`}>
      <div className="container-x flex h-16 items-center justify-between gap-4 lg:h-20">
        <Link href={data.logoUrl} className="flex items-center gap-2 text-gold">
          <Logo className="h-7 w-7" />
          <span className="font-serif text-2xl font-bold tracking-wide text-cream">{data.logoText}<span className="text-gold">{data.logoAccent}</span></span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {links.map((n) => (
            <Link key={n.url} href={n.url} className={`text-sm transition hover:text-gold ${active(n.url) ? "text-gold" : "text-cream/80"}`}>{n.label}</Link>
          ))}
          {dropdowns.map((d) => (
            <div key={d.label} className="relative" onMouseEnter={() => setMore(true)} onMouseLeave={() => setMore(false)}>
              <button onClick={() => setMore((v) => !v)} className="flex items-center gap-1 text-sm text-cream/80 hover:text-gold" aria-expanded={more}>
                {d.label} <Chevron className={`h-4 w-4 transition ${more ? "rotate-180" : ""}`} />
              </button>
              <div className={`absolute right-0 top-full pt-4 transition ${more ? "visible opacity-100" : "invisible opacity-0"}`}>
                <div className="grid w-80 grid-cols-2 gap-1 rounded-2xl border border-white/10 bg-coal p-3 shadow-2xl">
                  {d.dropdownItems?.map((p) => (
                    <Link key={p.url} href={p.url} className={`rounded-lg px-3 py-2 text-sm hover:bg-white/5 hover:text-gold ${active(p.url) ? "text-gold" : "text-cream/80"}`}>{p.label}</Link>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href={data.cartUrl} className="relative rounded-full p-2 text-cream hover:text-gold" aria-label="Cart">
            <Cart className="h-6 w-6" />
            {count > 0 && <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[11px] font-bold text-ink">{count}</span>}
          </Link>
          <Link href={data.ctaUrl} className="btn-gold hidden !px-5 !py-2.5 sm:inline-flex">{data.ctaText}</Link>
          <button className="rounded-full p-2 text-cream lg:hidden" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
            {open ? <Close className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <div className={`lg:hidden overflow-y-auto transition-all duration-300 ${open ? "max-h-[calc(100dvh-4rem)] opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="container-x space-y-1 pb-8 pt-2">
          {links.map((n) => (
            <Link key={n.url} href={n.url} className={`block rounded-lg px-3 py-3 text-base ${active(n.url) ? "bg-white/5 text-gold" : "text-cream/90"}`}>{n.label}</Link>
          ))}
          {dropdowns.map((d) => (
            <div key={d.label}>
              <p className="eyebrow px-3 pt-4">{data.mobileMoreTitle}</p>
              <div className="grid grid-cols-2 gap-1">
                {d.dropdownItems?.map((p) => (
                  <Link key={p.url} href={p.url} className={`rounded-lg px-3 py-2.5 text-sm ${active(p.url) ? "bg-white/5 text-gold" : "text-cream/75"}`}>{p.label}</Link>
                ))}
              </div>
            </div>
          ))}
          <Link href={data.ctaUrl} className="btn-gold mt-4 w-full">{data.ctaText}</Link>
        </div>
      </div>
    </header>
  );
}
