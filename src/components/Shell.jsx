import {
  AppWindow,
  Blocks,
  CircleUserRound,
  Command,
  FlaskConical,
  Search,
  SlidersHorizontal,
} from "lucide-react";

const sections = [
  { id: "overview", label: "Overview", Icon: AppWindow },
  { id: "work", label: "Case files", Icon: Blocks },
  { id: "playground", label: "Playground", Icon: FlaskConical },
  { id: "system", label: "Design system", Icon: SlidersHorizontal },
  { id: "about", label: "Profile", Icon: CircleUserRound },
];

export function Sidebar({ active, onNavigate, onCommand, name, caseCount }) {
  return (
    <aside className="sidebar">
      <a className="brand" href="#overview" onClick={(event) => { event.preventDefault(); onNavigate("overview"); }}>
        <img className="brand-mark" src="./profile/mai-profile.jpeg" alt="" width="34" height="34" />
        <span><strong>{name}<i>.</i></strong><small>DESIGN WORKSPACE</small></span>
      </a>

      <div className="side-label">WORKSPACE <span>01</span></div>
      <nav className="side-nav" aria-label="Workspace navigation">
        {sections.map(({ id, label, Icon }) => (
          <button className={`nav-item${active === id ? " is-active" : ""}`} key={id} onClick={() => onNavigate(id)} aria-current={active === id ? "page" : undefined}>
            <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
            <span>{label}</span>
            {id === "work" && <span className="nav-count">{String(caseCount).padStart(2, "0")}</span>}
          </button>
        ))}
      </nav>

      <div className="side-bottom">
        <div className="side-note"><span className="status-dot" /><span>Available for UX/UI opportunities<br />Rishon LeZion, Israel</span></div>
        <button className="command-hint side-search" onClick={onCommand} aria-label="Open command palette">
          <Search size={15} aria-hidden="true" /><span>Quick find</span><kbd>{/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘ K" : "Ctrl K"}</kbd>
        </button>
        <div className="side-status">PERSONAL SPACE</div>
      </div>
    </aside>
  );
}

export function Topbar({ title, route, onRecruiter, onCommand, recruiterActive }) {
  const isCase = route.startsWith("case/");
  return (
    <header className="topbar">
      <div className="breadcrumbs">
        <span>MAI / SPACE</span><span className="crumb-slash">/</span><strong>{isCase ? "CASE FILE" : title.toUpperCase()}</strong>
      </div>
      <div className="topbar-actions">
        <button className="top-search" onClick={onCommand}><Search size={14} aria-hidden="true" /><span>Find anything</span><kbd>{/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘ K" : "Ctrl K"}</kbd></button>
        <span className="top-divider" aria-hidden="true" />
        <button className={`recruiter-button${recruiterActive ? " is-active" : ""}`} onClick={onRecruiter} aria-pressed={recruiterActive}>
          <span className="recruiter-indicator" />{recruiterActive ? "Exit recruiter" : "Recruiter mode"}
        </button>
        <button className="mobile-search" onClick={onCommand} aria-label="Open command palette"><Search size={20} strokeWidth={2.2} /></button>
      </div>
    </header>
  );
}