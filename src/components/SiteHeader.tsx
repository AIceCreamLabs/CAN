export function SiteHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-black/10">
      <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">BIG</h1>
        <nav className="flex gap-8 text-lg uppercase tracking-widest font-light">
          <a href="/projects" className="nav-link">PROJECTS</a>
          <a href="/news" className="nav-link">NEWS</a>
          <a href="/about" className="nav-link">ABOUT</a>
        </nav>
        <div className="w-8" /> {/* Spacer */}
      </div>
    </header>
  );
}
