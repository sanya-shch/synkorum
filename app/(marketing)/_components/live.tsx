"use client";

import { useEffect, useRef } from "react";

// Marks its subtree while on screen, so CSS loops pause off screen (see globals.css).
export const Live = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      el.toggleAttribute("data-live", entry.isIntersecting);
      if (entry.isIntersecting) el.setAttribute("data-seen", "");
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};
