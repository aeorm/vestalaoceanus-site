import React, { useEffect, useMemo, useRef, useState } from "react";
import "./App.css";
import Lenis from "lenis";
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import {
  Activity,
  Anchor,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleGauge,
  ClipboardCheck,
  Cpu,
  Droplets,
  Factory,
  Filter,
  FlaskConical,
  Gauge,
  Globe2,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  MoveRight,
  Network,
  PenTool,
  Phone,
  Route as RouteIcon,
  Quote,
  Scale,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  TestTube,
  Waves,
  Wind,
  X,
  Zap,
} from "lucide-react";
import { Toaster, toast } from "sonner";
import { HashRouter, Link, Route, Routes, useLocation, useNavigate } from "react-router-dom";

const images = {
  hero: "/images/skid-outdoor.jpg",
  controlRoom: "/images/control-room.jpg",
  fabrication: "/images/fabrication.jpg",
  lact: "/images/lact.jpg",
  terminal: "/images/terminal.jpg",
  pipeline: "/images/pipeline.jpg",
  skidOutdoor: "/images/skid-outdoor.jpg",
  meteringTubes: "/images/metering-tubes.jpg",
  skidInstrumentation: "/images/skid-instrumentation.jpg",
  shopPumps: "/images/shop-pumps.jpg",
  fabricationHall: "/images/fabrication-hall.jpg",
};

const divisions = [
  {
    letter: "A",
    path: "/division-a",
    title: "Custody transfer & automation",
    text: "Fiscal measurement and control packages for oil & gas transfer points.",
    items: [
      { icon: Gauge, number: "01", title: "LACT Systems", text: "Turnkey Lease Automatic Custody Transfer skids for fiscal measurement of crude and refined products.", tag: "Fiscal-grade" },
      { icon: CircleGauge, number: "02", title: "Flow Metering", text: "Coriolis, turbine, ultrasonic and positive-displacement packages engineered to API MPMS standards.", tag: "API MPMS" },
      { icon: Activity, number: "03", title: "Meter Proving & Sampling", text: "Provers for in-line meter verification with isokinetic samplers and BS&W analyzers on the measurement train.", tag: "±0.05%" },
      { icon: Cpu, number: "04", title: "PLC, SCADA & Flow Computers", text: "Control panels, flow computers and HMI solutions integrated with plant DCS and asset management.", tag: "Connected" },
      { icon: ShieldCheck, number: "05", title: "Maintenance & AMC", text: "Annual maintenance contracts, calibration support and lifecycle services for installed assets.", tag: "24 / 7 support" },
    ],
  },
  {
    letter: "B",
    path: "/division-b",
    title: "Lift irrigation & dam pipelines",
    text: "Hydraulic design and pipeline engineering for large-scale water infrastructure.",
    items: [
      { icon: RouteIcon, number: "01", title: "Longitudinal Piping Profiles", text: "Chainage-by-chainage profile engineering for rising mains and gravity pipelines.", tag: "Route engineering" },
      { icon: Droplets, number: "02", title: "Hydraulic Design & Pump Head", text: "Flow, friction and head calculations that size pumps and pipe classes correctly.", tag: "Sized right" },
      { icon: Anchor, number: "03", title: "Valves, Thrust & Anchor Blocks", text: "Valve selection with thrust restraint and anchor block design for surge-safe operation.", tag: "Surge safe" },
      { icon: PenTool, number: "04", title: "AutoCAD Profile Drawings", text: "Construction-ready longitudinal sections and detail drawings issued for execution.", tag: "IFC drawings" },
      { icon: Network, number: "05", title: "MS, DI, HDPE & RCC Pipelines", text: "Material-specific design across mild steel, ductile iron, HDPE and RCC pipeline systems.", tag: "All materials" },
    ],
  },
];

const automationModules = {
  plc: { label: "PLC", title: "Control logic built for certainty", text: "Allen-Bradley, Siemens and Schneider platforms for reliable skid sequencing, interlocks and shutdown logic.", points: ["Redundant control architectures", "Hazardous area-ready I/O", "Clear diagnostics for operators"] },
  flow: { label: "Flow computer", title: "Fiscal calculations, made audit-ready", text: "Emerson and Honeywell flow computers calculate, totalize and report measurement data with confidence.", points: ["API MPMS correction factors", "Automated ticket generation", "Traceable historical records"] },
  scada: { label: "SCADA", title: "Visibility from skid to control room", text: "Plant-wide supervisory control that connects the measurement train to DCS and asset management systems.", points: ["Live status and alarms", "Secure remote access", "Performance trend views"] },
  hmi: { label: "HMI", title: "Operator interfaces with purpose", text: "Human-machine interfaces engineered for clarity, safety and rapid diagnosis in demanding environments.", points: ["Role-based screen layouts", "Intuitive alarm priorities", "Fast start-up workflows"] },
};

const projects = [
  { title: "Refinery Custody Transfer Skid", category: "Installation", image: images.skidOutdoor, detail: "High-accuracy metering package for a downstream refinery interface." },
  { title: "Pipeline Metering Station", category: "Metering Packages", image: images.meteringTubes, detail: "A complete measurement train designed for continuous pipeline operations." },
  { title: "On-Site SAT, Middle East", category: "Commissioning", image: images.skidInstrumentation, detail: "Commissioning and calibration support for a new export terminal." },
  { title: "Storage Terminal Tank Farm", category: "Manufacturing", image: images.shopPumps, detail: "Fabricated and tested skid packages prepared for global delivery." },
  { title: "PLC Control Cabinet", category: "Automation", image: images.controlRoom, detail: "Operator-first automation architecture for a custody transfer application." },
  { title: "Downstream Petrochemical Complex", category: "Installation", image: images.lact, detail: "Integrated sampling, proving and flow measurement for a complex site." },
];

const filters = ["All", "Manufacturing", "Installation", "Commissioning", "Automation", "Metering Packages"];

