import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight, ArrowUpRight, Menu, X, ChevronDown, Factory, Zap, Settings,
  Boxes, DraftingCompass, Wrench, Droplets, Gauge, Cog, ShieldCheck,
  Building2, Phone, Mail, MapPin, CheckCircle2, MoveRight
} from "lucide-react";
import "./styles.css";

const email = "contact@visiontechenergy.com";
const salesEmail = "sales@visiontechenergy.com";

const segments = [
  { id: "distribution", title: "Distribution", eyebrow: "Industrial products", desc: "A broad portfolio of valves, pumps, bearings, precision products, piping and instrumentation for demanding industrial environments.", icon: Boxes },
  { id: "turnkey", title: "Turnkey Projects", eyebrow: "EPC & project execution", desc: "Integrated piping, electrical, mechanical, steam and civil project solutions — from engineering and procurement to installation and commissioning.", icon: Factory },
  { id: "sourcing", title: "Sourcing Integration", eyebrow: "Supply chain solutions", desc: "Flexible sourcing models that simplify procurement, improve material availability and help customers manage total cost of ownership.", icon: Settings },
  { id: "engineering", title: "Engineering Services", eyebrow: "Design & optimization", desc: "Reverse engineering, 3D modelling, manufacturing drawings, stress analysis, design validation and cost optimization.", icon: DraftingCompass },
];

const distribution = [
  { title: "Valves & Automation", items: ["Ball valves", "Butterfly valves", "Gate & knife-edge gate valves", "Globe valves", "Check valves", "Diaphragm valves", "Plug valves", "Bellow sealed valves", "Actuators", "Control, safety & pressure reducing valves", "Desuperheaters & auto recirculation valves"], icon: Gauge },
  { title: "Pumps & Automation", items: ["ANSI process pumps", "Sealless process pumps", "ISO process pumps", "Sump / abrasive / solid handling pumps", "Vertical pumps", "API process pumps", "Air-operated double-diaphragm pumps", "Industrial gear pumps"], icon: Droplets },
  { title: "Bearing & Mounted Products", items: ["Deep groove ball bearings", "Angular contact ball bearings", "Self-aligning ball bearings", "Spherical roller bearings", "Thrust ball bearings", "Cylindrical roller bearings", "Taper roller bearings", "Needle roller bearings", "Plummer blocks", "Super precision bearings"], icon: Cog },
  { title: "Precision Products", items: ["Ball screw bearings & ball screws", "Linear guides & linear motion technology", "Industrial & mobile hydraulics", "Assembly technology", "Electrical drive and control technology", "Resistor welding technology", "Tightening and joining technology"], icon: Settings },
  { title: "Thermoplastic Products", items: ["Manual ball & butterfly valves", "Actuated ball & butterfly valves", "Actuated diaphragm valves", "Solenoid valves", "Thermoplastic piping systems"], icon: Boxes },
  { title: "Pipe Fittings & Instrumentation", items: ["Pipe fittings and pipes", "Forged pipe and pipe fittings", "Pressure gauges", "Temperature gauges", "Thermowells"], icon: Wrench },
];

const projects = [
  { title: "Piping Installation & Commissioning", desc: "Piping solutions across chemical, water treatment, food & pharma, power, microelectronics, mining, metal refining, textile and pulp & paper applications.", tags: ["Piping contracts", "Chemical piping", "Water treatment", "Food & pharma"] },
  { title: "Electrical Projects", desc: "Electrical turnkey project services covering design, procurement, construction, testing and commissioning for industrial facilities.", tags: ["Fire alarm & detection", "Field instrument installation", "Switchyard testing up to 220 kV GIS/AIS", "Transformer testing & oil filtration", "HT & LT panel testing", "Relay testing & thermography", "Partial discharge testing"] },
  { title: "Mechanical Project Solutions", desc: "Mechanical EPC solutions for industrial systems, including boiler and thermic fluid heater houses, HVAC and interconnected utility piping.", tags: ["End-to-end project execution", "Piping with valves & fittings", "Control valves and accessories"] },
  { title: "Steam Projects", desc: "Boiler house and thermic fluid heater house consulting, fabrication, erection and commissioning.", tags: ["IBR & non-IBR boiler consultation", "Accessories, tanks and structures", "Interconnecting ducting and piping", "Boiler range: 500 kg/hr to 20 TPH"] },
  { title: "Civil Projects", desc: "Industrial construction and infrastructure services, from preconstruction planning and estimation through project completion.", tags: ["Greenfield plants", "Equipment installation", "Assembly line renovations", "Maintenance", "Pre-engineered buildings"] },
];

