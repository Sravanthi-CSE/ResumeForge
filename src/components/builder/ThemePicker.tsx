import type { ThemeName } from "../../types";

const themes: { key: ThemeName; label: string; color: string }[] = [
  { key: "light-professional", label: "Light", color: "#f8fafc" },
  { key: "dark-professional", label: "Dark", color: "#0b1120" },
  { key: "corporate-blue", label: "Blue", color: "#1a56db" },
  { key: "emerald-green", label: "Emerald", color: "#059669" },
  { key: "purple-professional", label: "Purple", color: "#7c3aed" },
  { key: "executive-grey", label: "Grey", color: "#3f3f46" },
];

export default function ThemePicker({ selected, onChange }: { selected: ThemeName; onChange: (t: ThemeName) => void }) {
  return (
    <div className="flex items-center gap-1.5">
      {themes.map(t => (
        <button
          key={t.key}
          onClick={() => onChange(t.key)}
          title={t.label}
          className="h-6 w-6 rounded-full border-2 transition-all hover:scale-110"
          style={{
            background: t.color,
            borderColor: selected === t.key ? "var(--accent)" : "transparent",
            boxShadow: selected === t.key ? `0 0 0 2px ${t.color}40` : "none",
          }}
        />
      ))}
    </div>
  );
}
