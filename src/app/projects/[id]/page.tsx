"use client";

import { useState, useRef, useEffect } from "react";
import { projects } from "@/data/projects";
import Image from "next/image";
import Link from "next/link";

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  const project = projects.find((p) => p.id === params.id);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [cursorStyle, setCursorStyle] = useState<"default" | "arrow">("default");

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Project not found</h1>
          <Link href="/" className="text-sm uppercase tracking-wider hover:opacity-50">
            ← Back to projects
          </Link>
        </div>
      </div>
    );
  }

  // Horizontal scroll with mouse
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      container.scrollLeft += e.deltaY;
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => container.removeEventListener("wheel", handleWheel);
  }, []);

  return (
    <div className="fixed inset-0 bg-white z-40 overflow-y-auto">
      {/* Project overlay card - 80% viewport */}
      <div className="min-h-screen flex flex-col">
        {/* Top bar with back button */}
        <div className="sticky top-0 bg-white z-10 px-6 py-4 flex items-center justify-between border-b border-gray-200">
          <Link href="/" className="text-sm uppercase tracking-wider hover:opacity-50">
            ← Back to projects
          </Link>
          <span className="text-xs uppercase tracking-wider text-gray-400">Project {project.id}</span>
        </div>

        {/* Main project card */}
        <div className="max-w-[80vw] mx-auto w-full py-12">
          <div className="grid grid-cols-[50%_30%] gap-[10%] mb-16">
            {/* Left: Hero image */}
            <div className="relative" style={{ aspectRatio: "16/9" }}>
              <Image
                src={project.heroImages[0]}
                alt={project.name}
                fill
                className="object-cover"
              />
            </div>

            {/* Right: Metadata + Description */}
            <div>
              {/* Icon */}
              <div className="w-20 h-20 bg-black mb-6 flex items-center justify-center">
                <div className="w-10 h-10 border-2 border-white" />
              </div>

              {/* Name and location */}
              <h1 className="text-4xl font-bold mb-2">{project.name}</h1>
              <p className="text-gray-500 uppercase tracking-wider text-sm mb-8">
                {project.location}
              </p>

              {/* Year, Typology, Status */}
              <div className="space-y-4 mb-8 text-sm">
                <div>
                  <span className="text-gray-400 uppercase tracking-wider text-xs">Year</span>
                  <p className="font-semibold">{project.year || "N/A"}</p>
                </div>
                <div>
                  <span className="text-gray-400 uppercase tracking-wider text-xs">Typology</span>
                  <p className="font-semibold">{project.typology || project.category}</p>
                </div>
                <div>
                  <span className="text-gray-400 uppercase tracking-wider text-xs">Status</span>
                  <p className="font-semibold">{project.status || "N/A"}</p>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm leading-relaxed mb-8">
                {project.description}
              </p>

              {/* Share buttons */}
              <div className="border-t pt-6">
                <p className="text-xs uppercase tracking-wider text-gray-400 mb-3">Share</p>
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-black" />
                  <div className="w-8 h-8 bg-black" />
                  <div className="w-8 h-8 bg-black" />
                </div>
              </div>
            </div>
          </div>

          {/* Horizontal scrolling slider */}
          <div
            ref={scrollContainerRef}
            className="overflow-x-scroll overflow-y-hidden whitespace-nowrap scroll-smooth pb-16 cursor-pointer"
            onMouseEnter={() => setCursorStyle("arrow")}
            onMouseLeave={() => setCursorStyle("default")}
            style={{
              cursor: cursorStyle === "arrow" ? "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\"><rect width=\"20\" height=\"20\" x=\"2\" y=\"2\" fill=\"none\" stroke=\"black\" stroke-width=\"2\"/><path d=\"M12 8 L16 12 L12 16\" fill=\"none\" stroke=\"black\" stroke-width=\"2\"/></svg>') 12 12, pointer" : "default"
            }}
          >
            <div className="inline-flex gap-8">
              {/* Additional images */}
              {project.heroImages.slice(1).map((img, idx) => (
                <div key={idx} className="inline-block w-[60vw] relative" style={{ aspectRatio: "16/9" }}>
                  <Image src={img} alt={`${project.name} ${idx + 2}`} fill className="object-cover" />
                </div>
              ))}

              {/* Google Maps placeholder */}
              <div className="inline-block w-[60vw] bg-gray-200 relative" style={{ aspectRatio: "16/9" }}>
                <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                  Map: {project.location}
                </div>
                
                {/* Team credits - right 40% */}
                <div className="absolute right-0 top-0 bottom-0 w-[40%] bg-white p-8 overflow-y-auto">
                  <h3 className="text-sm uppercase tracking-wider mb-6">Team</h3>
                  {project.team.map((member, idx) => (
                    <div key={idx} className="mb-4">
                      <p className="font-semibold text-sm">{member}</p>
                      <p className="text-xs text-gray-500">Role</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related projects grid (zoomed out 60%) */}
        <div className="max-w-[1400px] mx-auto px-8 mt-32 pb-24">
          <div className="grid grid-cols-3 gap-16">
            {projects.filter(p => p.id !== project.id).slice(0, 6).map((p) => (
              <Link
                key={p.id}
                href={`/projects/${p.id}`}
                className="group transform scale-75 hover:scale-100 transition-transform duration-500"
              >
                <div className="relative mb-4" style={{ aspectRatio: "16/9" }}>
                  <Image src={p.heroImages[0]} alt={p.name} fill className="object-cover" />
                </div>
                <h3 className="font-bold">{p.name}</h3>
                <p className="text-sm text-gray-500">{p.location}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