const sourcing = [
  { title: "Sourcing Integration", desc: "Single-window supply for indirect materials for OEMs and direct materials for EPC and project industries.", benefits: ["Resource optimization", "Rationalized tasks", "Volume-based cost savings", "Less time on non-value-added activities"] },
  { title: "Crash Sourcing", desc: "Rapid sourcing support to help customers complete projects on time and serve end customers.", benefits: ["Support to meet project deadlines", "Optimize total cost of ownership", "Accommodate late project changes"] },
  { title: "Kit Supply", desc: "Kits prepared to the customer's BOM and sub-assembly requirements to save time and simplify material handling.", benefits: ["Resource optimization", "Rationalized tasks", "Volume-based cost savings", "Reduced loss and wastage"] },
  { title: "Procurement Projects", desc: "Client-specific procurement initiatives, including localization, supplier rationalization, de-risking and benchmarking.", benefits: ["Cost savings", "Policy benefits", "Do more with less", "Time savings and better data collection"] },
];

const engineering = [
  { title: "Reverse Engineering", time: "1 year annual contract", software: "Creo · AutoCAD", detail: "Machine-component reverse engineering, 3D modelling and 2D manufacturing drawings." },
  { title: "2D to 3D Lantern Model Development", time: "7 days", software: "Creo", detail: "Reverse engineering, design optimization, 3D modelling and 2D manufacturing drawings." },
  { title: "3D Model & Manufacturing Drawing", time: "1 month", software: "Creo", detail: "3D scanning of machine components, design optimization, 3D models and manufacturing drawings." },
  { title: "Dredge Pump Assembly Development", time: "6 months", software: "Creo", detail: "Pump-part reverse engineering using 3D scanning, optimization and detailed manufacturing drawings." },
  { title: "3D Model Development from Scanning", time: "1 month", software: "Creo · Geomagic", detail: "Scan existing components, optimize the design and create 3D models and 2D drawings." },
  { title: "Cost Optimization", time: "1 month", software: "Creo · Ansys", detail: "Redesign links, reduce manufacturing cost, assess casting feasibility and maintain kinematic points." },
  { title: "Pipe Stress Analysis", time: "10 days", software: "CAESAR", detail: "Steam and cooling-water header stress analysis, support-location checks and support-type recommendations." },
  { title: "Design, Validation & Optimization", time: "15 days", software: "Creo · Creo Simulation", detail: "Pump-package baseplate design, shaft-deflection verification and FEA-based optimization." },
];

const industries = ["Refinery", "Power", "Pharma", "Food & Beverage", "Chemical", "Fertilizer", "Petrochemical"];
const clients = ["Reliance", "L&T Energy", "Aarti Industries", "SRF", "Adani Wilmar", "Nayara Energy", "IFFCO", "Atul", "Ambuja Cement", "UPL", "Lanxess", "Bosch", "Tata Projects", "Alfa Laval"];

