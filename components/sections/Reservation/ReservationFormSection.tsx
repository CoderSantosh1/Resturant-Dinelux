import type { ReservationData, ContactData } from "@/type/section";
import Img from "@/components/ui/Img";
import SmartForm from "@/components/ui/SmartForm";
import { Clock, Phone, Pin } from "@/components/ui/Icons";

export default function ReservationFormSection({ data, contact }: { data: ReservationData; contact: ContactData }) {
  return (
    <section className="relative min-h-screen pt-28 pb-20">
      <Img src={data.bgImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-paper/80 via-paper/70 to-paper" />
      <div className="container-x relative stagger grid gap-8 lg:grid-cols-5">
        <div className="rounded-3xl bg-cream p-6 text-ink shadow-2xl sm:p-10 lg:col-span-3">
          <p className="eyebrow !text-gold-dark">{data.tagline}</p>
          <h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">{data.title}</h1>
          <p className="mt-2 mb-8 text-black/60">{data.description}</p>
          <SmartForm light fields={data.fields} submitLabel={data.submitText} success={data.successMessage} redirectTo={data.redirectTo} />
        </div>
        <aside className="space-y-5 lg:col-span-2">
          <Img src={data.sideImage} alt={data.sideImageAlt} className="aspect-[4/3] w-full rounded-3xl object-cover" />
          <div className="card space-y-4 p-6 text-sm text-ink/75">
            <p className="flex gap-3"><Clock className="h-5 w-5 text-gold-dark" />{contact.hours}</p>
            <p className="flex gap-3"><Phone className="h-5 w-5 text-gold-dark" />{contact.phone}</p>
            <p className="flex gap-3"><Pin className="h-5 w-5 shrink-0 text-gold-dark" />{contact.address}</p>
          </div>
          <p className="text-xs text-ink/60">{data.note}</p>
        </aside>
      </div>
    </section>
  );
}
