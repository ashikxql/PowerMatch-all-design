import Link from "next/link";

// Shows one prototype screen full width, with back / previous / next controls.
export default function Viewer({ project, screen }) {
  const i = project.screens.findIndex((s) => s.id === screen.id);
  const many = project.screens.length > 1;
  const prev = project.screens[i - 1];
  const next = project.screens[i + 1];
  const back = many ? `/${project.slug}` : "/";
  return (
    <div className="viewer">
      <div className="bar">
        <Link className="back" href={back}>‹ {many ? project.title : "All projects"}</Link>
        <span className="title">{many ? screen.title : project.title}</span>
        <span className="actions">
          {many && (
            <>
              <Link className={`btn ${prev ? "" : "off"}`} href={prev ? `/${project.slug}/${prev.id}` : "#"} aria-disabled={!prev}>‹ Prev</Link>
              <span className="count">{i + 1} / {project.screens.length}</span>
              <Link className={`btn ${next ? "" : "off"}`} href={next ? `/${project.slug}/${next.id}` : "#"} aria-disabled={!next}>Next ›</Link>
            </>
          )}
          <a className="btn" href={screen.src} target="_blank" rel="noreferrer">Open full screen ↗</a>
        </span>
      </div>
      <iframe key={screen.src} src={screen.src} title={screen.title} />
    </div>
  );
}
