"use client";

import { useEffect, useState } from "react";

export default function CustomCursor() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState({ x: 0, y: 0 });
  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(hover: none), (pointer: coarse), (prefers-reduced-motion: reduce)"
    );

    if (mediaQuery.matches) {
      return;
    }

    const handleMove = (event: MouseEvent) => {
      setMouse({ x: event.clientX, y: event.clientY });

      const target = event.target as HTMLElement | null;
      if (!target) return;

      const isInteractive = Boolean(
        target.closest("a, button, input, textarea, select, [role='button']")
      );
      setInteractive(isInteractive);
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setTrail(mouse);
    }, 35);

    return () => window.clearTimeout(timer);
  }, [mouse]);

  return (
    <>
      <div
        className={`custom-cursor ${interactive ? "is-interactive" : ""}`}
        style={{ left: mouse.x, top: mouse.y }}
      />
      <div
        className={`custom-cursor-trail ${interactive ? "is-interactive" : ""}`}
        style={{ left: trail.x, top: trail.y }}
      />
    </>
  );
}
