import type { ATSScores } from "../../types";

const rings: { key: keyof ATSScores; label: string; icon: string }[] = [
  { key: "contact", label: "Contact", icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" },
  { key: "summary", label: "Summary", icon: "M4 6h16M4 12h16M4 18h7" },
  { key: "experience", label: "Experience", icon: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
  { key: "education", label: "Education", icon: "M12 14l9-5-9-5-9 5 9 5zm0 7l-9-5 9-5 9 5-9 5z" },
  { key: "skills", label: "Skills", icon: "M13 10V3L4 14h7v7l9-11h-7z" },
];

export default function ATSPanel({ scores }: { scores: ATSScores }) {
  const color = scores.total >= 80 ? "var(--success)" : scores.total >= 50 ? "var(--warning)" : "var(--danger)";

  return (
    <div className="flex h-full flex-col">
      <div className="flex-shrink-0 border-b px-4 py-3" style={{ borderColor: "var(--border)" }}>
        <h3 className="text-[12px] font-semibold uppercase tracking-wider" style={{ color: "var(--text-secondary)" }}>ATS Score</h3>
      </div>

      {/* Big score circle */}
      <div className="flex-shrink-0 flex flex-col items-center border-b px-4 py-5" style={{ borderColor: "var(--border)" }}>
        <div className="relative flex h-24 w-24 items-center justify-center">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="42" fill="none" stroke="var(--border)" strokeWidth="6" />
            <circle cx="50" cy="50" r="42" fill="none" stroke={color} strokeWidth="6" strokeLinecap="round"
              strokeDasharray={`${scores.total * 2.64} 264`} style={{ transition: "stroke-dasharray 0.6s ease" }} />
          </svg>
          <span className="absolute text-2xl font-extrabold" style={{ color }}>{scores.total}</span>
        </div>
        <p className="mt-2 text-[11px] font-medium" style={{ color: "var(--text-secondary)" }}>
          {scores.total >= 80 ? "Excellent — Ready to apply!" : scores.total >= 60 ? "Good — Keep improving" : "Needs work — Fill in more details"}
        </p>
      </div>

      {/* Breakdown */}
      <div className="flex-1 overflow-y-auto px-4 py-3">
        <div className="space-y-1.5">
          {rings.map(r => {
            const val = scores[r.key];
            const max = r.key === "experience" ? 100 : r.key === "education" ? 60 : r.key === "skills" ? 40 : r.key === "contact" ? 50 : 50;
            const pct = Math.round((val / max) * 100);
            const barColor = pct >= 80 ? "var(--success)" : pct >= 40 ? "var(--warning)" : "var(--danger)";
            return (
              <div key={r.key} className="rounded-lg px-3 py-2" style={{ background: "var(--bg-secondary)" }}>
                <div className="mb-1 flex items-center justify-between text-[11px]">
                  <span className="font-medium" style={{ color: "var(--text-secondary)" }}>{r.label}</span>
                  <span className="font-semibold" style={{ color: "var(--text)" }}>{val}<span className="font-normal" style={{ color: "var(--text-tertiary)" }}>/{max}</span></span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "var(--bg-tertiary)" }}>
                  <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, background: barColor }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
