/* Drawn figures for details that have no screenshot. */

const board = [
  [
    "complete",
    "A1",
    "Harness ported. Every gate verified in the failing direction.",
  ],
  ["complete", "A2", "Recon: four read-only agents, 43 file:line findings."],
  ["complete", "B4", "Booking form limits, tested in both directions."],
  ["complete", "C1", "Rate limiter added. Watched it fire."],
  ["complete", "D1", "First push to production, verified live."],
] as const;

export function PhaseBoard() {
  return (
    <figure className="board">
      <figcaption className="tag">Phase board · excerpt</figcaption>
      <ol>
        {board.map(([status, id, text]) => (
          <li key={id}>
            <span className="board__st">[{status}]</span>
            <span className="board__id">{id}</span>
            <span className="board__tx">{text}</span>
          </li>
        ))}
      </ol>
      <p className="tag dimtext">
        starlet-tattoos / docs / PHASELOG.md · format is load-bearing, a hook
        parses it
      </p>
    </figure>
  );
}

/** A generic printed bracket, dimensioned the way a shop drawing would be. */
export function PartDrawing() {
  const hair = {
    stroke: "currentColor",
    strokeWidth: 1,
    fill: "none",
  } as const;
  const obj = {
    stroke: "currentColor",
    strokeWidth: 2.5,
    fill: "none",
    strokeLinejoin: "round",
  } as const;
  const cl = { ...hair, strokeDasharray: "14 3 3 3" } as const;
  const hid = { ...hair, strokeDasharray: "5 4" } as const;
  return (
    <figure className="part">
      <svg
        viewBox="0 0 440 290"
        role="img"
        aria-label="Dimensioned drawing of a printed mounting bracket"
      >
        <defs>
          <marker
            id="ar"
            viewBox="0 0 10 6"
            refX="10"
            refY="3"
            markerWidth="10"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M0 0 10 3 0 6z" fill="currentColor" />
          </marker>
        </defs>

        {/* front view */}
        <rect x="40" y="70" width="220" height="130" rx="14" {...obj} />
        <circle cx="84" cy="135" r="15" {...obj} />
        <circle cx="216" cy="135" r="15" {...obj} />
        <rect x="126" y="121" width="48" height="28" rx="14" {...obj} />
        <path d="M20 135H280M84 108v54M216 108v54M150 60v150" {...cl} />

        {/* side view */}
        <path d="M330 70h22v108h58v22h-80z" {...obj} />
        <path d="M330 120h22M330 150h22" {...hid} />
        <path d="M318 135h46" {...cl} />

        {/* dimensions */}
        <g
          fontFamily="var(--f-mono)"
          fontSize="10"
          fill="currentColor"
          textAnchor="middle"
        >
          <path d="M40 60V30M260 60V30" {...hair} />
          <path
            d="M40 38H260"
            {...hair}
            markerStart="url(#ar)"
            markerEnd="url(#ar)"
          />
          <rect x="128" y="30" width="44" height="16" fill="var(--paper)" />
          <text x="150" y="42">
            88.0
          </text>

          <path d="M84 210v36M216 210v36" {...hair} />
          <path
            d="M84 238H216"
            {...hair}
            markerStart="url(#ar)"
            markerEnd="url(#ar)"
          />
          <rect x="128" y="230" width="44" height="16" fill="var(--paper)" />
          <text x="150" y="242">
            52.0
          </text>

          <path d="M330 210v36M410 210v36" {...hair} />
          <path
            d="M330 238H410"
            {...hair}
            markerStart="url(#ar)"
            markerEnd="url(#ar)"
          />
          <rect x="352" y="230" width="36" height="16" fill="var(--paper)" />
          <text x="370" y="242">
            32.0
          </text>

          <path d="M227 124 250 96h44" {...hair} markerStart="url(#ar)" />
          <text x="274" y="89">
            2× ⌀6.4 THRU
          </text>

          <text x="150" y="278" letterSpacing="1.5">
            FRONT
          </text>
          <text x="370" y="278" letterSpacing="1.5">
            SIDE
          </text>
        </g>
      </svg>
      <figcaption className="tag dimtext">
        Fig. 3 · Typical bracket, mm · illustrative
      </figcaption>
    </figure>
  );
}
