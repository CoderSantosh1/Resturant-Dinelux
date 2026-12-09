import Link from "next/link";
import type { DietaryData, MenuItem } from "@/type/section";
import SectionTitle from "@/components/ui/SectionTitle";
import DietaryBadges from "@/components/ui/DietaryBadges";

export default function DietaryInfoSection({ data, dishes }: { data: DietaryData; dishes: MenuItem[] }) {
  return (
    <>
      <section className="container-x py-20">
        <SectionTitle eyebrow={data.tagline} title={data.title} text={data.text} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {data.legend.map((l) => (
            <div key={l.code} className="card p-5 text-center">
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-gold/40 bg-gold/10 font-serif text-lg font-bold text-gold-dark">{l.code}</span>
              <h3 className="mt-3 font-serif text-lg text-ink">{l.label}</h3>
              <p className="mt-1 text-sm text-ink/65">{l.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-shell py-20">
        <div className="container-x">
          <SectionTitle title={data.tableTitle} />
          <div className="card overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-line text-xs uppercase tracking-[0.15em] text-ink/55">
                <tr>
                  <th className="px-5 py-4 font-semibold">{data.columns.dish}</th>
                  <th className="px-5 py-4 font-semibold">{data.columns.category}</th>
                  <th className="px-5 py-4 font-semibold">{data.columns.dietary}</th>
                  <th className="px-5 py-4 font-semibold">{data.columns.allergens}</th>
                </tr>
              </thead>
              <tbody>
                {dishes.map((d) => (
                  <tr key={d.slug} className="border-b border-line last:border-0 hover:bg-shell/60">
                    <td className="px-5 py-4"><Link href={`/menu/${d.slug}`} className="font-serif text-base text-ink hover:text-gold-dark">{d.name}</Link></td>
                    <td className="px-5 py-4 text-ink/65">{d.category}</td>
                    <td className="px-5 py-4"><DietaryBadges compact codes={d.dietary} legend={data.legend} /></td>
                    <td className="px-5 py-4 text-ink/65">{d.allergens.length ? d.allergens.join(", ") : data.noneText}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mx-auto mt-12 max-w-3xl rounded-3xl border border-gold/30 bg-card p-8 text-center shadow-sm">
            <h3 className="font-serif text-2xl text-ink">{data.noteTitle}</h3>
            <p className="mt-3 leading-relaxed text-ink/70">{data.note}</p>
            <Link href={data.btnLink} className="btn-gold mt-6">{data.btnText}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
