"use client";

import { useEffect, useRef } from "react";

/**
 * Fades its content in once, when it scrolls into view. The server HTML is visible, and only what is
 * still below the screen gets hidden, so nothing is lost without JavaScript. See docs/motion.md.
 */
export function Reveal({ className, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    element.dataset.reveal = "waiting";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.dataset.reveal = "shown";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
