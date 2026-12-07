import type { GalleryData } from "@/type/section";
import GalleryGrid from "@/components/ui/GalleryGrid";

export default function GalleryGridSection({ data }: { data: GalleryData }) {
  return <section className="container-x py-16"><GalleryGrid images={data.images} /></section>;
}
