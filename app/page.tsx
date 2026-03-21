import { projects as staticProjects } from "@/data/projects";
import { ProjectGrid } from "@/components/ProjectGrid";
import { readFile } from "fs/promises";
import path from "path";

async function getAllProjects() {
  try {
    const raw = await readFile(path.join(process.cwd(), "data", "projects.json"), "utf-8");
    const dynamic = JSON.parse(raw);
    // Dynamic projects override static ones with the same id
    const staticFiltered = staticProjects.filter(
      (s) => !dynamic.find((d: { id: string }) => d.id === s.id)
    );
    return [...dynamic, ...staticFiltered];
  } catch {
    return staticProjects;
  }
}

export default async function HomePage() {
  const projects = await getAllProjects();
  return (
    <div className="pt-24">
      <ProjectGrid projects={projects} />
    </div>
  );
}
