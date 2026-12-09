import Link from "next/link";
import type { FooterData } from "@/type/section";
import { Logo, Phone, Mail, Pin, Clock, SocialLinks } from "@/components/ui/Icons";

export default function Footer({ data }: { data: FooterData }) {
  const c = data.contact;

  return (
    <footer className="border-t border-line bg-shell">
      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-10 py-14 md:grid-cols-4 lg:grid-cols-12 lg:gap-x-10">

        {/* Brand Section */}
        <div className="col-span-2 md:col-span-4 lg:col-span-4 lg:pr-6">
          <Link href={data.logoUrl} className="flex items-center gap-2 text-gold-dark">
            <Logo />
            <span className="font-serif text-2xl font-bold text-ink">
              {data.logoText}
              <span className="text-gold-dark">{data.logoAccent}</span>
            </span>
          </Link>

          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink/70">
            {data.description}
          </p>

          <div className="mt-5 flex gap-2">
            <SocialLinks
              items={c.social}
              className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink/75 transition hover:border-gold hover:text-gold-dark"
            />
          </div>
        </div>

        {/* Quick Links */}
        <div className="lg:col-span-2">
          <h4 className="font-serif text-lg text-ink">
            {data.columnTitles.quickLinks}
          </h4>

          <ul className="mt-4 space-y-2 text-sm">
            {data.quickLinks.map((n) => (
              <li key={n.url}>
                <Link
                  className="text-ink/70 transition-colors hover:text-gold-dark"
                  href={n.url}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Explore: extra pages */}
        <div className="lg:col-span-3">
          <h4 className="font-serif text-lg text-ink">
            {data.columnTitles.explore}
          </h4>

          <ul className="mt-4 space-y-2 text-sm">
            {data.exploreLinks.map((n) => (
              <li key={n.url}>
                <Link
                  className="text-ink/70 transition-colors hover:text-gold-dark"
                  href={n.url}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Us */}
        <div className="col-span-2 min-w-0 lg:col-span-3">
          <h4 className="font-serif text-lg text-ink">
            {data.columnTitles.contact}
          </h4>

          <ul className="mt-4 space-y-3 text-sm text-ink/70">
            <li className="flex gap-2">
              <Pin className="h-5 w-5 shrink-0 text-gold-dark" />
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="break-words transition-colors hover:text-gold-dark"
              >
                {c.address}
              </a>
            </li>

            <li className="flex gap-2">
              <Phone className="h-5 w-5 shrink-0 text-gold-dark" />
              <a
                href={`tel:${c.phone}`}
                className="break-all transition-colors hover:text-gold-dark"
              >
                {c.phone}
              </a>
            </li>

            <li className="flex gap-2">
              <Mail className="h-5 w-5 shrink-0 text-gold-dark" />
              <a
                href={`mailto:${c.email}`}
                className="break-all transition-colors hover:text-gold-dark"
              >
                {c.email}
              </a>
            </li>

            <li className="flex gap-2">
              <Clock className="h-5 w-5 shrink-0 text-gold-dark" />
              <span>{c.hours}</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Copyright */}
      <div className="border-t border-line">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-5 text-center text-xs text-ink/60 sm:flex-row sm:text-left">
          <p>
            {data.copyright}{" "}
            <a
              href="https://www.lestow.com"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-gold-dark"
            >
              {data.tagline}
            </a>
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            {data.legalLinks.map((l) => (
              <Link
                key={l.url}
                href={l.url}
                className="transition-colors hover:text-gold-dark"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
