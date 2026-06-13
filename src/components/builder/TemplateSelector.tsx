import type { TemplateName } from "../../types";

const tpl: { key: TemplateName; label: string }[] = [
  { key: "classic", label: "Classic" },
  { key: "modern", label: "Modern" },
  { key: "minimal", label: "Minimal" },
  { key: "executive", label: "Executive" },
  { key: "creative", label: "Creative" },
  { key: "compact", label: "Compact" },
  { key: "professional", label: "Pro" },
  { key: "bold", label: "Bold" },
  { key: "elegant", label: "Elegant" },
  { key: "tech", label: "Tech" },
];

export default function TemplateSelector({ selected, onChange }: { selected: TemplateName; onChange: (t: TemplateName) => void }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tpl.map(t => (
        <button
          key={t.key}
          onClick={() => onChange(t.key)}
          className="rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition-all"
          style={{
            borderColor: selected === t.key ? "var(--accent)" : "var(--border)",
            background: selected === t.key ? "var(--accent-50)" : "var(--surface)",
            color: selected === t.key ? "var(--accent)" : "var(--text-secondary)",
          }}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
