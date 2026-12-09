"use client";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import type { ContactFormData, EnquiryData } from "@/type/section";
import SmartForm from "@/components/ui/SmartForm";
import { Close } from "@/components/ui/Icons";

type Ctx = {
  /** Opens the contact-us form in a popup; `product` pre-fills the message. */
  openEnquiry: (product?: string) => void;
  notify: (msg: string) => void;
};

const EnquiryContext = createContext<Ctx | null>(null);

export function EnquiryProvider({ children, form, enquiry }: { children: ReactNode; form: ContactFormData; enquiry: EnquiryData }) {
  const [product, setProduct] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    const w = window as unknown as { __dlToast?: ReturnType<typeof setTimeout> };
    clearTimeout(w.__dlToast);
    w.__dlToast = setTimeout(() => setToast(null), 2600);
  }, []);

  const openEnquiry = useCallback((p?: string) => {
    setProduct(p ?? null);
    setOpen(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const prefill = product ? { subject: enquiry.subjectValue, message: enquiry.messageTemplate.replace("{product}", product) } : undefined;

  return (
    <EnquiryContext.Provider value={{ openEnquiry, notify }}>
      {children}

      {open && (
        <div className="fixed inset-0 z-[95] flex items-end justify-center bg-black/80 p-0 backdrop-blur-sm sm:items-center sm:p-4" onClick={() => setOpen(false)} role="dialog" aria-modal="true" aria-labelledby="enquiry-title">
          <div className="relative max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-cream p-6 text-ink shadow-2xl sm:rounded-3xl sm:p-10" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setOpen(false)} className="absolute right-4 top-4 rounded-full p-2 text-black/50 hover:bg-black/5 hover:text-ink" aria-label="Close">
              <Close className="h-6 w-6" />
            </button>
            <p className="eyebrow !text-gold-dark">{product ?? enquiry.tagline}</p>
            <h2 id="enquiry-title" className="mt-2 font-serif text-3xl font-bold">{enquiry.title}</h2>
            <p className="mt-2 mb-6 text-sm text-black/60">{enquiry.description}</p>
            <SmartForm key={product ?? "general"} light fields={form.fields} submitLabel={form.submitText} success={form.successMessage} prefill={prefill} />
          </div>
        </div>
      )}

      <div aria-live="polite" className={`fixed bottom-6 left-1/2 z-[100] -translate-x-1/2 rounded-full border border-gold/40 bg-shell px-5 py-3 text-sm text-ink shadow-2xl transition-all duration-300 ${toast ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-4"}`}>
        <span className="mr-2 text-gold-dark">✓</span>
        {toast}
      </div>
    </EnquiryContext.Provider>
  );
}

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) throw new Error("useEnquiry must be used inside <EnquiryProvider>");
  return ctx;
}
