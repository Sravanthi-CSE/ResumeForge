export default function Navbar({ onBuild }: { onBuild: () => void }) {
  return (
    <nav className="sticky top-0 z-50 border-b bg-[var(--bg)]/90 backdrop-blur-md" style={{ borderColor: "var(--border)" }}>
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5">
        <a href="/" className="flex items-center gap-2.5 text-[15px] font-bold tracking-tight" style={{ color: "var(--text)" }}>
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
          </svg>
          ResumeForge
        </a>
        <div className="flex items-center gap-4">
          <a href="#templates" className="text-[13px] font-medium transition-colors hover:opacity-70" style={{ color: "var(--text-secondary)" }}>Templates</a>
          <a href="#features" className="text-[13px] font-medium transition-colors hover:opacity-70" style={{ color: "var(--text-secondary)" }}>Features</a>
          <button onClick={onBuild} className="rounded-lg px-4 py-2 text-[13px] font-semibold text-white transition-all hover:opacity-90" style={{ background: "var(--accent)" }}>
            Build Resume
          </button>
        </div>
      </div>
    </nav>
  );
}
