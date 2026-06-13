export default function Hero({ onBuild }: { onBuild: () => void }) {
  return (
    <section className="relative px-5 pb-16 pt-20 sm:pt-24 lg:pt-28">
      <div className="mx-auto max-w-3xl text-center">
        <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[12px] font-medium" style={{ borderColor: "var(--accent-200)", background: "var(--accent-50)", color: "var(--accent)" }}>
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" style={{ background: "var(--accent)" }} />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full" style={{ background: "var(--accent)" }} />
          </span>
          Trusted by 10,000+ professionals
        </div>

        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl" style={{ color: "var(--text)", lineHeight: 1.1 }}>
          Build a resume that{" "}
          <span style={{ color: "var(--accent)" }}>gets you hired</span>
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          Professional templates, ATS optimization, and real-time preview — everything you need to land your next role.
        </p>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <button onClick={onBuild} className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-[14px] font-semibold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl" style={{ background: "var(--accent)" }}>
            Create Your Resume
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M5 12h14M12 5l7 7-7 7" /></svg>
          </button>
          <a href="#templates" className="inline-flex items-center gap-2 rounded-xl border px-6 py-3 text-[14px] font-semibold transition-all hover:-translate-y-0.5" style={{ borderColor: "var(--border)", color: "var(--text-secondary)", background: "var(--surface)" }}>
            View Templates
          </a>
        </div>

        <div className="mt-10 flex items-center justify-center gap-6 text-[12px]" style={{ color: "var(--text-tertiary)" }}>
          <span>✓ No account required</span>
          <span>✓ Free to use</span>
          <span>✓ Download as PDF</span>
        </div>
      </div>
    </section>
  );
}
