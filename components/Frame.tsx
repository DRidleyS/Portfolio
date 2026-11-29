"use client";

import { useEffect, useRef, useState } from "react";
import { sheets, links } from "@/lib/content";

const COLS = ["1", "2", "3", "4", "5", "6", "7", "8"];
const ROWS = ["A", "B", "C", "D", "E", "F"];

/**
 * The sheet border, zone marks and title block. Fixed to the viewport; the
 * title block is the site navigation and always names the sheet in view.
 */
export default function Frame({ issued }: { issued: string }) {
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState(false);
  const xy = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const els = sheets
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const i = sheets.findIndex((s) => s.id === e.target.id);
            if (i >= 0) setCurrent(i);
          }
        }
      },
      // a thin band across the upper-middle of the viewport decides the sheet
      { rootMargin: "-38% 0px -58% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (!xy.current) return;
        const x = (e.clientX / 96).toFixed(2).padStart(5, "0");
        const y = ((e.clientY + window.scrollY) / 96)
          .toFixed(2)
          .padStart(6, "0");
        xy.current.textContent = `${x}, ${y}`;
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const sheet = sheets[current];

  return (
    <div className="frame">
      <div className="frame__mask" />
      <div className="frame__zones frame__zones--top" aria-hidden>
        {COLS.map((c) => (
          <span key={c}>{c}</span>
        ))}
      </div>
      <div className="frame__zones frame__zones--bottom" aria-hidden>
        {COLS.map((c) => (
          <span key={c}>{c}</span>
        ))}
      </div>
      <div className="frame__zones frame__zones--left" aria-hidden>
        {ROWS.map((r) => (
          <span key={r}>{r}</span>
        ))}
      </div>
      <div className="frame__zones frame__zones--right" aria-hidden>
        {ROWS.map((r) => (
          <span key={r}>{r}</span>
        ))}
      </div>
      <div className="frame__border" />

      <header className={`tb${open ? " is-open" : ""}`}>
        <div className="tb__cell tb__cell--id">
          <span className="tb__label">Drawn by</span>
          <a className="tb__name" href="#g-001">
            Dorian
            <br />
            Ridley-Smith
          </a>
          <p className="tb__sub">
            Software · CAD · Controls
            <br />
            Lake County, California
          </p>
        </div>

        <nav
          className="tb__cell tb__index"
          id="sheet-index"
          aria-label="Sheet index"
        >
          <span className="tb__label">Sheet index</span>
          <ol>
            {sheets.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={i === current ? "true" : undefined}
                  onClick={() => setOpen(false)}
                >
                  <span className="no">{s.no}</span>
                  <span className="ti">{s.nav}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="tb__cell tb__grid">
          <div>
            <span className="tb__label">Issued</span>
            <span className="tb__val">{issued}</span>
          </div>
          <div>
            <span className="tb__label">Scale</span>
            <span className="tb__val">1:1</span>
          </div>
          <div>
            <span className="tb__label">Rev</span>
            <span className="tb__val">D</span>
          </div>
          <div>
            <span className="tb__label">Cursor, in</span>
            <span className="tb__val" ref={xy}>
              00.00, 000.00
            </span>
          </div>
        </div>

        <div className="tb__cell tb__cell--links">
          <span className="tb__label">Reference documents</span>
          <div className="tb__links">
            <a className="yl" href={links.resume}>
              Résumé
            </a>
            <a className="yl" href={links.github} rel="noopener">
              GitHub
            </a>
            <a className="yl" href={links.linkedin} rel="noopener">
              LinkedIn
            </a>
          </div>
        </div>

        <div className="tb__cell tb__cell--sheet">
          <span className="tb__label">Sheet no.</span>
          <div className="tb__sheet">
            <span className="tb__sheetno" aria-live="polite">
              {sheet.no}
            </span>
            <span className="tb__of">
              <span>{sheet.nav}</span>
              <span>
                {current + 1} of {sheets.length}
              </span>
            </span>
          </div>
        </div>

        <button
          className="tb__menu"
          type="button"
          aria-expanded={open}
          aria-controls="sheet-index"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Index"}
        </button>
      </header>
    </div>
  );
}
