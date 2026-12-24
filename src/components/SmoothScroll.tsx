"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, type RefObject, useRef } from "react";

/** On route change: jump to top, or to the #hash target once the new page has rendered */
function RouteScroll({ lenisRef }: { lenisRef: RefObject<Lenis | null> }) {
  const pathname = usePathname();
  useEffect(() => {
    const lenis = lenisRef.current;
    const hash = window.location.hash;
    const t = setTimeout(() => {
      lenis?.resize();
      const el = hash ? document.querySelector(hash) : null;
      if (el) {
        if (lenis) lenis.scrollTo(el as HTMLElement, { offset: -80, duration: 1.4 });
        else el.scrollIntoView({ behavior: "smooth" });
      } else {
        if (lenis) lenis.scrollTo(0, { immediate: true });
        else window.scrollTo(0, 0);
      }
    }, hash ? 650 : 0);
    return () => clearTimeout(t);
  }, [pathname, lenisRef]);
  return null;
}

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true, anchors: { offset: -80 } });
    lenisRef.current = lenis;
    let id = 0;
    const raf = (t: number) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return (
    <>
      <Suspense fallback={null}>
        <RouteScroll lenisRef={lenisRef} />
      </Suspense>
      {children}
    </>
  );
}
