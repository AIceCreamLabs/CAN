"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Project } from "@/types/project";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isScrolledDown, setIsScrolledDown] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const customCursor = "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\"><rect width=\"20\" height=\"20\" x=\"2\" y=\"2\" fill=\"none\" stroke=\"black\" stroke-width=\"2\"/><path d=\"M12 8 L16 12 L12 16\" fill=\"none\" stroke=\"black\" stroke-width=\"2\"/></svg>') 12 12, pointer";

  useEffect(() => {
    let hasShrunk = false;

    const handleScroll = (e?: Event) => {
      const wheelEvent = e as WheelEvent | undefined;
      const deltaY = wheelEvent?.deltaY || 0;

      if (isExpanded && !hasShrunk && !isScrolledDown) {
        if (deltaY > 0) {
          setIsScrolledDown(true);
          hasShrunk = true;
          document.body.style.overflow = "";
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("wheel", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("wheel", handleScroll);
    };
  }, [isExpanded, isScrolledDown]);

  const isVertical = project.vertical;

  const toggleExpanded = () => {
    if (isScrolledDown) {
      setIsScrolledDown(false);
      setIsExpanded(false);
    } else {
      setIsExpanded(!isExpanded);
      if (!isExpanded) {
        document.body.style.overflow = "hidden";
      } else {
        document.body.style.overflow = "";
      }
    }
  };

  const handleClose = () => {
    setIsExpanded(false);
    setIsScrolledDown(false);
    document.body.style.overflow = "";
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container || !isExpanded) return;

    let hasShrunkInHorizontal = false;
    let isScrolling = false;

    const handleWheel = (e: WheelEvent) => {
      if (isScrolledDown) {
        return;
      }
      
      const target = container;
      const isAtEnd = target.scrollLeft + target.clientWidth >= target.scrollWidth - 50;
      
      if (e.deltaY > 0 && isAtEnd && !hasShrunkInHorizontal) {
        setIsScrolledDown(true);
        hasShrunkInHorizontal = true;
        document.body.style.overflow = "";
        return;
      }
      
      if (e.deltaY > 0 && isAtEnd) {
        return;
      }
      
      e.preventDefault();
      
      const scrollAmount = e.deltaY !== 0 ? e.deltaY : e.deltaX;
      if (!isScrolling) {
        isScrolling = true;
        container.scrollLeft += scrollAmount * 10;
        requestAnimationFrame(() => {
          isScrolling = false;
        });
      }
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => container.removeEventListener("wheel", handleWheel);
  }, [isExpanded, isScrolledDown]);

  return (
    <>
      <div
        className="flex justify-center cursor-pointer w-full"
        onClick={toggleExpanded}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Mobile: stack title above image. Desktop: title left, image right */}
        <div className="flex flex-col md:flex-row items-start gap-3 md:gap-6 w-full md:w-auto">
          {!isExpanded && (
            <div className="w-full md:w-52 md:flex-shrink-0 md:pt-2 md:text-right px-4 md:px-0">
              <h3 className="text-base md:text-lg font-bold mb-0.5">{project.name}</h3>
              <p className="text-xs text-gray-500 uppercase tracking-wider">{project.location}</p>
            </div>
          )}

          <div
            className={`relative ${!isExpanded && !isScrolledDown ? "w-full md:w-[520px]" : ""}`}
            style={{
              ...(isExpanded && !isScrolledDown ? { width: "80vw" } : {}),
              ...(isScrolledDown ? { width: "75vw" } : {}),
              height: isExpanded || isScrolledDown
                ? (isScrolledDown ? (isVertical ? "55vh" : "60vh") : "80vh")
                : (isVertical ? "38vh" : "28vh"),
              transition: "all 0.5s ease-out"
            }}
          >
            {isExpanded || isScrolledDown ? (
              <div
                ref={scrollContainerRef}
                className="h-full overflow-x-scroll overflow-y-hidden whitespace-nowrap scroll-smooth"
                style={{
                  cursor: customCursor,
                  scrollBehavior: 'smooth'
                }}
              >
                <div className="inline-flex h-full items-start">
                  <div className="inline-flex gap-20 px-16 h-full items-start">
                    <div className="inline-flex flex-col justify-between items-end" style={{ height: isScrolledDown ? "50vh" : "65vh", width: isScrolledDown ? "22vw" : "20vw" }}>
                      <div className="flex-1 text-right">
                        <h1 className="font-bold mb-0.5" style={{ fontSize: isScrolledDown ? "20px" : "20px" }}>{project.name}</h1>
                        <p className="text-gray-500 uppercase tracking-wider mb-2" style={{ fontSize: isScrolledDown ? "12px" : "10px" }}>
                          {project.location}
                        </p>

                        <div className="space-y-0.5" style={{ fontSize: isScrolledDown ? "12px" : "10px" }}>
                          <div>
                            <span className="text-gray-400 uppercase tracking-wider" style={{ fontSize: isScrolledDown ? "10px" : "9px" }}>Year</span>
                            <p className="font-semibold">{project.year || "N/A"}</p>
                          </div>
                          <div>
                            <span className="text-gray-400 uppercase tracking-wider" style={{ fontSize: isScrolledDown ? "10px" : "9px" }}>Typology</span>
                            <p className="font-semibold">{project.typology || project.category}</p>
                          </div>
                          <div>
                            <span className="text-gray-400 uppercase tracking-wider" style={{ fontSize: isScrolledDown ? "10px" : "9px" }}>Status</span>
                            <p className="font-semibold">{project.status || "N/A"}</p>
                          </div>
                        </div>
                      </div>

                    </div>

                    <div className="relative" style={{ width: isScrolledDown ? "50vw" : "45vw", height: isScrolledDown ? "50vh" : "65vh" }}>
                      <Image
                        src={project.heroImages[0]}
                        alt={project.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="flex-shrink-0 w-[300px] whitespace-normal pt-6">
                      <p className="text-[13px] leading-[22px] text-neutral-700 tracking-[0.01em]">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  {project.extraImages && project.extraImages.length > 0 && (
                    <div className="flex items-start gap-24 px-24">
                      <div
                        className="flex gap-6"
                        style={{ height: isScrolledDown ? "50vh" : "65vh" }}
                      >
                        {project.extraImages.slice(0, 2).map((img, idx) => (
                          <div
                            key={idx}
                            className="relative"
                            style={{
                              width: isScrolledDown ? "22vw" : "21vw",
                              height: isScrolledDown ? "50vh" : "65vh",
                            }}
                          >
                            <Image
                              src={img}
                              alt={`${project.name} extra ${idx + 1}`}
                              fill
                              className="object-cover"
                            />
                          </div>
                        ))}
                      </div>

                      {project.extraDescriptions?.[0] && (
                        <div className="flex-shrink-0 w-[300px] whitespace-normal pt-6">
                          <p className="text-[13px] leading-[22px] text-neutral-700 tracking-[0.01em]">
                            {project.extraDescriptions[0]}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {project.quote && (
                    <div className="inline-flex items-center h-full px-8" style={{ height: isScrolledDown ? "50vh" : "65vh" }}>
                      <div className="flex items-center justify-center h-full">
                        <p className="text-gray-800 text-2xl font-serif italic text-center" style={{ fontSize: isScrolledDown ? "28px" : "36px" }}>
                          "{project.quote}"
                        </p>
                      </div>
                    </div>
                  )}

                  {project.gif && (
                    <div className="flex items-start gap-24 px-24">
                      <div className="relative" style={{ width: isScrolledDown ? "50vw" : "45vw", height: isScrolledDown ? "50vh" : "65vh" }}>
                        <Image src={project.gif} alt="GIF" fill className="object-cover" unoptimized />
                      </div>
                      {project.extraDescriptions?.[1] && (
                        <div className="flex-shrink-0 w-[300px] whitespace-normal pt-6">
                          <p className="text-[13px] leading-[22px] text-neutral-700 tracking-[0.01em]">
                            {project.extraDescriptions[1]}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {project.video && (
                    <div className="inline-flex items-start h-full" style={{ height: isScrolledDown ? "50vh" : "65vh" }}>
                      <video
                        src={project.video}
                        autoPlay
                        loop
                        muted
                        className="h-full object-cover"
                        style={{ width: isScrolledDown ? "50vw" : "45vw" }}
                      />
                    </div>
                  )}

                </div>
              </div>
            ) : (
              <Image
                src={project.heroImages[0]}
                alt={project.name}
                fill
                className={`object-cover transition-transform duration-700 ${
                  isHovered ? "scale-105" : "scale-100"
                }`}
              />
            )}
          </div>
        </div>
      </div>

      {(isExpanded || isScrolledDown) && (
        <div className="fixed bottom-0 left-0 right-0 flex justify-center py-3 bg-white border-t border-gray-200 z-50">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              handleClose();
            }}
            className="text-xs uppercase tracking-wider hover:opacity-50 bg-transparent border-none"
          >
            Close
          </button>
        </div>
      )}
    </>
  );
}
