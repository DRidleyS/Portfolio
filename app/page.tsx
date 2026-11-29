import Image from "next/image";
import Frame from "@/components/Frame";
import Ladder from "@/components/Ladder";
import Rfi from "@/components/Rfi";
import Email from "@/components/Email";
import { PartDrawing, PhaseBoard } from "@/components/Figures";
import {
  approvals,
  clientWork,
  dorianDesigns,
  equipment,
  generalNotes,
  harness,
  links,
  revisions,
  sighthounds,
  type Detail,
} from "@/lib/content";

function Dim({ children, ext }: { children: React.ReactNode; ext?: boolean }) {
  return (
    <div className={`dim${ext ? " dim--ext" : ""}`} aria-hidden>
      <i />
      <span>{children}</span>
      <i />
    </div>
  );
}

function SheetHead({
  no,
  title,
  meta,
}: {
  no: string;
  title: string;
  meta: React.ReactNode;
}) {
  return (
    <header className="sh">
      <span className="sh__no">{no}</span>
      <h2 className="sh__title">{title}</h2>
      <p className="sh__meta tag">{meta}</p>
    </header>
  );
}

function Bubble({ n, sheet }: { n: string; sheet: string }) {
  return (
    <span className="bubble" aria-hidden>
      <b>{n}</b>
      <span>{sheet}</span>
    </span>
  );
}

