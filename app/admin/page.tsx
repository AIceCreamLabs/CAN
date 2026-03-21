"use client";

import { useState, useRef } from "react";
import Link from "next/link";

type Tab = "projects" | "news";

interface MediaItem {
  id: string;
  type: "image" | "gif" | "video" | "text";
  url?: string;
  description?: string;
  pairedImage?: {
    url: string;
    description?: string;
  };
}

async function uploadFile(file: File): Promise<string | null> {
  const formData = new FormData();
  formData.append("file", file);

  try {
    const response = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });
    
    if (!response.ok) {
      throw new Error("Upload failed");
    }
    
    const data = await response.json();
    return data.url;
  } catch (error) {
    console.error("Error uploading file:", error);
    return null;
  }
}

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<Tab>("projects");

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <Link href="/" className="text-sm text-gray-500 hover:text-black">
            ← Back to site
          </Link>
        </div>

        <div className="flex gap-4 mb-8 border-b border-gray-200">
          <button
            onClick={() => setActiveTab("projects")}
            className={`px-6 py-3 text-sm font-medium transition-colors ${
              activeTab === "projects"
                ? "border-b-2 border-black text-black"
                : "text-gray-500 hover:text-black"
            }`}
          >
            Projects
          </button>
          <button
            onClick={() => setActiveTab("news")}
            className={`px-6 py-3 text-sm font-medium transition-colors ${
              activeTab === "news"
                ? "border-b-2 border-black text-black"
                : "text-gray-500 hover:text-black"
            }`}
          >
            News
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          {activeTab === "projects" ? <ProjectForm /> : <NewsForm />}
        </div>
      </div>
    </div>
  );
}

