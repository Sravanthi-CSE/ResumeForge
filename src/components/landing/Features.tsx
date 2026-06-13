const items = [
  { icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z", title: "ATS Optimized", desc: "Beat resume screeners with keyword matching and format compliance." },
  { icon: "M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z", title: "PDF & DOCX Export", desc: "Download in recruiter-ready formats. Clean, print-perfect output." },
  { icon: "M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm0 8a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zm12 0a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z", title: "6 Templates", desc: "Classic, Modern, Creative & more. Switch anytime, see changes live." },
  { icon: "M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z", title: "Live Preview", desc: "See every edit in real-time. No save-and-refresh. Instant feedback." },
];

export default function Features() {
  return (
    <section id="features" className="border-t px-5 py-16" style={{ borderColor: "var(--border)" }}>
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          <p className="text-[12px] font-semibold uppercase tracking-widest" style={{ color: "var(--accent)" }}>Features</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: "var(--text)" }}>Everything you need</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(f => (
            <div key={f.title} className="group rounded-xl border p-5 transition-all hover:-translate-y-0.5 hover:shadow-md" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg" style={{ background: "var(--accent-50)" }}>
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="var(--accent)" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"><path d={f.icon} /></svg>
              </div>
              <h3 className="mb-1 text-[14px] font-semibold" style={{ color: "var(--text)" }}>{f.title}</h3>
              <p className="text-[12px] leading-relaxed" style={{ color: "var(--text-secondary)" }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
