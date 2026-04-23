"use client";

import { useEffect } from "react";

/**
 * Next.js client-side navigation would swap RSC output without reloading jQuery
 * plugins. Home / Home Two switches must be full loads so carousels and AOS match
 * the original static site behavior.
 */
export function SpartanFullPageNav() {
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const target = e.target;
      if (!(target instanceof Element)) {
        return;
      }
      const anchor = target.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) {
        return;
      }
      const href = anchor.getAttribute("href");
      if (href !== "/" && href !== "/home-two") {
        return;
      }
      if (href === window.location.pathname) {
        return;
      }
      e.preventDefault();
      e.stopPropagation();
      window.location.assign(href);
    };
    document.addEventListener("click", handler, true);
    return () => document.removeEventListener("click", handler, true);
  }, []);

  return null;
}
