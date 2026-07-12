"use client";

import  { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../../lib/performanceTier";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);

  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });

  const scale = useRef(1);
  const targetScale = useRef(1);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    if (window.matchMedia("(pointer: coarse)").matches) return;

    document.body.classList.add("has-custom-cursor");

    const move = (e: MouseEvent) => {
      const element = (e.target as HTMLElement).closest(
        "[data-cursor-magnetic]"
      );

      if (element) {
        const rect = element.getBoundingClientRect();

        target.current.x = rect.left + rect.width / 2;
        target.current.y = rect.top + rect.height / 2;

        targetScale.current = 2.5;
      } else {
        target.current.x = e.clientX;
        target.current.y = e.clientY;

        targetScale.current = 1;
      }
    };


    const click = () => {
      targetScale.current = 3;

      setTimeout(() => {
        targetScale.current = 1;
      }, 150);
    };


    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", click);


    let frame: number;

    const animate = () => {

      pos.current.x +=
        (target.current.x - pos.current.x) * 0.15;

      pos.current.y +=
        (target.current.y - pos.current.y) * 0.15;


      scale.current +=
        (targetScale.current - scale.current) * 0.12;


      if (dotRef.current) {
        dotRef.current.style.transform = `
          translate3d(
            ${pos.current.x}px,
            ${pos.current.y}px,
            0
          )
          translate(-50%, -50%)
          scale(${scale.current})
        `;
      }

      frame = requestAnimationFrame(animate);
    };


    animate();


    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", click);
      cancelAnimationFrame(frame);
      document.body.classList.remove("has-custom-cursor");
    };

  }, []);


  return (
    <div
      ref={dotRef}
      className="custom-cursor-dot"
    />
  );
}