import { notFound } from "next/navigation";
import { getProject, getProjects } from "@/lib/projects";
import Viewer from "../../viewer";

export const dynamicParams = false;
export function generateStaticParams() {
  return getProjects().flatMap((p) => p.screens.map((s) => ({ slug: p.slug, screen: s.id })));
}
export async function generateMetadata({ params }) {
  const { slug, screen } = await params;
  const p = getProject(slug);
  const s = p?.screens.find((x) => x.id === screen);
  return { title: s ? `${s.title} · ${p.title}` : "Not found" };
}

export default async function ScreenPage({ params }) {
  const { slug, screen } = await params;
  const project = getProject(slug);
  const s = project?.screens.find((x) => x.id === screen);
  if (!s) notFound();
  return <Viewer project={project} screen={s} />;
}