function SectionIntro({ eyebrow, title, text, align = "left" }) {
  return (
    <div className={`section-intro ${align === "center" ? "section-intro--center" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

const easeOut = [0.22, 1, 0.36, 1];

function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-70px" }} transition={{ duration: 0.8, delay, ease: easeOut }}>
      {children}
    </motion.div>
  );
}

const marqueeItems = ["Custody Transfer", "LACT Systems", "Flow Metering", "Meter Proving", "Automatic Sampling", "Industrial Automation"];

function Marquee() {
  return (
    <div className="marquee" data-testid="editorial-marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((half) => (
          <div className="marquee-half" key={half}>
            {marqueeItems.map((item) => <span className="marquee-item" key={`${half}-${item}`}><em>{item}</em><i className="marquee-dot" /></span>)}
          </div>
        ))}
      </div>
    </div>
  );
}

const manifesto = [
  { number: "01", title: "Measure what matters", text: "Fiscal measurement is the moment value changes hands. We engineer that moment to be beyond dispute — every barrel accounted for, every ticket traceable." },
  { number: "02", title: "Prove it, continuously", text: "Accuracy is not a certificate on a wall. Our systems prove themselves in line, on demand, against the international standards operators audit against." },
  { number: "03", title: "Build for decades", text: "A metering package should outlive the project team that commissioned it. We fabricate, document and support for the full lifecycle of the asset." },
];

const lactSteps = [
  { icon: Droplets, title: "Inlet", tag: "RECEIPT", text: "Crude or refined hydrocarbon enters the LACT skid from the lease, pipeline or terminal header." },
  { icon: Filter, title: "Strainer", tag: "CONDITIONING", text: "Filtration removes solid particles, protecting downstream equipment and safeguarding measurement accuracy." },
  { icon: Wind, title: "Air eliminator", tag: "CONDITIONING", text: "Entrained air and gas are stripped from the stream so only true liquid volume reaches the meter." },
  { icon: FlaskConical, title: "BS&W analyzer", tag: "QUALITY", text: "Basic sediment and water content is monitored continuously — flow auto-diverts if limits are exceeded." },
  { icon: Gauge, title: "Flow meter", tag: "MEASUREMENT", text: "Coriolis, positive-displacement or turbine meters measure the fiscal quantity to API MPMS accuracy." },
  { icon: Scale, title: "Prover", tag: "VERIFICATION", text: "The prover validates meter accuracy in line, on demand — calibration evidence for every transfer." },
  { icon: TestTube, title: "Auto sampler", tag: "QUALITY", text: "A representative sample is collected automatically for laboratory quality verification." },
  { icon: Cpu, title: "Control system", tag: "DATA", text: "The PLC sequences the valves while the flow computer performs API calculations and transfers records to SCADA." },
];

const lactDiagramStops = [5, 13.5, 26, 37.5, 48.5, 63, 77, 92];

function Site() {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const lenisRef = useRef(null);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const tiltRX = useSpring(useTransform(tiltY, [-0.5, 0.5], [7, -7]), { stiffness: 120, damping: 16 });
  const tiltRY = useSpring(useTransform(tiltX, [-0.5, 0.5], [-7, 7]), { stiffness: 120, damping: 16 });
  const { scrollY } = useScroll();
  const heroImgY = useTransform(scrollY, [0, 900], [0, 170]);
  const heroImgScale = useTransform(scrollY, [0, 900], [1.08, 1.22]);
  const heroFade = useTransform(scrollY, [0, 620], [1, 0]);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenisRef.current = lenis;
    let frame;
    const raf = (time) => { lenis.raf(time); frame = requestAnimationFrame(raf); };
    frame = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(frame); lenis.destroy(); };
  }, []);

  useEffect(() => {
    const cycle = setInterval(() => setActiveStep((step) => (step + 1) % lactSteps.length), 2800);
    return () => clearInterval(cycle);
  }, []);

  const handleAnchorClick = (event) => {
    const anchor = event.target.closest('a[href^="#"]');
    if (!anchor) return;
    const hash = anchor.getAttribute("href");
    if (hash.startsWith("#/") || hash.length <= 1) return;
    event.preventDefault();
    setMenuOpen(false);
    const target = hash === "#top" ? 0 : hash;
    const go = () => lenisRef.current?.scrollTo(target, { offset: -70, duration: 1.4 });
    if (document.querySelector(hash)) go();
    else { navigate("/"); setTimeout(go, 400); }
  };

  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true });
  }, [location.pathname]);

  const handleTilt = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    tiltX.set((event.clientX - rect.left) / rect.width - 0.5);
    tiltY.set((event.clientY - rect.top) / rect.height - 0.5);
  };
  const resetTilt = () => { tiltX.set(0); tiltY.set(0); };
  const [modalOpen, setModalOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState("All");
  const [activeModule, setActiveModule] = useState("plc");
  const [activeStep, setActiveStep] = useState(0);
  const [flowRate, setFlowRate] = useState(1250);
  const [temperature, setTemperature] = useState(38.5);
  const [pressure, setPressure] = useState(45.2);
  const [bsw, setBsw] = useState(0.25);
  const [contact, setContact] = useState({ name: "", company: "", email: "", phone: "", industry: "Oil & Gas", message: "" });
  const [consultation, setConsultation] = useState({ name: "", company: "", email: "", scope: "LACT & metering systems" });
  const [submitted, setSubmitted] = useState(false);

  const netVolume = useMemo(() => {
    const vcf = 1 - (temperature - 60) * 0.0004 + (pressure - 14.7) * 0.000003;
    return (flowRate * (1 - bsw / 100) * vcf).toFixed(2);
  }, [flowRate, temperature, pressure, bsw]);

  const visibleProjects = projectFilter === "All" ? projects : projects.filter((project) => project.category === projectFilter);

  const openConsultation = () => {
    setMenuOpen(false);
    setModalOpen(true);
  };

  const handleContact = (event) => {
    event.preventDefault();
    if (!contact.name || !contact.email || !contact.message) {
      toast.error("Please complete your name, email and project scope.");
      return;
    }
    const subject = encodeURIComponent(`Vestala Oceanus enquiry — ${contact.company || contact.name}`);
    const body = encodeURIComponent(`Name: ${contact.name}\nCompany: ${contact.company}\nEmail: ${contact.email}\nPhone: ${contact.phone}\nIndustry: ${contact.industry}\n\nProject scope:\n${contact.message}`);
    window.location.href = `mailto:info@vestalaoceanus.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
    toast.success("Your enquiry is ready to send from your email client.");
  };

  const handleConsultation = (event) => {
    event.preventDefault();
    if (!consultation.name || !consultation.email) {
      toast.error("Please add your name and email.");
      return;
    }
    const subject = encodeURIComponent("Vestala Oceanus consultation request");
    const body = encodeURIComponent(`Name: ${consultation.name}\nCompany: ${consultation.company}\nEmail: ${consultation.email}\nProject scope: ${consultation.scope}`);
    window.location.href = `mailto:info@vestalaoceanus.com?subject=${subject}&body=${body}`;
    setModalOpen(false);
    toast.success("Your consultation request is ready to send.");
  };

  return (
    <div className="site-shell" onClick={handleAnchorClick}>
      <Toaster position="top-right" richColors />
      <div className="utility-bar">
        <div><span className="status-dot" /> <strong>OPERATIONS ONLINE</strong><span className="utility-divider">/</span> API MPMS & ISO 9001 engineered</div>
        <div className="utility-links"><a data-testid="utility-phone-link" href="tel:+13464791702"><Phone size={13} /> +1 346 479 1702</a><a data-testid="utility-email-link" href="mailto:info@vestalaoceanus.com"><Mail size={13} /> info@vestalaoceanus.com</a></div>
      </div>

      <header className="site-header">
        <a className="brand" data-testid="nav-logo" href="#top" aria-label="Vestala Oceanus home">
          <img className="brand-logo" src="/images/logo-white.webp" alt="Vestala Oceanus Flow Management Systems" />
        </a>
        <nav className={menuOpen ? "main-nav main-nav--open" : "main-nav"} aria-label="Primary navigation">
          {["about", "solutions", "technology", "projects", "contact"].map((item) => (
            <a key={item} data-testid={`nav-${item}-link`} href={`#${item}`} onClick={() => setMenuOpen(false)}>{item}</a>
          ))}
          <button data-testid="nav-consultation-button" className="button button--gold button--small" onClick={openConsultation}>Request consultation <ArrowRight size={15} /></button>
        </nav>
        <button data-testid="mobile-menu-button" className="menu-button" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <Routes>
        <Route path="/" element={
      <main id="top">
        <section className="hero" data-testid="hero-section">
          <motion.div className="hero-image" style={{ backgroundImage: `url(${images.hero})`, y: heroImgY, scale: heroImgScale }} />
          <div className="hero-shade" />
          <div className="hero-content page-width">
            <motion.div style={{ opacity: heroFade }} className="hero-copy">
              <motion.span initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.05, ease: easeOut }} className="eyebrow eyebrow--light"><Sparkles size={13} /> Hydrocarbon custody transfer engineering</motion.span>
              <h1 className="hero-title">
                <span className="mask"><motion.span initial={{ y: "112%" }} animate={{ y: 0 }} transition={{ duration: 0.95, delay: 0.18, ease: easeOut }}>Measure with</motion.span></span>
                <span className="mask"><motion.span className="accent" initial={{ y: "112%" }} animate={{ y: 0 }} transition={{ duration: 0.95, delay: 0.3, ease: easeOut }}>certainty.</motion.span></span>
                <span className="mask"><motion.span initial={{ y: "112%" }} animate={{ y: 0 }} transition={{ duration: 0.95, delay: 0.42, ease: easeOut }}>Move with confidence.</motion.span></span>
              </h1>
              <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.62, ease: easeOut }}>Based on American technology, our Lease Automated Custody Transfer (LACT) & prover systems are manufactured in Asia for the global oil & gas industry — precision measurement in every drop of liquid and hydrocarbons.</motion.p>
              <motion.div className="hero-actions" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.74, ease: easeOut }}><button data-testid="hero-consultation-button" className="button button--gold" onClick={openConsultation}>Request a consultation <ArrowRight size={17} /></button><a data-testid="hero-solutions-link" className="button button--outline" href="#solutions">Explore solutions <ChevronRight size={17} /></a></motion.div>
              <motion.div className="hero-stats" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.95 }}><div><strong>±0.05<span>%</span></strong><small>Measurement accuracy</small></div><div><strong>API</strong><small>MPMS compliant design</small></div><div><strong>24 / 7</strong><small>Engineering support</small></div></motion.div>
            </motion.div>
            <motion.aside initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.55, ease: easeOut }} className="telemetry-card-wrap" onMouseMove={handleTilt} onMouseLeave={resetTilt}>
              <motion.div className="telemetry-card" data-testid="hero-telemetry-card" style={{ rotateX: tiltRX, rotateY: tiltRY, transformPerspective: 1000 }}>
                <div className="telemetry-head"><span>Live system view</span><span className="live-label"><i /> ONLINE</span></div>
                <div className="telemetry-visual"><div className="radar-ring radar-ring--one" /><div className="radar-ring radar-ring--two" /><div className="radar-core"><Gauge size={28} /></div></div>
                <div className="telemetry-reading"><span>Measurement train A-04</span><strong>1,420 <small>BBL / hr</small></strong><div className="reading-line"><span style={{ width: "78%" }} /></div><small>Flow computer sync · 99.998%</small></div>
                <a data-testid="hero-lact-link" href="#technology" className="telemetry-link">Open LACT walkthrough <MoveRight size={15} /></a>
              </motion.div>
            </motion.aside>
          </div>
          <div className="hero-scroll"><span /> Scroll to explore</div>
        </section>

        <Marquee />

        <section className="trust-strip" data-testid="trust-strip"><div className="page-width trust-grid"><span>Trusted measurement for</span><strong>OIL & GAS</strong><strong>REFINERIES</strong><strong>PIPELINES</strong><strong>PETROCHEMICALS</strong><strong>TERMINALS</strong></div></section>

        <section id="about" className="section about-section page-width" data-testid="about-section">
          <Reveal className="about-image-wrap clipped-frame spotlight"><img src={images.controlRoom} alt="Engineers reviewing a measurement system" /><span className="image-stamp">SINCE<br /><strong>2007</strong></span><div className="image-caption"><span>FIELD NOTE 001</span><strong>Precision is a practice.</strong></div></Reveal>
          <Reveal className="about-copy" delay={0.1}><SectionIntro eyebrow="About Vestala Oceanus" title="A specialist partner for fiscal-grade flow measurement." text="Vestala Oceanus Flow Management System Pvt. Ltd. builds Lease Automated Custody Transfer (LACT) and prover systems on American technology, manufactured in Asia — designed, fabricated and commissioned under one roof for the global oil & gas industry." /><div className="about-principles"><div><ShieldCheck size={21} /><strong>Our mission</strong><p>Deliver the most accurate, reliable and audit-ready measurement systems in the industry.</p></div><div><Globe2 size={21} /><strong>Our vision</strong><p>To be the engineering partner of choice for hydrocarbon custody transfer worldwide.</p></div></div><a data-testid="about-contact-link" className="text-link" href="#contact">Meet your engineering partner <ArrowRight size={16} /></a></Reveal>
        </section>

        <section className="section manifesto-section page-width" data-testid="manifesto-section">
          <Reveal><SectionIntro eyebrow="The manifesto" title="Three principles behind every package we ship." /></Reveal>
          <div className="manifesto-list">
            {manifesto.map((chapter, index) => (
              <Reveal key={chapter.number} delay={index * 0.08}>
                <div className="manifesto-chapter" data-testid={`manifesto-chapter-${index + 1}`}>
                  <span className="manifesto-number">{chapter.number}</span>
                  <h3>{chapter.title}</h3>
                  <p>{chapter.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="solutions" className="section solutions-section section--soft" data-testid="solutions-section">
          <div className="page-width">
            <Reveal><SectionIntro align="center" eyebrow="Solutions portfolio" title="Two divisions. One engineering standard." text="From fiscal custody transfer to water infrastructure — specified, fabricated and commissioned end-to-end." /></Reveal>
            <div className="division-cards">
              {divisions.map((division, index) => (
                <Reveal key={division.letter} delay={index * 0.12}>
                  <Link to={division.path} className="division-card" data-testid={`division-card-${division.letter.toLowerCase()}`}>
                    <span className="division-letter">{division.letter}</span>
                    <span className="mono-label">DIVISION {division.letter}</span>
                    <h3>{division.title}</h3>
                    <p>{division.text}</p>
                    <ul>{division.items.map((item) => <li key={item.title}>{item.title}</li>)}</ul>
                    <span className="division-card-cta">Explore division <ArrowRight size={15} /></span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="how-lact-works" className="section lact-flow-section section--soft" data-testid="lact-flow-section">
          <div className="page-width">
            <Reveal><SectionIntro align="center" eyebrow="How a LACT system works" title="Eight steps from inlet to invoice." text="Every custody transfer follows the same audited sequence — condition the fluid, measure it, prove it, sample it, record it. The cycle below runs continuously on every skid we ship." /></Reveal>
            <Reveal delay={0.06}>
              <figure className="lact-diagram" data-testid="lact-diagram">
                <div className="lact-diagram-frame">
                  <img src="/images/lact-diagram.webp" alt="LACT skid process flow — strainer, air eliminator, BS&W analyzer, metering system, prover, automatic sampler and back pressure valve" />
                  <span className="lact-diagram-pulse" data-testid="lact-diagram-pulse" style={{ left: `${lactDiagramStops[activeStep]}%` }} />
                </div>
                <figcaption><span className="mono-label">FIG. 01 / PROCESS FLOW</span><span className="lact-diagram-note">From well pad to pipeline terminal — every component on one skid</span></figcaption>
              </figure>
            </Reveal>
            <Reveal delay={0.14}>
              <div className="lact-flow">
                <div className="lact-pipe"><span className="lact-pulse" style={{ left: `${((activeStep + 0.5) / lactSteps.length) * 100}%` }} /></div>
                <div className="lact-stations">
                  {lactSteps.map((step, index) => { const Icon = step.icon; return (
                    <button key={step.title} data-testid={`lact-flow-step-${index + 1}`} className={activeStep === index ? "lact-station lact-station--active" : "lact-station"} onClick={() => setActiveStep(index)} aria-label={`Step ${index + 1}: ${step.title}`}>
                      <span className="lact-node"><Icon size={19} /><i className="lact-ring" /></span>
                      <span className="lact-station-label"><b>0{index + 1}</b>{step.title}</span>
                    </button>
                  ); })}
                </div>
                <AnimatePresence mode="wait">
                  <motion.div key={activeStep} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }} className="lact-detail" data-testid="lact-flow-detail">
                    <span className="mono-label">STEP 0{activeStep + 1} / 0{lactSteps.length} · {lactSteps[activeStep].tag}</span>
                    <h3>{lactSteps[activeStep].title}</h3>
                    <p>{lactSteps[activeStep].text}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="technology" className="section technology-section page-width" data-testid="technology-section"><Reveal className="tech-heading"><SectionIntro eyebrow="Interactive technology walkthrough" title="See the measurement train in action." text="Adjust the operating conditions and explore how flow, temperature, pressure and BS&W affect net standard volume." /><div className="tech-badges"><span><Check size={14} /> API Chapter 11.1 correction</span><span><Check size={14} /> Redundant meter proving</span></div></Reveal><Reveal className="simulator" delay={0.12}><div className="simulator-header"><div><span className="mono-label">LACT / SIMULATION 04</span><h3>Fiscal skid net volume</h3></div><span className="simulator-status"><i /> CALIBRATION READY</span></div><div className="simulator-layout"><div className="control-panel">{[["Gross flow rate", flowRate, setFlowRate, 200, 3000, 50, "BBL / hr"], ["Fluid temperature", temperature, setTemperature, 10, 80, 0.5, "°C"], ["Line pressure", pressure, setPressure, 10, 100, 0.5, "PSI"], ["BS&W content", bsw, setBsw, 0.05, 2, 0.05, "%"]].map(([label, value, setter, min, max, step, unit]) => <label className="range-control" key={label}><span><b>{label}</b><strong>{value} {unit}</strong></span><input data-testid={`lact-${label.toLowerCase().replaceAll(" ", "-").replace("&", "and")}-input`} type="range" min={min} max={max} step={step} value={value} onChange={(event) => setter(Number(event.target.value))} /></label>)}</div><div className="result-panel"><span>Computed net standard volume</span><strong data-testid="lact-result-value">{netVolume}<small> BBL / hr</small></strong><div className="result-chart"><span /><span /><span /><span /><span /><span /><span /><span /><span /></div><p>VCF correction applied · live calculation</p><button data-testid="lact-recalculate-button" className="button button--gold button--small" onClick={() => toast.success("Meter calculation refreshed.")}>Recalculate meter <Activity size={15} /></button></div></div></Reveal></section>

        <section id="automation" className="section automation-section section--soft" data-testid="automation-section"><div className="page-width automation-layout"><Reveal><SectionIntro eyebrow="Control & automation" title="Hardware and software, integrated by one team." text="From flow computers to plant-wide SCADA, our automation packages turn measurement data into confident decisions." /><div className="module-tabs">{Object.entries(automationModules).map(([id, module]) => <button key={id} data-testid={`automation-${id}-tab`} className={activeModule === id ? "module-tab module-tab--active" : "module-tab"} onClick={() => setActiveModule(id)}><span>0{Object.keys(automationModules).indexOf(id) + 1}</span>{module.label}</button>)}</div></Reveal><AnimatePresence mode="wait"><motion.div key={activeModule} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="module-detail" data-testid="automation-module-detail"><span className="mono-label">MODULE / {activeModule.toUpperCase()}</span><h3>{automationModules[activeModule].title}</h3><p>{automationModules[activeModule].text}</p><ul>{automationModules[activeModule].points.map((point) => <li key={point}><CheckCircle2 size={16} />{point}</li>)}</ul><button data-testid="automation-schematic-button" className="text-link" onClick={openConsultation}>Request an architecture schematic <ArrowRight size={15} /></button></motion.div></AnimatePresence></div></section>

        <section className="section capability-section page-width" data-testid="capability-section"><Reveal className="capability-copy"><SectionIntro eyebrow="Manufacturing capability" title="From FEED to FAT, under control." text="Every project is delivered within a controlled engineering environment with the documentation, testing and traceability operators expect." /><div className="capability-list">{["Engineering design", "Fabrication", "Assembly", "Testing", "Commissioning", "Delivery"].map((step, index) => <div className="capability-step" key={step}><span>0{index + 1}</span><strong>{step}</strong><p>{["FEED, P&ID, instrument datasheets and 3D modelling.", "In-house piping, structural and skid fabrication.", "Mechanical, instrumentation and electrical assembly.", "FAT, hydro, leak and functional testing.", "On-site SAT, calibration and start-up support.", "Global logistics with full documentation."][index]}</p></div>)}</div></Reveal><Reveal className="capability-image clipped-frame spotlight" delay={0.12}><img src={images.fabricationHall} alt="In-house fabrication of engineered packages" /><div className="capability-overlay"><Factory size={20} /><span>Controlled fabrication<br /><strong>Built for accountability</strong></span></div></Reveal></section>

        <section id="projects" className="section projects-section section--soft" data-testid="projects-section"><div className="page-width"><div className="projects-head"><SectionIntro eyebrow="Selected projects" title="Engineered. Fabricated. Commissioned." text="A selection of measurement and automation packages delivered across refining, pipeline and terminal operations." /><div className="filter-row">{filters.map((filter) => <button key={filter} data-testid={`project-filter-${filter.toLowerCase().replaceAll(" ", "-")}-button`} className={projectFilter === filter ? "filter-button filter-button--active" : "filter-button"} onClick={() => setProjectFilter(filter)}>{filter}</button>)}</div></div><div className="project-grid">{visibleProjects.map((project, index) => <motion.article layout initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: index * 0.05, ease: easeOut }} className="project-card" data-testid={`project-card-${index + 1}`} key={project.title}><div className="project-image"><img src={project.image} alt={project.title} /><span>{project.category}</span></div><div className="project-info"><h3>{project.title}</h3><p>{project.detail}</p><a data-testid={`project-detail-${index + 1}-link`} href="#contact">View project scope <ArrowRight size={15} /></a></div></motion.article>)}</div></div></section>

        <section className="standards-section" data-testid="standards-section"><div className="page-width standards-content"><div><span className="eyebrow">Technical standards</span><h2>Designed for the codes operators audit against.</h2></div><div className="standards-grid">{["API MPMS", "ASME", "ASTM", "ISO 9001"].map((standard, index) => <motion.div initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.55, delay: index * 0.07, ease: easeOut }} className="standard-card" data-testid={`standard-${standard.replace(" ", "-").toLowerCase()}-card`} key={standard}><ClipboardCheck size={19} /><strong>{standard}</strong><span>Quality engineered</span></motion.div>)}</div></div></section>

        <section className="section testimonials-section page-width" data-testid="testimonials-section"><Reveal><SectionIntro align="center" eyebrow="Client confidence" title="Trusted where accuracy matters." text="The teams we work with measure success in uptime, traceability and confidence at the point of transfer." /></Reveal><div className="testimonial-grid">{[{ quote: "Vestala Oceanus delivered a turnkey LACT package on schedule and within tolerance. Their measurement engineering team is exceptional.", role: "Operations Director", company: "Midstream pipeline operator" }, { quote: "The proving system integrated seamlessly with our existing fiscal metering. Documentation was audit-ready on day one.", role: "Measurement Manager", company: "Major refinery, GCC" }, { quote: "From FEED to commissioning, the team demonstrated a deep understanding of API MPMS requirements.", role: "Project Engineer", company: "Integrated oil company" }].map((item, index) => <motion.blockquote initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.65, delay: index * 0.09, ease: easeOut }} data-testid={`testimonial-${index + 1}`} key={item.role}><Quote size={28} /><p>“{item.quote}”</p><footer><strong>{item.role}</strong><span>{item.company}</span></footer></motion.blockquote>)}</div></section>

        <section id="contact" className="section contact-section" data-testid="contact-section"><div className="page-width contact-layout"><Reveal className="contact-copy"><SectionIntro eyebrow="Start a conversation" title="Speak with our engineering team." text="Share your project scope. A specification engineer will respond within one business day." /><div className="contact-details"><a data-testid="contact-corporate-link" href="https://maps.google.com/?q=4502+Falls+Street,Houston,Texas"><MapPin size={18} /><span><b>Corporate office</b>4502 Falls Street, Houston, Texas<br />Ph: +1 346-479-1702</span></a><a data-testid="contact-address-link" href="https://maps.google.com/?q=Tatabad,Coimbatore,Tamil+Nadu,India"><MapPin size={18} /><span><b>Facility in Asia</b>No-65, Sabool Business Solutions, 6th Street, Tatabad, Coimbatore, Tamil Nadu, India - 641012<br />Ph: +91 79940 90018</span></a><a data-testid="contact-phone-link" href="tel:+13464791702"><Phone size={18} /><span><b>Phone</b>+1 346 479 1702</span></a><a data-testid="contact-email-link" href="mailto:info@vestalaoceanus.com"><Mail size={18} /><span><b>Email</b>info@vestalaoceanus.com</span></a></div><a data-testid="whatsapp-link" className="whatsapp-link" href="https://wa.me/917994090018" target="_blank" rel="noreferrer"><MessageCircle size={18} /> Chat on WhatsApp <ArrowRight size={15} /></a></Reveal><form className="contact-form" onSubmit={handleContact}><div className="form-heading"><span className="mono-label">ENQUIRY / 001</span><h3>Tell us about your project</h3><p>Required fields are marked with an asterisk.</p></div><div className="form-grid"><label>Full name *<input data-testid="contact-name-input" required value={contact.name} onChange={(event) => setContact({ ...contact, name: event.target.value })} placeholder="Your name" /></label><label>Company<input data-testid="contact-company-input" value={contact.company} onChange={(event) => setContact({ ...contact, company: event.target.value })} placeholder="Company name" /></label><label>Email *<input data-testid="contact-email-input" required type="email" value={contact.email} onChange={(event) => setContact({ ...contact, email: event.target.value })} placeholder="you@company.com" /></label><label>Phone<input data-testid="contact-phone-input" value={contact.phone} onChange={(event) => setContact({ ...contact, phone: event.target.value })} placeholder="+91" /></label></div><label className="full-field">Industry<select data-testid="contact-industry-select" value={contact.industry} onChange={(event) => setContact({ ...contact, industry: event.target.value })}>{["Oil & Gas", "Refinery", "Pipeline", "Petrochemical", "Terminal", "Other"].map((industry) => <option key={industry}>{industry}</option>)}</select></label><label className="full-field">Project scope *<textarea data-testid="contact-message-input" required value={contact.message} onChange={(event) => setContact({ ...contact, message: event.target.value })} placeholder="Tell us what you need engineered..." rows="4" /></label><button data-testid="contact-submit-button" className="button button--gold" type="submit">{submitted ? "Enquiry prepared" : "Submit request"} <SendIcon /></button><p className="form-note">By submitting, you agree to be contacted by our engineering team regarding your enquiry.</p></form></div></section>
      </main>
        } />
        <Route path="/division-a" element={<DivisionA onConsult={openConsultation} />} />
        <Route path="/division-b" element={<DivisionB onConsult={openConsultation} />} />
      </Routes>

      <footer className="site-footer">
        <div className="page-width footer-grid">
          <div className="footer-brand">
            <a className="brand" data-testid="footer-logo" href="#top"><img className="brand-logo brand-logo--footer" src="/images/logo-white.webp" alt="Vestala Oceanus Flow Management Systems" /></a>
            <p>American technology. Manufactured in Asia. Precision measurement in every drop of liquid and hydrocarbons.</p>
            <a data-testid="footer-whatsapp-link" className="footer-whatsapp" href="https://wa.me/917994090018" target="_blank" rel="noreferrer"><MessageCircle size={15} /> Chat on WhatsApp</a>
          </div>
          <div className="footer-col">
            <span className="mono-label">EXPLORE</span>
            {[["About", "#about"], ["Solutions", "#solutions"], ["Technology", "#technology"], ["Projects", "#projects"], ["Contact", "#contact"]].map(([label, href]) => <a key={href} data-testid={`footer-${label.toLowerCase()}-link`} href={href}>{label}</a>)}
          </div>
          <div className="footer-col">
            <span className="mono-label">SOLUTIONS</span>
            {["LACT systems", "Flow metering", "Meter proving", "Automatic sampling", "Industrial automation"].map((item) => <a key={item} href="#solutions">{item}</a>)}
          </div>
          <div className="footer-col">
            <span className="mono-label">CONTACT</span>
            <a data-testid="footer-email-link" href="mailto:info@vestalaoceanus.com">info@vestalaoceanus.com</a>
            <a data-testid="footer-corporate-link" href="https://maps.google.com/?q=4502+Falls+Street,Houston,Texas"><b>Corporate office</b>4502 Falls Street, Houston, Texas<br />Ph: +1 346-479-1702</a>
            <a data-testid="footer-address-link" href="https://maps.google.com/?q=Tatabad,Coimbatore,Tamil+Nadu,India"><b>Facility in Asia</b>Tatabad, Coimbatore, Tamil Nadu, India - 641012<br />Ph: +91 79940 90018</a>
            <a data-testid="footer-contact-link" className="footer-cta" href="#contact">Start your project <ArrowRight size={14} /></a>
          </div>
        </div>
        <div className="page-width footer-bottom"><span>© 2026 Vestala Oceanus Flow Management System Pvt. Ltd.</span><span>Engineered in India · Delivered worldwide</span></div>
      </footer>
      <a data-testid="floating-whatsapp-link" className="floating-whatsapp" href="https://wa.me/917994090018" target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle size={21} /></a>

      <AnimatePresence>{modalOpen && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setModalOpen(false)}><motion.div className="consultation-modal" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 18 }} onClick={(event) => event.stopPropagation()}><button data-testid="consultation-modal-close-button" className="modal-close" onClick={() => setModalOpen(false)} aria-label="Close consultation form"><X size={18} /></button><span className="eyebrow">Priority consultation</span><h2>Let’s scope the right system.</h2><p>A specification engineer will review your project and respond within one business day.</p><form onSubmit={handleConsultation}><label>Name *<input data-testid="consultation-name-input" required value={consultation.name} onChange={(event) => setConsultation({ ...consultation, name: event.target.value })} placeholder="Your name" /></label><label>Company<input data-testid="consultation-company-input" value={consultation.company} onChange={(event) => setConsultation({ ...consultation, company: event.target.value })} placeholder="Company name" /></label><label>Email *<input data-testid="consultation-email-input" required type="email" value={consultation.email} onChange={(event) => setConsultation({ ...consultation, email: event.target.value })} placeholder="you@company.com" /></label><label>Project scope<select data-testid="consultation-scope-select" value={consultation.scope} onChange={(event) => setConsultation({ ...consultation, scope: event.target.value })}>{["LACT & metering systems", "Meter proving", "Industrial automation", "Maintenance & AMC"].map((scope) => <option key={scope}>{scope}</option>)}</select></label><button data-testid="consultation-submit-button" className="button button--gold" type="submit">Request consultation <ArrowRight size={16} /></button></form></motion.div></motion.div>}</AnimatePresence>
    </div>
  );
}

