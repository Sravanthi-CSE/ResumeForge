import type { TemplateName } from "../../types";

const tmpl: { key: TemplateName; label: string; gradient: string }[] = [
  { key: "classic", label: "Classic", gradient: "from-slate-100 to-slate-200 text-slate-700" },
  { key: "modern", label: "Modern", gradient: "from-blue-100 to-indigo-200 text-blue-700" },
  { key: "minimal", label: "Minimal", gradient: "from-stone-100 to-stone-200 text-stone-700" },
  { key: "executive", label: "Executive", gradient: "from-slate-200 to-slate-400 text-slate-800" },
  { key: "creative", label: "Creative", gradient: "from-purple-100 to-pink-200 text-purple-700" },
  { key: "compact", label: "Compact", gradient: "from-zinc-100 to-zinc-200 text-zinc-700" },
  { key: "professional", label: "Pro", gradient: "from-emerald-100 to-teal-200 text-emerald-700" },
  { key: "bold", label: "Bold", gradient: "from-rose-100 to-red-200 text-rose-700" },
  { key: "elegant", label: "Elegant", gradient: "from-amber-50 to-stone-200 text-amber-800" },
  { key: "tech", label: "Tech", gradient: "from-cyan-100 to-blue-200 text-cyan-700" },
];

export default function TemplateShowcase({ onBuild }: { onBuild: () => void }) {
  return (
    <section id="templates" className="border-t px-5 py-16" style={{ borderColor: "var(--border)" }}>
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <p className="text-[12px] font-semibold uppercase tracking-widest" style={{ color: "var(--accent)" }}>10 Templates</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: "var(--text)" }}>Designed to impress</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {tmpl.map(t => (
            <div key={t.key} className="group cursor-pointer rounded-xl border p-3 transition-all hover:-translate-y-0.5 hover:shadow-md" style={{ borderColor: "var(--border)", background: "var(--surface)" }} onClick={onBuild}>
              <div className={`mb-3 flex h-28 items-center justify-center rounded-lg bg-gradient-to-br ${t.gradient}`}>
                <span className="text-[11px] font-bold uppercase tracking-widest opacity-50">Resume</span>
              </div>
              <div className="flex items-center justify-between">
                <h3 className="text-[13px] font-semibold" style={{ color: "var(--text)" }}>{t.label}</h3>
                <span className="text-[11px] font-medium transition-colors group-hover:underline" style={{ color: "var(--accent)" }}>Use →</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
