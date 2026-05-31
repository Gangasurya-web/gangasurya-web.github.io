import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Gangasurya — Senior Workday Consultant" },
      {
        name: "description",
        content:
          "Portfolio of a Supply Chain Systems Engineer specializing in Workday and SAP S/4HANA implementations and enterprise process transformation.",
      },
      { property: "og:title", content: "Gangasurya — Senior Workday Consultant" },
      {
        property: "og:description",
        content:
          "Architecting enterprise workflows through Workday & SAP. ERP implementations, demand planning, and supply chain transformation.",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Syne:wght@500;700;800&family=DM+Mono:wght@300;400;500&display=swap",
      },
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  useEffect(() => {
    // Section reveal + heading stagger
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    document.querySelectorAll<HTMLElement>(".reveal").forEach((el) => revealObserver.observe(el));

    // Skill bar animation
    const skillObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const bar = entry.target as HTMLElement;
            const value = bar.getAttribute("data-value") || "0";
            bar.style.width = value + "%";
            skillObserver.unobserve(bar);
          }
        });
      },
      { threshold: 0.3 },
    );
    document.querySelectorAll<HTMLElement>(".bar-fill").forEach((el) => skillObserver.observe(el));

    // Smooth scroll for nav
    const handleNavClick = (e: Event) => {
      const target = e.currentTarget as HTMLAnchorElement;
      const href = target.getAttribute("href");
      if (href && href.startsWith("#")) {
        e.preventDefault();
        const el = document.querySelector(href);
        el?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
    const links = document.querySelectorAll<HTMLAnchorElement>(".nav-link");
    links.forEach((l) => l.addEventListener("click", handleNavClick));

    return () => {
      revealObserver.disconnect();
      skillObserver.disconnect();
      links.forEach((l) => l.removeEventListener("click", handleNavClick));
    };
  }, []);

  return (
    <>
      <style>{`
        :root {
          --bg: #0f0f0f;
          --fg: #f5f5f5;
          --accent: #39ff14;
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body {
          background: var(--bg);
          color: var(--fg);
          font-family: 'DM Mono', monospace;
          font-weight: 300;
          line-height: 1.6;
          cursor: crosshair;
        }
        a, button { cursor: crosshair; }
        h1, h2, h3, h4 { font-family: 'Syne', sans-serif; font-weight: 700; letter-spacing: -0.02em; line-height: 1.05; }

        /* Nav */
        .nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 50;
          display: flex; justify-content: space-between; align-items: center;
          padding: 1.25rem 2rem;
          background: rgba(15,15,15,0.6);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(245,245,245,0.06);
        }
        .nav-brand { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 1rem; letter-spacing: 0.02em; }
        .nav-brand span { color: var(--accent); }
        .nav-links { display: flex; gap: 2rem; list-style: none; }
        .nav-link {
          position: relative; color: var(--fg); text-decoration: none;
          font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.15em;
          padding-bottom: 4px;
        }
        .nav-link::after {
          content: ''; position: absolute; left: 0; bottom: 0;
          height: 1px; width: 100%; background: var(--accent);
          transform: scaleX(0); transform-origin: left;
          transition: transform 0.35s ease;
        }
        .nav-link:hover::after { transform: scaleX(1); }
        @media (max-width: 768px) { .nav-links { display: none; } }

        /* Layout */
        .container { max-width: 1280px; margin: 0 auto; padding: 0 2rem; }
        section { padding: 8rem 0; position: relative; }
        @media (max-width: 768px) { section { padding: 5rem 0; } .container { padding: 0 1.25rem; } }

        .eyebrow {
          font-size: 0.7rem; text-transform: uppercase; letter-spacing: 0.3em;
          color: var(--accent); margin-bottom: 1.5rem; display: inline-block;
        }
        .section-title { font-size: clamp(2rem, 4vw, 3.25rem); margin-bottom: 3rem; }

        /* Reveal */
        .reveal { opacity: 0; transform: translateY(24px); transition: opacity 0.8s ease, transform 0.8s ease; }
        .reveal.is-visible { opacity: 1; transform: translateY(0); }
        .reveal.delay-1 { transition-delay: 0.1s; }
        .reveal.delay-2 { transition-delay: 0.2s; }
        .reveal.delay-3 { transition-delay: 0.3s; }
        .reveal.delay-4 { transition-delay: 0.4s; }

        /* Hero */
        .hero { min-height: 100vh; display: flex; align-items: center; padding-top: 6rem; overflow: hidden; }
        .hero-grid-bg {
          position: absolute; inset: 0; z-index: 0; pointer-events: none;
          background-image:
            linear-gradient(rgba(57,255,20,0.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(57,255,20,0.07) 1px, transparent 1px);
          background-size: 60px 60px;
          mask-image: radial-gradient(ellipse at 30% 40%, black 30%, transparent 75%);
          -webkit-mask-image: radial-gradient(ellipse at 30% 40%, black 30%, transparent 75%);
          animation: gridShift 20s linear infinite;
        }
        @keyframes gridShift {
          from { background-position: 0 0, 0 0; }
          to { background-position: 60px 60px, 60px 60px; }
        }
        .hero-inner {
          position: relative; z-index: 1;
          display: grid; grid-template-columns: 1.6fr 1fr; gap: 4rem; align-items: center;
        }
        @media (max-width: 900px) { .hero-inner { grid-template-columns: 1fr; } }

        .hero h1 { font-size: clamp(2.75rem, 7vw, 5.5rem); margin-bottom: 1.5rem; }
        .hero h1 .accent { color: var(--accent); }
        .hero-role {
          font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.3em;
          color: var(--fg); opacity: 0.7; margin-bottom: 2rem;
        }
        .hero-tagline {
          font-family: 'Syne', sans-serif; font-weight: 500;
          font-size: clamp(1.1rem, 1.8vw, 1.5rem);
          max-width: 580px; margin-bottom: 2rem; opacity: 0.92;
        }
        .hero-bio { max-width: 560px; font-size: 0.92rem; opacity: 0.7; line-height: 1.8; }

        .hero-photo {
          aspect-ratio: 1/1; border-radius: 16px; overflow: hidden;
          border: 1px solid rgba(245,245,245,0.1);
          background:
            linear-gradient(135deg, rgba(57,255,20,0.08), transparent 60%),
            repeating-linear-gradient(45deg, #1a1a1a 0, #1a1a1a 2px, #141414 2px, #141414 4px);
          position: relative;
        }
        .hero-photo::after {
          content: 'PORTRAIT'; position: absolute; inset: 0;
          display: flex; align-items: center; justify-content: center;
          font-size: 0.7rem; letter-spacing: 0.4em; color: rgba(245,245,245,0.25);
        }

        /* Experience timeline */
        .timeline { position: relative; padding-left: 2rem; border-left: 1px solid rgba(245,245,245,0.12); }
        .tl-item { position: relative; padding-bottom: 3rem; }
        .tl-item:last-child { padding-bottom: 0; }
        .tl-item::before {
          content: ''; position: absolute; left: -2.4rem; top: 0.4rem;
          width: 10px; height: 10px; border-radius: 50%;
          background: var(--accent); box-shadow: 0 0 0 4px rgba(57,255,20,0.15);
        }
        .tl-date {
          font-size: 0.7rem; letter-spacing: 0.2em; text-transform: uppercase;
          color: var(--accent); margin-bottom: 0.5rem;
        }
        .tl-role { font-family: 'Syne', sans-serif; font-size: 1.35rem; font-weight: 700; margin-bottom: 0.25rem; }
        .tl-company { font-size: 0.85rem; opacity: 0.6; margin-bottom: 0.75rem; }
        .tl-desc { font-size: 0.9rem; opacity: 0.75; max-width: 640px; }

        /* Skills */
        .skills-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem 5rem; }
        @media (max-width: 768px) { .skills-grid { grid-template-columns: 1fr; gap: 3rem; } }
        .skill-cat-title {
          font-family: 'DM Mono', monospace; font-size: 0.7rem;
          text-transform: uppercase; letter-spacing: 0.3em;
          color: var(--accent); margin-bottom: 1.5rem;
        }
        .skill-row { margin-bottom: 1.5rem; }
        .skill-row:last-child { margin-bottom: 0; }
        .skill-meta {
          display: flex; justify-content: space-between;
          font-size: 0.78rem; letter-spacing: 0.05em; margin-bottom: 0.5rem;
        }
        .skill-meta span:last-child { color: var(--accent); }
        .bar-track { height: 2px; background: rgba(245,245,245,0.1); position: relative; overflow: hidden; }
        .bar-fill { height: 100%; width: 0; background: var(--accent); transition: width 1.4s cubic-bezier(.2,.7,.2,1); }

        /* Education */
        .edu-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
        @media (max-width: 768px) { .edu-grid { grid-template-columns: 1fr; } }
        .edu-card {
          border-left: 1px solid var(--accent);
          padding: 1.75rem 1.75rem 1.75rem 1.5rem;
          background: rgba(245,245,245,0.02);
          transition: transform 0.35s ease, box-shadow 0.35s ease, background 0.35s ease;
        }
        .edu-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 40px -10px rgba(57,255,20,0.15);
          background: rgba(245,245,245,0.04);
        }
        .edu-year { font-size: 0.7rem; letter-spacing: 0.3em; color: var(--accent); text-transform: uppercase; margin-bottom: 0.75rem; }
        .edu-degree { font-family: 'Syne', sans-serif; font-size: 1.2rem; font-weight: 700; margin-bottom: 0.4rem; }
        .edu-school { font-size: 0.85rem; opacity: 0.7; margin-bottom: 0.4rem; }
        .edu-field { font-size: 0.78rem; opacity: 0.5; }

        /* Contact */
        .contact-sub { max-width: 560px; opacity: 0.7; margin-bottom: 3rem; font-size: 0.95rem; }
        .contact-list { list-style: none; display: flex; flex-direction: column; gap: 1.25rem; }
        .contact-item {
          display: flex; align-items: center; gap: 1.25rem;
          padding: 1.25rem 0; border-bottom: 1px solid rgba(245,245,245,0.08);
          opacity: 0; transform: translateX(-30px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .contact-item.is-visible { opacity: 1; transform: translateX(0); }
        .contact-item.delay-1 { transition-delay: 0.1s; }
        .contact-item.delay-2 { transition-delay: 0.2s; }
        .contact-item.delay-3 { transition-delay: 0.3s; }
        .contact-icon {
          width: 36px; height: 36px; flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
          border: 1px solid var(--accent); color: var(--accent);
        }
        .contact-icon svg { width: 16px; height: 16px; }
        .contact-label { font-size: 0.65rem; letter-spacing: 0.3em; text-transform: uppercase; opacity: 0.5; margin-bottom: 0.2rem; }
        .contact-value { font-family: 'Syne', sans-serif; font-size: 1.15rem; color: var(--fg); text-decoration: none; }
        .contact-value:hover { color: var(--accent); }

        footer {
          padding: 2rem; text-align: center;
          font-size: 0.7rem; letter-spacing: 0.2em; text-transform: uppercase;
          opacity: 0.4; border-top: 1px solid rgba(245,245,245,0.06);
        }
      `}</style>

      <nav className="nav">
        <div className="nav-brand">A.MERCER<span>.</span></div>
        <ul className="nav-links">
          <li><a className="nav-link" href="#about">About</a></li>
          <li><a className="nav-link" href="#experience">Experience</a></li>
          <li><a className="nav-link" href="#skills">Skills</a></li>
          <li><a className="nav-link" href="#education">Education</a></li>
          <li><a className="nav-link" href="#contact">Contact</a></li>
        </ul>
      </nav>

      <header className="hero" id="about">
        <div className="hero-grid-bg" />
        <div className="container hero-inner">
          <div>
            <div className="hero-role reveal">Supply Chain Systems Engineer</div>
            <h1 className="reveal delay-1">
              Alex<br />Mercer<span className="accent">.</span>
            </h1>
            <p className="hero-tagline reveal delay-2">
              Architecting enterprise workflows through Workday &amp; SAP.
            </p>
            <p className="hero-bio reveal delay-3">
              Nine years leading global ERP rollouts and process redesigns for Fortune 500
              supply chains. Specialized in Workday Financials, SAP S/4HANA MM/WM, and
              cross-functional transformations that translate operational complexity into
              measurable throughput.
            </p>
          </div>
          <div className="hero-photo reveal delay-4" aria-hidden="true" />
        </div>
      </header>

      <section id="experience">
        <div className="container">
          <div className="eyebrow reveal">01 — Experience</div>
          <h2 className="section-title reveal delay-1">Selected engagements.</h2>
          <div className="timeline">
            <article className="tl-item reveal">
              <div className="tl-date">2022 — Present</div>
              <h3 className="tl-role">Senior Workday Consultant</h3>
              <div className="tl-company">Meridian Global Advisory</div>
              <p className="tl-desc">
                Lead architect on multi-region Workday Financials and Supply Chain Management
                deployments across manufacturing and retail clients with $2B+ revenue.
              </p>
            </article>
            <article className="tl-item reveal delay-1">
              <div className="tl-date">2019 — 2022</div>
              <h3 className="tl-role">SAP MM/WM Specialist</h3>
              <div className="tl-company">Northwind Logistics Group</div>
              <p className="tl-desc">
                Owned S/4HANA materials and warehouse management streams, redesigning
                procure-to-pay flows and cutting cycle time across 14 distribution centers.
              </p>
            </article>
            <article className="tl-item reveal delay-2">
              <div className="tl-date">2017 — 2019</div>
              <h3 className="tl-role">Supply Chain Analyst</h3>
              <div className="tl-company">Atlas Industrial Co.</div>
              <p className="tl-desc">
                Built demand forecasting models and inventory dashboards that reduced
                stockouts by 32% across the North American distribution network.
              </p>
            </article>
            <article className="tl-item reveal delay-3">
              <div className="tl-date">2015 — 2017</div>
              <h3 className="tl-role">Operations Associate</h3>
              <div className="tl-company">Veritas Manufacturing</div>
              <p className="tl-desc">
                Supported lean transformation programs on the plant floor, instrumenting
                KPI tracking and standard-work documentation across three production lines.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section id="skills">
        <div className="container">
          <div className="eyebrow reveal">02 — Capabilities</div>
          <h2 className="section-title reveal delay-1">What I deploy.</h2>
          <div className="skills-grid">
            <div className="reveal">
              <div className="skill-cat-title">ERP Platforms</div>
              {[
                ["Workday", 95],
                ["SAP S/4HANA", 90],
                ["Oracle SCM", 70],
              ].map(([name, val]) => (
                <div className="skill-row" key={name as string}>
                  <div className="skill-meta"><span>{name}</span><span>{val}%</span></div>
                  <div className="bar-track"><div className="bar-fill" data-value={val} /></div>
                </div>
              ))}
            </div>
            <div className="reveal delay-1">
              <div className="skill-cat-title">Supply Chain</div>
              {[
                ["Demand Planning", 85],
                ["Inventory Optimization", 80],
                ["Procurement", 88],
              ].map(([name, val]) => (
                <div className="skill-row" key={name as string}>
                  <div className="skill-meta"><span>{name}</span><span>{val}%</span></div>
                  <div className="bar-track"><div className="bar-fill" data-value={val} /></div>
                </div>
              ))}
            </div>
            <div className="reveal delay-2">
              <div className="skill-cat-title">Technical</div>
              {[
                ["SQL", 75],
                ["Python", 65],
                ["Power BI", 80],
                ["REST APIs", 70],
              ].map(([name, val]) => (
                <div className="skill-row" key={name as string}>
                  <div className="skill-meta"><span>{name}</span><span>{val}%</span></div>
                  <div className="bar-track"><div className="bar-fill" data-value={val} /></div>
                </div>
              ))}
            </div>
            <div className="reveal delay-3">
              <div className="skill-cat-title">Methodologies</div>
              {[
                ["Agile / Scrum", 85],
                ["Lean Six Sigma", 78],
                ["Change Management", 82],
              ].map(([name, val]) => (
                <div className="skill-row" key={name as string}>
                  <div className="skill-meta"><span>{name}</span><span>{val}%</span></div>
                  <div className="bar-track"><div className="bar-fill" data-value={val} /></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="education">
        <div className="container">
          <div className="eyebrow reveal">03 — Education</div>
          <h2 className="section-title reveal delay-1">Foundations.</h2>
          <div className="edu-grid">
            <article className="edu-card reveal">
              <div className="edu-year">2015</div>
              <h3 className="edu-degree">M.S. Supply Chain Management</h3>
              <div className="edu-school">Massachusetts Institute of Technology</div>
              <div className="edu-field">Operations Research &amp; Logistics Systems</div>
            </article>
            <article className="edu-card reveal delay-1">
              <div className="edu-year">2013</div>
              <h3 className="edu-degree">B.S. Industrial Engineering</h3>
              <div className="edu-school">Purdue University</div>
              <div className="edu-field">Systems Engineering &amp; Process Optimization</div>
            </article>
            <article className="edu-card reveal delay-2">
              <div className="edu-year">2021</div>
              <h3 className="edu-degree">Workday Pro Certification</h3>
              <div className="edu-school">Workday Inc.</div>
              <div className="edu-field">Financial Management &amp; SCM Modules</div>
            </article>
            <article className="edu-card reveal delay-3">
              <div className="edu-year">2020</div>
              <h3 className="edu-degree">SAP S/4HANA Certified Consultant</h3>
              <div className="edu-school">SAP SE</div>
              <div className="edu-field">Materials &amp; Warehouse Management</div>
            </article>
          </div>
        </div>
      </section>

      <section id="contact">
        <div className="container">
          <div className="eyebrow reveal">04 — Contact</div>
          <h2 className="section-title reveal delay-1">Let's Connect.</h2>
          <p className="contact-sub reveal delay-2">
            Open to consulting engagements and full-time roles in supply chain transformation.
          </p>
          <ul className="contact-list">
            <li className="contact-item reveal delay-1">
              <div className="contact-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 5h18v14H3z" />
                  <path d="M3 5l9 8 9-8" />
                </svg>
              </div>
              <div>
                <div className="contact-label">Email</div>
                <a className="contact-value" href="mailto:alex.mercer@email.com">alex.mercer@email.com</a>
              </div>
            </li>
            <li className="contact-item reveal delay-2">
              <div className="contact-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92V21a1 1 0 0 1-1.09 1A19.86 19.86 0 0 1 2 3.09 1 1 0 0 1 3 2h4.09a1 1 0 0 1 1 .75l1 4a1 1 0 0 1-.29 1L7.21 9.21a16 16 0 0 0 7.58 7.58l1.46-1.59a1 1 0 0 1 1-.29l4 1a1 1 0 0 1 .75 1z" />
                </svg>
              </div>
              <div>
                <div className="contact-label">Phone</div>
                <a className="contact-value" href="tel:+15550000000">+1 (555) 000-0000</a>
              </div>
            </li>
            <li className="contact-item reveal delay-3">
              <div className="contact-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h4v16H4zM6 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM10 8h4v2a4 4 0 0 1 8 0v10h-4v-9a2 2 0 0 0-4 0v9h-4z" />
                </svg>
              </div>
              <div>
                <div className="contact-label">LinkedIn</div>
                <a className="contact-value" href="https://linkedin.com/in/alexmercer" target="_blank" rel="noreferrer">linkedin.com/in/alexmercer</a>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <footer>© 2026 Surya Satyawada — All systems engineered.</footer>
    </>
  );
}
