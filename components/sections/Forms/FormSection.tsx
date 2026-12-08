import type { FormSectionData } from "@/type/section";
import SmartForm from "@/components/ui/SmartForm";
import SectionTitle from "@/components/ui/SectionTitle";

/** Generic form section. theme: "light" (cream bg) | "dark" (coal bg) | "ink" (page bg) */
export default function FormSection({ data }: { data: FormSectionData }) {
  const light = data.theme === "light";
  const bg = light ? "bg-cream" : data.theme === "dark" ? "bg-coal" : "";
  return (
    <section id={data.anchorId} className={`scroll-mt-24 py-16 ${bg}`}>
      <div className="container-x max-w-3xl ">
        {data.tagline ? <SectionTitle light={light} eyebrow={data.tagline} title={data.title} /> : <h2 className="mb-6 text-center font-serif text-3xl text-cream">{data.title}</h2>}
        <SmartForm light={light} submitLabel={data.submitText} success={data.successMessage} fields={data.fields} />
      </div> 
    </section>
  );
}
