import { getProjects } from "@/lib/projects";
import { Card } from "./ui";

export default function Home() {
  const projects = getProjects();
  return (
    <main>
      {projects.length ? (
        <ul className="grid">
          {projects.map((p) => (
            <Card key={p.slug} href={`/${p.slug}`} name={p.title} sub={p.description} />
          ))}
        </ul>
      ) : (
        <p className="empty">No projects yet. Add a folder to <code>public/projects/</code>.</p>
      )}
    </main>
  );
}
