"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const categories = ["ALL", "EVENTS", "AWARDS", "LECTURES"];

const newsItems = [
  {
    date: "19.02.2026",
    title: "Final vision unveiled for Manresa Wilds",
    description: "Transforming a decommissioned power plant site into a 125-acre park with restored forests and accessible shoreline.",
    image: "/images/news-1.jpg",
    category: "EVENTS",
  },
  {
    date: "17.02.2026",
    title: "Construction milestone at...",
    description: "On-site event celebrating progress.",
    image: "/images/news-2.jpg",
    category: "EVENTS",
  },
  {
    date: "15.02.2026",
    title: "Award recognition for sustainable design",
    description: "Recognition for innovative approaches to environmental sustainability in architecture.",
    image: "/images/news-3.jpg",
    category: "AWARDS",
  },
  {
    date: "10.02.2026",
    title: "Keynote speech at international conference",
    description: "Presenting our vision for the future of urban living.",
    image: "/images/news-4.jpg",
    category: "LECTURES",
  },
];

export default function NewsPage() {
  const [selectedCategory, setSelectedCategory] = useState("ALL");

  const filteredNews = selectedCategory === "ALL" 
    ? newsItems 
    : newsItems.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="max-w-[1400px] mx-auto px-8">
        {/* Left sidebar - categories */}
        <div className="w-48 fixed left-8 top-32">
          <nav className="space-y-4">
            <div className="flex items-center gap-2 font-semibold mb-8">
              <div className="w-3 h-3 bg-black" />
              <span>NEWS</span>
            </div>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className="block text-left hover:opacity-50 transition-opacity flex items-center gap-2"
              >
                {selectedCategory === category && (
                  <div className="w-3 h-3 bg-black" />
                )}
                {selectedCategory !== category && (
                  <div className="w-3 h-3" />
                )}
                <span className={selectedCategory === category ? "font-semibold" : ""}>
                  {category}
                </span>
              </button>
            ))}
          </nav>
        </div>

        {/* News list */}
        <div className="ml-64">
          {filteredNews.map((item, index) => (
            <Link key={index} href="#" className="block mb-16">
              <div className="flex gap-8">
                {/* Large thumbnail image */}
                <div className="relative w-[500px] flex-shrink-0" style={{ height: "320px" }}>
                  <Image 
                    src={item.image} 
                    alt={item.title} 
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Date and text */}
                <div className="flex-1 pt-8">
                  <span className="text-xs text-gray-400 uppercase tracking-wider">
                    {item.date}
                  </span>
                  <h2 className="text-xl font-bold mt-2 mb-3 leading-tight">
                    {item.title}
                  </h2>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
