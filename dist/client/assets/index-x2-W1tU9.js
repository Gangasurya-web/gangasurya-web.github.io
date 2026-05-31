import{r as o,j as e}from"./index-C1T_G8q3.js";function m(){return o.useEffect(()=>{const a=new IntersectionObserver(i=>{i.forEach(r=>{r.isIntersecting&&(r.target.classList.add("is-visible"),a.unobserve(r.target))})},{threshold:.12});document.querySelectorAll(".reveal").forEach(i=>a.observe(i));const s=new IntersectionObserver(i=>{i.forEach(r=>{if(r.isIntersecting){const t=r.target,c=t.getAttribute("data-value")||"0";t.style.width=c+"%",s.unobserve(t)}})},{threshold:.3});document.querySelectorAll(".bar-fill").forEach(i=>s.observe(i));const n=i=>{const t=i.currentTarget.getAttribute("href");t&&t.startsWith("#")&&(i.preventDefault(),document.querySelector(t)?.scrollIntoView({behavior:"smooth",block:"start"}))},l=document.querySelectorAll(".nav-link");return l.forEach(i=>i.addEventListener("click",n)),()=>{a.disconnect(),s.disconnect(),l.forEach(i=>i.removeEventListener("click",n))}},[]),e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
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
      `}),e.jsxs("nav",{className:"nav",children:[e.jsxs("div",{className:"nav-brand",children:["A.MERCER",e.jsx("span",{children:"."})]}),e.jsxs("ul",{className:"nav-links",children:[e.jsx("li",{children:e.jsx("a",{className:"nav-link",href:"#about",children:"About"})}),e.jsx("li",{children:e.jsx("a",{className:"nav-link",href:"#experience",children:"Experience"})}),e.jsx("li",{children:e.jsx("a",{className:"nav-link",href:"#skills",children:"Skills"})}),e.jsx("li",{children:e.jsx("a",{className:"nav-link",href:"#education",children:"Education"})}),e.jsx("li",{children:e.jsx("a",{className:"nav-link",href:"#contact",children:"Contact"})})]})]}),e.jsxs("header",{className:"hero",id:"about",children:[e.jsx("div",{className:"hero-grid-bg"}),e.jsxs("div",{className:"container hero-inner",children:[e.jsxs("div",{children:[e.jsx("div",{className:"hero-role reveal",children:"Supply Chain Systems Engineer"}),e.jsxs("h1",{className:"reveal delay-1",children:["Alex",e.jsx("br",{}),"Mercer",e.jsx("span",{className:"accent",children:"."})]}),e.jsx("p",{className:"hero-tagline reveal delay-2",children:"Architecting enterprise workflows through Workday & SAP."}),e.jsx("p",{className:"hero-bio reveal delay-3",children:"Nine years leading global ERP rollouts and process redesigns for Fortune 500 supply chains. Specialized in Workday Financials, SAP S/4HANA MM/WM, and cross-functional transformations that translate operational complexity into measurable throughput."})]}),e.jsx("div",{className:"hero-photo reveal delay-4","aria-hidden":"true"})]})]}),e.jsx("section",{id:"experience",children:e.jsxs("div",{className:"container",children:[e.jsx("div",{className:"eyebrow reveal",children:"01 — Experience"}),e.jsx("h2",{className:"section-title reveal delay-1",children:"Selected engagements."}),e.jsxs("div",{className:"timeline",children:[e.jsxs("article",{className:"tl-item reveal",children:[e.jsx("div",{className:"tl-date",children:"2022 — Present"}),e.jsx("h3",{className:"tl-role",children:"Senior Workday Consultant"}),e.jsx("div",{className:"tl-company",children:"Meridian Global Advisory"}),e.jsx("p",{className:"tl-desc",children:"Lead architect on multi-region Workday Financials and Supply Chain Management deployments across manufacturing and retail clients with $2B+ revenue."})]}),e.jsxs("article",{className:"tl-item reveal delay-1",children:[e.jsx("div",{className:"tl-date",children:"2019 — 2022"}),e.jsx("h3",{className:"tl-role",children:"SAP MM/WM Specialist"}),e.jsx("div",{className:"tl-company",children:"Northwind Logistics Group"}),e.jsx("p",{className:"tl-desc",children:"Owned S/4HANA materials and warehouse management streams, redesigning procure-to-pay flows and cutting cycle time across 14 distribution centers."})]}),e.jsxs("article",{className:"tl-item reveal delay-2",children:[e.jsx("div",{className:"tl-date",children:"2017 — 2019"}),e.jsx("h3",{className:"tl-role",children:"Supply Chain Analyst"}),e.jsx("div",{className:"tl-company",children:"Atlas Industrial Co."}),e.jsx("p",{className:"tl-desc",children:"Built demand forecasting models and inventory dashboards that reduced stockouts by 32% across the North American distribution network."})]}),e.jsxs("article",{className:"tl-item reveal delay-3",children:[e.jsx("div",{className:"tl-date",children:"2015 — 2017"}),e.jsx("h3",{className:"tl-role",children:"Operations Associate"}),e.jsx("div",{className:"tl-company",children:"Veritas Manufacturing"}),e.jsx("p",{className:"tl-desc",children:"Supported lean transformation programs on the plant floor, instrumenting KPI tracking and standard-work documentation across three production lines."})]})]})]})}),e.jsx("section",{id:"skills",children:e.jsxs("div",{className:"container",children:[e.jsx("div",{className:"eyebrow reveal",children:"02 — Capabilities"}),e.jsx("h2",{className:"section-title reveal delay-1",children:"What I deploy."}),e.jsxs("div",{className:"skills-grid",children:[e.jsxs("div",{className:"reveal",children:[e.jsx("div",{className:"skill-cat-title",children:"ERP Platforms"}),[["Workday",95],["SAP S/4HANA",90],["Oracle SCM",70]].map(([a,s])=>e.jsxs("div",{className:"skill-row",children:[e.jsxs("div",{className:"skill-meta",children:[e.jsx("span",{children:a}),e.jsxs("span",{children:[s,"%"]})]}),e.jsx("div",{className:"bar-track",children:e.jsx("div",{className:"bar-fill","data-value":s})})]},a))]}),e.jsxs("div",{className:"reveal delay-1",children:[e.jsx("div",{className:"skill-cat-title",children:"Supply Chain"}),[["Demand Planning",85],["Inventory Optimization",80],["Procurement",88]].map(([a,s])=>e.jsxs("div",{className:"skill-row",children:[e.jsxs("div",{className:"skill-meta",children:[e.jsx("span",{children:a}),e.jsxs("span",{children:[s,"%"]})]}),e.jsx("div",{className:"bar-track",children:e.jsx("div",{className:"bar-fill","data-value":s})})]},a))]}),e.jsxs("div",{className:"reveal delay-2",children:[e.jsx("div",{className:"skill-cat-title",children:"Technical"}),[["SQL",75],["Python",65],["Power BI",80],["REST APIs",70]].map(([a,s])=>e.jsxs("div",{className:"skill-row",children:[e.jsxs("div",{className:"skill-meta",children:[e.jsx("span",{children:a}),e.jsxs("span",{children:[s,"%"]})]}),e.jsx("div",{className:"bar-track",children:e.jsx("div",{className:"bar-fill","data-value":s})})]},a))]}),e.jsxs("div",{className:"reveal delay-3",children:[e.jsx("div",{className:"skill-cat-title",children:"Methodologies"}),[["Agile / Scrum",85],["Lean Six Sigma",78],["Change Management",82]].map(([a,s])=>e.jsxs("div",{className:"skill-row",children:[e.jsxs("div",{className:"skill-meta",children:[e.jsx("span",{children:a}),e.jsxs("span",{children:[s,"%"]})]}),e.jsx("div",{className:"bar-track",children:e.jsx("div",{className:"bar-fill","data-value":s})})]},a))]})]})]})}),e.jsx("section",{id:"education",children:e.jsxs("div",{className:"container",children:[e.jsx("div",{className:"eyebrow reveal",children:"03 — Education"}),e.jsx("h2",{className:"section-title reveal delay-1",children:"Foundations."}),e.jsxs("div",{className:"edu-grid",children:[e.jsxs("article",{className:"edu-card reveal",children:[e.jsx("div",{className:"edu-year",children:"2015"}),e.jsx("h3",{className:"edu-degree",children:"M.S. Supply Chain Management"}),e.jsx("div",{className:"edu-school",children:"Massachusetts Institute of Technology"}),e.jsx("div",{className:"edu-field",children:"Operations Research & Logistics Systems"})]}),e.jsxs("article",{className:"edu-card reveal delay-1",children:[e.jsx("div",{className:"edu-year",children:"2013"}),e.jsx("h3",{className:"edu-degree",children:"B.S. Industrial Engineering"}),e.jsx("div",{className:"edu-school",children:"Purdue University"}),e.jsx("div",{className:"edu-field",children:"Systems Engineering & Process Optimization"})]}),e.jsxs("article",{className:"edu-card reveal delay-2",children:[e.jsx("div",{className:"edu-year",children:"2021"}),e.jsx("h3",{className:"edu-degree",children:"Workday Pro Certification"}),e.jsx("div",{className:"edu-school",children:"Workday Inc."}),e.jsx("div",{className:"edu-field",children:"Financial Management & SCM Modules"})]}),e.jsxs("article",{className:"edu-card reveal delay-3",children:[e.jsx("div",{className:"edu-year",children:"2020"}),e.jsx("h3",{className:"edu-degree",children:"SAP S/4HANA Certified Consultant"}),e.jsx("div",{className:"edu-school",children:"SAP SE"}),e.jsx("div",{className:"edu-field",children:"Materials & Warehouse Management"})]})]})]})}),e.jsx("section",{id:"contact",children:e.jsxs("div",{className:"container",children:[e.jsx("div",{className:"eyebrow reveal",children:"04 — Contact"}),e.jsx("h2",{className:"section-title reveal delay-1",children:"Let's Connect."}),e.jsx("p",{className:"contact-sub reveal delay-2",children:"Open to consulting engagements and full-time roles in supply chain transformation."}),e.jsxs("ul",{className:"contact-list",children:[e.jsxs("li",{className:"contact-item reveal delay-1",children:[e.jsx("div",{className:"contact-icon","aria-hidden":"true",children:e.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[e.jsx("path",{d:"M3 5h18v14H3z"}),e.jsx("path",{d:"M3 5l9 8 9-8"})]})}),e.jsxs("div",{children:[e.jsx("div",{className:"contact-label",children:"Email"}),e.jsx("a",{className:"contact-value",href:"mailto:alex.mercer@email.com",children:"alex.mercer@email.com"})]})]}),e.jsxs("li",{className:"contact-item reveal delay-2",children:[e.jsx("div",{className:"contact-icon","aria-hidden":"true",children:e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:e.jsx("path",{d:"M22 16.92V21a1 1 0 0 1-1.09 1A19.86 19.86 0 0 1 2 3.09 1 1 0 0 1 3 2h4.09a1 1 0 0 1 1 .75l1 4a1 1 0 0 1-.29 1L7.21 9.21a16 16 0 0 0 7.58 7.58l1.46-1.59a1 1 0 0 1 1-.29l4 1a1 1 0 0 1 .75 1z"})})}),e.jsxs("div",{children:[e.jsx("div",{className:"contact-label",children:"Phone"}),e.jsx("a",{className:"contact-value",href:"tel:+15550000000",children:"+1 (555) 000-0000"})]})]}),e.jsxs("li",{className:"contact-item reveal delay-3",children:[e.jsx("div",{className:"contact-icon","aria-hidden":"true",children:e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:e.jsx("path",{d:"M4 4h4v16H4zM6 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM10 8h4v2a4 4 0 0 1 8 0v10h-4v-9a2 2 0 0 0-4 0v9h-4z"})})}),e.jsxs("div",{children:[e.jsx("div",{className:"contact-label",children:"LinkedIn"}),e.jsx("a",{className:"contact-value",href:"https://linkedin.com/in/alexmercer",target:"_blank",rel:"noreferrer",children:"linkedin.com/in/alexmercer"})]})]})]})]})}),e.jsx("footer",{children:"© 2026 Alex Mercer — All systems engineered."})]})}export{m as component};
