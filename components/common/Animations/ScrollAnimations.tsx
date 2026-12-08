"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/*
  Scroll animations for every section of every page.
  - The first section of a page (hero / banner) animates on load through CSS (.stagger + Ken Burns).
  - Every other section, and the footer, reveals as it scrolls into view:
      two-column layouts slide in from left and right, grids and cards rise one after another,
      headings, text and buttons fade up in sequence, and images zoom gently into place.
  - Visitors who ask for reduced motion get no animation at all (see the script in app/layout.tsx).
*/

const TEXT = "h1,h2,h3,h4,p,.eyebrow,form,ul,ol,blockquote,iframe,table,details,a.btn-gold,a.btn-outline,button,img";
const DONE = "data-anim-done";

export default function ScrollAnimations() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("anim-ready")) return;

    const cleanup = (el: HTMLElement) => {
      el.removeAttribute("data-anim");
      el.removeAttribute("data-zoom");
      el.style.removeProperty("--d");
      el.setAttribute(DONE, "");
    };

    const reveal = (el: HTMLElement) => {
      if (el.classList.contains("in-view")) return;
      el.classList.add("in-view");
      io.unobserve(el);
      // Hand the element back to its own hover transitions once the reveal has played.
      const delay = parseInt(el.style.getPropertyValue("--d") || "0", 10);
      window.setTimeout(() => cleanup(el), delay + 1700);
    };

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && reveal(e.target as HTMLElement)),
      { threshold: 0.1 },
    );

    // Safety net for fast jumps (End key, #links, quick flicks): anything already reached is revealed.
    let sweepTimer = 0;
    const sweep = () => {
      sweepTimer = 0;
      document.querySelectorAll<HTMLElement>("[data-anim]:not(.in-view), [data-zoom]:not(.in-view)").forEach((el) => {
        if (el.getBoundingClientRect().top < innerHeight * 0.92) reveal(el);
      });
    };
    const onScroll = () => {
      if (!sweepTimer) sweepTimer = window.setTimeout(sweep, 120);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const mark = (el: Element, type: string, delay = 0) => {
      if (el.hasAttribute("data-anim") || el.hasAttribute(DONE)) return;
      const h = el as HTMLElement;
      h.setAttribute("data-anim", type);
      h.style.setProperty("--d", `${Math.min(delay, 600)}ms`);
      io.observe(h);
    };

    const setup = (sec: Element) => {
      if (sec.classList.contains("anim-init")) return;
      sec.classList.add("anim-init");

      // 1. Grids: split layouts slide in from both sides, card grids rise in sequence.
      const gridSel = ".grid, [class*='columns-']";
      [...(sec.matches(gridSel) ? [sec] : []), ...sec.querySelectorAll(gridSel)].forEach((grid) => {
        if (grid.closest("[data-anim]")) return;
        const kids = [...grid.children].filter((k) => (k as HTMLElement).offsetParent !== null || k.tagName === "IMG");
        if (kids.length === 2 && !/grid-cols-(3|4|5|6)/.test(grid.className)) {
          mark(kids[0], "left");
          mark(kids[1], "right", 150);
        } else {
          kids.forEach((k, i) => mark(k, i % 3 === 1 ? "zoom" : "up", (i % 4) * 110));
        }
      });

      // 2. Everything else (titles, text, buttons, forms, images) fades up one after another.
      //    Inside a sideways-scrolling strip (filter tabs) the whole strip animates, since its hidden end never enters the screen.
      let n = 0;
      sec.querySelectorAll(TEXT).forEach((el) => {
        let target: Element = el;
        for (let p = el.parentElement; p && p !== sec; p = p.parentElement) {
          if (/auto|scroll/.test(getComputedStyle(p).overflowX)) target = p;
        }
        if (target.closest("[data-anim]") || target.closest(`[${DONE}]`)) return;
        mark(target, target.tagName === "IMG" ? "zoom" : "up", n++ * 90);
      });

      // 3. Images inside a clipped frame get a slow zoom-out, like a camera settling.
      sec.querySelectorAll("img").forEach((img) => {
        if (img.getAttribute("data-anim") === "zoom" || img.hasAttribute(DONE)) return;
        const frame = img.parentElement;
        if (!frame || getComputedStyle(frame).overflow === "visible") return;
        img.setAttribute("data-zoom", "");
        io.observe(img);
      });
    };

    const run = () => {
      const all = document.querySelectorAll("main > section, main > div > section, footer");
      all.forEach((sec) => {
        if (sec.querySelector(".stagger")) return sec.classList.add("anim-init"); // hero / banner: CSS handles it
        setup(sec);
      });
    };

    run();
    // Sections that appear later (filters, tabs, client navigation) are picked up as well.
    const mo = new MutationObserver(() => run());
    const main = document.querySelector("main");
    if (main) mo.observe(main, { childList: true });

    return () => {
      mo.disconnect();
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(sweepTimer);
      // Un-mark what has not been revealed yet so the next run (new page, or React's dev double-run) sets it up again.
      document.querySelectorAll("[data-anim]:not(.in-view), [data-zoom]:not(.in-view)").forEach((el) => {
        el.removeAttribute("data-anim");
        el.removeAttribute("data-zoom");
      });
      document.querySelectorAll(".anim-init").forEach((sec) => sec.classList.remove("anim-init"));
    };
  }, [pathname]);

  return null;
}