function DetailBlock({
  d,
  flip,
  fig,
}: {
  d: Detail;
  flip?: boolean;
  fig?: React.ReactNode;
}) {
  const cls = [
    "detail",
    d.img || fig ? (flip ? "detail--flip" : "") : "detail--text",
  ].join(" ");
  return (
    <article className={cls}>
      {d.img ? (
        <figure className="detail__fig">
          <div className="detail__shot">
            <Image
              src={d.img.src}
              alt={d.img.alt}
              width={d.img.w}
              height={d.img.h}
              sizes="(max-width: 860px) 94vw, 44vw"
            />
          </div>
          <Dim>{d.urlLabel}</Dim>
        </figure>
      ) : fig ? (
        <div className="detail__fig">{fig}</div>
      ) : (
        <div className="detail__fig">
          <p className="tag dimtext">{d.stack}</p>
          {d.redline && <p className="hand margin-note">{d.redline}</p>}
        </div>
      )}
      <div>
        <header className="detail__head">
          <Bubble n={d.n} sheet={d.sheet} />
          <div>
            <h3 className="detail__title">{d.title}</h3>
            <p className="detail__kind tag">{d.kind}</p>
          </div>
        </header>
        <p className="detail__what">{d.what}</p>
        <ol className="keynotes">
          {d.notes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ol>
        <footer className="detail__foot">
          {d.img || fig ? (
            <span className="tag dimtext">{d.stack}</span>
          ) : (
            <span />
          )}
          {d.url && (
            <a className="detail__link yl" href={d.url} rel="noopener">
              {d.urlLabel} ↗
            </a>
          )}
        </footer>
      </div>
    </article>
  );
}

export default function Page() {
  const now = new Date();
  const issued = now.toISOString().slice(0, 10);
  const rfiNo = `${String(now.getUTCFullYear()).slice(2)}-${String(now.getUTCMonth() + 1).padStart(2, "0")}${String(now.getUTCDate()).padStart(2, "0")}`;

  return (
    <>
      <Frame issued={issued} />
      <main className="set">
        {/* ------------------------------------------------ G-001 */}
        <section className="sheet cover" id="g-001" aria-label="Cover sheet">
          <div className="cover__top tag">
            <span>As-built set · Rev D</span>
            <span>38.98° N, 122.84° W</span>
          </div>

          <div className="cover__namewrap">
            <h1 className="cover__name">
              <span>Dorian</span>
              <span>Ridley-Smith</span>
            </h1>
            <Dim ext>Wire → CAD → code · 2018 to present</Dim>
          </div>

          <div className="cover__body">
            <div>
              <p className="struck">
                <s>Performance-driven software engineer</s>
                <span className="hand">says nothing. see below</span>
              </p>
              <p className="lede">
                I spent seven years wiring control panels and running solar and
                battery crews, nearly four of them as foreman. Now I build
                full-stack web apps, a multiplayer Unreal Engine 5 game, and the
                AI agent harness behind both.
              </p>
              <div className="cover__cta" style={{ marginTop: 30 }}>
                <a className="yl" href="#a-201">
                  See the work
                </a>
                <a className="yl" href={links.resume}>
                  Résumé (PDF)
                </a>
                <a className="yl" href="#q-501">
                  Send an RFI
                </a>
              </div>
            </div>

            <div className="notes">
              <h3>General notes</h3>
              <ol>
                {generalNotes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ol>
            </div>
          </div>

          <div className="cover__foot">
            <table className="tbl" style={{ maxWidth: 620 }}>
              <caption>Revisions</caption>
              <thead>
                <tr>
                  <th>Rev</th>
                  <th>Date</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                {revisions.map((r) => (
                  <tr key={r.rev}>
                    <td>
                      <span className="delta">{r.rev}</span>
                    </td>
                    <td className="m">{r.date}</td>
                    <td>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="stamp" role="note">
              Issued for review
              <small>Open to full-time and contract work</small>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------ E-101 */}
        <section className="sheet" id="e-101" aria-label="Experience">
          <SheetHead
            no="E-101"
            title="Experience"
            meta={
              <>
                Ladder diagram
                <br />
                Read left to right, top to bottom
              </>
            }
          />
          <p className="lede">
            I used to read and draft these for a living. Each rung is a job. The
            coil at the end of one rung is the first contact on the next,
            because none of it would have switched on without the one before.
          </p>
          <Ladder />
        </section>

        {/* ------------------------------------------------ A-201 */}
        <section className="sheet" id="a-201" aria-label="Client work">
          <SheetHead
            no="A-201"
            title="Client work"
            meta={
              <>
                Details 1 to {clientWork.length}
                <br />
                All in production
              </>
            }
          />
          {clientWork.map((d, i) => (
            <DetailBlock key={d.title} d={d} flip={i % 2 === 1} />
          ))}
        </section>

        {/* ------------------------------------------------ M-301 */}
        <section className="sheet" id="m-301" aria-label="Sighthounds">
          <SheetHead
            no="M-301"
            title="Sighthounds"
            meta={
              <>
                Unreal Engine 5 · C++
                <br />
                In beta since 2026
              </>
            }
          />

          <article className="detail">
            <div className="detail__fig">
              <div className="readout">
                {sighthounds.readout.map((r) => (
                  <div key={r.l}>
                    <b>{r.v}</b>
                    <span className="tag">{r.l}</span>
                  </div>
                ))}
              </div>
              <p className="hand margin-note">
                one developer. count the commits.
              </p>
            </div>
            <div>
              <header className="detail__head">
                <Bubble n="1" sheet="M-301" />
                <div>
                  <h3 className="detail__title">The game</h3>
                  <p className="detail__kind tag">Multiplayer mech shooter</p>
                </div>
              </header>
              <p className="detail__what">{sighthounds.what}</p>
              <ol className="keynotes">
                {sighthounds.notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ol>
              <footer className="detail__foot">
                <span className="tag dimtext">{sighthounds.stack}</span>
              </footer>
            </div>
          </article>

          <DetailBlock
            flip
            fig={<PhaseBoard />}
            d={{
              n: "2",
              sheet: "M-301",
              title: "The phase-loop harness",
              kind: "Claude Code agent tooling",
              what: harness.what,
              notes: harness.notes,
              stack: harness.stack,
            }}
          />

          <DetailBlock
            fig={<PartDrawing />}
            d={{
              n: "3",
              sheet: "M-301",
              title: "Dorian Designs",
              kind: "CAD and print studio · launching Dec 2026",
              what: dorianDesigns.what,
              notes: [],
              stack: dorianDesigns.stack,
              url: dorianDesigns.url,
              urlLabel: dorianDesigns.urlLabel,
            }}
          />
        </section>

        {/* ------------------------------------------------ S-401 */}
        <section className="sheet" id="s-401" aria-label="Schedules">
          <SheetHead
            no="S-401"
            title="Schedules"
            meta={
              <>
                Equipment and approvals
                <br />
                Nothing listed that hasn&rsquo;t shipped
              </>
            }
          />
          <div className="sched">
            <table className="tbl tbl--hover">
              <caption>Equipment schedule</caption>
              <thead>
                <tr>
                  <th>Tag</th>
                  <th>Item</th>
                  <th>Used for</th>
                </tr>
              </thead>
              <tbody>
                {equipment.map((g) => (
                  <Group key={g.group} g={g} />
                ))}
              </tbody>
            </table>

            <div>
              <table className="tbl tbl--hover">
                <caption>Approvals</caption>
                <thead>
                  <tr>
                    <th>Authority</th>
                    <th>Approval</th>
                  </tr>
                </thead>
                <tbody>
                  {approvals.map((a) => (
                    <tr key={a.by}>
                      <td className="p">{a.by}</td>
                      <td>{a.what}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <figure className="detail__fig field">
                <div className="detail__shot">
                  <Image
                    src="/garage.jpg"
                    alt="Dorian leaning under the hood of a car in a garage at night"
                    width={1400}
                    height={829}
                    sizes="(max-width: 1080px) 94vw, 32vw"
                  />
                </div>
                <figcaption className="tag dimtext">
                  Fig. 1 · Field conditions, off the clock
                </figcaption>
                <p className="hand">the EFI cert, in practice</p>
              </figure>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------ Q-501 */}
        <section className="sheet" id="q-501" aria-label="Contact">
          <SheetHead
            no="Q-501"
            title="Request for information"
            meta={
              <>
                Contact
                <br />
                Lake County, CA · remote or on site
              </>
            }
          />
          <div className="rfi">
            <Rfi rfiNo={rfiNo} />
            <div>
              <p className="lede" style={{ marginBottom: 26 }}>
                On a job site, an RFI is how you ask the question before you
                build the wrong thing. Ask me one.
              </p>
              <div className="direct">
                <Email />
                <a href={links.github} rel="noopener">
                  <span className="tag dimtext">GitHub</span>
                  <b>github.com/dridleys</b>
                </a>
                <a href={links.linkedin} rel="noopener">
                  <span className="tag dimtext">LinkedIn</span>
                  <b>in/DorianRidley-Smith</b>
                </a>
                <a href={links.resume}>
                  <span className="tag dimtext">Résumé</span>
                  <b>One page, PDF</b>
                </a>
              </div>
            </div>
          </div>
          <footer className="endmark tag">
            <span>End of set</span>
            <span>Drawn, checked and built by D. Ridley-Smith</span>
          </footer>
        </section>
      </main>
    </>
  );
}

function Group({ g }: { g: (typeof equipment)[number] }) {
  return (
    <>
      <tr className="tbl__group">
        <td colSpan={3}>{g.group}</td>
      </tr>
      {g.rows.map((r) => (
        <tr key={r.tag}>
          <td className="m">{r.tag}</td>
          <td className="p">{r.item}</td>
          <td>{r.spec}</td>
        </tr>
      ))}
    </>
  );
}