const arrangement = ["Dam intake", "Suction pipeline", "Pump house", "Rising main", "Delivery chamber", "Distribution network"];

const profileSteps = [
  { number: "01", title: "Survey", intro: "Topographical survey of the entire route before anything is designed.", groups: [
    { label: "Tools", points: ["Total station, DGPS or RTK GPS"] },
    { label: "Activities", points: ["Establish the pipeline centreline", "Record chainage and ground elevation at every point", "Mark road crossings, river crossings, culverts and obstacles"] },
  ]},
  { number: "02", title: "Alignment", intro: "Fixing the final pipeline alignment on the surveyed ground.", groups: [
    { label: "Considerations", points: ["Minimum pipeline length", "Land availability and right of way", "Soil and ground conditions", "Access for construction and maintenance", "Avoid unstable slopes and sensitive structures"] },
  ]},
  { number: "03", title: "Hydraulic design", intro: "Sizing the line and the pumps for the design discharge.", groups: [
    { label: "Discharge & size", points: ["Design discharge Q in m³/s or MLD", "Internal diameter chosen so velocity V = Q/A stays practical"] },
    { label: "Losses", points: ["Friction loss along the length — Hazen-Williams or Darcy-Weisbach", "Minor losses at bends, valves and fittings"] },
    { label: "Pump head", points: ["Total Dynamic Head = static head + friction losses + minor losses", "Calculated from the dam water level to the delivery point"] },
    { label: "Pressure", points: ["Maximum operating and transient (surge) pressures set the pipe class and surge protection"] },
  ]},
  { number: "04", title: "The longitudinal profile", intro: "The construction-ready profile drawing issued for execution.", groups: [
    { label: "Key elements", points: ["HGL (Hydraulic Grade Line)", "Air valve at high points", "Pipe centreline", "Ground level", "Scour valve at low points"] },
    { label: "Axes", points: ["Horizontal axis: chainage (m)", "Vertical axis: elevation (m)"] },
    { label: "Requirement", points: ["The HGL is kept above the pipe along the whole length"] },
  ]},
];

