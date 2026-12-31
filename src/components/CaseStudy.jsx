import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { profile } from "../data/portfolio.js";

function CaseProfileCard({ onNotice }) {
  const [expanded, setExpanded] = useState(false);
  const [stuck, setStuck] = useState(false);
  const sentinelRef = useRef(null);
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setStuck(!entry.isIntersecting),
      { rootMargin: "-74px 0px 0px 0px" },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);
  const resumeUrl = profile.links.cv;
  const messageUrl = `mailto:${profile.email}?subject=${encodeURIComponent("Portfolio inquiry")}`;
  const handleMessage = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      onNotice?.(`Email copied: ${profile.email}`);
    } catch {
      onNotice?.(`Email: ${profile.email}`);
    }
    window.location.href = messageUrl;
  };

  return (
    <><span ref={sentinelRef} aria-hidden="true" style={{ display: "block", height: 1 }} /><aside className={`case-profile${expanded ? " is-expanded" : ""}${stuck && !expanded ? " is-stuck" : ""}`} aria-label="Designer profile">
      <button className="case-profile-toggle" type="button" aria-expanded={expanded} onClick={() => setExpanded((open) => !open)}>
        <img src="./profile/mai-profile.jpeg" alt="Mai Matzner" width="96" height="96" />
        <span className="case-profile-identity"><strong>{profile.name}</strong><small>{profile.title}</small></span>
        <span className="case-profile-chevron" aria-hidden="true">{expanded ? "−" : "+"}</span>
      </button>
      <div className="case-profile-details">
        <p>{profile.statement}</p>
        <div className="case-profile-meta"><span>{profile.location}</span><span>{profile.email}</span></div>
        <div className="case-profile-resume">
          <div><span>TOOLS</span><p>{profile.tools.join(" · ")}</p></div>
          <div><span>EDUCATION</span><p>{profile.education.map((item) => `${item.school} (${item.period})`).join(" · ")}</p></div>
          <div><span>EXPERIENCE</span><p>{profile.experience.map((item) => item.title).join(" · ")}</p></div>
        </div>
        <div className="case-profile-actions">
          {resumeUrl && <a href={resumeUrl} target="_blank" rel="noreferrer">View resume <ArrowUpRight size={14} /></a>}
          {profile.email && <button type="button" onClick={handleMessage}>Message me <ArrowUpRight size={14} /></button>}
          {profile.email && <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent("Portfolio inquiry")}`} target="_blank" rel="noreferrer">Gmail <ArrowUpRight size={14} /></a>}
        </div>
      </div>
    </aside></>
  );
}

// Recreates a Figma "after delay → dissolve" loop: each slide holds, then the next one fades in on top of it.
function Slideshow({ item, eager }) {
  const { slides } = item;
  const [{ active, prev }, setState] = useState({ active: 0, prev: null });

  useEffect(() => {
    if (slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const fadeIn = prev === null ? 0 : slides[prev].transition;
    const timer = window.setTimeout(() => {
      setState(({ active: current }) => ({ active: (current + 1) % slides.length, prev: current }));
    }, (fadeIn + slides[active].hold) * 1000);
    return () => window.clearTimeout(timer);
  }, [active, prev, slides]);

  return (
    <div className="slideshow" style={{ aspectRatio: `${item.width} / ${item.height}` }}>
      {slides.map((slide, index) => {
        const isActive = index === active;
        const isPrev = index === prev;
        const style = isActive
          ? { opacity: 1, zIndex: 2, transition: prev === null ? "none" : `opacity ${slides[prev].transition}s ${slides[prev].easing || "ease"}` }
          : { opacity: isPrev ? 1 : 0, zIndex: isPrev ? 1 : 0, transition: "none" };
        return <img key={slide.src} src={slide.src} alt={isActive ? slide.alt : ""} aria-hidden={!isActive} width={item.width} height={item.height} loading={eager ? "eager" : "lazy"} decoding="async" style={style} />;
      })}
    </div>
  );
}

function BurgerKingLogo({ className = "" }) {
  return <img className={`bk-logo-image ${className}`} src="./profile/burger-logo-cutout.png" alt="" width="139" height="151" />;
}

function BurgerKingMenuIcon() {
  return <span className="bk-menu-icon" aria-hidden="true"><i /><i /><i /></span>;
}

function BurgerKingDrawer({ open, onClose, onLogin }) {
  return (
    <div id="burger-king-menu" className={`bk-drawer${open ? " is-open" : ""}`} aria-hidden={!open}>
      <button className="bk-drawer-close" type="button" aria-label="Close menu" disabled={!open} onClick={onClose}>×</button>
      <BurgerKingLogo className="bk-drawer-logo" />
      <button className="bk-drawer-signin" type="button" disabled={!open} onClick={onLogin}>Sign In</button>
      <nav aria-label="Burger King menu">
        {["Menu", "Jobs", "Earn", "About"].map((label) => (
          <button key={label} type="button" disabled={!open} onClick={onClose}>{label}</button>
        ))}
      </nav>
    </div>
  );
}

function BurgerKingLogin({ open, onClose }) {
  if (!open) return null;
  return (
    <div className="bk-login-overlay" role="dialog" aria-modal="true" aria-label="Sign in">
      <div className="bk-login-card">
        <button className="bk-login-close" type="button" aria-label="Close sign-in" onClick={onClose}>×</button>
        <BurgerKingLogo className="bk-login-logo" />
        <label><span>User Name</span><input type="text" autoComplete="username" /></label>
        <label><span>Password</span><input type="password" autoComplete="current-password" /></label>
        <label className="bk-login-remember"><input type="checkbox" /><span>Remember Me</span></label>
        <button className="bk-login-submit" type="button" onClick={onClose}>Sign In</button>
        <button className="bk-login-forgot" type="button" onClick={onClose}>Forgot Password?</button>
      </div>
    </div>
  );
}

function BurgerKingHeader({ item, menuOpen, onToggleMenu, onLogin }) {
  return (
    <div className="bk-header">
      <img src={item.src} alt={item.alt} width={item.width} height={item.height} loading="eager" />
      <button className="bk-header-login" type="button" aria-label="Log in" onClick={onLogin} />
      <button className="bk-header-menu" type="button" aria-label="Open menu" aria-expanded={menuOpen} aria-controls="burger-king-menu" onClick={onToggleMenu} />
    </div>
  );
}

function CrownIcon() {
  return (
    <svg className="bk-crown" viewBox="0 0 74 42" aria-hidden="true">
      <path d="M5 12 20 24 37 5 54 24 69 12 62 38H12Z" fill="currentColor" />
    </svg>
  );
}

function BurgerKingHero({ item }) {
  const { slides } = item;
  const [{ active, prev }, setState] = useState({ active: 0, prev: null });

  useEffect(() => {
    if (slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const fadeIn = prev === null ? 0 : slides[prev].transition;
    const timer = window.setTimeout(() => {
      setState(({ active: current }) => ({ active: (current + 1) % slides.length, prev: current }));
    }, (fadeIn + slides[active].hold) * 1000);
    return () => window.clearTimeout(timer);
  }, [active, prev, slides]);

  const activeSlide = slides[active];
  const copyDuration = prev === null ? 0 : slides[prev].transition;
  const copyLeft = activeSlide.copyLeft || (activeSlide.position === "right" ? "68%" : "6%");
  const copyTop = activeSlide.copyTop || "40%";
  const copyClass = activeSlide.tone === "dark" ? " is-dark" : "";

  return (
    <div className="bk-hero" style={{ aspectRatio: `${item.width} / ${item.height}`, background: activeSlide.background }}>
      {slides.map((slide, index) => {
        const isActive = index === active;
        const isPrev = index === prev;
        const style = {
          opacity: isActive ? 1 : isPrev ? 0 : 0,
          zIndex: isPrev ? 2 : isActive ? 1 : 0,
          transition: isPrev && prev !== null ? `opacity ${slides[prev].transition}s ${slides[prev].easing || "ease"}` : "none",
        };
        return (
          <div key={slide.src} className="bk-hero-slide" style={style}>
            <img className={`bk-hero-image${slide.patch === "right" ? " is-right" : " is-left"}`} src={slide.src} alt="" aria-hidden="true" width={item.width} height={item.height} loading="eager" decoding="async" />
          </div>
        );
      })}
      <div className={`bk-hero-copy${copyClass}`} style={{ left: copyLeft, top: copyTop, transitionDuration: `${copyDuration}s`, "--crown-gap": activeSlide.crownGap || ".7cqw" }}>
        <CrownIcon />
        <h2>All You Need is Right Here</h2>
        <p>Your favorites grilled to perfection</p>
        <span className="bk-hero-order">ORDER</span>
      </div>
    </div>
  );
}

function BurgerKingPrototype({ project }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const header = project.gallery[0];
  const hero = project.gallery[1];
  const footer = project.gallery[2];

  const toggleMenu = () => setMenuOpen((open) => !open);

  return (
    <div className="bk-prototype">
      <BurgerKingHeader item={header} menuOpen={menuOpen} onToggleMenu={toggleMenu} onLogin={() => setLoginOpen(true)} />
      <BurgerKingDrawer open={menuOpen} onClose={() => setMenuOpen(false)} onLogin={() => { setMenuOpen(false); setLoginOpen(true); }} />
      <BurgerKingHero item={hero} />
      <img className="bk-footer" src={footer.src} alt={footer.alt} width={footer.width} height={footer.height} loading="eager" decoding="async" />
      <BurgerKingLogin open={loginOpen} onClose={() => setLoginOpen(false)} />
    </div>
  );
}

function BurgerKingCase({ project, onBack, onNotice }) {
  return (
    <article className="case-study image-case-study is-page-case" style={{ "--page-width": `${project.pageWidth}px` }}>
      <button className="back-link" onClick={onBack}><ArrowLeft size={15} aria-hidden="true" /> All work</button>
      <CaseProfileCard onNotice={onNotice} />
      <header className="gallery-heading">
        <div className="case-kicker"><span>CASE {project.id}</span><span>{project.context}</span></div>
        <h1 dir="auto">{project.title}</h1>
        <p className="case-description" dir="auto">{project.description}</p>
        <a className="behance-link" dir="ltr" href={project.prototypeUrl} target="_blank" rel="noreferrer">Open Figma prototype <ArrowUpRight size={14} aria-hidden="true" /></a>
      </header>
      <div className="artwork-gallery is-page" aria-label={`${project.title} interactive prototype`}>
        <BurgerKingPrototype project={project} />
      </div>
      <footer className="gallery-footer"><span>END / 03 BOARDS</span><button onClick={onBack}>Back to work <ArrowLeft size={14} /></button></footer>
    </article>
  );
}

function ImageGallery({ project, onBack, onNotice }) {
  return (
    <article className={`case-study image-case-study${project.direction === "rtl" ? " is-rtl" : ""}${project.pageWidth ? " is-page-case" : ""}`} dir={project.direction || "ltr"} style={project.pageWidth ? { "--page-width": `${project.pageWidth}px` } : undefined}>
      <button className="back-link" onClick={onBack}><ArrowLeft size={15} aria-hidden="true" /> All work</button>
      <CaseProfileCard onNotice={onNotice} />
      <header className="gallery-heading">
        <div className="case-kicker"><span>CASE {project.id}</span><span>{project.context}</span></div>
        <h1 dir="auto">{project.title}</h1>
        <p className="case-description" dir="auto">{project.description}</p>
        <a className="behance-link" dir="ltr" href={project.behanceUrl || project.prototypeUrl} target="_blank" rel="noreferrer">{project.behanceUrl ? "View on Behance" : "Open Figma prototype"} <ArrowUpRight size={14} aria-hidden="true" /></a>
      </header>
      <div className={`artwork-gallery${project.galleryLayout === "grid" ? " is-board-grid" : ""}${project.galleryLayout === "page" ? " is-page" : ""}`} aria-label={`${project.title} image collection`}>
        {project.gallery.map((image, index) => (
          <figure className="gallery-figure" key={image.src}>
            {!project.galleryLayout && <div className="gallery-counter"><span>{String(index + 1).padStart(2, "0")}</span><i /><span>{String(project.gallery.length).padStart(2, "0")}</span></div>}
            {image.type === "slideshow"
              ? <Slideshow item={image} eager={index < 2} />
              : <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading={index === 0 ? "eager" : "lazy"} fetchPriority={index === 0 ? "high" : "auto"} decoding="async" />}
          </figure>
        ))}
      </div>
      <footer className="gallery-footer"><span>END / {String(project.gallery.length).padStart(2, "0")} BOARDS</span><button onClick={onBack}>Back to work <ArrowLeft size={14} /></button></footer>
    </article>
  );
}

export default function CaseStudy({ project, onBack, onNotice }) {
  if (project.interactive === "burger-king") return <BurgerKingCase project={project} onBack={onBack} onNotice={onNotice} />;
  return <ImageGallery project={project} onBack={onBack} onNotice={onNotice} />;
}