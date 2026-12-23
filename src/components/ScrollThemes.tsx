"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const themes = {
  dark: { "--page-bg": "#0a0a0a", "--fg": "#ffffff", "--accent": "#ffe101" },
  yellow: { "--page-bg": "#ffe101", "--fg": "#0a0a0a", "--accent": "#0a0a0a" },
  light: { "--page-bg": "#f4f2ea", "--fg": "#0a0a0a", "--accent": "#0a0a0a" },
} as const;

export type ThemeName = keyof typeof themes;

/**
 * Cross-fades the whole page's background and text colours as each
 * `[data-theme]` block reaches the middle of the screen.
 */
export default function ScrollThemes() {
  useGSAP(() => {
    const html = document.documentElement;
    const apply = (name: ThemeName, instant = false) => {
      html.dataset.theme = name;
      gsap.to(html, { ...themes[name], duration: instant ? 0 : 0.8, ease: "power2.out", overwrite: true });
    };

    const blocks = gsap.utils.toArray<HTMLElement>("[data-theme]");
    blocks.forEach((el) => {
      const name = (el.dataset.theme as ThemeName) ?? "dark";
      ScrollTrigger.create({
        trigger: el,
        start: "top 55%",
        end: "bottom 55%",
        onToggle: (self) => self.isActive && apply(name),
      });
    });
    // sections can change height once images and fonts load
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const t = setTimeout(refresh, 1500);

    return () => {
      window.removeEventListener("load", refresh);
      clearTimeout(t);
      gsap.killTweensOf(html);
      delete html.dataset.theme;
      Object.keys(themes.dark).forEach((k) => html.style.removeProperty(k));
    };
  });
  return null;
}