function ProjectForm() {
  const [previewMode, setPreviewMode] = useState(false);
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    location: "",
    category: "architecture",
    status: "Completed",
    year: "",
    typology: "",
    description: "",
    team: [] as string[],
    collaborators: [] as string[],
    vertical: false,
    quote: "",
    media: [] as MediaItem[],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPreviewMode(true);
  };

  const handlePost = async () => {
    const images = formData.media.filter((m) => m.type === "image");
    const gifs   = formData.media.filter((m) => m.type === "gif");
    const videos = formData.media.filter((m) => m.type === "video");

    const project = {
      id: formData.id || `project-${Date.now()}`,
      title: formData.name,
      name: formData.name,
      location: formData.location,
      category: formData.category,
      status: formData.status,
      year: formData.year || undefined,
      typology: formData.typology || undefined,
      description: formData.description || undefined,
      team: formData.team,
      collaborators: formData.collaborators,
      vertical: formData.vertical || undefined,
      quote: formData.quote || undefined,
      thumbnail: images[0]?.url || "",
      heroImages: images.slice(0, 2).map((m) => m.url).filter(Boolean),
      extraImages: [
        ...images.slice(2).map((m) => m.url).filter(Boolean),
        ...images.filter((m) => m.pairedImage?.url).map((m) => m.pairedImage!.url),
      ],
      extraDescriptions: images
        .filter((m) => m.description || m.pairedImage?.description)
        .map((m) => m.description || m.pairedImage?.description || ""),
      gif: gifs[0]?.url || undefined,
      video: videos[0]?.url || undefined,
    };

    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(project),
      });
      if (!res.ok) throw new Error("Failed");
      alert(`Project "${project.name}" saved successfully!`);
      setPreviewMode(false);
      setFormData({ id: "", name: "", location: "", category: "architecture", status: "Completed", year: "", typology: "", description: "", team: [], collaborators: [], vertical: false, quote: "", media: [] });
    } catch {
      alert("Error saving project. Please try again.");
    }
  };

  const addTeamMember = (value: string) => {
    setFormData({ ...formData, team: value.split(",").map((s) => s.trim()).filter(Boolean) });
  };

  const addCollaborator = (value: string) => {
    setFormData({ ...formData, collaborators: value.split(",").map((s) => s.trim()).filter(Boolean) });
  };

  const addMedia = (type: "image" | "gif" | "video" | "text") => {
    const newMedia: MediaItem = {
      id: `media-${Date.now()}`,
      type,
      url: "",
    };
    if (type === "text") {
      newMedia.description = "";
    }
    setFormData({ ...formData, media: [...formData.media, newMedia] });
  };

  const updateMediaUrl = (id: string, url: string) => {
    setFormData({
      ...formData,
      media: formData.media.map((m) => (m.id === id ? { ...m, url } : m)),
    });
  };

  const toggleDescription = (id: string) => {
    setFormData({
      ...formData,
      media: formData.media.map((m) =>
        m.id === id ? { ...m, description: m.description ? undefined : "" } : m
      ),
    });
  };

  const updateDescription = (id: string, description: string) => {
    setFormData({
      ...formData,
      media: formData.media.map((m) => (m.id === id ? { ...m, description } : m)),
    });
  };

  const addPairedImage = (id: string) => {
    setFormData({
      ...formData,
      media: formData.media.map((m) =>
        m.id === id ? { ...m, pairedImage: { url: "", description: undefined } } : m
      ),
    });
  };

  const updatePairedImage = (id: string, field: "url" | "description", value: string) => {
    setFormData({
      ...formData,
      media: formData.media.map((m) =>
        m.id === id
          ? { ...m, pairedImage: { url: m.pairedImage?.url || "", description: m.pairedImage?.description || "", [field]: value } }
          : m
      ),
    });
  };

  const togglePairedDescription = (id: string) => {
    setFormData({
      ...formData,
      media: formData.media.map((m) => {
        if (m.id !== id || !m.pairedImage) return m;
        const hasDescription = m.pairedImage.description;
        if (hasDescription) {
          return { ...m, pairedImage: { ...m.pairedImage, description: undefined } };
        }
        return { ...m, pairedImage: { ...m.pairedImage, description: "" } };
      }),
    });
  };

  const removePairedImage = (id: string) => {
    setFormData({
      ...formData,
      media: formData.media.map((m) =>
        m.id === id ? { ...m, pairedImage: undefined } : m
      ),
    });
  };

  const removeMedia = (id: string) => {
    setFormData({
      ...formData,
      media: formData.media.filter((m) => m.id !== id),
    });
  };

  const heroImage = formData.media.find((m) => m.type === "image");

  if (previewMode) {
    return (
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Preview</h2>
          <div className="flex gap-4">
            <button onClick={() => setPreviewMode(false)} className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">← Back to Edit</button>
            <button onClick={handlePost} className="px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-800">✓ Post Project</button>
          </div>
        </div>

        <div className="border-2 border-gray-200 rounded-lg overflow-hidden">
          <div className="bg-gray-50 p-8 overflow-x-auto">
            <div className="flex gap-20 px-16 min-w-max">
              <div className="flex flex-col justify-between items-end w-[20vw]" style={{ height: "65vh" }}>
                <div className="bg-black flex items-center justify-center" style={{ width: "32px", height: "32px" }}>
                  <div className="border border-white" style={{ width: "16px", height: "16px" }} />
                </div>
                <div className="flex-1 text-right w-full">
                  <h1 className="font-bold mb-0.5 text-xl">{formData.name || "Project Name"}</h1>
                  <p className="text-gray-500 uppercase tracking-wider text-xs mb-2">{formData.location || "Location"}</p>
                  <div className="space-y-0.5 text-xs">
                    <div><span className="text-gray-400 uppercase tracking-wider text-[9px]">Year</span><p className="font-semibold">{formData.year || "N/A"}</p></div>
                    <div><span className="text-gray-400 uppercase tracking-wider text-[9px]">Typology</span><p className="font-semibold">{formData.typology || formData.category}</p></div>
                    <div><span className="text-gray-400 uppercase tracking-wider text-[9px]">Status</span><p className="font-semibold">{formData.status}</p></div>
                  </div>
                </div>
              </div>

              {heroImage?.url && (
                <div className="relative" style={{ width: "45vw", height: "65vh" }}>
                  <img src={heroImage.url} alt="Hero" className="w-full h-full object-cover" />
                </div>
              )}

              {formData.description && (
                <div className="flex-shrink-0 w-[300px] pt-6">
                  <p className="text-[13px] leading-[22px] text-neutral-700">{formData.description}</p>
                </div>
              )}

              {formData.media.filter((m) => m.type === "image" && m !== heroImage).map((m) => (
                <div key={m.id} className="flex items-start gap-24">
                  <div className="flex gap-6" style={{ height: "65vh" }}>
                    {m.url && (
                      <div className="relative" style={{ width: m.pairedImage ? "21vw" : "45vw", height: "65vh" }}>
                        <img src={m.url} alt="" className="w-full h-full object-cover" />
                      </div>
                    )}
                    {m.pairedImage?.url && (
                      <div className="relative" style={{ width: "21vw", height: "65vh" }}>
                        <img src={m.pairedImage.url} alt="" className="w-full h-full object-cover" />
                      </div>
                    )}
                  </div>
                  {(m.description || m.pairedImage?.description) && (
                    <div className="flex-shrink-0 w-[300px] pt-6">
                      <p className="text-[13px] leading-[22px] text-neutral-700">{m.description || m.pairedImage?.description}</p>
                    </div>
                  )}
                </div>
              ))}

              {formData.quote && (
                <div className="flex items-center h-full px-8" style={{ height: "65vh" }}>
                  <p className="text-gray-800 text-3xl font-serif italic text-center">"{formData.quote}"</p>
                </div>
              )}

              {formData.media.filter((m) => m.type === "gif").map((m) => (
                <div key={m.id} className="flex items-start gap-24">
                  <div className="relative" style={{ width: "45vw", height: "65vh" }}>
                    <img src={m.url} alt="GIF" className="w-full h-full object-cover" />
                  </div>
                  {m.description && (
                    <div className="flex-shrink-0 w-[300px] pt-6">
                      <p className="text-[13px] leading-[22px] text-neutral-700">{m.description}</p>
                    </div>
                  )}
                </div>
              ))}

              {formData.media.filter((m) => m.type === "video").map((m) => (
                <div key={m.id} className="relative" style={{ width: "45vw", height: "65vh" }}>
                  <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                    <span className="text-gray-400">Video: {m.url}</span>
                  </div>
                </div>
              ))}

              {formData.media.filter((m) => m.type === "text").map((m) => (
                <div key={m.id} className="flex items-center h-full px-8" style={{ height: "65vh" }}>
                  <p className="text-gray-800 text-3xl font-serif italic text-center">{m.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-10">
      <section>
        <h3 className="text-lg font-semibold mb-4 pb-2 border-b border-gray-200">1. Basic Information</h3>
        <div className="grid grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Project ID (URL slug)</label>
            <input type="text" value={formData.id} onChange={(e) => setFormData({ ...formData, id: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black" placeholder="my-project" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Project Name</label>
            <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black" placeholder="My Project" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
            <input type="text" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black" placeholder="Copenhagen, Denmark" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
            <select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black">
              <option value="architecture">Architecture</option>
              <option value="interiors">Interiors</option>
              <option value="landscape">Landscape</option>
              <option value="planning">Planning</option>
              <option value="products">Products</option>
              <option value="culture">Culture</option>
              <option value="public">Public</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Year</label>
            <input type="text" value={formData.year} onChange={(e) => setFormData({ ...formData, year: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black" placeholder="2026" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Typology</label>
            <input type="text" value={formData.typology} onChange={(e) => setFormData({ ...formData, typology: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black" placeholder="Office, Museum, etc." />
          </div>
        </div>
        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
          <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })} className="w-full max-w-xs px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black">
            <option value="Completed">Completed</option>
            <option value="In Progress">In Progress</option>
            <option value="Concept">Concept</option>
          </select>
        </div>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-4 pb-2 border-b border-gray-200">2. Description & Quote</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Main Description (appears next to hero image)</label>
            <textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black" placeholder="Project description..." />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Quote</label>
            <textarea value={formData.quote} onChange={(e) => setFormData({ ...formData, quote: e.target.value })} rows={2} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black" placeholder="A memorable quote..." />
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-4 pb-2 border-b border-gray-200">3. Media (Images, GIF, Video)</h3>
        
        <div className="flex gap-3 mb-6">
          <button type="button" onClick={() => addMedia("image")} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
            <span>+</span> Add Image
          </button>
          <button type="button" onClick={() => addMedia("gif")} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
            <span>+</span> Add GIF
          </button>
          <button type="button" onClick={() => addMedia("video")} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
            <span>+</span> Add Video
          </button>
          <button type="button" onClick={() => addMedia("text")} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
            <span>+</span> Add Text
          </button>
        </div>

        {formData.media.length === 0 && (
          <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
            <p className="text-gray-400">Click above to add images, GIF, video, or text</p>
          </div>
        )}

        <div className="space-y-6">
          {formData.media.map((media, idx) => (
            <div key={media.id} className="border border-gray-200 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-gray-500 uppercase">{media.type} {idx + 1}</span>
                <button type="button" onClick={() => removeMedia(media.id)} className="text-red-500 text-sm hover:underline">Remove</button>
              </div>

                <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-600 mb-1">
                    {media.type === "video" ? "Video URL" : media.type === "gif" ? "GIF URL" : idx === 0 ? "Hero Image URL" : "Image URL"}
                  </label>
                  <div className="flex gap-2">
                    <input type="text" value={media.url} onChange={(e) => updateMediaUrl(media.id, e.target.value)} className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black" placeholder={`/images/${media.type}.${media.type === "video" ? "mp4" : "jpg"}`} />
                    <label className="px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-200 transition-colors">
                      <span className="text-sm">Upload</span>
                      <input
                        type="file"
                        accept={media.type === "video" ? "video/*" : media.type === "gif" ? "image/gif" : "image/*"}
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const url = await uploadFile(file);
                            if (url) {
                              updateMediaUrl(media.id, url);
                            }
                          }
                        }}
                      />
                    </label>
                  </div>
                </div>

                {/* Image specific options */}
                {media.type === "image" && media.url && (
                  <>
                    <div className="flex gap-4 pt-2">
                      <button type="button" onClick={() => toggleDescription(media.id)} className={`px-4 py-2 text-sm rounded-lg border ${media.description ? "bg-black text-white border-black" : "border-gray-300 hover:bg-gray-50"}`}>
                        {media.description ? "✕ Remove Description" : "+ Add Description"}
                      </button>
                      {!media.pairedImage && (
                        <button type="button" onClick={() => addPairedImage(media.id)} className="px-4 py-2 text-sm rounded-lg border border-gray-300 hover:bg-gray-50">
                          + Add Image Next to This
                        </button>
                      )}
                    </div>

                    {/* Description input */}
                    {media.description !== undefined && (
                      <div className="mt-3">
                        <textarea value={media.description} onChange={(e) => updateDescription(media.id, e.target.value)} rows={3} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black" placeholder="Type description for this image..." />
                      </div>
                    )}

                    {/* Paired image */}
                    {media.pairedImage && (
                      <div className="mt-4 pl-6 border-l-2 border-gray-200 space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-gray-500">Paired Image (next to first)</span>
                          <button type="button" onClick={() => removePairedImage(media.id)} className="text-red-500 text-sm hover:underline">Remove</button>
                        </div>
                        <div className="flex gap-2">
                          <input type="text" value={media.pairedImage.url} onChange={(e) => updatePairedImage(media.id, "url", e.target.value)} className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black" placeholder="Second image URL" />
                          <label className="px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-200 transition-colors">
                            <span className="text-sm">Upload</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={async (e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  const url = await uploadFile(file);
                                  if (url) {
                                    updatePairedImage(media.id, "url", url);
                                  }
                                }
                              }}
                            />
                          </label>
                        </div>
                        <button type="button" onClick={() => togglePairedDescription(media.id)} className={`px-4 py-2 text-sm rounded-lg border ${media.pairedImage.description !== undefined ? "bg-black text-white border-black" : "border-gray-300 hover:bg-gray-50"}`}>
                          {media.pairedImage.description !== undefined ? "✕ Remove Description" : "+ Add Description for Pair"}
                        </button>
                        {media.pairedImage.description !== undefined && (
                          <textarea value={media.pairedImage.description} onChange={(e) => updatePairedImage(media.id, "description", e.target.value)} rows={3} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black" placeholder="Description for image pair..." />
                        )}
                      </div>
                    )}
                  </>
                )}

                {/* GIF specific options */}
                {media.type === "gif" && media.url && (
                  <div className="flex gap-4 pt-2">
                    <button type="button" onClick={() => toggleDescription(media.id)} className={`px-4 py-2 text-sm rounded-lg border ${media.description ? "bg-black text-white border-black" : "border-gray-300 hover:bg-gray-50"}`}>
                      {media.description ? "✕ Remove Description" : "+ Add Description"}
                    </button>
                  </div>
                )}

                {media.type === "gif" && media.description !== undefined && (
                  <div className="mt-3">
                    <textarea value={media.description} onChange={(e) => updateDescription(media.id, e.target.value)} rows={3} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black" placeholder="Description for GIF..." />
                  </div>
                )}

                {/* Text specific options */}
                {media.type === "text" && (
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">Text content (quote or description)</label>
                    <textarea value={media.description || ""} onChange={(e) => updateDescription(media.id, e.target.value)} rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black" placeholder="Enter text/quote..." />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-4 pb-2 border-b border-gray-200">4. Team</h3>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Team Members (comma separated)</label>
            <input type="text" value={formData.team.join(", ")} onChange={(e) => addTeamMember(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black" placeholder="John Doe, Jane Smith" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Collaborators (comma separated)</label>
            <input type="text" value={formData.collaborators.join(", ")} onChange={(e) => addCollaborator(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black" placeholder="Company A, Company B" />
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-4 pb-2 border-b border-gray-200">5. Display Options</h3>
        <div className="flex items-center gap-3">
          <input type="checkbox" id="vertical" checked={formData.vertical} onChange={(e) => setFormData({ ...formData, vertical: e.target.checked })} className="w-4 h-4 border-gray-300 rounded focus:ring-black" />
          <label htmlFor="vertical" className="text-sm text-gray-700">Vertical orientation</label>
        </div>
      </section>

      <div className="pt-4 border-t border-gray-200">
        <button type="submit" className="px-8 py-3 bg-black text-white font-medium rounded-lg hover:bg-gray-800 transition-colors">
          Preview Project →
        </button>
      </div>
    </form>
  );
}

interface NewsImage {
  url: string;
  position: "left" | "right" | "full";
}

function NewsForm() {
  const [previewMode, setPreviewMode] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    date: "",
    description: "",
    category: "EVENTS",
    images: [] as NewsImage[],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPreviewMode(true);
  };

  const handlePost = async () => {
    const article = {
      id: `news-${Date.now()}`,
      title: formData.title,
      date: formData.date || new Date().toLocaleDateString("en-GB").split("/").reverse().join("."),
      description: formData.description,
      category: formData.category,
      image: formData.images[0]?.url || "",
      images: formData.images,
    };

    try {
      const res = await fetch("/api/news", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(article),
      });
      if (!res.ok) throw new Error("Failed");
      alert(`Article "${article.title}" saved successfully!`);
      setPreviewMode(false);
      setFormData({ title: "", date: "", description: "", category: "EVENTS", images: [] });
    } catch {
      alert("Error saving article. Please try again.");
    }
  };

  const addImage = () => {
    setFormData({ ...formData, images: [...formData.images, { url: "", position: "left" }] });
  };

  if (previewMode) {
    return (
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Preview</h2>
          <div className="flex gap-4">
            <button onClick={() => setPreviewMode(false)} className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">← Back to Edit</button>
            <button onClick={handlePost} className="px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-800">✓ Post Article</button>
          </div>
        </div>
        <div className="border-2 border-gray-200 rounded-lg overflow-hidden">
          <div className="p-8">
            <span className="text-xs text-gray-400 uppercase tracking-wider">{formData.date || "Date"} • {formData.category}</span>
            <h1 className="text-3xl font-bold mt-2">{formData.title || "Title"}</h1>
            <div className="mt-6 space-y-4">
              {formData.images.map((img, idx) => (
                <div key={idx} className={`relative ${img.position === "full" ? "w-full" : "w-1/2"} ${img.position === "right" ? "ml-auto" : ""}`} style={{ height: "250px" }}>
                  {img.url && <img src={img.url} alt={`Image ${idx + 1}`} className="w-full h-full object-cover rounded-lg" />}
                </div>
              ))}
            </div>
            <p className="mt-6 text-lg leading-relaxed">{formData.description || "Description..."}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <section>
        <h3 className="text-lg font-semibold mb-4 pb-2 border-b border-gray-200">1. Article Information</h3>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
            <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black" placeholder="News article title" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
            <input type="text" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black" placeholder="19.02.2026" />
          </div>
        </div>
        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
          <select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} className="w-full max-w-xs px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black">
            <option value="EVENTS">Events</option>
            <option value="AWARDS">Awards</option>
            <option value="LECTURES">Lectures</option>
          </select>
        </div>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-4 pb-2 border-b border-gray-200">2. Content</h3>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
          <textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={6} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black" placeholder="Article content..." />
        </div>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-4 pb-2 border-b border-gray-200">3. Images</h3>
        <p className="text-sm text-gray-500 mb-4">Add images to position within the text.</p>
        <div className="space-y-4">
          {formData.images.map((img, idx) => (
            <div key={idx} className="flex gap-4 items-start p-4 bg-gray-50 rounded-lg">
              <div className="flex-1 space-y-2">
                <div className="flex gap-2">
                  <input type="text" value={img.url} onChange={(e) => {
                    const updated = [...formData.images];
                    updated[idx].url = e.target.value;
                    setFormData({ ...formData, images: updated });
                  }} className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black" placeholder="Image URL" />
                  <label className="px-4 py-2 bg-white border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">
                    <span className="text-sm">Upload</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const url = await uploadFile(file);
                          if (url) {
                            const updated = [...formData.images];
                            updated[idx].url = url;
                            setFormData({ ...formData, images: updated });
                          }
                        }
                      }}
                    />
                  </label>
                </div>
                <div className="flex gap-6">
                  {["left", "right", "full"].map((pos) => (
                    <label key={pos} className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" checked={img.position === pos} onChange={() => {
                        const updated = [...formData.images];
                        updated[idx].position = pos as "left" | "right" | "full";
                        setFormData({ ...formData, images: updated });
                      }} className="focus:ring-black" />
                      <span className="text-sm capitalize">{pos === "left" ? "← Left" : pos === "right" ? "Right →" : "Full Width"}</span>
                    </label>
                  ))}
                </div>
              </div>
              <button type="button" onClick={() => setFormData({ ...formData, images: formData.images.filter((_, i) => i !== idx) })} className="px-3 py-2 text-red-500 hover:bg-red-50 rounded-lg">Remove</button>
            </div>
          ))}
          <button type="button" onClick={addImage} className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50">+ Add Image</button>
        </div>
      </section>

      <div className="pt-4 border-t border-gray-200">
        <button type="submit" className="px-8 py-3 bg-black text-white font-medium rounded-lg hover:bg-gray-800 transition-colors">
          Preview Article →
        </button>
      </div>
    </form>
  );
}
