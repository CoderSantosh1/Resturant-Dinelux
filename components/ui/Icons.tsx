import type { ReactNode, ComponentType } from "react";

type P = { className?: string };
const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const I = ({ d, className = "h-5 w-5", children }: P & { d?: string; children?: ReactNode }) => (
  <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true">
    {d ? <path d={d} /> : children}
  </svg>
);

export const Cart = (p: P) => <I {...p}><circle cx="9" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" /><path d="M2 3h3l2.6 12.2a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 2-1.5L22 8H6" /></I>;
export const Menu = (p: P) => <I {...p} d="M4 7h16M4 12h16M4 17h16" />;
export const Close = (p: P) => <I {...p} d="M6 6l12 12M18 6L6 18" />;
export const Phone = (p: P) => <I {...p} d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />;
export const Mail = (p: P) => <I {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></I>;
export const Pin = (p: P) => <I {...p}><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></I>;
export const Clock = (p: P) => <I {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></I>;
export const Play = (p: P) => <I {...p} d="M8 5v14l11-7z" />;
export const Plus = (p: P) => <I {...p} d="M12 5v14M5 12h14" />;
export const Minus = (p: P) => <I {...p} d="M5 12h14" />;
export const Trash = (p: P) => <I {...p} d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />;
export const Check = (p: P) => <I {...p} d="M5 12l5 5L20 7" />;
export const Arrow = (p: P) => <I {...p} d="M5 12h14M13 6l6 6-6 6" />;
export const Chevron = (p: P) => <I {...p} d="M6 9l6 6 6-6" />;
export const Star = ({ className = "h-4 w-4", filled = true }: P & { filled?: boolean }) => (
  <svg viewBox="0 0 24 24" className={className} fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M12 3l2.8 5.8 6.2.9-4.5 4.4 1.1 6.2L12 17.4 6.4 20.3l1.1-6.2L3 9.7l6.2-.9z" />
  </svg>
);
export const Shield = (p: P) => <I {...p}><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M9 12l2 2 4-4" /></I>;
export const Award = (p: P) => <I {...p}><circle cx="12" cy="9" r="6" /><path d="M8.5 14L7 22l5-3 5 3-1.5-8" /></I>;
export const Users = (p: P) => <I {...p}><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a5 5 0 0 1 3.5 6" /></I>;
export const Leaf = (p: P) => <I {...p} d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15M5 19l8-8" />;
export const Truck = (p: P) => <I {...p}><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7" /><circle cx="7" cy="18" r="1.8" /><circle cx="17" cy="18" r="1.8" /></I>;
export const Gift = (p: P) => <I {...p}><rect x="3" y="8" width="18" height="5" /><path d="M5 13v8h14v-8M12 8v13M12 8S10 3 7.5 4 9 8 12 8zm0 0s2-5 4.5-4S15 8 12 8z" /></I>;
export const Calendar = (p: P) => <I {...p}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></I>;
export const Logo = ({ className = "h-7 w-7" }: P) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M7 4v8a3 3 0 0 0 6 0V4M10 4v24M22 4c-3 2-4 6-4 10h4v14" />
  </svg>
);

const Facebook = (p: P) => <I {...p} d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V10H6v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2z" />;
const Instagram = (p: P) => <I {...p}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" /></I>;
const XIcon = (p: P) => <I {...p} d="M4 4l16 16M20 4L4 20" />;
const Youtube = (p: P) => <I {...p}><rect x="2.5" y="5.5" width="19" height="13" rx="3.5" /><path d="M10 9l5 3-5 3z" /></I>;

/** Icon names used in data.json -> components */
export const iconMap: Record<string, ComponentType<P>> = { award: Award, leaf: Leaf, users: Users, truck: Truck, star: Star, pin: Pin, phone: Phone, mail: Mail, clock: Clock, shield: Shield, gift: Gift, calendar: Calendar };
export const socialMap: Record<string, ComponentType<P>> = { facebook: Facebook, instagram: Instagram, x: XIcon, youtube: Youtube };

export function Icon({ name, className }: P & { name: string }) {
  const C = iconMap[name] ?? Star;
  return <C className={className} />;
}

export function SocialLinks({ items, className, iconClassName = "h-4 w-4" }: { items: { platform: string; url: string }[]; className: string; iconClassName?: string }) {
  return (
    <>
      {items.map((s) => {
        const S = socialMap[s.platform];
        return S ? <a key={s.platform} href={s.url} aria-label={s.platform} className={className}><S className={iconClassName} /></a> : null;
      })}
    </>
  );
}