const pipeMaterials = [
  { title: "MS — Mild Steel", text: "Suits high pressure and large diameters; supplied with coating and corrosion protection.", tag: "High pressure" },
  { title: "DI — Ductile Iron", text: "Robust buried mains with jointed lengths and good corrosion resistance.", tag: "Buried mains" },
  { title: "HDPE", text: "Light and flexible with fused joints — suits moderate pressures and difficult terrain.", tag: "Flexible" },
  { title: "RCC", text: "Reinforced concrete for large diameters at lower pressures.", tag: "Large diameter" },
];

const constructionSteps = [
  ["Setting out", "Mark the centreline and chainage from the profile drawing."],
  ["Excavation", "Trench to profile levels with a prepared, firm bed."],
  ["Laying", "Lower pipes with approved slings and align to invert levels."],
  ["Jointing", "Weld, flange, socket or fuse as the pipe material needs."],
  ["Blocks & valves", "Thrust and anchor blocks, air valves at high points, scour valves at low points."],
  ["Test & backfill", "Hydro test, then backfill and reinstate."],
];

const profileChecks = [
  "Pipe class covers maximum operating and surge pressure",
  "HGL stays above the pipe along the route, including under transient conditions",
  "Air valve at every high point, scour valve at every low point",
  "Thrust blocks at bends and tees, anchor blocks where movement must be held",
  "Protection at roads, streams and canals shown on the drawing",
  "Diameter, material, class, lengths and fittings tabulated on the sheet",
];

