import fs from "node:fs";
import path from "node:path";

// Every folder in public/projects/ is one project.
const DIR = path.join(process.cwd(), "public", "projects");

const prettify = (s) =>
  s.replace(/\.html$/i, "").replace(/[-_]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

function readJSON(file) {
  try { return JSON.parse(fs.readFileSync(file, "utf8")); } catch { return {}; }
}

function htmlTitle(file) {
  try {
    const m = fs.readFileSync(file, "utf8").match(/<title[^>]*>([^<]*)<\/title>/i);
    return m && m[1].trim();
  } catch { return null; }
}

// Screens: listed in project.json "screens", otherwise every .html file at the top of the folder.
function screensOf(slug, meta) {
  const folder = path.join(DIR, slug);
  const list = meta.screens
    ? meta.screens.map((s) => (typeof s === "string" ? { file: s } : s))
    : fs.readdirSync(folder)
        .filter((f) => f.toLowerCase().endsWith(".html") && !f.endsWith(".dc.html"))
        .sort((a, b) => (a === "index.html" ? -1 : b === "index.html" ? 1 : a.localeCompare(b)))
        .map((file) => ({ file }));
  return list.map(({ file, title }) => ({
    id: file.replace(/\.html$/i, "").replace(/[^\w-]+/g, "-").toLowerCase(),
    file,
    src: `/projects/${slug}/${file.split("/").map(encodeURIComponent).join("/")}`,
    title: title || htmlTitle(path.join(folder, file)) || prettify(path.basename(file)),
  }));
}

export function getProjects() {
  if (!fs.existsSync(DIR)) return [];
  return fs.readdirSync(DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith(".") && !d.name.startsWith("_"))
    .map((d) => {
      const meta = readJSON(path.join(DIR, d.name, "project.json"));
      return {
        slug: d.name,
        title: meta.title || prettify(d.name),
        description: meta.description || "",
        order: meta.order ?? 999,
        hidden: !!meta.hidden,
        screens: screensOf(d.name, meta),
      };
    })
    .filter((p) => !p.hidden && p.screens.length)
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
}

export function getProject(slug) {
  return getProjects().find((p) => p.slug === slug) || null;
}
