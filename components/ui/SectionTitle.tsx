type Props = { eyebrow?: string; title: string; text?: string; light?: boolean; align?: "center" | "left" };

export default function SectionTitle({ eyebrow, title, text, light = false, align = "center" }: Props) {
  return (
    <div className={`mb-10 ${align === "center" ? "mx-auto max-w-2xl text-center" : ""}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className={`mt-3 font-serif text-3xl font-bold sm:text-4xl ${light ? "text-ink" : "text-cream"}`}>{title}</h2>
      <div className={`mt-4 flex items-center gap-2 ${align === "center" ? "justify-center" : ""}`}>
        <span className="h-px w-10 bg-gold/60" /><span className="h-1.5 w-1.5 rotate-45 bg-gold" /><span className="h-px w-10 bg-gold/60" />
      </div>
      {text && <p className={`mt-4 leading-relaxed ${light ? "text-black/60" : "text-cream/60"}`}>{text}</p>}
    </div>
  );
}
