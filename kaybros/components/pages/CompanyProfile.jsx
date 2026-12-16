"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import "./CompanyProfile.css";
import {
  company,
  pillars,
  services,
  sectorsIntro,
  sectors,
  howWeWork,
  contact,
} from "./companyProfileData";

/* ------------------------------------------------------------------ */
/* Small helpers                                                       */
/* ------------------------------------------------------------------ */

const pad = (n) => String(n).padStart(2, "0");

function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

// In-page anchor that scrolls smoothly (still works as a normal #link without JS).
function JumpLink({ to, className, children, onClick }) {
  return (
    <a
      href={`#${to}`}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        if (onClick) onClick();
        scrollToId(to);
      }}
    >
      {children}
    </a>
  );
}

const ICONS = {
  arrow: (
    <>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </>
  ),
  check: <path d="M20 6 9 17l-5-5" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  shield: (
    <>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  building: (
    <>
      <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
      <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
      <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
      <path d="M10 6h4" />
      <path d="M10 10h4" />
      <path d="M10 14h4" />
      <path d="M10 18h4" />
    </>
  ),
  mountain: <path d="m8 3 4 8 5-5 5 15H2L8 3z" />,
  chart: (
    <>
      <path d="M3 3v18h18" />
      <path d="m19 9-5 5-4-4-3 3" />
    </>
  ),
  phone: (
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  ),
  mail: (
    <>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  chat: <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />,
};

function Icon({ name, size = 22 }) {
  return (
    <svg
      className="kp-icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {ICONS[name]}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Sector card (expand / collapse)                                     */
/* ------------------------------------------------------------------ */

const SECTOR_PREVIEW = 3;

function SectorCard({ sector, index }) {
  const [open, setOpen] = useState(false);
  const total = sector.deliverables.length;
  const canToggle = total > SECTOR_PREVIEW;
  const items =
    open || !canToggle
      ? sector.deliverables
      : sector.deliverables.slice(0, SECTOR_PREVIEW);
  const listId = `kp-sector-list-${index}`;

  return (
    <article
      className="kp-sector"
      data-reveal
      style={{ "--kp-delay": `${(index % 3) * 80}ms` }}
    >
      <header className="kp-sector__head">
        <span className="kp-sector__num">{pad(index + 1)}</span>
        <h3 className="kp-sector__name">{sector.name}</h3>
      </header>

      <ol className="kp-sector__list" id={listId}>
        {items.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ol>

      {canToggle && (
        <button
          type="button"
          className="kp-sector__toggle"
          aria-expanded={open}
          aria-controls={listId}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Show less" : `Show all ${total} deliverables`}
          <Icon name="chevron" size={18} />
        </button>
      )}
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function CompanyProfile() {
  const rootRef = useRef(null);
  const tabRefs = useRef({});
  const [ready, setReady] = useState(false);

  const orderedIds = pillars.flatMap((p) => p.serviceIds);
  // Set default to 'data' if present, else fallback to first
  const defaultId = orderedIds.includes("data") ? "data" : orderedIds[0];
  const [activeId, setActiveId] = useState(defaultId);

  const active = services.find((s) => s.id === activeId);
  const activePillar = pillars.find((p) => p.serviceIds.includes(activeId));
  const serviceById = (id) => services.find((s) => s.id === id);

  // Page title
  useEffect(() => {
    document.title = "Company Profile | KAYBROS Spacialmetric Limited";
  }, []);

  useEffect(() => {
    const requestedServiceId = window.location.hash.slice(1);
    if (services.some((service) => service.id === requestedServiceId)) {
      setActiveId(requestedServiceId);
    }

    const frame = window.requestAnimationFrame(() => scrollToId("kp-panel"));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  // Fade-up on scroll (below-the-fold sections only)
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const items = root.querySelectorAll("[data-reveal]");

    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return undefined;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );

    items.forEach((el) => io.observe(el));
    const readyFrame = window.requestAnimationFrame(() => {
      setReady(true); // only hide reveal items once JS is definitely running
    });
    return () => {
      window.cancelAnimationFrame(readyFrame);
      io.disconnect();
    };
  }, []);

  // Tabs: arrow keys / Home / End
  const onTabKeyDown = (e) => {
    const n = orderedIds.length;
    const i = orderedIds.indexOf(activeId);
    let next;
    switch (e.key) {
      case "ArrowDown":
      case "ArrowRight":
        next = orderedIds[(i + 1) % n];
        break;
      case "ArrowUp":
      case "ArrowLeft":
        next = orderedIds[(i - 1 + n) % n];
        break;
      case "Home":
        next = orderedIds[0];
        break;
      case "End":
        next = orderedIds[n - 1];
        break;
      default:
        return;
    }
    e.preventDefault();
    setActiveId(next);
    const btn = tabRefs.current[next];
    if (btn) {
      btn.focus();
      btn.scrollIntoView({ block: "nearest", inline: "center" });
    }
  };

  return (
    <div ref={rootRef} className={`kp-page${ready ? " kp-js" : ""}`}>
      {/* ============================ HERO ============================ */}
      <section className="kp-hero" aria-labelledby="kp-hero-title">
        <div className="kp-container kp-hero__grid">
          <div className="kp-hero__copy">
            <p className="kp-eyebrow kp-rise" style={{ "--kp-delay": "0ms" }}>
              Company profile
            </p>

            <h1
              id="kp-hero-title"
              className="kp-h1 kp-rise"
              style={{ "--kp-delay": "80ms" }}
            >
              {company.tagline[0]}{" "}
              <span className="kp-accent">{company.tagline[1]}</span>
            </h1>

            <p className="kp-lead kp-rise" style={{ "--kp-delay": "160ms" }}>
              {company.heroText}
            </p>

            <div
              className="kp-hero__actions kp-rise"
              style={{ "--kp-delay": "240ms" }}
            >
              <Link href="/contact" className="kp-btn kp-btn--primary">
                Start a project <Icon name="arrow" size={20} />
              </Link>
              <JumpLink to="services" className="kp-btn kp-btn--ghost">
                Explore our services
              </JumpLink>
            </div>

            <ul className="kp-facts kp-rise" style={{ "--kp-delay": "320ms" }}>
              <li>
                <strong>{services.length}</strong>
                <span>service areas</span>
              </li>
              <li>
                <strong>{sectors.length}</strong>
                <span>sectors served</span>
              </li>
              <li>
                <strong>{howWeWork.stages.length}</strong>
                <span>delivery stages</span>
              </li>
            </ul>
          </div>

          <div className="kp-hero__visual kp-rise" style={{ "--kp-delay": "200ms" }}>
            <div className="kp-pillars">
              {pillars.map((p, i) => {
                const list = p.serviceIds.map((id) => serviceById(id).label);
                const shown = list.slice(0, 3);
                const rest = list.length - shown.length;
                return (
                  <a
                    key={p.id}
                    href="#services"
                    className={`kp-pillar kp-pillar--${p.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveId(p.serviceIds[0]);
                      scrollToId("services");
                    }}
                  >
                    <span className="kp-pillar__top">
                      <span className="kp-pillar__icon">
                        <Icon name={p.icon} size={26} />
                      </span>
                      <span className="kp-pillar__num">{pad(i + 1)}</span>
                    </span>
                    <h2 className="kp-pillar__name">{p.name}</h2>
                    <ul className="kp-pillar__list">
                      {shown.map((l) => (
                        <li key={l}>{l}</li>
                      ))}
                      {rest > 0 && (
                        <li className="kp-pillar__rest">+{rest} more</li>
                      )}
                    </ul>
                    <span className="kp-pillar__cta">
                      View services <Icon name="arrow" size={18} />
                    </span>
                  </a>
                );
              })}
            </div>

          </div>
        </div>
      </section>

      {/* ========================== OVERVIEW =========================== */}
      <section className="kp-section" id="overview" aria-labelledby="kp-overview-title">
        <div className="kp-container kp-overview">
          <div className="kp-overview__intro" data-reveal>
            <p className="kp-eyebrow">About us</p>
            <h2 id="kp-overview-title" className="kp-h2">
              Company overview
            </h2>
            <p className="kp-lead">{company.overview}</p>
          </div>

          <div className="kp-overview__cards">
            <article className="kp-card kp-card--vision" data-reveal>
              <h3 className="kp-card__title">Our vision</h3>
              <p>{company.vision}</p>
            </article>
            <article
              className="kp-card kp-card--mission"
              data-reveal
              style={{ "--kp-delay": "100ms" }}
            >
              <h3 className="kp-card__title">Our mission</h3>
              <p>{company.mission}</p>
            </article>
          </div>
        </div>

        <div className="kp-container">
          <div className="kp-values" data-reveal>
            <h3 className="kp-values__title">Our values</h3>
            <ul className="kp-values__list">
              {company.values.map((v) => (
                <li key={v}>
                  <Icon name="check" size={18} />
                  {v}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* =========================== SERVICES ========================== */}
      <section className="kp-section" id="services" aria-labelledby="kp-services-title">
        <div className="kp-container">
          <header className="kp-head" data-reveal>
            <p className="kp-eyebrow">What we do</p>
            <h2 id="kp-services-title" className="kp-h2">
              Our services
            </h2>
            <p className="kp-lead">
              {services.length} service areas across construction, geotechnical
              and mining, and consultancy.
            </p>
          </header>

          <div className="kp-tabs" data-reveal>
            <div
              className="kp-tabs__nav"
              role="tablist"
              aria-label="Service areas"
              aria-orientation="vertical"
              onKeyDown={onTabKeyDown}
            >
              {pillars.map((p) => (
                <div className="kp-tabs__group" role="presentation" key={p.id}>
                  <p className="kp-tabs__label" role="presentation">
                    {p.name}
                  </p>
                  {p.serviceIds.map((id) => {
                    const s = serviceById(id);
                    const selected = id === activeId;
                    return (
                      <button
                        key={id}
                        ref={(el) => {
                          tabRefs.current[id] = el;
                        }}
                        type="button"
                        role="tab"
                        id={`kp-tab-${id}`}
                        aria-selected={selected}
                        aria-controls="kp-panel"
                        tabIndex={selected ? 0 : -1}
                        className="kp-tab"
                        onClick={(e) => {
                          setActiveId(id);
                          e.currentTarget.scrollIntoView({
                            block: "nearest",
                            inline: "center",
                          });
                        }}
                      >
                        <span className="kp-tab__num">
                          {pad(orderedIds.indexOf(id) + 1)}
                        </span>
                        <span className="kp-tab__label">{s.label}</span>
                        <Icon name="arrow" size={18} />
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>

            <div
              key={active.id}
              id="kp-panel"
              className="kp-panel"
              role="tabpanel"
              aria-labelledby={`kp-tab-${active.id}`}
              tabIndex={0}
            >
              <p className="kp-panel__pillar">{activePillar.name}</p>
              <h3 className="kp-panel__title">{active.title}</h3>

              {active.intro.map((para) => (
                <p className="kp-panel__intro" key={para.slice(0, 40)}>
                  {para}
                </p>
              ))}

              {active.blocks.length > 0 && (
                <div className="kp-blocks">
                  {active.blocks.map((b, i) => (
                    <article className="kp-block" key={b.title}>
                      <span className="kp-block__num">{pad(i + 1)}</span>
                      <h4 className="kp-block__title">{b.title}</h4>
                      <p>{b.text}</p>
                    </article>
                  ))}
                </div>
              )}

              <div className="kp-deliver">
                <h4 className="kp-deliver__title">Typical deliverables</h4>
                <table className="kp-table">
                  <thead>
                    <tr>
                      <th scope="col">Work area</th>
                      <th scope="col">Typical outputs</th>
                    </tr>
                  </thead>
                  <tbody>
                    {active.deliverables.map((d) => (
                      <tr key={d.area}>
                        <th scope="row">{d.area}</th>
                        <td>{d.outputs}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================ SECTORS ========================== */}
      <section className="kp-section kp-section--tight" id="sectors" aria-labelledby="kp-sectors-title">
        <div className="kp-container">
          <header className="kp-head" data-reveal>
            <p className="kp-eyebrow">Where we work</p>
            <h2 id="kp-sectors-title" className="kp-h2">
              Sectors we serve
            </h2>
            <p className="kp-lead">{sectorsIntro}</p>
          </header>

          <div className="kp-sectors">
            {sectors.map((s, i) => (
              <SectorCard key={s.name} sector={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* =========================== PROCESS =========================== */}
      <section className="kp-process" id="process" aria-labelledby="kp-process-title">
        <div className="kp-container kp-process__grid">
          <div className="kp-process__intro" data-reveal>
            <p className="kp-eyebrow kp-eyebrow--lime">Our approach</p>
            <h2 id="kp-process-title" className="kp-h2 kp-h2--light">
              How we work
            </h2>
            <p className="kp-lead kp-lead--light">{howWeWork.intro}</p>
          </div>

          <ol className="kp-steps">
            {howWeWork.stages.map((s, i) => (
              <li
                key={s.title}
                className="kp-step"
                data-reveal
                style={{ "--kp-delay": `${i * 60}ms` }}
              >
                <span className="kp-step__num">{i + 1}</span>
                <div>
                  <h3 className="kp-step__title">{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="kp-container kp-process__extras">
          <article className="kp-note" data-reveal>
            <h3 className="kp-note__title">Illustrative assignments</h3>
            <ul className="kp-chips">
              {howWeWork.assignments.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </article>

          <article
            className="kp-note"
            data-reveal
            style={{ "--kp-delay": "100ms" }}
          >
            <h3 className="kp-note__title">Tender enquiries</h3>
            <p>{howWeWork.tender}</p>
            <Link href="/contact" className="kp-btn kp-btn--light">
              Contact us <Icon name="arrow" size={20} />
            </Link>
          </article>
        </div>
      </section>

      {/* ============================ CONTACT ========================== */}
      <section className="kp-section" id="contact" aria-labelledby="kp-contact-title">
        <div className="kp-container">
          <header className="kp-head" data-reveal>
            <p className="kp-eyebrow">Get in touch</p>
            <h2 id="kp-contact-title" className="kp-h2">
              Contact and partnerships
            </h2>
            <p className="kp-lead">{contact.intro}</p>
          </header>

          <div className="kp-contact">
            <article
              className="kp-brief"
              data-reveal
              style={{ "--kp-delay": "120ms" }}
            >
              <span className="kp-brief__icon">
                <Icon name="chat" size={26} />
              </span>
              <h3 className="kp-brief__title">{contact.briefTitle}</h3>
              <p>{contact.briefText}</p>
              <ul className="kp-brief__list">
                {contact.briefChecklist.map((item) => (
                  <li key={item}>
                    <Icon name="check" size={18} />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="kp-btn kp-btn--primary"
              >
                Send your brief <Icon name="arrow" size={20} />
              </Link>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
