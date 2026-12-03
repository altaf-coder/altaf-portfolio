"use client";

import { useEffect, useRef } from "react";

/**
 * Subtle desktop cursor light — small and soft.
 */
export function CursorLight() {
  const rootRef = useRef<HTMLDivElement>(null);
  const softRef = useRef<HTMLDivElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const soft = softRef.current;
    const core = coreRef.current;
    if (!root || !soft || !core) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarseOnly =
      window.matchMedia("(pointer: coarse)").matches &&
      !window.matchMedia("(pointer: fine)").matches;

    if (reduce || coarseOnly) {
      root.style.display = "none";
      return;
    }

    root.style.display = "block";

    const pos = { x: -999, y: -999 };
    const cur = { x: -999, y: -999 };
    let raf = 0;
    let visible = false;

    const softHalf = 110;
    const coreHalf = 28;

    const paint = () => {
      soft.style.transform = `translate3d(${cur.x - softHalf}px, ${cur.y - softHalf}px, 0)`;
      core.style.transform = `translate3d(${pos.x - coreHalf}px, ${pos.y - coreHalf}px, 0)`;
    };

    const onMove = (e: MouseEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (!visible) {
        visible = true;
        root.style.opacity = "1";
        cur.x = pos.x;
        cur.y = pos.y;
      }
    };

    const onLeave = () => {
      visible = false;
      root.style.opacity = "0";
    };

    const tick = () => {
      cur.x += (pos.x - cur.x) * 0.22;
      cur.y += (pos.y - cur.y) * 0.22;
      paint();
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9998,
        pointerEvents: "none",
        opacity: 0,
        transition: "opacity 0.3s ease",
        display: "block",
      }}
    >
      <div
        ref={softRef}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 220,
          height: 220,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(198,255,61,0.12) 0%, rgba(198,255,61,0.05) 40%, transparent 70%)",
          willChange: "transform",
        }}
      />
      <div
        ref={coreRef}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 56,
          height: 56,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255,255,255,0.16) 0%, rgba(198,255,61,0.08) 45%, transparent 72%)",
          willChange: "transform",
        }}
      />
    </div>
  );
}