function Logo() {
  return <a className="brand" href="#home" aria-label="Visiontech Energy home">
    <span className="brand-mark"><i></i><b></b><em></em></span>
    <span><strong>VISIONTECH</strong><small>ENERGY</small><sup>Delivering value proposition</sup></span>
  </a>;
}
function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <header className="header">
    <div className="container nav-wrap">
      <Logo />
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
      <nav className={open ? "nav open" : "nav"}>
        <a href="#segments" onClick={close}>What we do</a>
        <a href="#distribution" onClick={close}>Products</a>
        <a href="#projects" onClick={close}>Projects</a>
        <a href="#engineering" onClick={close}>Engineering</a>
        <a href="#industries" onClick={close}>Industries</a>
        <a className="nav-cta" href="#contact" onClick={close}>Contact us <ArrowUpRight size={16}/></a>
      </nav>
    </div>
  </header>;
}
function SectionHeading({kicker, title, desc, light=false}) {
  return <div className={`section-heading ${light ? "light" : ""}`}>
    {kicker && <span className="kicker">{kicker}</span>}
    <h2>{title}</h2>
    {desc && <p>{desc}</p>}
  </div>;
}
const showcaseSlides = [
  { label: "Power generation", image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1400&q=85" },
  { label: "Solar energy", image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1400&q=85" },
  { label: "Wind power", image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1400&q=85" },
  { label: "Solar infrastructure", image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1400&q=85" },
  { label: "Electrical transmission", image: "https://images.unsplash.com/photo-1548337138-e87d889cc369?auto=format&fit=crop&w=1400&q=85" },
  { label: "Industrial engineering", image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1400&q=85" },
  { label: "Energy storage", image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1400&q=85" },
  { label: "Manufacturing", image: "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1400&q=85" },
  { label: "Industrial automation", image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1400&q=85" },
  { label: "Infrastructure projects", image: "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1400&q=85" }
];

const visualGallery = [
  { title: "Valves & flow control", category: "PRODUCTS", image: "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=900&q=85" },
  { title: "Pumps & process systems", category: "PRODUCTS", image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=85" },
  { title: "Power infrastructure", category: "PROJECTS", image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=900&q=85" },
  { title: "Engineering & fabrication", category: "ENGINEERING", image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=85" },
  { title: "Industrial automation", category: "ENGINEERING", image: "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&w=900&q=85" },
  { title: "Plant & piping solutions", category: "PROJECTS", image: "https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=900&q=85" },
];

function ScreensaverShowcase() {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setSlide(current => (current + 1) % showcaseSlides.length), 5200);
    return () => window.clearInterval(timer);
  }, [paused]);
  const current = showcaseSlides[slide];
  return <section className="showcase" aria-label="Visiontech Energy visual showcase" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
    <div className="showcase-image" key={current.image} style={{backgroundImage: `linear-gradient(90deg,rgba(4,18,35,.88),rgba(4,18,35,.22)),url(${current.image})`}} />
    <div className="showcase-grain" />
    <div className="container showcase-content">
      <span className="kicker">VISIONTECH ENERGY / {current.label}</span>
      <h2>{current.title}</h2>
      <p>{current.text}</p>
      <a className="btn btn-primary" href="#projects">Explore our capabilities <ArrowRight size={17}/></a>
      <div className="showcase-controls"><span>0{slide + 1} <i>/ 0{showcaseSlides.length}</i></span><div className="showcase-dots">{showcaseSlides.map((item, i) => <button key={item.title} aria-label={`Show slide ${i + 1}`} className={i === slide ? "active" : ""} onClick={() => setSlide(i)} />)}</div><button className="pause-button" onClick={() => setPaused(!paused)}>{paused ? "PLAY" : "PAUSE"}</button></div>
    </div>
  </section>;
}

function HeroCollage() {
  const [activeImage, setActiveImage] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveImage(current => (current + 1) % showcaseSlides.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, []);
  const next = (offset) => setActiveImage(current => (current + offset + showcaseSlides.length) % showcaseSlides.length);
  const images = [
    showcaseSlides[activeImage],
    showcaseSlides[(activeImage + 1) % showcaseSlides.length],
    showcaseSlides[(activeImage + 2) % showcaseSlides.length],
    showcaseSlides[(activeImage + 3) % showcaseSlides.length],
  ];
  return <div className="hero-visual hero-collage" aria-label="Rotating industrial image collage">
    <div className="collage-main" key={images[0].image} style={{backgroundImage: `url(${images[0].image})`}}>
      <span className="collage-main-shade" />
      <div className="collage-caption"><span>VISIONTECH ENERGY</span><b>{images[0].label}</b></div>
    </div>
    <div className="collage-side">
      {images.slice(1).map((item, index) => <div className={`collage-small collage-small-${index + 1}`} key={`${item.image}-${index}`} style={{backgroundImage: `url(${item.image})`}}><span>{item.label}</span></div>)}
    </div>
    <div className="collage-footer">
      <span><i className="collage-live-dot" /> INDUSTRIAL SOLUTIONS IN MOTION</span>
      <div className="collage-arrows">
        <button type="button" aria-label="Previous collage image" onClick={() => next(-1)}>‹</button>
        <button type="button" aria-label="Next collage image" onClick={() => next(1)}>›</button>
      </div>
    </div>
    <div className="floating-stat"><strong>4</strong><span>core business<br/>segments</span></div>
  </div>;
}

function App() {
  const [active, setActive] = useState("all");
  return <>
    <Header/>
    <main>
      
      <section className="values-gallery section-pad">
        <div className="section-heading">
          <span className="eyebrow">ENERGY • ENGINEERING • EXECUTION</span>
          <h2>Powering progress through <em>purposeful solutions.</em></h2>
          <p>A visual look at the technologies, people and infrastructure across the energy value chain.</p>
        </div>
        <div className="values-image-grid">
          {showcaseSlides.map((item, index) => <figure className="values-image" key={item.label}>
            <img src={item.image} alt={item.label} loading="lazy" />
            <figcaption><small>{String(index + 1).padStart(2, "0")}</small><b>{item.label}</b></figcaption>
          </figure>)}
        </div>
      </section>

<section className="hero" id="home">
        <div className="hero-grid"></div>
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow"><span className="pulse"></span> Industrial solutions partner</span>
            <h1>Engineering the<br/><em>flow of industry.</em></h1>
            <p>Integrated products, project execution and engineering expertise for industries that keep the world moving.</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#segments">Explore our capabilities <ArrowRight size={18}/></a>
              <a className="text-link" href="#contact">Talk to our team <ArrowUpRight size={17}/></a>
            </div>
            <div className="hero-proof"><span><CheckCircle2/> Product & project solutions</span><span><CheckCircle2/> Engineering-led approach</span></div>
          </div>
          <HeroCollage />

        </div>
        <div className="hero-bottom"><div className="container bottom-inner"><span>VISIONTECH ENERGY</span><span>Products · Projects · Engineering</span></div></div>
      </section>

      <section className="intro section-pad" id="segments">
        <div className="container">
          <div className="intro-top"><SectionHeading kicker="Our business" title="One partner. Multiple capabilities." desc="From critical industrial products to complex turnkey execution, we bring the right capabilities together to move projects forward."/></div>
          <div className="segment-grid">
            {segments.map((s, i) => { const Icon=s.icon; return <a className="segment-card" href={`#${s.id}`} key={s.id}>
              <div className="segment-num">0{i+1}</div><div className="segment-icon"><Icon size={25}/></div><span className="segment-eyebrow">{s.eyebrow}</span><h3>{s.title}</h3><p>{s.desc}</p><span className="card-arrow"><ArrowUpRight size={18}/></span>
            </a>})}
          </div>
        </div>
      </section>

      <ScreensaverShowcase />

      <section className="visual-gallery section-pad" id="gallery">
        <div className="container">
          <SectionHeading kicker="Inside Visiontech Energy" title="A closer look at industry." desc="Explore industrial environments, equipment and engineering themes across our business segments." />
          <div className="visual-gallery-grid">
            {visualGallery.map((item, i) => <a className={`visual-tile visual-tile-${i + 1}`} href="#contact" key={item.title}>
              <img src={item.image} alt={item.title} loading="lazy" />
              <span className="visual-shade" />
              <span className="visual-tile-copy"><small>{item.category}</small><b>{item.title}</b><i>Enquire <ArrowUpRight size={15}/></i></span>
            </a>)}
          </div>
        </div>
      </section>

      <section className="distribution section-pad" id="distribution">
        <div className="container">
          <div className="split-heading"><SectionHeading kicker="01 / Distribution" title="Industrial products.<br/>Purpose-built performance." desc="A comprehensive portfolio designed to support reliable operation across process, power and manufacturing environments."/></div>
          <div className="filter-row"><span>Explore product categories</span><div className="filter-pills"><button className={active==="all"?"selected":""} onClick={()=>setActive("all")}>All products</button><button className={active==="flow"?"selected":""} onClick={()=>setActive("flow")}>Flow & process</button><button className={active==="motion"?"selected":""} onClick={()=>setActive("motion")}>Motion & precision</button></div></div>
          <div className="product-grid">
            {distribution.filter((d,i)=>active==="all" || (active==="flow" && [0,1,4,5].includes(i)) || (active==="motion" && [2,3].includes(i))).map((d,i)=>{const Icon=d.icon;return <article className="product-card" key={d.title}><div className="product-card-top"><div className="product-icon"><Icon size={24}/></div><span className="product-index">CATEGORY / {String(i+1).padStart(2,"0")}</span></div><h3>{d.title}</h3><ul>{d.items.map(item=><li key={item}>{item}</li>)}</ul><a href="#contact" className="inline-link">Enquire about products <ArrowUpRight size={15}/></a></article>})}
          </div>
        </div>
      </section>

      <section className="project-band" id="projects">
        <div className="container project-intro"><div><span className="kicker">02 / Turnkey projects</span><h2>From first drawing<br/>to final handover.</h2></div><p>We take responsibility across the project lifecycle — coordinating engineering, procurement, construction, installation and commissioning to deliver complete industrial solutions.</p></div>
        <div className="container project-grid">
          {projects.map((p,i)=><article className="project-card" key={p.title}><div className="project-top"><span>0{i+1}</span><MoveRight size={20}/></div><h3>{p.title}</h3><p>{p.desc}</p><div className="tag-list">{p.tags.map(t=><span key={t}>{t}</span>)}</div></article>)}
        </div>
      </section>

      <section className="sourcing section-pad" id="sourcing">
        <div className="container"><SectionHeading kicker="03 / Sourcing integration" title="A smarter way to source." desc="Four flexible models provide complete supply-chain support for domestic and import purchases, aligned to customer requirements."/>
          <div className="sourcing-grid">{sourcing.map((s,i)=><article className="sourcing-card" key={s.title}><span className="sourcing-number">0{i+1}</span><h3>{s.title}</h3><p>{s.desc}</p><div className="benefit-title">Key benefits</div><ul>{s.benefits.map(b=><li key={b}><CheckCircle2 size={15}/>{b}</li>)}</ul></article>)}</div>
        </div>
      </section>

      <section className="engineering section-pad" id="engineering">
        <div className="container"><div className="engineering-head"><SectionHeading kicker="04 / Engineering services" title="Ideas engineered into reality." desc="Technical services spanning reverse engineering, detailed design, validation and optimization — backed by practical project experience."/></div>
          <div className="engineering-grid">{engineering.map((e,i)=><article className="engineering-card" key={e.title}><div className="eng-card-head"><span>CASE / {String(i+1).padStart(2,"0")}</span><DraftingCompass size={19}/></div><h3>{e.title}</h3><p>{e.detail}</p><div className="eng-meta"><div><small>Timeline</small><b>{e.time}</b></div><div><small>Software used</small><b>{e.software}</b></div></div></article>)}</div>
        </div>
      </section>

      <section className="industries section-pad" id="industries">
        <div className="industry-image"></div><div className="container industry-content"><div><span className="kicker">Industries we serve</span><h2>Supporting the sectors<br/>that power progress.</h2><p>Our product and project capabilities serve a diverse range of process and infrastructure industries.</p></div><div className="industry-list">{industries.map((v,i)=><div className="industry-item" key={v}><span>0{i+1}</span><b>{v}</b><ArrowUpRight size={17}/></div>)}</div></div>
      </section>

      <section className="clients section-pad"><div className="container"><SectionHeading kicker="Our clients" title="Trusted across industries." desc="The brochure features organizations across energy, manufacturing, chemicals and infrastructure."/><div className="client-grid">{clients.map((c,i)=><div className="client-box" key={c}><span>{String(i+1).padStart(2,"0")}</span><b>{c}</b></div>)}</div><p className="client-note">Selected names represented from the company profile. Logos can be added here for a final branded version.</p></div></section>

      <section className="cta-section" id="contact"><div className="container cta-inner"><div><span className="kicker">Let's build what’s next</span><h2>Have a project<br/>in mind?</h2><p>Connect with our team to discuss products, sourcing requirements or turnkey project needs.</p></div><div className="contact-panel"><div className="contact-row"><span className="contact-icon"><Mail/></span><div><small>General enquiries</small><a href={`mailto:${email}`}>{email}</a></div></div><div className="contact-row"><span className="contact-icon"><Mail/></span><div><small>Sales enquiries</small><a href={`mailto:${salesEmail}`}>{salesEmail}</a></div></div><div className="contact-row"><span className="contact-icon"><Phone/></span><div><small>Contact</small><a href="tel:+919604809099">+91 96048 09099</a><small>Mr. Vadiraj Galagali</small></div></div><div className="contact-row"><span className="contact-icon"><MapPin/></span><div><small>Office</small><p>Vedas Center, First Floor, Office No. 11,<br/>DP Road, Aundh, Pune – 411007, Maharashtra, India</p></div></div><a className="btn btn-primary contact-button" href={`mailto:${salesEmail}?subject=Enquiry%20-%20Visiontech%20Energy%20Solutions`}>Send an enquiry <ArrowUpRight size={17}/></a></div></div></section>
    </main>
    <footer className="footer"><div className="container footer-top"><Logo/><p>Delivering value proposition through industrial products, project execution and engineering services.</p><a href="#home" className="back-top">Back to top ↑</a></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Visiontech Energy. All rights reserved.</span><span>Industrial solutions partner</span></div></footer>
  </>;
}
createRoot(document.getElementById("root")).render(<App />);
