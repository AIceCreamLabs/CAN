"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Project } from "@/types/project";

interface ProjectSliderProps {
  project: Project;
  isOpen: boolean;
  onClose: () => void;
  scrollVelocity?: number;
}

const MIN_SCALE = 0.94;
const MAX_SCALE = 1;
const VELOCITY_SENSITIVITY = 8;

export function ProjectSlider({ 
  project, 
  isOpen, 
  onClose,
  scrollVelocity = 0 
}: ProjectSliderProps) {
  const customCursor = "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\"><rect width=\"20\" height=\"20\" x=\"2\" y=\"2\" fill=\"none\" stroke=\"black\" stroke-width=\"2\"/><path d=\"M12 8 L16 12 L12 16\" fill=\"none\" stroke=\"black\" stroke-width=\"2\"/></svg>') 12 12, pointer";
  const [clickZoom, setClickZoom] = useState(0);
  const [textOpacity, setTextOpacity] = useState(0);
  const [textSlide, setTextSlide] = useState(20);
  
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const expandTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const getBaseScale = () => {
    const velocityScale = Math.min(scrollVelocity * VELOCITY_SENSITIVITY, MAX_SCALE - MIN_SCALE);
    const clickZoomScale = clickZoom * 0.1;
    return MAX_SCALE - velocityScale + clickZoomScale;
  };

  const imageScale = getBaseScale();

  useEffect(() => {
    if (isOpen) {
      setClickZoom(1);
      
      expandTimeoutRef.current = setTimeout(() => {
        setClickZoom(0);
        
        setTimeout(() => {
          requestAnimationFrame(() => {
            setTextOpacity(1);
            setTextSlide(0);
          });
        }, 150);
      }, 400);
    } else {
      setTextOpacity(0);
      setTextSlide(20);
      setClickZoom(0);
    }

    return () => {
      if (expandTimeoutRef.current) {
        clearTimeout(expandTimeoutRef.current);
      }
    };
  }, [isOpen]);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container || !isOpen) return;

    let isScrolling = false;

    const handleWheel = (e: WheelEvent) => {
      const target = container;
      const isAtEnd = target.scrollLeft + target.clientWidth >= target.scrollWidth - 50;
      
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
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-white/60"
        onClick={onClose}
        style={{ cursor: customCursor }}
      />

      <div className="fixed inset-0 z-50 overflow-hidden" style={{ cursor: customCursor }}>
        <div
          ref={scrollContainerRef}
          className="h-full overflow-x-scroll overflow-y-hidden whitespace-nowrap scroll-smooth"
          style={{ cursor: 'inherit' }}
        >
          <div className="inline-flex h-full items-start">
            <div className="inline-flex gap-20 px-16 h-full items-start">
              <div 
                className="inline-flex flex-col justify-between items-end"
                style={{ 
                  height: "65vh", 
                  width: "20vw",
                  opacity: textOpacity,
                  transform: `translateY(${textSlide}px)`,
                  transition: "opacity 500ms ease-out, transform 500ms ease-out"
                }}
              >
                <div className="flex-1 text-right">
                  <h1 className="font-bold mb-0.5" style={{ fontSize: "20px" }}>{project.name}</h1>
                  <p className="text-gray-500 uppercase tracking-wider mb-2" style={{ fontSize: "10px" }}>
                    {project.location}
                  </p>

                  <div className="space-y-0.5" style={{ fontSize: "10px" }}>
                    <div>
                      <span className="text-gray-400 uppercase tracking-wider" style={{ fontSize: "9px" }}>Year</span>
                      <p className="font-semibold">{project.year || "N/A"}</p>
                    </div>
                    <div>
                      <span className="text-gray-400 uppercase tracking-wider" style={{ fontSize: "9px" }}>Typology</span>
                      <p className="font-semibold">{project.typology || project.category}</p>
                    </div>
                    <div>
                      <span className="text-gray-400 uppercase tracking-wider" style={{ fontSize: "9px" }}>Status</span>
                      <p className="font-semibold">{project.status || "N/A"}</p>
                    </div>
                  </div>
                </div>

              </div>

              <div
                className="relative overflow-hidden bg-gray-100"
                style={{
                  width: "45vw",
                  height: "65vh"
                }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    transform: `scale(${imageScale})`,
                    transition: "transform 120ms linear"
                  }}
                >
                  <Image
                    src={project.heroImages[0]}
                    alt={project.name}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              <div 
                className="flex-shrink-0 w-[300px] whitespace-normal pt-6"
                style={{
                  opacity: textOpacity,
                  transform: `translateY(${textSlide}px)`,
                  transition: "opacity 500ms ease-out, transform 500ms ease-out"
                }}
              >
                <p className="text-[13px] leading-[22px] text-neutral-700 tracking-[0.01em]">
                  {project.description}
                </p>
              </div>
            </div>

            {project.extraImages && project.extraImages.length > 0 && (
              <div className="flex items-start gap-24 px-24">
                <div
                  className="flex gap-6"
                  style={{ height: "65vh" }}
                >
                  {project.extraImages.slice(0, 2).map((img, idx) => (
                    <div
                      key={idx}
                      className="relative overflow-hidden bg-gray-100"
                      style={{
                        width: "21vw",
                        height: "65vh",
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
                  <div 
                    className="flex-shrink-0 w-[300px] whitespace-normal pt-6"
                    style={{
                      opacity: textOpacity,
                      transform: `translateY(${textSlide}px)`,
                      transition: "opacity 500ms ease-out, transform 500ms ease-out"
                    }}
                  >
                    <p className="text-[13px] leading-[22px] text-neutral-700 tracking-[0.01em]">
                      {project.extraDescriptions[0]}
                    </p>
                  </div>
                )}
              </div>
            )}

            {project.quote && (
              <div 
                className="inline-flex items-center h-full px-8" 
                style={{ height: "65vh" }}
              >
                <div className="flex items-center justify-center h-full">
                  <p className="text-gray-800 text-2xl font-serif italic text-center" style={{ fontSize: "36px" }}>
                    "{project.quote}"
                  </p>
                </div>
              </div>
            )}

            {project.gif && (
              <div className="flex items-start gap-24 px-24">
                <div
                  className="relative overflow-hidden bg-gray-100"
                  style={{ width: "45vw", height: "65vh" }}
                >
                  <Image src={project.gif} alt="GIF" fill className="object-cover" unoptimized />
                </div>
                {project.extraDescriptions?.[1] && (
                  <div 
                    className="flex-shrink-0 w-[300px] whitespace-normal pt-6"
                    style={{
                      opacity: textOpacity,
                      transform: `translateY(${textSlide}px)`,
                      transition: "opacity 500ms ease-out, transform 500ms ease-out"
                    }}
                  >
                    <p className="text-[13px] leading-[22px] text-neutral-700 tracking-[0.01em]">
                      {project.extraDescriptions[1]}
                    </p>
                  </div>
                )}
              </div>
            )}

            {project.video && (
              <div 
                className="inline-flex items-start h-full" 
                style={{ height: "65vh" }}
              >
                <video
                  src={project.video}
                  autoPlay
                  loop
                  muted
                  className="h-full object-cover"
                  style={{ width: "45vw" }}
                />
              </div>
            )}

          </div>
        </div>
      
        <div className="absolute top-4 right-4 z-60">
          <button 
            onClick={onClose}
            className="text-xs uppercase tracking-wider hover:opacity-50 bg-transparent border-none cursor-pointer bg-white px-4 py-2"
          >
            Close
          </button>
        </div>
      </div>
    </>
  );
}
