import Link from "next/link";
import type { MenuShowcaseData, MenuCatalogData } from "@/type/section";
import SectionTitle from "@/components/ui/SectionTitle";
import MenuGrid from "@/components/ui/MenuGrid";

export default function MenuShowcaseSection({ data, catalog }: { data: MenuShowcaseData; catalog: MenuCatalogData }) {
  const grid = <MenuGrid catalog={catalog} limit={data.limit} showFilter={data.showFilter} showSearch={data.showSearch} />;
  if (data.theme === "coal")
    return (
      <section className="bg-coal py-20">
        <div className="container-x">
          {data.title && <SectionTitle eyebrow={data.tagline} title={data.title} />}
          {grid}
          {data.btnText && data.btnLink && <div className="mt-10 text-center"><Link href={data.btnLink} className="btn-gold">{data.btnText}</Link></div>}
        </div>
      </section>
    );
  return (
    <section id={data.anchorId} className="container-x scroll-mt-24 py-16">
      {data.title && <SectionTitle eyebrow={data.tagline} title={data.title} />}
      {grid}
      {data.stickyBtnText && data.stickyBtnLink && (
        <div className="sticky bottom-4 mt-10 flex justify-center"><Link href={data.stickyBtnLink} className="btn-gold shadow-2xl">{data.stickyBtnText}</Link></div>
      )}
    </section>
  );
}
