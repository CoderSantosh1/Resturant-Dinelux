"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { HeaderData } from "@/type/section";
import { Menu, Close, Logo, Chevron } from "@/components/ui/Icons";

export default function Header({ data }: { data: HeaderData }) {
  const path = usePathname();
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
  // Dark glass only over the home hero photo; everywhere else (and once scrolled) the header is light.
  const glass = path === "/" && !scrolled && !open;

  const navLink = (on: boolean) =>
    `relative rounded-full border px-4 py-1.5 text-sm transition ${
      on
        ? glass ? "border-gold-light/80 text-gold-light" : "border-gold text-gold-dark"
        : glass ? "border-transparent text-white/85 hover:text-gold-light" : "border-transparent text-ink/75 hover:text-gold-dark"
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        glass ? "border-gold/15 bg-[#1c160f]/85 backdrop-blur-md" : "border-line bg-card/95 shadow-sm backdrop-blur"
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between gap-4 lg:h-20">
        <Link href={data.logoUrl} className={`flex items-center gap-2.5 ${glass ? "text-gold-light" : "text-gold-dark"}`}>
          <Logo className="h-9 w-8" />
          <span className={`font-serif text-2xl font-bold tracking-wide ${glass ? "text-gold-light" : "text-ink"}`}>
            {data.logoText}<span className={glass ? "text-gold-light" : "text-gold-dark"}>{data.logoAccent}</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((n) => (
            <Link key={n.url} href={n.url} className={navLink(active(n.url))}>
              {n.label}
              {active(n.url) && <span className={`absolute -bottom-2.5 left-1/2  -translate-x-1/2 rounded-full ${glass ? "bg-gold-light" : "bg-gold"}`} />}
            </Link>
          ))}
          {dropdowns.map((d) => (
            <div key={d.label} className="relative" onMouseEnter={() => setMore(true)} onMouseLeave={() => setMore(false)}>
              <button onClick={() => setMore((v) => !v)} className={`${navLink(d.dropdownItems?.some((p) => active(p.url)) ?? false)} flex items-center gap-1`} aria-expanded={more}>
                {d.label} <Chevron className={`h-4 w-4 transition ${more ? "rotate-180" : ""}`} />
              </button>
              <div className={`absolute right-0 top-full pt-4 transition ${more ? "visible opacity-100" : "invisible opacity-0"}`}>
                <div className="grid w-[26rem] grid-cols-2 gap-1 rounded-2xl border border-line bg-card p-3 shadow-xl">
                  {d.dropdownItems?.map((p) => (
                    <Link key={p.url} href={p.url} className={`rounded-lg px-3 py-2 text-sm transition hover:bg-shell hover:text-gold-dark ${active(p.url) ? "bg-shell text-gold-dark" : "text-ink/80"}`}>{p.label}</Link>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href={data.ctaUrl} className="btn-gold hidden !px-6 !py-2.5 shadow-gold/40 sm:inline-flex">{data.ctaText}</Link>
          <button className={`rounded-full p-2 lg:hidden ${glass ? "text-white" : "text-ink"}`} onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
            {open ? <Close className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <div className={`lg:hidden overflow-y-auto transition-all duration-300 ${open ? "max-h-[calc(100dvh-4rem)] opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="container-x space-y-1 pb-8 pt-2">
          {links.map((n) => (
            <Link key={n.url} href={n.url} className={`block rounded-lg px-3 py-3 text-base ${active(n.url) ? "bg-shell text-gold-dark" : "text-ink/85"}`}>{n.label}</Link>
          ))}
          {dropdowns.map((d) => (
            <div key={d.label}>
              <p className="eyebrow px-3 pt-4">{data.mobileMoreTitle}</p>
              <div className="grid grid-cols-2 gap-1">
                {d.dropdownItems?.map((p) => (
                  <Link key={p.url} href={p.url} className={`rounded-lg px-3 py-2.5 text-sm ${active(p.url) ? "bg-shell text-gold-dark" : "text-ink/75"}`}>{p.label}</Link>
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
