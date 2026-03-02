"use client";

import { useState } from "react";

export function SiteFooter() {
  const [openSections, setOpenSections] = useState<{ [key: string]: boolean }>({});

  const sections = [
    { 
      id: "email", 
      label: "EMAIL +",
      content: (
        <div className="py-4">
          <a href="mailto:hello@big.dk" className="block hover:opacity-50">hello@big.dk</a>
        </div>
      )
    },
    { 
      id: "office", 
      label: "OFFICE +",
      content: (
        <div className="py-4 space-y-4">
          <div>
            <p className="font-semibold">BIG København</p>
            <p className="text-gray-500">Amerikas Plads 15</p>
            <p className="text-gray-500">1404 Copenhagen K, Denmark</p>
          </div>
          <div>
            <p className="font-semibold">BIG NYC</p>
            <p className="text-gray-500">251 Lexington Avenue</p>
            <p className="text-gray-500">New York, NY 10016, USA</p>
          </div>
        </div>
      )
    },
    { 
      id: "social", 
      label: "SOCIAL +",
      content: (
        <div className="py-4 space-y-2">
          <a href="#" className="block hover:opacity-50">Instagram</a>
          <a href="#" className="block hover:opacity-50">LinkedIn</a>
          <a href="#" className="block hover:opacity-50">Twitter</a>
          <a href="#" className="block hover:opacity-50">YouTube</a>
        </div>
      )
    },
    { 
      id: "legal", 
      label: "LEGAL +",
      content: (
        <div className="py-4 space-y-2">
          <a href="#" className="block hover:opacity-50">Privacy Policy</a>
          <a href="#" className="block hover:opacity-50">Terms of Use</a>
          <a href="#" className="block hover:opacity-50">Cookie Policy</a>
        </div>
      )
    },
  ];

  const toggleSection = (id: string) => {
    setOpenSections(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer" className="py-12 mt-24">
      <div className="max-w-[1400px] mx-auto px-8">
        {/* Collapsible sections */}
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 mb-12 text-xs uppercase tracking-wider text-gray-500">
          {sections.map((section) => (
            <div key={section.id}>
              <button
                onClick={() => toggleSection(section.id)}
                className="flex items-center gap-2 hover:opacity-50 transition-opacity"
              >
                {section.label}
              </button>
              {openSections[section.id] && section.content}
            </div>
          ))}
        </div>

        {/* Back to top */}
        <div className="flex justify-center">
          <button 
            onClick={scrollToTop}
            className="text-xs uppercase tracking-wider text-gray-500 hover:opacity-50 transition-opacity"
          >
            Go back up ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
