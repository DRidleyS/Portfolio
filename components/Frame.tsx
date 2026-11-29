"use client";

import { useEffect, useRef, useState } from "react";
import { Eraser, Menu, Pencil, X } from "lucide-react";
import { sheets, links } from "@/lib/content";
import Ext, { ico } from "@/components/Ext";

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
  const track = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLDivElement>(null);
  const [marks, setMarks] = useState(0);
  const [touchDraw, setTouchDraw] = useState(false);

  // Markup: stroke count comes from <Markup />, mode and clear go back to it.
  useEffect(() => {
    const onCount = (e: Event) => setMarks((e as CustomEvent).detail);
    window.addEventListener("markup:count", onCount);
    return () => window.removeEventListener("markup:count", onCount);
  }, []);
  const clearMarks = () => window.dispatchEvent(new Event("markup:clear"));
  const toggleTouchDraw = () => {
    const next = !touchDraw;
    setTouchDraw(next);
    window.dispatchEvent(new CustomEvent("markup:mode", { detail: next }));
  };

  // Scroll position marker, replacing the native scrollbar. It rides the
  // left sheet border and can be dragged with a mouse.
  useEffect(() => {
    const t = track.current;
    const th = thumb.current;
    if (!t || !th) return;
    let raf = 0;
    const doc = document.documentElement;
    const place = () => {
      raf = 0;
      const range = doc.scrollHeight - window.innerHeight;
      const h = Math.max(
        36,
        (window.innerHeight / doc.scrollHeight) * t.clientHeight,
      );
      const y = range > 0 ? (window.scrollY / range) * (t.clientHeight - h) : 0;
      th.style.height = `${h}px`;
      th.style.transform = `translateY(${y}px)`;
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(place);
    };
    const seek = (e: PointerEvent) => {
      const r = t.getBoundingClientRect();
      const h = th.offsetHeight;
      const f = Math.min(
        1,
        Math.max(0, (e.clientY - r.top - h / 2) / (r.height - h)),
      );
      window.scrollTo({
        top: f * (doc.scrollHeight - window.innerHeight),
        behavior: "instant" as ScrollBehavior,
      });
    };
    const down = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      t.setPointerCapture(e.pointerId);
      seek(e);
    };
    const drag = (e: PointerEvent) => {
      if (t.hasPointerCapture(e.pointerId)) seek(e);
    };
    place();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    const ro = new ResizeObserver(queue);
    ro.observe(document.body);
    t.addEventListener("pointerdown", down);
    t.addEventListener("pointermove", drag);
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      ro.disconnect();
      t.removeEventListener("pointerdown", down);
      t.removeEventListener("pointermove", drag);
      cancelAnimationFrame(raf);
    };
  }, []);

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
      <div className="frame__scroll" ref={track} aria-hidden>
        <div className="frame__thumb" ref={thumb} />
      </div>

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
            <span className="tb__label">Markup</span>
            <button
              className="tb__clear tb__val"
              type="button"
              onClick={clearMarks}
              disabled={marks === 0}
            >
              <Eraser {...ico} size={13} />
              {marks === 0 ? "Drag to draw" : `Erase ${marks}`}
            </button>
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
            <Ext className="yl" href={links.resume}>
              Résumé
            </Ext>
            <Ext className="yl" href={links.github}>
              GitHub
            </Ext>
            <Ext className="yl" href={links.linkedin}>
              LinkedIn
            </Ext>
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
          {open ? <X {...ico} size={22} /> : <Menu {...ico} size={22} />}
          <span className="sr">{open ? "Close index" : "Sheet index"}</span>
        </button>
        <button
          className="tb__pencil"
          type="button"
          aria-pressed={touchDraw}
          onClick={toggleTouchDraw}
        >
          <Pencil {...ico} size={20} />
          <span className="sr">Markup mode</span>
        </button>
        {marks > 0 && (
          <button
            className="tb__pencil tb__erase"
            type="button"
            onClick={clearMarks}
          >
            <Eraser {...ico} size={20} />
            <span className="sr">Erase markup</span>
          </button>
        )}
      </header>
    </div>
  );
}
