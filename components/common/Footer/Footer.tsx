import Link from "next/link";
import type { FooterData } from "@/type/section";
import { Logo, Phone, Mail, Pin, Clock, SocialLinks } from "@/components/ui/Icons";
import NewsletterForm from "./NewsletterForm";

export default function Footer({ data }: { data: FooterData }) {
  const c = data.contact;
  return (
    <footer className="border-t border-white/10 bg-coal">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href={data.logoUrl} className="flex items-center gap-2 text-gold">
            <Logo />
            <span className="font-serif text-2xl font-bold text-cream">{data.logoText}<span className="text-gold">{data.logoAccent}</span></span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-cream/60">{data.description}</p>
          <div className="mt-5 flex gap-2">
            <SocialLinks items={c.social} className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-cream/70 transition hover:border-gold hover:text-gold" />
          </div>
        </div>
        <div>
          <h4 className="font-serif text-lg text-cream">{data.columnTitles.quickLinks}</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {data.quickLinks.map((n) => <li key={n.url}><Link className="text-cream/60 hover:text-gold" href={n.url}>{n.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h4 className="font-serif text-lg text-cream">{data.columnTitles.contact}</h4>
          <ul className="mt-4 space-y-3 text-sm text-cream/60">
            <li className="flex gap-3">
              <Pin className="h-5 w-5 shrink-0 text-gold" />
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold transition-colors"
              >
                {c.address}
              </a>
            </li>            
            <li className="flex gap-3"><Phone className="h-5 w-5 shrink-0 text-gold" />
            <a href={`tel:${c.phone}`} className="hover:text-gold transition-colors">{c.phone}</a></li>
            <li className="flex gap-3"><Mail className="h-5 w-5 shrink-0 text-gold" />
            <a href={`mailto:${c.email}`} className="hover:text-gold transition-colors">{c.email}</a></li>
            <li className="flex gap-3"><Clock className="h-5 w-5 shrink-0 text-gold" />{c.hours}</li>
          </ul>
        </div>
        <div>
          <h4 className="font-serif text-lg text-cream">{data.columnTitles.newsletter}</h4>
          <p className="mt-4 text-sm text-cream/60">{data.newsletter.text}</p>
          <NewsletterForm data={data.newsletter} />
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-5 text-xs text-cream/50 sm:flex-row">
          <p>{data.copyright} <a href="https://www.lestow.com" target="_blank" rel="noopener noreferrer" className="hover:text-gold">{data.tagline}</a></p>
          <div className="flex flex-wrap justify-center gap-4">
            {data.legalLinks.map((l) => <Link key={l.url} href={l.url} className="hover:text-gold">{l.label}</Link>)}
          </div>
        </div>
      </div>
    </footer>
  );
}
