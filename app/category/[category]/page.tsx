import { projects } from "@/data/projects";
import { ProjectGrid } from "@/components/ProjectGrid";
import { Project } from "@/types/project";

export const dynamic = "force-dynamic";

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const filtered = projects.filter((p: Project) => p.category === category);
  
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
      <h1 className="text-5xl md:text-7xl font-bold mb-16 uppercase tracking-tight">
        {category.toUpperCase()}
      </h1>
      <ProjectGrid projects={filtered} />
    </div>
  );
}
