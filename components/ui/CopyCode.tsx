"use client";
import { useEnquiry } from "@/components/common/Enquiry/EnquiryContext";

export default function CopyCode({ code }: { code: string }) {
  const { notify } = useEnquiry();
  return (
    <button
      onClick={() => { navigator.clipboard?.writeText(code); notify(`Code ${code} copied`); }}
      className="mt-4 w-fit rounded-lg border-2 border-dashed border-gold/70 px-4 py-2 font-mono text-sm tracking-widest text-gold transition hover:bg-gold/10"
      title="Click to copy"
    >
      {code} <span className="ml-2 text-xs text-cream/60">COPY</span>
    </button>
  );
}
