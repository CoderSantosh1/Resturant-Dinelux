import type { DietaryLegendItem } from "@/type/section";

type Props = { codes: string[]; legend: DietaryLegendItem[]; className?: string };

/** Dietary marks (V, VG, GF…) with their full names. */
export default function DietaryBadges({ codes, legend, className = "" }: Props) {
  return (
    <div className={`flex flex-wrap gap-1.5 ${className}`}>
      {codes.map((code) => {
        const label = legend.find((l) => l.code === code)?.label ?? code;
        return (
          <span key={code} title={label} className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-2.5 py-1 text-[11px] font-medium text-gold-dark">
            <b className="font-semibold">{code}</b>
            <span className="text-ink/70">{label}</span>
          </span>
        );
      })}
    </div>
  );
}
