"use client";

import React, { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../../lib/performanceTier";

// Soft magnetic cursor: a small dot that eases toward the pointer, and
// grows slightly + snaps toward the center of any [data-cursor-magnetic]
// element when hovered (buttons, cards, links).
export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const scale = useRef(1);
  const targetScale = useRef(1);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    // hide on touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    document.body.classList.add("has-custom-cursor");

    const onMove = (e: MouseEvent) => {
      const magnetic = (e.target as HTMLElement)?.closest<HTMLElement>("[data-cursor-magnetic]");
      if (magnetic) {
        const rect = magnetic.getBoundingClientRect();
        target.current.x = rect.left + rect.width / 2;
        target.current.y = rect.top + rect.height / 2;
        targetScale.current = 2.2;
      } else {
        target.current.x = e.clientX;
        target.current.y = e.clientY;
        targetScale.current = 1;
      }
    };

    window.addEventListener("mousemove", onMove);

    let raf: number;
    const tick = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.18;
      pos.current.y += (target.current.y - pos.current.y) * 0.18;
      scale.current += (targetScale.current - scale.current) * 0.15;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0) translate(-50%, -50%) scale(${scale.current})`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
      document.body.classList.remove("has-custom-cursor");
    };
  }, []);

  return <div ref={dotRef} className="custom-cursor-dot" aria-hidden />;
};

export default CustomCursor;