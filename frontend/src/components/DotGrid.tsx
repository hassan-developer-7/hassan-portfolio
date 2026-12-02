"use client";

import { useEffect, useRef } from "react";

/**
 * Shared dot-grid canvas background.
 * Renders a static grid of small gold dots that fills its nearest
 * `position: relative` ancestor. Used in both Hero and Projects sections.
 */
export default function DotGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const draw = () => {
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);

      const gap  = 28;
      const cols = Math.ceil(width  / gap);
      const rows = Math.ceil(height / gap);

      for (let c = 0; c <= cols; c++) {
        for (let r = 0; r <= rows; r++) {
          ctx.beginPath();
          ctx.arc(c * gap, r * gap, 1, 0, Math.PI * 2);
          // #C5A46D (gold) at low opacity for a warm, luxury texture
          ctx.fillStyle = "rgba(197,164,109,0.15)";
          ctx.fill();
        }
      }
    };

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      draw();
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full pointer-events-none select-none"
      aria-hidden="true"
    />
  );
}
