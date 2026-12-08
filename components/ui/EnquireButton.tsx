"use client";
import { useEnquiry } from "@/components/common/Enquiry/EnquiryContext";

/** Button that opens the contact-us form popup for a product */
export default function EnquireButton({ product, label, className = "btn-outline !px-4 !py-2" }: { product?: string; label: string; className?: string }) {
  const { openEnquiry } = useEnquiry();
  return (
    <button type="button" onClick={() => openEnquiry(product)} className={className} aria-label={product ? `${label}: ${product}` : label}>
      {label}
    </button>
  );
}
