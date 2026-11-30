"use client";

import { useEffect, useRef } from "react";

const SKIP =
  "a, button, input, textarea, select, label, .tb, .frame__scroll, .greeter";

function pathFrom(pts: number[][]) {
  if (pts.length === 1) {
    const [x, y] = pts[0];
    return `M${x} ${y}l0.1 0.1`;
  }
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2;
    const my = (pts[i][1] + pts[i + 1][1]) / 2;
    d += `Q${pts[i][0]} ${pts[i][1]} ${mx.toFixed(1)} ${my.toFixed(1)}`;
  }
  const last = pts[pts.length - 1];
  return `${d}L${last[0]} ${last[1]}`;
}

/**
 * Red-pencil markup. Visitors can draw anywhere on the sheets; strokes live in
 * the DOM only, so they are gone on reload. A mouse or pen draws by dragging.
 * Touch draws only while markup mode is switched on from the title block, so
 * a finger still scrolls by default.
 */
export default function Markup() {
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    let touchMode = false;
    let path: SVGPathElement | null = null;
    let pts: number[][] = [];
    let id = -1;

    const announce = () =>
      window.dispatchEvent(
        new CustomEvent("markup:count", { detail: el.childElementCount }),
      );

    const at = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      return [
        Math.round((e.clientX - r.left) * 10) / 10,
        Math.round((e.clientY - r.top) * 10) / 10,
      ];
    };

    const down = (e: PointerEvent) => {
      if (e.button !== 0 || path) return;
      if (e.pointerType === "touch" && !touchMode) return;
      if ((e.target as Element).closest?.(SKIP)) return;
      e.preventDefault();
      id = e.pointerId;
      pts = [at(e)];
      path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", pathFrom(pts));
      el.appendChild(path);
      document.documentElement.classList.add("is-marking");
    };

    const move = (e: PointerEvent) => {
      if (!path || e.pointerId !== id) return;
      const p = at(e);
      const q = pts[pts.length - 1];
      if (Math.hypot(p[0] - q[0], p[1] - q[1]) < 1.5) return;
      pts.push(p);
      path.setAttribute("d", pathFrom(pts));
    };

    const up = (e: PointerEvent) => {
      if (!path || e.pointerId !== id) return;
      path = null;
      document.documentElement.classList.remove("is-marking");
      announce();
    };

    const clear = () => {
      el.replaceChildren();
      announce();
    };
    const mode = (e: Event) => {
      touchMode = !!(e as CustomEvent).detail;
      document.documentElement.classList.toggle("markup-touch", touchMode);
    };

    window.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    window.addEventListener("markup:clear", clear);
    window.addEventListener("markup:mode", mode);
    return () => {
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      window.removeEventListener("markup:clear", clear);
      window.removeEventListener("markup:mode", mode);
    };
  }, []);

  return <svg className="markup" ref={svg} aria-hidden />;
}
