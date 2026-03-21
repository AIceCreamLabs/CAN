"use client";

import { useState } from "react";
import Image from "next/image";

interface ImageWithCaption {
  src: string;
  caption: string;
  extraText?: string;
}

export default function AboutPage() {
  const [expandedImages, setExpandedImages] = useState<Record<number, boolean>>({});

  const toggleImage = (index: number) => {
    setExpandedImages(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const images: ImageWithCaption[] = [
    {
      src: "/images/about-1.jpg",
      caption: "Studio workspace in Copenhagen",
      extraText: "Our Copenhagen studio serves as the creative hub for our international team of architects and designers."
    },
    {
      src: "/images/about-2.jpg",
      caption: "Collaborative design process",
      extraText: "We believe in collaborative design, working closely with clients and consultants to achieve the best outcomes."
    },
    {
      src: "/images/about-3.jpg",
      caption: "Sustainable material research",
      extraText: "Our research focuses on developing sustainable building materials and construction methods."
    }
  ];

  return (
    <div className="min-h-screen pt-24 md:pt-32 pb-24">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <h1 className="text-4xl md:text-6xl font-bold mb-10 md:mb-16">ABOUT</h1>

        {/* Two column text layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 mb-16 md:mb-24">
          <div>
            <p className="text-lg leading-relaxed mb-6">
              We are an architectural practice based in Copenhagen, founded on the belief that architecture has the power to shape how we live, work, and interact with our environment.
            </p>
            <p className="text-lg leading-relaxed">
              Our approach combines innovative design with practical expertise, creating spaces that are both beautiful and functional. We work across various scales and typologies, from private homes to large-scale cultural institutions.
            </p>
          </div>
          <div>
            <p className="text-lg leading-relaxed mb-6">
              Sustainability is at the core of our practice. We strive to minimize environmental impact while maximizing the quality of life for the people who use our buildings.
            </p>
            <p className="text-lg leading-relaxed">
              Founded in 2001, we have grown from a small studio to an international practice with projects worldwide. Our team continues to push the boundaries of what architecture can achieve.
            </p>
          </div>
        </div>

        {/* Three horizontally arranged images with captions */}
        <div className="mb-24">
          <h2 className="text-2xl font-bold mb-8">OUR STUDIO</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {images.map((img, index) => (
              <div key={index} className="group">
                <div 
                  className="relative cursor-pointer"
                  style={{ height: "300px" }}
                  onClick={() => toggleImage(index)}
                >
                  <Image 
                    src={img.src} 
                    alt={img.caption} 
                    fill
                    className="object-cover"
                  />
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                </div>
                
                {/* Caption with toggle */}
                <div className="mt-4">
                  <button 
                    onClick={() => toggleImage(index)}
                    className="flex items-center gap-2 text-sm hover:opacity-60 transition-opacity"
                  >
                    <div className="w-2 h-2 bg-black" />
                    <span className="font-semibold">+</span>
                    <span>{img.caption}</span>
                  </button>
                  
                  {/* Expanded extra text */}
                  {expandedImages[index] && img.extraText && (
                    <div className="mt-2 pl-4 text-sm text-gray-600">
                      {img.extraText}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* More two-column text */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
          <div>
            <h2 className="text-2xl font-bold mb-6">PHILOSOPHY</h2>
            <p className="text-lg leading-relaxed">
              We believe that good architecture should serve people and the planet. Our design process is rooted in thorough research, innovative thinking, and a commitment to excellence.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-6">PROCESS</h2>
            <p className="text-lg leading-relaxed">
              Every project begins with understanding the site, the program, and the people who will use the space. We work collaboratively throughout the design and construction process.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
