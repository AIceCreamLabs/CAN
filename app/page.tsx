import { projects } from "@/data/projects";
import { ProjectGrid } from "@/components/ProjectGrid";

export default function HomePage() {
  return (
    <div className="pt-24">
      <ProjectGrid projects={projects} />
    </div>
  );
}