const drawingComponents = [
  ["Air valve", "Pipeline high points"],
  ["Scour valve", "Pipeline low points"],
  ["Butterfly valve", "Isolation"],
  ["Non-return valve", "Pump discharge"],
  ["Thrust block", "Bends, tees, direction changes"],
  ["Anchor block", "Restrains movement"],
  ["Expansion joint", "Where designed"],
  ["Pressure relief valve", "Surge protection"],
];

const profileSheet = [
  { label: "Axes", points: ["X axis: chainage (m)", "Y axis: elevation (m)"] },
  { label: "Profiles", points: ["Ground and pipe profile", "HGL and energy grade line"] },
  { label: "Schedules", points: ["Pipe schedule and fittings"] },
  { label: "Features", points: ["Chambers, blocks, crossings"] },
];

const trenchingSteps = [
  "Excavate to profile level with a clean, firm bed",
  "Handle and lower pipes with approved slings and equipment",
  "Check line and invert level at every pipe",
  "Weld, flange, push-on or fuse joints to the pipe specification",
  "Cast thrust and anchor blocks at bends, tees and slopes",
  "Use sleeves or encasement at road, stream and canal crossings",
];

const intakeWorks = [
  "Intake structure and suction pipeline at dam or reservoir level",
  "Pump house foundation, pump and motor erection and alignment",
  "Non-return valve and butterfly valves on the delivery side",
  "Pre-fabricated pipe spools, tested before dispatch",
  "Rising main connected to the first chainage of the profile",
];

