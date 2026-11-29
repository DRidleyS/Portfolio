"use client";

import { useEffect, useRef } from "react";
import { rungs } from "@/lib/content";

/**
 * Experience drawn as a ladder diagram. Each rung's coil is a contact on the
 * next rung, the way a control relay is cross-referenced on a real drawing.
 * Scrolling yellow-lines each rung, as you would when checking a circuit.
 */
export default function Ladder() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = root.current?.querySelectorAll<HTMLElement>(".rung");
    if (!els) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-live");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -32% 0px", threshold: 0.2 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="ladder" ref={root}>
      <div className="ladder__head" aria-hidden>
        <i />
        <div>
          <span>L1</span>
          <span>N</span>
        </div>
      </div>
      <ol>
        {rungs.map((r) => (
          <li className="rung" key={r.no}>
            <span className="rung__no" aria-hidden>
              {r.no}
            </span>
            <div className="rung__body">
              <div className="rung__wire" aria-hidden>
                <span className="rung__seg" />
                {r.contacts.map((c) => (
                  <span key={c.label} style={{ display: "contents" }}>
                    <span className="contact">
                      <span className="contact__label">{c.label}</span>
                      <span className="contact__sym" />
                      {c.ref && <span className="contact__ref">({c.ref})</span>}
                    </span>
                    <span className="rung__seg" />
                  </span>
                ))}
                <span className="rung__seg rung__seg--long" />
                <span className="coil">
                  <span className="coil__label">{r.coil.label}</span>
                  <span className="coil__sym" />
                  <span className="coil__ref">({r.coil.ref})</span>
                </span>
                <span className="rung__seg" />
              </div>
              <div className="rung__desc">
                <div>
                  <h3 className="rung__role">{r.role}</h3>
                  <p className="rung__where tag">
                    {r.when}
                    <br />
                    {r.where}
                  </p>
                </div>
                <div>
                  <ul>
                    {r.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  {r.jobs && (
                    <dl className="jobs">
                      {r.jobs.map((j) => (
                        <div key={j.who}>
                          <dt>
                            {j.who}
                            <span className="tag">{j.where}</span>
                          </dt>
                          <dd>{j.what}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>
              </div>
            </div>
          </li>
        ))}
      </ol>
      <div className="legend tag" aria-hidden>
        <div>
          <span className="contact__sym" /> Contact
        </div>
        <div>
          <span className="coil__sym" /> Coil
        </div>
        <div>(101) Cross-reference</div>
      </div>
    </div>
  );
}
