"use client";

import { useState } from "react";
import Image from "next/image";

type Category = "PARTNERS" | "ASSOCIATES" | "LOCATIONS";

interface Person {
  name: string;
  role: string;
  description?: string;
  image?: string;
}

const peopleData: Record<Category, Person[]> = {
  PARTNERS: [
    { name: "Bjarke Ingels", role: "Founder & Creative Director", description: "Founded in 2001, Bjarke leads the creative direction of the practice, known for innovative and sustainable architecture." },
    { name: "Kai-Uwe Bergmann", role: "Partner", description: "Kai-Uwe brings extensive experience in urban planning and large-scale cultural projects." },
    { name: "Jakob Lange", role: "Partner", description: "Jakom specializes in sustainable design and material innovation." },
  ],
  ASSOCIATES: [
    { name: "David Zahle", role: "Associate Director", description: "David leads residential projects with a focus on Nordic design principles." },
    { name: "Andreas Klok Pedersen", role: "Associate Director", description: "Andreas specializes in parametric design and computational architecture." },
  ],
  LOCATIONS: [
    { name: "Copenhagen", role: "Headquarters", description: "Our main studio located in the heart of Copenhagen." },
    { name: "New York", role: "US Office", description: "Managing North American projects and collaborations." },
    { name: "London", role: "UK Office", description: "Serving European projects and clients." },
  ],
};

export default function PeoplePage() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("PARTNERS");
  const [expandedPerson, setExpandedPerson] = useState<number | null>(null);
  const [hoveredPerson, setHoveredPerson] = useState<number | null>(null);
  const [scrolledPerson, setScrolledPerson] = useState<number | null>(null);

  const people = peopleData[selectedCategory];

  return (
    <div className="min-h-screen pt-24 md:pt-32 pb-24">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <h1 className="text-4xl md:text-6xl font-bold mb-10 md:mb-16">PEOPLE</h1>

        <div className="flex flex-col md:flex-row">
          {/* Category nav — horizontal on mobile, sidebar on desktop */}
          <div className="flex gap-4 md:block md:w-64 md:flex-shrink-0 mb-8 md:mb-0 overflow-x-auto">
            <nav className="flex gap-4 md:block md:space-y-6">
              {(["PARTNERS", "ASSOCIATES", "LOCATIONS"] as Category[]).map((category) => (
                <button
                  key={category}
                  onClick={() => {
                    setSelectedCategory(category);
                    setExpandedPerson(null);
                    setScrolledPerson(null);
                  }}
                  className="flex items-center gap-3 text-left hover:opacity-60 transition-opacity"
                >
                  <span className={`text-xs uppercase tracking-wider ${selectedCategory === category ? "font-semibold" : "text-gray-400"}`}>
                    {category}
                  </span>
                </button>
              ))}
            </nav>
          </div>

          {/* Main list - names */}
          <div className="flex-1">
            {people.map((person, index) => (
              <div 
                key={index}
                className="border-b border-gray-200"
              >
                <button
                  onClick={() => setExpandedPerson(expandedPerson === index ? null : index)}
                  onMouseEnter={() => setHoveredPerson(index)}
                  onMouseLeave={() => setHoveredPerson(null)}
                  className="w-full py-6 flex items-center gap-4 hover:opacity-60 transition-opacity text-left"
                >
                  <span 
                    className={`text-2xl transition-all duration-300 ${hoveredPerson === index ? "text-4xl" : "text-2xl"}`}
                  >
                    +
                  </span>
                  <span 
                    className={`text-3xl transition-all duration-300 ${hoveredPerson === index ? "text-5xl" : "text-3xl"}`}
                    style={{ 
                      transform: hoveredPerson === index ? "scale(1.1)" : "scale(1)",
                      transformOrigin: "left center"
                    }}
                  >
                    {person.name}
                  </span>
                </button>

                {/* Expanded description */}
                {expandedPerson === index && (
                  <div className="pb-6 pl-12">
                    <p className="text-sm text-gray-600 mb-2">{person.role}</p>
                    <p className="text-lg leading-relaxed">{person.description}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right side - portrait, hidden on mobile */}
          <div className="hidden lg:block w-[400px] flex-shrink-0 ml-16">
            {(hoveredPerson !== null || scrolledPerson !== null) && people[hoveredPerson ?? scrolledPerson ?? 0]?.image && (
              <div className="relative" style={{ height: "500px" }}>
                <Image 
                  src={people[hoveredPerson ?? scrolledPerson ?? 0].image!} 
                  alt={people[hoveredPerson ?? scrolledPerson ?? 0].name}
                  fill
                  className="object-cover"
                />
              </div>
            )}
            {(hoveredPerson === null && scrolledPerson === null) && (
              <div className="h-[500px] flex items-center justify-center text-gray-300">
                <span className="text-sm uppercase tracking-wider">Hover over a name</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
