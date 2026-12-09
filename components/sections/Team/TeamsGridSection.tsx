import type { TeamGridData, SocialItem } from "@/type/section";
import Img from "@/components/ui/Img";
import { SocialLinks } from "@/components/ui/Icons";

export default function TeamsGridSection({ data, social }: { data: TeamGridData; social: SocialItem[] }) {
  return (
    <section id="team" className="container-x scroll-mt-24 py-16">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {data.members.map((c) => (
          <div key={c.name} className="group card overflow-hidden">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Img src={c.image} alt={c.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-x-0 bottom-0 flex justify-center gap-2 bg-gradient-to-t from-ink p-4 opacity-0 transition group-hover:opacity-100">
                <SocialLinks items={social} className="grid h-9 w-9 place-items-center rounded-full bg-gold text-ink" />
              </div>
            </div>
            <div className="p-5 text-center"><h2 className="font-serif text-xl text-ink">{c.name}</h2><p className="text-sm text-gold-dark">{c.role}</p><p className="mt-2 text-sm text-ink/65">{c.bio}</p></div>
          </div>
        ))}
      </div>
      <h2 className="mt-20 mb-8 text-center font-serif text-3xl text-ink">{data.staffTitle}</h2>
      <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
        {data.staff.map((s) => (
          <div key={s.name} className="text-center">
            <Img src={s.image} alt={s.name} className="mx-auto aspect-square w-32 rounded-full border-4 border-gold/30 object-cover sm:w-40" />
            <h3 className="mt-3 font-semibold text-ink">{s.name}</h3><p className="text-sm text-gold-dark">{s.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