const handoverStages = [
  { title: "Hydrostatic test", text: "Section-wise pressure test at the specification multiple of working pressure." },
  { title: "Flushing", text: "Line flushed clean; air valves checked to vent properly while filling." },
  { title: "Commissioning", text: "Pumps started in stages, pressures watched against the HGL for leaks and surge." },
  { title: "Handover", text: "As-built profile, test records and valve schedule handed over with O&M details." },
];

function DivisionA({ onConsult }) {
  const division = divisions[0];
  return (
    <main id="top" className="subpage" data-testid="division-a-page">
      <section className="subpage-hero">
        <div className="page-width">
          <Link to="/" className="back-link" data-testid="division-a-back-link"><ArrowLeft size={15} /> Back to overview</Link>
          <motion.span initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: easeOut }} className="eyebrow"><Gauge size={13} /> Division A</motion.span>
          <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.1, ease: easeOut }}>Custody transfer <span>& automation.</span></motion.h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.22, ease: easeOut }}>Fiscal-grade measurement and control packages for oil & gas transfer points — engineered to API MPMS, fabricated in-house and commissioned by the same accountable team.</motion.p>
          <motion.div className="subpage-badges" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.34 }}>{["API MPMS", "ISO 9001", "ASME", "±0.05% accuracy"].map((badge) => <span key={badge}>{badge}</span>)}</motion.div>
        </div>
      </section>
      <section className="section page-width">
        <Reveal><SectionIntro eyebrow="What we deliver" title="Five packages. One accountable team." text="Every system is designed, fabricated, tested and commissioned under one roof — from the metering train to the control philosophy." /></Reveal>
        <div className="service-grid">
          {division.items.map((service, index) => { const Icon = service.icon; return <motion.article initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} whileHover={{ y: -6, transition: { duration: 0.2 } }} transition={{ duration: 0.55, delay: index * 0.06, ease: easeOut }} className="service-card" data-testid={`division-a-card-${index + 1}`} key={service.title}><div className="service-top"><span className="service-number">{service.number}</span><span className="service-icon"><Icon size={21} /></span></div><h3>{service.title}</h3><p>{service.text}</p><div className="service-bottom"><span>{service.tag}</span><button data-testid={`division-a-consultation-${index + 1}`} onClick={onConsult} aria-label={`Request consultation for ${service.title}`}><ArrowRight size={16} /></button></div></motion.article>; })}
        </div>
      </section>
      <section className="subpage-cta" data-testid="division-a-cta">
        <div className="page-width">
          <span className="eyebrow eyebrow--dark">Start here</span>
          <h2>Scope your custody transfer package.</h2>
          <button data-testid="division-a-cta-button" className="button button--navy" onClick={onConsult}>Request a consultation <ArrowRight size={16} /></button>
        </div>
      </section>
    </main>
  );
}

