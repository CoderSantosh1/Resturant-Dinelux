import type { LegalData } from "@/type/section";

export default function PolicyContentSection({ data }: { data: LegalData }) {
  return (
    <section className="bg-cream py-16">
      <div className="container-x grid gap-10 lg:grid-cols-4">
        <nav className="hidden lg:block">
          <div className="sticky top-28 space-y-2 rounded-2xl bg-white p-5 text-sm shadow-sm">
            {data.sections.map((s, i) => <a key={s.heading} href={`#s${i}`} className="block text-black/60 hover:text-gold-dark">{s.heading}</a>)}
          </div>
        </nav>
        <article className="prose-legal rounded-2xl bg-white p-6 shadow-sm sm:p-10 lg:col-span-3">
          <p className="text-sm text-black/45">Last updated: {data.lastUpdated}</p>
          {data.sections.map((s, i) => (
            <div key={s.heading} id={`s${i}`} className="scroll-mt-28"><h2>{s.heading}</h2><p>{s.text}</p></div>
          ))}
          <p className="mt-8 text-sm">Questions? Contact us at <a className="text-gold-dark underline" href={`mailto:${data.contactEmail}`}>{data.contactEmail}</a>.</p>
        </article>
      </div>
    </section>
  );
}
