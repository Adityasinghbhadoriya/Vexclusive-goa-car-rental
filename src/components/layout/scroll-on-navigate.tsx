"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Next.js keeps the current scroll position when a sticky header is already
 * in view. A click from low on the homepage then opens /fleet at the footer.
 * On a real page change, start at the top, or at the linked section.
 * The site uses smooth scrolling, so the correction has to be instant or a
 * later layout pass cancels the animation and leaves the old position.
 */
function alignScroll() {
  const id = window.location.hash.slice(1);
  const target = id ? document.getElementById(id) : null;
  const html = document.documentElement;
  const previous = html.style.scrollBehavior;

  html.style.scrollBehavior = "auto";
  html.getClientRects();

  if (target) {
    target.scrollIntoView({ block: "start" });
  } else {
    html.scrollTop = 0;
  }

  html.style.scrollBehavior = previous;
}

export function ScrollOnNavigate() {
  const pathname = usePathname();
  const previousPath = useRef(pathname);

  useEffect(() => {
    if (previousPath.current === pathname) {
      return;
    }
    previousPath.current = pathname;

    alignScroll();
    const frame = requestAnimationFrame(alignScroll);
    const timer = window.setTimeout(alignScroll, 50);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [pathname]);

  return null;
}
