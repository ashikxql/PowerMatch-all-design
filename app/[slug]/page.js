import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, getProjects } from "@/lib/projects";
import { Card } from "../ui";
import Viewer from "../viewer";

export const dynamicParams = false;
export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }) {
  const p = getProject((await params).slug);
  return { title: p ? `${p.title} · PowerMatch Design Lab` : "Not found" };
}

export default async function ProjectPage({ params }) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  // One screen: open the prototype straight away. Several: list them.
  if (project.screens.length === 1) return <Viewer project={project} screen={project.screens[0]} />;
  return (
    <main>
      <Link className="back" href="/">‹ All projects</Link>
      <h1>{project.title}</h1>
      {project.description ? <p className="lead">{project.description}</p> : null}
      <ul className="grid screens">
        {project.screens.map((s) => (
          <Card key={s.id} href={`/${project.slug}/${s.id}`} name={s.title} />
        ))}
      </ul>
    </main>
  );
}
