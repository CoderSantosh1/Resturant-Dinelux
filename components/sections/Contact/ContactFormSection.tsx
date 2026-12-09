import type { ContactFormData } from "@/type/section";
import SmartForm from "@/components/ui/SmartForm";
import { Icon } from "@/components/ui/Icons";

export default function ContactFormSection({ data }: { data: ContactFormData }) {
  return (
    <section className="container-x grid gap-8 py-16 lg:grid-cols-5">
      <div className="space-y-4 lg:col-span-2">
        {data.items.map((it) => (
          <div key={it.title} className="card flex gap-4 p-5">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gold text-ink"><Icon name={it.icon} /></span>
            <div><p className="font-semibold text-ink">{it.title}</p><p className="text-sm text-ink/70">{it.value}</p></div>
          </div>
        ))}
      </div>
      <div className="rounded-3xl bg-cream p-6 sm:p-10 lg:col-span-3">
        <h2 className="mb-6 font-serif text-3xl font-bold text-ink">{data.formTitle}</h2>
        <SmartForm light submitLabel={data.submitText} success={data.successMessage} fields={data.fields} redirectTo={data.redirectTo} />
      </div>
    </section>
  );
}
