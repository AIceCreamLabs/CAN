"use client";

import { useState, useEffect } from "react";
import { Project } from "@/types/project";
import { ProjectCard } from "./ProjectCard";

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const [scale, setScale] = useState(1);
  const [isScrolling, setIsScrolling] = useState(false);

  useEffect(() => {
    let ticking = false;
    let scrollTimeout: NodeJS.Timeout | null = null;

    const handleWheel = (e: WheelEvent) => {
      // Don't scale when a slider is open (body scroll is locked)
      if (document.body.style.overflow === "hidden") return;
      // Don't scale on horizontal scroll
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolling(true);
          setScale(0.9);
          ticking = false;
        });
        ticking = true;
      }

      if (scrollTimeout) clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        setIsScrolling(false);
      }, 50);
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    return () => {
      window.removeEventListener("wheel", handleWheel);
      if (scrollTimeout) clearTimeout(scrollTimeout);
    };
  }, []);

  useEffect(() => {
    if (!isScrolling && scale !== 1) {
      setScale(1);
    }
  }, [isScrolling, scale]);

  const transitionDuration = scale === 1 ? 1500 : 500;

  return (
    <div
      className="space-y-8 flex flex-col items-center"
      style={{
        transform: `scale(${scale})`,
        transition: `transform ${transitionDuration}ms ease-out`,
      }}
    >
      {projects.map((p, index) => (
        <ProjectCard key={p.id} project={p} index={index} />
      ))}
    </div>
  );
}
