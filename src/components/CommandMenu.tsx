"use client";

import { projects } from "@/data/projects";
import { useState, useMemo } from "react";
import Link from "next/link";
import { Project } from "@/types/project";

export function CommandMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return projects.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q),
    );
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur flex items-start justify-center pt-24 px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-neutral-900 border border-neutral-700 rounded-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b border-neutral-800 p-3">
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects..."
            className="w-full bg-transparent outline-none text-sm"
          />
        </div>
        <div className="max-h-[60vh] overflow-y-auto">
          {filtered.map((p: Project) => (
            <Link
              key={p.id}
              href={`/projects/${p.id}`}
              className="block px-4 py-2 text-sm hover:bg-neutral-800"
              onClick={onClose}
            >
              <div className="font-medium">{p.title}</div>
              <div className="text-xs text-neutral-400">
                {p.location} · {p.category}
              </div>
            </Link>
          ))}
          {filtered.length === 0 && (
            <div className="px-4 py-4 text-xs text-neutral-500">
              No results.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}