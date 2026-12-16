"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollRevealInit() {
  const pathname = usePathname();

  useEffect(() => {
    let sr: { reveal: (sel: string, opts: object) => void } | null = null;
    let cancelled = false;

    import("scrollreveal")
      .then((mod) => {
        if (cancelled) return;
        const ScrollReveal = mod.default;
        sr = ScrollReveal();
        sr.reveal(".banner-index", {
          duration: 3000,
          origin: "right",
          distance: "-100px",
        });
        sr.reveal(".wsp-icon", {
          duration: 1000,
          origin: "right",
          distance: "-100px",
          scale: 0.5,
          delay: 1000,
        });
        sr.reveal(".card-index", {
          duration: 3000,
          origin: "top",
          distance: "-100px",
        });
      })
      .catch(() => {
        /* Si falla ScrollReveal, el contenido queda visible por defecto. */
      });

    return () => {
      cancelled = true;
    };
  }, [pathname]);

  return null;
}
