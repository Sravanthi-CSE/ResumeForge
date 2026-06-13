export default function CTA({ onBuild }: { onBuild: () => void }) {
  return (
    <section className="border-t px-5 py-20 text-center" style={{ borderColor: "var(--border)", background: "var(--bg-secondary)" }}>
      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: "var(--text)" }}>
        Build your professional resume in minutes.
      </h2>
      <p className="mx-auto mt-3 max-w-md text-[14px]" style={{ color: "var(--text-secondary)" }}>
        No sign-up. No credit card. Just pick a template and start building.
      </p>
      <button onClick={onBuild} className="mt-6 inline-flex items-center gap-2 rounded-xl px-6 py-3 text-[14px] font-semibold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl" style={{ background: "var(--accent)" }}>
        Create Resume
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M5 12h14M12 5l7 7-7 7" /></svg>
      </button>
    </section>
  );
}