function DivisionB({ onConsult }) {
  return (
    <main id="top" className="subpage" data-testid="division-b-page">
      <section className="subpage-hero">
        <div className="page-width">
          <Link to="/" className="back-link" data-testid="division-b-back-link"><ArrowLeft size={15} /> Back to overview</Link>
          <motion.span initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: easeOut }} className="eyebrow"><Waves size={13} /> Division B</motion.span>
          <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.1, ease: easeOut }}>Lift irrigation <span>& dam pipelines.</span></motion.h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.22, ease: easeOut }}>Hydraulic design and pipeline engineering for large-scale water infrastructure — from the dam intake to the distribution network, issued as construction-ready AutoCAD profile drawings.</motion.p>
          <motion.div className="subpage-badges" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.34 }}>{["MS", "DI", "HDPE", "RCC", "AutoCAD profiles"].map((badge) => <span key={badge}>{badge}</span>)}</motion.div>
        </div>
      </section>

      <section className="section page-width" data-testid="division-b-arrangement">
        <Reveal><SectionIntro eyebrow="System arrangement" title="From dam to distribution." text="Six linked components carry water from the reservoir to the field — protected by air valves at high points, scour valves at low points, and anchor and thrust blocks throughout." /></Reveal>
        <div className="arrange-grid">
          {arrangement.map((part, index) => <Reveal key={part} delay={index * 0.06}><div className="arrange-card" data-testid={`arrange-card-${index + 1}`}><span>0{index + 1}</span><strong>{part}</strong>{index < arrangement.length - 1 && <MoveRight className="arrange-arrow" size={15} />}</div></Reveal>)}
        </div>
      </section>

      <section className="section page-width" data-testid="division-b-profile">
        <Reveal><SectionIntro eyebrow="Design process" title="Four steps to the profile." text="Every longitudinal profile is built the same disciplined way — survey, align, calculate, draw." /></Reveal>
        <div className="profile-steps">
          {profileSteps.map((step, index) => (
            <Reveal key={step.number} delay={0.05}>
              <article className="profile-step glass-card" data-testid={`profile-step-${index + 1}`}>
                <div className="profile-step-head">
                  <span className="manifesto-number">{step.number}</span>
                  <div>
                    <span className="mono-label">STEP {step.number}</span>
                    <h3>{step.title}</h3>
                    <p>{step.intro}</p>
                  </div>
                </div>
                <div className="profile-step-groups">
                  {step.groups.map((group) => (
                    <div className="profile-group" key={group.label}>
                      <span>{group.label}</span>
                      <ul>{group.points.map((point) => <li key={point}><Check size={13} />{point}</li>)}</ul>
                    </div>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section page-width" data-testid="division-b-materials">
        <Reveal><SectionIntro eyebrow="Pipe materials" title="The right material for every reach." text="Combinations such as MS with DI are used where pressure varies along the route — the final choice follows design pressure, terrain and cost." /></Reveal>
        <div className="service-grid material-grid">
          {pipeMaterials.map((material, index) => <motion.article initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} whileHover={{ y: -6, transition: { duration: 0.2 } }} transition={{ duration: 0.55, delay: index * 0.06, ease: easeOut }} className="service-card" data-testid={`material-card-${index + 1}`} key={material.title}><div className="service-top"><span className="service-number">0{index + 1}</span><span className="service-icon"><Waves size={20} /></span></div><h3>{material.title}</h3><p>{material.text}</p><div className="service-bottom"><span>{material.tag}</span></div></motion.article>)}
        </div>
      </section>

      <section className="section page-width" data-testid="division-b-checks">
        <Reveal><SectionIntro eyebrow="Quality gate" title="Profile checks before issue." text="No profile leaves the drawing office until every check below passes." /></Reveal>
        <div className="check-grid">
          {profileChecks.map((check, index) => <Reveal key={check} delay={index * 0.05}><div className="check-card glass-card" data-testid={`profile-check-${index + 1}`}><CheckCircle2 size={17} /><p>{check}</p></div></Reveal>)}
        </div>
      </section>

      <section className="section page-width" data-testid="division-b-drawing">
        <Reveal><SectionIntro eyebrow="Drawing components" title="What appears on the profile sheet." text="Standard symbols, schedules and features — so every site team reads one language." /></Reveal>
        <div className="component-grid">
          {drawingComponents.map(([name, role], index) => <Reveal key={name} delay={index * 0.04}><div className="component-card" data-testid={`component-card-${index + 1}`}><strong>{name}</strong><span>{role}</span></div></Reveal>)}
        </div>
        <Reveal delay={0.1}>
          <div className="profile-sheet glass-card" data-testid="profile-sheet">
            <div className="profile-sheet-head"><span className="mono-label">DELIVERABLE</span><h3>AutoCAD profile sheet</h3></div>
            <div className="profile-step-groups">
              {profileSheet.map((group) => <div className="profile-group" key={group.label}><span>{group.label}</span><ul>{group.points.map((point) => <li key={point}><Check size={13} />{point}</li>)}</ul></div>)}
            </div>
          </div>
        </Reveal>
      </section>

      <section className="section capability-section page-width" data-testid="division-b-construction">
        <Reveal className="capability-copy">
          <SectionIntro eyebrow="Construction methodology" title="Six steps, in sequence." text="Every reach follows the same controlled sequence — from setting out to hydro test and reinstatement." />
          <div className="capability-list">{constructionSteps.map(([step, detail], index) => <div className="capability-step" key={step}><span>0{index + 1}</span><strong>{step}</strong><p>{detail}</p></div>)}</div>
        </Reveal>
        <Reveal className="capability-image clipped-frame spotlight" delay={0.12}><img src="/images/fabrication-hall.jpg" alt="Intake and pump house works at the Vestala Oceanus fabrication facility" /><div className="capability-overlay"><Factory size={20} /><span>Intake & pump house works<br /><strong>Pre-fabricated, tested spools</strong></span></div></Reveal>
      </section>

      <section className="section page-width" data-testid="division-b-trenching">
        <Reveal><SectionIntro eyebrow="In the trench" title="Trenching, laying & jointing." text="Field practice that keeps the line true to the issued profile." /></Reveal>
        <div className="check-grid check-grid--wide">
          {trenchingSteps.map((step, index) => <Reveal key={step} delay={index * 0.05}><div className="check-card glass-card" data-testid={`trenching-step-${index + 1}`}><CheckCircle2 size={17} /><p>{step}</p></div></Reveal>)}
        </div>
      </section>

      <section className="section capability-section page-width" data-testid="division-b-intake">
        <Reveal className="capability-copy">
          <SectionIntro eyebrow="Intake & pump house works" title="Where the water enters." text="The intake structure, suction line and pump house set up everything downstream of the dam." />
          <div className="capability-list">{intakeWorks.map((work, index) => <div className="capability-step capability-step--wide" key={work}><span>0{index + 1}</span><p>{work}</p></div>)}</div>
        </Reveal>
        <Reveal className="capability-image clipped-frame spotlight" delay={0.12}><img src="/images/shop-pumps.jpg" alt="Pump sets fabricated at the Vestala Oceanus facility" /><div className="capability-overlay"><Factory size={20} /><span>Fabrication facility<br /><strong>Pump &amp; motor erection</strong></span></div></Reveal>
      </section>

      <section className="section page-width" data-testid="division-b-handover">
        <Reveal><SectionIntro eyebrow="Testing & handover" title="Proven before it is buried." /></Reveal>
        <div className="stage-grid">
          {handoverStages.map((stage, index) => <Reveal key={stage.title} delay={index * 0.07}><div className="stage-card" data-testid={`stage-card-${index + 1}`}><span>STAGE 0{index + 1}</span><h3>{stage.title}</h3><p>{stage.text}</p></div></Reveal>)}
        </div>
      </section>

      <section className="subpage-cta" data-testid="division-b-cta">
        <div className="page-width">
          <span className="eyebrow eyebrow--dark">Start here</span>
          <h2>Scope your pipeline project.</h2>
          <button data-testid="division-b-cta-button" className="button button--navy" onClick={onConsult}>Request a consultation <ArrowRight size={16} /></button>
        </div>
      </section>
    </main>
  );
}

function SendIcon() { return <Zap size={16} />; }

function App() {
  return (
    <HashRouter>
      <Site />
    </HashRouter>
  );
}

export default App;