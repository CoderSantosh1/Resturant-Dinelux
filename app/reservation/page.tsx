import type { Metadata } from "next";
import data from "@/data/data.json";
import ReservationFormSection from "@/components/sections/Reservation/ReservationFormSection";

const sections = data.categories.Restaurant.sections;

export const metadata: Metadata = { title: sections.ReservationForm.variants.DineLuxReservation1.title };

export default function Reservation() {
  return (
    <>
      <ReservationFormSection data={sections.ReservationForm.variants.DineLuxReservation1} contact={data.common.Footer.variants.DineLuxFooter1.contact} />
    </>
  );
}
