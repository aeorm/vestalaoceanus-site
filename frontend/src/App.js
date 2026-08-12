import React, { useMemo, useState } from "react";
import "./App.css";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleGauge,
  ClipboardCheck,
  Cpu,
  Factory,
  Gauge,
  Globe2,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  MoveRight,
  Network,
  Phone,
  Quote,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Waves,
  X,
  Zap,
} from "lucide-react";
import { Toaster, toast } from "sonner";

const images = {
  hero: "/images/hero.jpg",
  controlRoom: "/images/control-room.jpg",
  fabrication: "/images/fabrication.jpg",
  lact: "/images/lact.jpg",
  terminal: "/images/terminal.jpg",
  pipeline: "/images/pipeline.jpg",
};

const services = [
  { icon: Gauge, number: "01", title: "LACT Systems", text: "Turnkey Lease Automatic Custody Transfer skids for fiscal measurement of crude and refined products.", tag: "Fiscal-grade" },
  { icon: CircleGauge, number: "02", title: "Flow Metering", text: "Coriolis, turbine, ultrasonic and positive-displacement packages engineered to API MPMS standards.", tag: "API MPMS" },
  { icon: Activity, number: "03", title: "Meter Proving", text: "Compact, bidirectional and small-volume provers for in-line meter verification and calibration.", tag: "±0.05%" },
  { icon: SlidersHorizontal, number: "04", title: "Automatic Sampling", text: "Isokinetic samplers and BS&W analyzers integrated with the custody transfer measurement train.", tag: "Integrated" },
  { icon: Cpu, number: "05", title: "Industrial Automation", text: "PLC, SCADA, flow computer and HMI solutions integrated with plant DCS and asset management.", tag: "Connected" },
  { icon: ShieldCheck, number: "06", title: "Maintenance & AMC", text: "Annual maintenance contracts, calibration support and lifecycle services for installed assets.", tag: "24 / 7 support" },
];

const automationModules = {
  plc: { label: "PLC", title: "Control logic built for certainty", text: "Allen-Bradley, Siemens and Schneider platforms for reliable skid sequencing, interlocks and shutdown logic.", points: ["Redundant control architectures", "Hazardous area-ready I/O", "Clear diagnostics for operators"] },
  flow: { label: "Flow computer", title: "Fiscal calculations, made audit-ready", text: "Emerson and Honeywell flow computers calculate, totalize and report measurement data with confidence.", points: ["API MPMS correction factors", "Automated ticket generation", "Traceable historical records"] },
  scada: { label: "SCADA", title: "Visibility from skid to control room", text: "Plant-wide supervisory control that connects the measurement train to DCS and asset management systems.", points: ["Live status and alarms", "Secure remote access", "Performance trend views"] },
  hmi: { label: "HMI", title: "Operator interfaces with purpose", text: "Human-machine interfaces engineered for clarity, safety and rapid diagnosis in demanding environments.", points: ["Role-based screen layouts", "Intuitive alarm priorities", "Fast start-up workflows"] },
};

