import Link from "next/link";
import type { HomeAboutData } from "@/type/section";
import Img from "@/components/ui/Img";
import SectionTitle from "@/components/ui/SectionTitle";
import { Arrow } from "@/components/ui/Icons";

export default function WeAreSection({ data }: { data: HomeAboutData }) {
  return (
    <section className="container-x grid items-center gap-12 py-20 lg:grid-cols-2">
      <div className="relative">
        <Img src={data.image1} alt="Restaurant interior" className="aspect-[4/5] w-full rounded-t-full object-cover sm:w-4/5" />
        <Img src={data.image2} alt="Kitchen" className="absolute -bottom-6 right-0 hidden aspect-square w-1/2 rounded-2xl border-8 border-ink object-cover sm:block" />
      </div>
      <div>
        <SectionTitle align="left" eyebrow={data.tagline} title={data.title} />
        <p className="leading-relaxed text-cream/65">{data.description}</p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {data.points.map((x) => <li key={x} className="flex items-center gap-2 text-sm text-cream/80"><span className="h-1.5 w-1.5 rotate-45 bg-gold" />{x}</li>)}
        </ul>
        <Link href={data.btnLink} className="btn-outline mt-8">{data.btnText} <Arrow className="h-4 w-4" /></Link>
      </div>
    </section>
  );
}
