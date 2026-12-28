"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Menu, X, MoveUpRight } from "lucide-react";
import { motion } from "motion/react";
import { CinematicField } from "@/components/CinematicField";
import { MotionDirector } from "@/components/MotionDirector";

const services = [
  { n: "01", category: "IT INFRASTRUCTURE", title: <>IT hardware &<br />workplace systems</>, image: "/it-hardware.webp", alt: "IT hardware and workplace computing", name: "IT infrastructure", size: "large" },
  { n: "02", category: "CONNECTIVITY", title: <>Networking &<br />connectivity</>, image: "/hero-it.webp", alt: "Business networking infrastructure", name: "Networking & connectivity" },
  { n: "03", category: "SURVEILLANCE", title: <>CCTV &<br />surveillance</>, image: "/cctv.webp", alt: "CCTV surveillance system", name: "CCTV & surveillance" },
  { n: "04", category: "PROTECTION", title: <>Access control &<br />fire safety</>, image: "/access-fire-system.webp", alt: "Access control and fire safety systems", name: "Access control & fire safety" },
  { n: "05", category: "CONTINUITY", title: <>Technical support & maintenance</>, image: "/control-room.webp", alt: "Technology monitoring and control room", name: "Technical support", size: "wide" },
];

const navItems = [["01", "Expertise", "#expertise"], ["02", "Our approach", "#approach"], ["03", "About", "#about"]] as const;

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [introVisible, setIntroVisible] = useState(true);
  const [formStatus, setFormStatus] = useState("");
  const [formLinks, setFormLinks] = useState<{ whatsapp: string; email: string } | null>(null);
  const [year, setYear] = useState("2026");
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    setYear(String(new Date().getFullYear()));
    try { if (sessionStorage.getItem("rajmudra-cold-open-seen") === "1" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) setIntroVisible(false); }
    catch { setIntroVisible(false); }
  }, []);

  const finishIntro = () => {
    setIntroVisible(false);
    try { sessionStorage.setItem("rajmudra-cold-open-seen", "1"); } catch { /* private browsing */ }
  };

  const prepareEnquiry = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = formRef.current;
    if (!form || !form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const email = String(data.get("email") || "").trim();
    const service = String(data.get("service") || "").trim();
    const message = String(data.get("message") || "").trim();
    const body = ["New project enquiry — Rajmudra Enterprises", "", "Name: " + name, "Phone: " + phone, "Email: " + email, "Service: " + service, "", "Message:", message].join("\n");
    setFormLinks({
      whatsapp: "https://wa.me/919930899853?text=" + encodeURIComponent(body),
      email: "mailto:info@rajmudraent.com?subject=" + encodeURIComponent("Website enquiry — " + name) + "&body=" + encodeURIComponent(body),
    });
    setFormStatus("Your enquiry is ready. Choose how you’d like to send it:");
  };

  return (
    <>
      <MotionDirector />
      <div className="reading-progress" aria-hidden="true" />
      {introVisible && <div className="cold-open" role="dialog" aria-label="Rajmudra introduction">
        <div className="cold-open-inner">
          <p className="micro-label"><i /> RAJMUDRA ENTERPRISES / AN INTRODUCTION</p>
          <h2><span>YOUR BUSINESS</span><span>DOESN’T RUN</span><em>ON SCREENS.</em></h2>
          <div className="cold-open-bottom"><span>TECHNOLOGY · PEOPLE · PROGRESS</span><span>EST. FOR WHAT’S NEXT</span></div>
          <div className="cold-open-line" />
        </div>
        <button className="skip-intro" onClick={finishIntro}>Skip introduction <ArrowUpRight size={14} /></button>
      </div>}

      <header className="site-header" id="top">
        <a className="brand" href="#top" aria-label="Rajmudra Enterprises home">
          <img src="/rajmudra-mark.png" alt="" /><span>RAJMUDRA<small>ENTERPRISES</small></span>
        </a>
        <button className="menu-button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
          {navItems.map(([n, label, href]) => <a key={n} href={href} onClick={() => setMenuOpen(false)}><small>[{n}]</small>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Start a project <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-visual"><CinematicField /><video className="hero-video" autoPlay muted loop playsInline preload="metadata" poster="/images/architecture-01.webp"><source src="/media/rajmudra-showreel.mp4" type="video/mp4" /></video><div className="hero-shade" /></div>
          <div className="hero-copy">
            <p className="micro-label"><i /> TECHNOLOGY · CONNECTIVITY · SECURITY</p>
            <motion.h1 initial={{ opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}><span>Business</span><span>infrastructure,</span><em>beautifully considered.</em></motion.h1>
            <div className="hero-foot"><p>Connected workplaces. Secure businesses. We bring the essential systems behind modern operations together.</p><a href="#intro" className="round-arrow" aria-label="Discover Rajmudra"><ArrowDown /></a></div>
          </div>
          <div className="hero-glass"><strong>24<small> HRS</small></strong><span>Response commitment<br />Clear support, when it matters.</span></div>
          <div className="hero-vertical">INFRASTRUCTURE FOR WHAT’S NEXT</div>
          <div className="hero-meta"><span>RAJMUDRA ENTERPRISES</span><span>MUMBAI · THANE · MIRA ROAD</span><span>01 — 04</span></div>
          <div className="hero-scroll">SCROLL TO EXPLORE <i /></div>
        </section>

        <div className="ticker" aria-label="Our principles"><div>{Array.from({ length: 2 }).map((_, i) => <span key={i}>TECHNOLOGY THAT CONNECTS <b>✳</b> INFRASTRUCTURE THAT LASTS <b>✳</b> SECURITY THAT SUPPORTS <b>✳</b></span>)}</div></div>

        <section className="section intro-section" id="intro">
          <div className="section-top"><span>01 / A MORE CONNECTED WORKPLACE</span><span>BUILT AROUND YOUR BUSINESS</span></div>
          <div className="intro-layout"><p className="side-note">THE<br />FOUNDATION<br />OF BETTER<br />WORK.</p><div><h2>Technology should make everything else feel <em>effortless.</em></h2><p className="body-lead">From the infrastructure beneath your operations to the systems that keep your people and spaces secure, we help businesses build environments that work better — every day.</p><a className="underlined-link" href="#expertise">EXPLORE OUR EXPERTISE <ArrowUpRight size={16} /></a></div></div>
          <div className="principle-grid">
            <article><span>01</span><h3>Thoughtful by design</h3><p>Solutions shaped around the way your business actually works.</p></article>
            <article><span>02</span><h3>Connected by purpose</h3><p>Systems selected to work together, simply and reliably.</p></article>
            <article><span>03</span><h3>Supported with care</h3><p>Clear communication and responsive technical support.</p></article>
          </div>
        </section>

        <section className="section expertise-section" id="expertise">
          <div className="section-top inverse"><span>02 / WHAT WE DO</span><span>INTEGRATED TECHNOLOGY SOLUTIONS</span></div>
          <div className="section-heading"><h2>Everything connected.<br /><em>Nothing overlooked.</em></h2><p>One considered approach across the systems your workplace relies on.</p></div>
          <div className="service-grid">{services.map((service) => <a key={service.n} className={"service-card " + (service.size || "")} href="#contact" onClick={() => { const select = formRef.current?.elements.namedItem("service") as HTMLSelectElement | null; if (select) select.value = service.name; }}><div className="service-image"><img src={service.image} alt={service.alt} loading="lazy" /></div><div className="service-info"><span>{service.n} / {service.category}</span><h3>{service.title}</h3><b><MoveUpRight /></b></div></a>)}</div>
          <div className="section-foot"><span>PLANNED WITH PURPOSE. BUILT FOR THE EVERYDAY.</span><a href="#contact">DISCUSS YOUR REQUIREMENTS ↗</a></div>
        </section>

        <section className="statement-section"><div className="statement-monogram">R</div><div className="statement-copy"><p className="micro-label"><i /> THE RAJMUDRA STANDARD</p><h2>Confidence in<br />every <em>connection.</em></h2><p>When the systems behind your business work in harmony, people can focus on moving it forward.</p></div><span className="statement-caption">TECHNOLOGY / PEOPLE / PROGRESS</span></section>

        <section className="section approach-section" id="approach">
          <div className="section-top"><span>03 / OUR APPROACH</span><span>THE DETAILS MAKE THE DIFFERENCE</span></div>
          <div className="approach-layout"><div><h2>Good technology<br />starts with <em>good thinking.</em></h2><p className="body-lead">The best solution is not the most complicated one. It is the one that fits, integrates and keeps doing its job.</p></div><div className="steps">
            <article><span>01</span><div><h3>Understand the environment</h3><p>We begin with your space, your people and the way your operations run.</p></div><b>↗</b></article>
            <article><span>02</span><div><h3>Make every system work together</h3><p>We consider compatibility, usability and reliability across the whole setup.</p></div><b>↗</b></article>
            <article><span>03</span><div><h3>Stay accountable</h3><p>We value clear recommendations, careful execution and responsive support.</p></div><b>↗</b></article>
          </div></div>
        </section>

        <section className="section numbers-section">
          <div className="section-top"><span>04 / EXPERIENCE IN NUMBERS</span><span>RAJMUDRA BUSINESS FIGURES</span></div>
          <div className="numbers-heading"><h2>Experience you can<br /><em>build on.</em></h2><p>Practical experience. Meaningful relationships. A commitment to doing the work well.</p></div>
          <div className="numbers-grid"><article><strong>6<span>+</span></strong><small>YEARS OF EXPERIENCE</small></article><article><strong>100<span>+</span></strong><small>PROJECTS</small></article><article><strong>225<span>+</span></strong><small>CLIENTS</small></article><article><strong>24 <i>hrs</i></strong><small>RESPONSE COMMITMENT</small></article></div>
        </section>

        <section className="section about-section" id="about">
          <div className="about-image"><div className="about-collage" aria-label="Architectural details and spaces"><img src="/images/architecture-01.webp" alt="Warm light passing through a minimal architectural corridor" loading="lazy" /><img src="/images/architecture-02.webp" alt="Quiet modern colonnade with repeating lines" loading="lazy" /><img src="/images/architecture-03.webp" alt="Geometric concrete architecture and shadow" loading="lazy" /><img src="/images/architecture-04.webp" alt="Minimal concrete passage with strong perspective" loading="lazy" /></div><span>MUMBAI · THANE · MIRA ROAD</span></div>
          <div className="about-copy"><div className="section-top"><span>05 / WHO WE ARE</span></div><h2>Practical expertise.<br /><em>Long-term thinking.</em></h2><p>Rajmudra Enterprises supports businesses with IT hardware, networking, surveillance, access control, fire safety and technical support.</p><p>Based in Mira Road and serving Mumbai and Thane, our focus is simple: understand the need, recommend a practical solution and help keep essential systems working.</p><a className="underlined-link" href="#contact">TALK TO OUR TEAM <ArrowUpRight size={16} /></a></div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="section-top inverse"><span>06 / START A CONVERSATION</span><span>WE’RE READY WHEN YOU ARE</span></div>
          <div className="contact-layout">
            <div className="contact-copy"><h2>Let’s build<br />what works <em>better.</em></h2><p>Tell us a little about your requirements. We’ll help you find a clear next step.</p><a className="contact-detail" href="tel:+919930899853">+91 99308 99853 ↗</a><a className="contact-detail" href="mailto:info@rajmudraent.com">info@rajmudraent.com ↗</a><div className="contact-meta"><span>BASED IN</span><p>Mira Road, Maharashtra, India</p><span>SERVING</span><p>Mumbai · Thane · Mira Road</p></div><a className="whatsapp-link" href="https://wa.me/919930899853" target="_blank" rel="noopener noreferrer">CHAT ON WHATSAPP ↗</a></div>
            <form className="enquiry-form" ref={formRef} onSubmit={prepareEnquiry}>
              <div className="form-heading"><span>YOUR ENQUIRY</span><span>LET’S GET STARTED ↘</span></div>
              <div className="form-row"><label>Full name<input name="name" autoComplete="name" required minLength={2} placeholder="Your name" /></label><label>Phone number<input name="phone" autoComplete="tel" type="tel" required pattern="[+0-9() -]{8,18}" placeholder="+91 ..." /></label></div>
              <label>Email address<input name="email" type="email" autoComplete="email" required placeholder="you@company.com" /></label>
              <label>Area of interest<select name="service" required defaultValue=""><option value="" disabled>Choose a service</option>{services.map((s) => <option key={s.n} value={s.name}>{s.name}</option>)}<option>Other</option></select></label>
              <label>How can we help?<textarea name="message" rows={3} required minLength={10} placeholder="A little about your project or requirement..." /></label>
              <button type="submit">PREPARE ENQUIRY <ArrowUpRight size={17} /></button>
              <p className="form-status" role="status" aria-live="polite">{formStatus || "Your details stay in your browser. Review and send your enquiry using WhatsApp or email."}</p>
              {formLinks && <div className="delivery-links"><a href={formLinks.whatsapp} target="_blank" rel="noopener noreferrer">SEND VIA WHATSAPP ↗</a><a href={formLinks.email}>SEND VIA EMAIL ↗</a></div>}
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer"><div className="footer-main"><a className="brand" href="#top"><img src="/rajmudra-mark.png" alt="" /><span>RAJMUDRA<small>ENTERPRISES</small></span></a><p>Technology. Connected. Secured.</p><a className="back-top" href="#top">BACK TO TOP ↑</a></div><div className="footer-bottom"><span>© {year} RAJMUDRA ENTERPRISES</span><span>MUMBAI · THANE · MIRA ROAD</span><a href="mailto:info@rajmudraent.com">INFO@RAJMUDRAENT.COM</a></div></footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "LocalBusiness", name: "Rajmudra Enterprises", url: "https://www.rajmudraent.com/", logo: "https://www.rajmudraent.com/rajmudra-mark.png", image: "https://www.rajmudraent.com/og-image.jpg", description: "IT hardware, networking, CCTV surveillance, access control, fire alarm and technical support.", telephone: "+91-99308-99853", email: "info@rajmudraent.com", areaServed: ["Mumbai", "Thane", "Mira Road"] }) }} />
    </>
  );
}