const projects = [
  { title: "Refinery Custody Transfer Skid", category: "Installation", image: images.terminal, detail: "High-accuracy metering package for a downstream refinery interface." },
  { title: "Pipeline Metering Station", category: "Metering Packages", image: images.pipeline, detail: "A complete measurement train designed for continuous pipeline operations." },
  { title: "On-Site SAT, Middle East", category: "Commissioning", image: images.controlRoom, detail: "Commissioning and calibration support for a new export terminal." },
  { title: "Storage Terminal Tank Farm", category: "Manufacturing", image: images.fabrication, detail: "Fabricated and tested skid packages prepared for global delivery." },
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

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState("All");
  const [activeModule, setActiveModule] = useState("plc");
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
    <div className="site-shell">
      <Toaster position="top-right" richColors />
      <div className="utility-bar">
        <div><span className="status-dot" /> <strong>OPERATIONS ONLINE</strong><span className="utility-divider">/</span> API MPMS & ISO 9001 engineered</div>
        <div className="utility-links"><a data-testid="utility-phone-link" href="tel:+917994090018"><Phone size={13} /> +91 79940 90018</a><a data-testid="utility-email-link" href="mailto:info@vestalaoceanus.com"><Mail size={13} /> info@vestalaoceanus.com</a></div>
      </div>

      <header className="site-header">
        <a className="brand" data-testid="nav-logo" href="#top" aria-label="Vestala Oceanus home">
          <span className="brand-mark"><Waves size={19} /></span>
          <span><strong>VESTALA <em>OCEANUS</em></strong><small>FLOW MANAGEMENT SYSTEMS</small></span>
        </a>
        <nav className={menuOpen ? "main-nav main-nav--open" : "main-nav"} aria-label="Primary navigation">
          {["about", "solutions", "technology", "projects", "contact"].map((item) => (
            <a key={item} data-testid={`nav-${item}-link`} href={`#${item}`} onClick={() => setMenuOpen(false)}>{item}</a>
          ))}
          <button data-testid="nav-consultation-button" className="button button--gold button--small" onClick={openConsultation}>Request consultation <ArrowRight size={15} /></button>
        </nav>
        <button data-testid="mobile-menu-button" className="menu-button" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <main id="top">
        <section className="hero" data-testid="hero-section">
          <div className="hero-image" style={{ backgroundImage: `url(${images.hero})` }} />
          <div className="hero-shade" />
          <div className="hero-content page-width">
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="hero-copy">
              <span className="eyebrow eyebrow--light"><Sparkles size={13} /> Hydrocarbon custody transfer engineering</span>
              <h1>Measure with <span>certainty.</span><br />Move with confidence.</h1>
              <p>Vestala Oceanus engineers custody transfer, metering and industrial automation packages for the global energy sector — from upstream skids to pipeline terminals and refinery interfaces.</p>
              <div className="hero-actions"><button data-testid="hero-consultation-button" className="button button--gold" onClick={openConsultation}>Request a consultation <ArrowRight size={17} /></button><a data-testid="hero-solutions-link" className="button button--outline" href="#solutions">Explore solutions <ChevronRight size={17} /></a></div>
              <div className="hero-stats"><div><strong>±0.05<span>%</span></strong><small>Measurement accuracy</small></div><div><strong>API</strong><small>MPMS compliant design</small></div><div><strong>24 / 7</strong><small>Engineering support</small></div></div>
            </motion.div>
            <motion.aside initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.15 }} className="telemetry-card" data-testid="hero-telemetry-card">
              <div className="telemetry-head"><span>Live system view</span><span className="live-label"><i /> ONLINE</span></div>
              <div className="telemetry-visual"><div className="radar-ring radar-ring--one" /><div className="radar-ring radar-ring--two" /><div className="radar-core"><Gauge size={28} /></div></div>
              <div className="telemetry-reading"><span>Measurement train A-04</span><strong>1,420 <small>BBL / hr</small></strong><div className="reading-line"><span style={{ width: "78%" }} /></div><small>Flow computer sync · 99.998%</small></div>
              <a data-testid="hero-lact-link" href="#technology" className="telemetry-link">Open LACT walkthrough <MoveRight size={15} /></a>
            </motion.aside>
          </div>
          <div className="hero-scroll"><span /> Scroll to explore</div>
        </section>

        <section className="trust-strip" data-testid="trust-strip"><div className="page-width trust-grid"><span>Trusted measurement for</span><strong>OIL & GAS</strong><strong>REFINERIES</strong><strong>PIPELINES</strong><strong>PETROCHEMICALS</strong><strong>TERMINALS</strong></div></section>

        <section id="about" className="section about-section page-width" data-testid="about-section">
          <div className="about-image-wrap"><img src={images.controlRoom} alt="Engineers reviewing a measurement system" /><span className="image-stamp">SINCE<br /><strong>2007</strong></span><div className="image-caption"><span>FIELD NOTE 001</span><strong>Precision is a practice.</strong></div></div>
          <div className="about-copy"><SectionIntro eyebrow="About Vestala Oceanus" title="A specialist partner for fiscal-grade flow measurement." text="Vestala Oceanus Flow Management System Pvt. Ltd. designs, fabricates and commissions custody transfer, metering and industrial automation packages for the global energy sector." /><div className="about-principles"><div><ShieldCheck size={21} /><strong>Our mission</strong><p>Deliver the most accurate, reliable and audit-ready measurement systems in the industry.</p></div><div><Globe2 size={21} /><strong>Our vision</strong><p>To be the engineering partner of choice for hydrocarbon custody transfer worldwide.</p></div></div><a data-testid="about-contact-link" className="text-link" href="#contact">Meet your engineering partner <ArrowRight size={16} /></a></div>
        </section>

        <section id="solutions" className="section solutions-section section--soft" data-testid="solutions-section"><div className="page-width"><SectionIntro align="center" eyebrow="Solutions portfolio" title="Complete measurement, engineered end-to-end." text="From specification and fabrication to commissioning and lifecycle support — built on international standards." /><div className="service-grid">{services.map((service, index) => { const Icon = service.icon; return <motion.article whileHover={{ y: -6 }} transition={{ duration: 0.2 }} className="service-card" data-testid={`service-card-${index + 1}`} key={service.title}><div className="service-top"><span className="service-number">{service.number}</span><span className="service-icon"><Icon size={21} /></span></div><h3>{service.title}</h3><p>{service.text}</p><div className="service-bottom"><span>{service.tag}</span><button data-testid={`service-consultation-${index + 1}`} onClick={openConsultation} aria-label={`Request consultation for ${service.title}`}><ArrowRight size={16} /></button></div></motion.article>; })}</div></div></section>

        <section id="technology" className="section technology-section page-width" data-testid="technology-section"><div className="tech-heading"><SectionIntro eyebrow="Interactive technology walkthrough" title="See the measurement train in action." text="Adjust the operating conditions and explore how flow, temperature, pressure and BS&W affect net standard volume." /><div className="tech-badges"><span><Check size={14} /> API Chapter 11.1 correction</span><span><Check size={14} /> Redundant meter proving</span></div></div><div className="simulator"><div className="simulator-header"><div><span className="mono-label">LACT / SIMULATION 04</span><h3>Fiscal skid net volume</h3></div><span className="simulator-status"><i /> CALIBRATION READY</span></div><div className="simulator-layout"><div className="control-panel">{[["Gross flow rate", flowRate, setFlowRate, 200, 3000, 50, "BBL / hr"], ["Fluid temperature", temperature, setTemperature, 10, 80, 0.5, "°C"], ["Line pressure", pressure, setPressure, 10, 100, 0.5, "PSI"], ["BS&W content", bsw, setBsw, 0.05, 2, 0.05, "%"]].map(([label, value, setter, min, max, step, unit]) => <label className="range-control" key={label}><span><b>{label}</b><strong>{value} {unit}</strong></span><input data-testid={`lact-${label.toLowerCase().replaceAll(" ", "-").replace("&", "and")}-input`} type="range" min={min} max={max} step={step} value={value} onChange={(event) => setter(Number(event.target.value))} /></label>)}</div><div className="result-panel"><span>Computed net standard volume</span><strong data-testid="lact-result-value">{netVolume}<small> BBL / hr</small></strong><div className="result-chart"><span /><span /><span /><span /><span /><span /><span /><span /><span /></div><p>VCF correction applied · live calculation</p><button data-testid="lact-recalculate-button" className="button button--gold button--small" onClick={() => toast.success("Meter calculation refreshed.")}>Recalculate meter <Activity size={15} /></button></div></div></div></section>

        <section id="automation" className="section automation-section section--soft" data-testid="automation-section"><div className="page-width automation-layout"><div><SectionIntro eyebrow="Control & automation" title="Hardware and software, integrated by one team." text="From flow computers to plant-wide SCADA, our automation packages turn measurement data into confident decisions." /><div className="module-tabs">{Object.entries(automationModules).map(([id, module]) => <button key={id} data-testid={`automation-${id}-tab`} className={activeModule === id ? "module-tab module-tab--active" : "module-tab"} onClick={() => setActiveModule(id)}><span>0{Object.keys(automationModules).indexOf(id) + 1}</span>{module.label}</button>)}</div></div><AnimatePresence mode="wait"><motion.div key={activeModule} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="module-detail" data-testid="automation-module-detail"><span className="mono-label">MODULE / {activeModule.toUpperCase()}</span><h3>{automationModules[activeModule].title}</h3><p>{automationModules[activeModule].text}</p><ul>{automationModules[activeModule].points.map((point) => <li key={point}><CheckCircle2 size={16} />{point}</li>)}</ul><button data-testid="automation-schematic-button" className="text-link" onClick={openConsultation}>Request an architecture schematic <ArrowRight size={15} /></button></motion.div></AnimatePresence></div></section>

        <section className="section capability-section page-width" data-testid="capability-section"><div className="capability-copy"><SectionIntro eyebrow="Manufacturing capability" title="From FEED to FAT, under control." text="Every project is delivered within a controlled engineering environment with the documentation, testing and traceability operators expect." /><div className="capability-list">{["Engineering design", "Fabrication", "Assembly", "Testing", "Commissioning", "Delivery"].map((step, index) => <div className="capability-step" key={step}><span>0{index + 1}</span><strong>{step}</strong><p>{["FEED, P&ID, instrument datasheets and 3D modelling.", "In-house piping, structural and skid fabrication.", "Mechanical, instrumentation and electrical assembly.", "FAT, hydro, leak and functional testing.", "On-site SAT, calibration and start-up support.", "Global logistics with full documentation."][index]}</p></div>)}</div></div><div className="capability-image"><img src={images.fabrication} alt="In-house fabrication of engineered packages" /><div className="capability-overlay"><Factory size={20} /><span>Controlled fabrication<br /><strong>Built for accountability</strong></span></div></div></section>

        <section id="projects" className="section projects-section section--soft" data-testid="projects-section"><div className="page-width"><div className="projects-head"><SectionIntro eyebrow="Selected projects" title="Engineered. Fabricated. Commissioned." text="A selection of measurement and automation packages delivered across refining, pipeline and terminal operations." /><div className="filter-row">{filters.map((filter) => <button key={filter} data-testid={`project-filter-${filter.toLowerCase().replaceAll(" ", "-")}-button`} className={projectFilter === filter ? "filter-button filter-button--active" : "filter-button"} onClick={() => setProjectFilter(filter)}>{filter}</button>)}</div></div><div className="project-grid">{visibleProjects.map((project, index) => <motion.article layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="project-card" data-testid={`project-card-${index + 1}`} key={project.title}><div className="project-image"><img src={project.image} alt={project.title} /><span>{project.category}</span></div><div className="project-info"><h3>{project.title}</h3><p>{project.detail}</p><a data-testid={`project-detail-${index + 1}-link`} href="#contact">View project scope <ArrowRight size={15} /></a></div></motion.article>)}</div></div></section>

        <section className="standards-section" data-testid="standards-section"><div className="page-width standards-content"><div><span className="eyebrow">Technical standards</span><h2>Designed for the codes operators audit against.</h2></div><div className="standards-grid">{["API MPMS", "ASME", "ASTM", "ISO 9001"].map((standard) => <div className="standard-card" data-testid={`standard-${standard.replace(" ", "-").toLowerCase()}-card`} key={standard}><ClipboardCheck size={19} /><strong>{standard}</strong><span>Quality engineered</span></div>)}</div></div></section>

        <section className="section testimonials-section page-width" data-testid="testimonials-section"><SectionIntro align="center" eyebrow="Client confidence" title="Trusted where accuracy matters." text="The teams we work with measure success in uptime, traceability and confidence at the point of transfer." /><div className="testimonial-grid">{[{ quote: "Vestala Oceanus delivered a turnkey LACT package on schedule and within tolerance. Their measurement engineering team is exceptional.", role: "Operations Director", company: "Midstream pipeline operator" }, { quote: "The proving system integrated seamlessly with our existing fiscal metering. Documentation was audit-ready on day one.", role: "Measurement Manager", company: "Major refinery, GCC" }, { quote: "From FEED to commissioning, the team demonstrated a deep understanding of API MPMS requirements.", role: "Project Engineer", company: "Integrated oil company" }].map((item, index) => <blockquote data-testid={`testimonial-${index + 1}`} key={item.role}><Quote size={28} /><p>“{item.quote}”</p><footer><strong>{item.role}</strong><span>{item.company}</span></footer></blockquote>)}</div></section>

        <section id="contact" className="section contact-section" data-testid="contact-section"><div className="page-width contact-layout"><div className="contact-copy"><SectionIntro eyebrow="Start a conversation" title="Speak with our engineering team." text="Share your project scope. A specification engineer will respond within one business day." /><div className="contact-details"><a data-testid="contact-address-link" href="https://maps.google.com/?q=Coimbatore,Tamil+Nadu,India"><MapPin size={18} /><span><b>Office address</b>6/65, 6th Cross Street, Coimbatore, Tamil Nadu, India</span></a><a data-testid="contact-phone-link" href="tel:+917994090018"><Phone size={18} /><span><b>Phone</b>+91 79940 90018</span></a><a data-testid="contact-email-link" href="mailto:info@vestalaoceanus.com"><Mail size={18} /><span><b>Email</b>info@vestalaoceanus.com</span></a></div><a data-testid="whatsapp-link" className="whatsapp-link" href="https://wa.me/917994090018" target="_blank" rel="noreferrer"><MessageCircle size={18} /> Chat on WhatsApp <ArrowRight size={15} /></a></div><form className="contact-form" onSubmit={handleContact}><div className="form-heading"><span className="mono-label">ENQUIRY / 001</span><h3>Tell us about your project</h3><p>Required fields are marked with an asterisk.</p></div><div className="form-grid"><label>Full name *<input data-testid="contact-name-input" required value={contact.name} onChange={(event) => setContact({ ...contact, name: event.target.value })} placeholder="Your name" /></label><label>Company<input data-testid="contact-company-input" value={contact.company} onChange={(event) => setContact({ ...contact, company: event.target.value })} placeholder="Company name" /></label><label>Email *<input data-testid="contact-email-input" required type="email" value={contact.email} onChange={(event) => setContact({ ...contact, email: event.target.value })} placeholder="you@company.com" /></label><label>Phone<input data-testid="contact-phone-input" value={contact.phone} onChange={(event) => setContact({ ...contact, phone: event.target.value })} placeholder="+91" /></label></div><label className="full-field">Industry<select data-testid="contact-industry-select" value={contact.industry} onChange={(event) => setContact({ ...contact, industry: event.target.value })}>{["Oil & Gas", "Refinery", "Pipeline", "Petrochemical", "Terminal", "Other"].map((industry) => <option key={industry}>{industry}</option>)}</select></label><label className="full-field">Project scope *<textarea data-testid="contact-message-input" required value={contact.message} onChange={(event) => setContact({ ...contact, message: event.target.value })} placeholder="Tell us what you need engineered..." rows="4" /></label><button data-testid="contact-submit-button" className="button button--gold" type="submit">{submitted ? "Enquiry prepared" : "Submit request"} <SendIcon /></button><p className="form-note">By submitting, you agree to be contacted by our engineering team regarding your enquiry.</p></form></div></section>
      </main>

      <footer className="site-footer"><div className="page-width footer-main"><a className="brand" data-testid="footer-logo" href="#top"><span className="brand-mark"><Waves size={19} /></span><span><strong>VESTALA <em>OCEANUS</em></strong><small>FLOW MANAGEMENT SYSTEMS</small></span></a><p>Precision engineering for custody transfer excellence.</p><a data-testid="footer-contact-link" className="text-link" href="#contact">Start your project <ArrowRight size={16} /></a></div><div className="page-width footer-bottom"><span>© 2025 Vestala Oceanus Flow Management System Pvt. Ltd.</span><span>Engineered in India · Delivered worldwide</span></div></footer>
      <a data-testid="floating-whatsapp-link" className="floating-whatsapp" href="https://wa.me/917994090018" target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle size={21} /></a>

      <AnimatePresence>{modalOpen && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setModalOpen(false)}><motion.div className="consultation-modal" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 18 }} onClick={(event) => event.stopPropagation()}><button data-testid="consultation-modal-close-button" className="modal-close" onClick={() => setModalOpen(false)} aria-label="Close consultation form"><X size={18} /></button><span className="eyebrow">Priority consultation</span><h2>Let’s scope the right system.</h2><p>A specification engineer will review your project and respond within one business day.</p><form onSubmit={handleConsultation}><label>Name *<input data-testid="consultation-name-input" required value={consultation.name} onChange={(event) => setConsultation({ ...consultation, name: event.target.value })} placeholder="Your name" /></label><label>Company<input data-testid="consultation-company-input" value={consultation.company} onChange={(event) => setConsultation({ ...consultation, company: event.target.value })} placeholder="Company name" /></label><label>Email *<input data-testid="consultation-email-input" required type="email" value={consultation.email} onChange={(event) => setConsultation({ ...consultation, email: event.target.value })} placeholder="you@company.com" /></label><label>Project scope<select data-testid="consultation-scope-select" value={consultation.scope} onChange={(event) => setConsultation({ ...consultation, scope: event.target.value })}>{["LACT & metering systems", "Meter proving", "Industrial automation", "Maintenance & AMC"].map((scope) => <option key={scope}>{scope}</option>)}</select></label><button data-testid="consultation-submit-button" className="button button--gold" type="submit">Request consultation <ArrowRight size={16} /></button></form></motion.div></motion.div>}</AnimatePresence>
    </div>
  );
}

function SendIcon() { return <Zap size={16} />; }

export default App;