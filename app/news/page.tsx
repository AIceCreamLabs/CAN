"use client";

import { useState, useEffect } from "react";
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
  const [allNews, setAllNews] = useState(newsItems);

  useEffect(() => {
    fetch("/api/news")
      .then((r) => r.json())
      .then((dynamic) => {
        if (dynamic.length > 0) setAllNews([...dynamic, ...newsItems]);
      })
      .catch(() => {});
  }, []);

  const filteredNews = selectedCategory === "ALL"
    ? allNews
    : allNews.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen pt-24 md:pt-32 pb-24">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">

        {/* Mobile: horizontal filter tabs */}
        <div className="flex gap-4 mb-8 overflow-x-auto md:hidden border-b border-gray-100 pb-4">
          <span className="text-sm font-semibold uppercase tracking-wider flex-shrink-0 self-center mr-2">News</span>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`flex-shrink-0 text-xs uppercase tracking-wider pb-1 transition-opacity ${selectedCategory === category ? "font-semibold border-b border-black" : "text-gray-400"}`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="flex">
          {/* Desktop sidebar */}
          <div className="hidden md:block w-48 flex-shrink-0">
            <div className="sticky top-32">
              <nav className="space-y-4">
                <div className="font-semibold mb-8 uppercase tracking-wider text-sm">News</div>
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className="block text-left hover:opacity-50 transition-opacity"
                  >
                    <span className={`text-xs uppercase tracking-wider ${selectedCategory === category ? "font-semibold" : "text-gray-400"}`}>
                      {category}
                    </span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* News list */}
          <div className="flex-1 md:ml-16">
            {filteredNews.map((item, index) => (
              <Link key={index} href="#" className="block mb-10 md:mb-16">
                <div className="flex flex-col md:flex-row gap-4 md:gap-8">
                  {/* Thumbnail */}
                  <div className="relative w-full md:w-[500px] md:flex-shrink-0 bg-gray-100" style={{ height: "220px" }}>
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  {/* Text */}
                  <div className="flex-1 md:pt-8">
                    <span className="text-xs text-gray-400 uppercase tracking-wider">{item.date}</span>
                    <h2 className="text-lg md:text-xl font-bold mt-2 mb-3 leading-tight">{item.title}</h2>
                    <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
