import { useState, useRef } from "react";
import type { ResumeData } from "../../types";

interface SidebarProps {
  data: ResumeData;
  updatePersonal: (field: string, value: string) => void;
  addExperience: () => void; updateExperience: (id: string, field: string, value: string | boolean) => void;
  updateBullet: (expId: string, idx: number, value: string) => void; addBullet: (expId: string) => void; removeBullet: (expId: string, idx: number) => void;
  removeExperience: (id: string) => void;
  addEducation: () => void; updateEducation: (id: string, field: string, value: string) => void; removeEducation: (id: string) => void;
  addSkill: () => void; updateSkill: (id: string, name: string) => void; removeSkill: (id: string) => void;
  addProject: () => void; updateProject: (id: string, field: string, value: string) => void; removeProject: (id: string) => void;
  addCertification: () => void; updateCertification: (id: string, field: string, value: string) => void; removeCertification: (id: string) => void;
  addLanguage: () => void; updateLanguage: (id: string, field: string, value: string) => void; removeLanguage: (id: string) => void;
}

type Section = "personal" | "experience" | "education" | "skills" | "projects" | "certs" | "languages";

const secs: { key: Section; label: string; short: string }[] = [
  { key: "personal", label: "Personal", short: "Info" },
  { key: "experience", label: "Experience", short: "Work" },
  { key: "education", label: "Education", short: "Edu" },
  { key: "skills", label: "Skills", short: "Skill" },
  { key: "projects", label: "Projects", short: "Proj" },
  { key: "certs", label: "Certs", short: "Cert" },
  { key: "languages", label: "Languages", short: "Lang" },
];

function Fld({ label, value, onChange, placeholder, type = "text" }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string }) {
  return (
    <label className="block">
      <span className="mb-1 block text-[11px] font-medium" style={{ color: "var(--text-secondary)" }}>{label}</span>
      <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        className="w-full rounded-lg border px-3 py-2 text-[13px] placeholder:opacity-50 focus:outline-none focus:ring-2 transition-all"
        style={{ borderColor: "var(--input-border)", background: "var(--input-bg)", color: "var(--text)", boxShadow: "none" }}
        onFocus={e => { e.target.style.borderColor = "var(--accent)"; e.target.style.boxShadow = `0 0 0 3px color-mix(in srgb, var(--accent) 20%, transparent)`; }}
        onBlur={e => { e.target.style.borderColor = "var(--input-border)"; e.target.style.boxShadow = "none"; }}
      />
    </label>
  );
}

function Txa({ label, value, onChange, placeholder, rows = 3 }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; rows?: number }) {
  return (
    <label className="block">
      <span className="mb-1 block text-[11px] font-medium" style={{ color: "var(--text-secondary)" }}>{label}</span>
      <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} rows={rows}
        className="w-full resize-none rounded-lg border px-3 py-2 text-[13px] placeholder:opacity-50 focus:outline-none focus:ring-2 transition-all"
        style={{ borderColor: "var(--input-border)", background: "var(--input-bg)", color: "var(--text)", boxShadow: "none" }}
        onFocus={e => { e.target.style.borderColor = "var(--accent)"; e.target.style.boxShadow = `0 0 0 3px color-mix(in srgb, var(--accent) 20%, transparent)`; }}
        onBlur={e => { e.target.style.borderColor = "var(--input-border)"; e.target.style.boxShadow = "none"; }}
      />
    </label>
  );
}

function AddBtn({ onClick, label }: { onClick: () => void; label: string }) {
  return <button onClick={onClick} className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition-all hover:opacity-80" style={{ background: "var(--accent-50)", color: "var(--accent)" }}><svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path d="M12 5v14M5 12h14"/></svg>{label}</button>;
}

function DelBtn({ onClick }: { onClick: () => void }) {
  return <button onClick={onClick} className="rounded p-1 transition-colors hover:bg-red-50" style={{ color: "var(--text-tertiary)" }}><svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg></button>;
}

export default function Sidebar(props: SidebarProps) {
  const [open, setOpen] = useState<Section>("personal");
  const { data } = props;
  const fileRef = useRef<HTMLInputElement>(null);

  const handlePhotoUpload = () => {
    const input = fileRef.current;
    if (!input) return;
    input.onchange = () => {
      const f = input.files?.[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => props.updatePersonal("photo", reader.result as string);
      reader.readAsDataURL(f);
    };
    input.click();
  };

  return (
    <aside className="flex h-full flex-col" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
      <div className="flex-shrink-0 border-b px-5 py-3" style={{ borderColor: "var(--border)" }}>
        <h3 className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--text-tertiary)" }}>Resume Editor</h3>
      </div>

      {/* Tabs */}
      <div className="flex-shrink-0 flex border-b" style={{ borderColor: "var(--border)" }}>
        {secs.map(s => (
          <button key={s.key} onClick={() => setOpen(s.key)}
            className="flex-1 border-b-2 px-2 py-2.5 text-[11px] font-medium transition-colors"
            style={{
              borderColor: open === s.key ? "var(--accent)" : "transparent",
              color: open === s.key ? "var(--accent)" : "var(--text-tertiary)",
            }}
          >
            <span className="hidden sm:inline">{s.label}</span><span className="sm:hidden">{s.short}</span>
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4">
        {open === "personal" && (
          <div className="space-y-3">
            <h3 className="text-sm font-semibold" style={{ color: "var(--text)" }}>Personal</h3>
            <Fld label="Full Name" value={data.personal.fullName} onChange={v => props.updatePersonal("fullName", v)} placeholder="John Doe" />
            <Fld label="Title" value={data.personal.title} onChange={v => props.updatePersonal("title", v)} placeholder="Software Engineer" />
            <div className="grid grid-cols-2 gap-3">
              <Fld label="Email" type="email" value={data.personal.email} onChange={v => props.updatePersonal("email", v)} placeholder="john@example.com" />
              <Fld label="Phone" value={data.personal.phone} onChange={v => props.updatePersonal("phone", v)} placeholder="+1 (555) 000-0000" />
            </div>
            <Fld label="Location" value={data.personal.location} onChange={v => props.updatePersonal("location", v)} placeholder="San Francisco, CA" />
            <Fld label="Website" value={data.personal.website} onChange={v => props.updatePersonal("website", v)} placeholder="johndoe.com" />
            <div className="grid grid-cols-2 gap-3">
              <Fld label="LinkedIn" value={data.personal.linkedin} onChange={v => props.updatePersonal("linkedin", v)} placeholder="linkedin.com/in/..." />
              <Fld label="GitHub" value={data.personal.github} onChange={v => props.updatePersonal("github", v)} placeholder="github.com/..." />
            </div>
            <div>
              <span className="mb-1 block text-[11px] font-medium" style={{ color: "var(--text-secondary)" }}>Photo</span>
              <div className="flex items-center gap-3">
                {data.personal.photo && <img src={data.personal.photo} alt="" className="h-12 w-12 rounded-full object-cover" />}
                <button onClick={handlePhotoUpload} className="rounded-lg border px-3 py-1.5 text-[11px] font-medium transition-all hover:opacity-80" style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}>
                  {data.personal.photo ? "Change" : "Upload Photo"}
                </button>
                {data.personal.photo && <button onClick={() => props.updatePersonal("photo", "")} className="text-[11px] hover:underline" style={{ color: "var(--danger)" }}>Remove</button>}
              </div>
              <input ref={fileRef} type="file" accept="image/*" className="hidden" />
            </div>
            <Txa label="Summary" value={data.personal.summary} onChange={v => props.updatePersonal("summary", v)} placeholder="Brief professional overview..." rows={3} />
          </div>
        )}

        {open === "experience" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between"><h3 className="text-sm font-semibold" style={{ color: "var(--text)" }}>Experience</h3><AddBtn onClick={props.addExperience} label="Add" /></div>
            {data.experiences.length === 0 && <p className="py-8 text-center text-xs" style={{ color: "var(--text-tertiary)" }}>No experience added.</p>}
            {data.experiences.map((exp, i) => (
              <div key={exp.id} className="rounded-xl border p-4" style={{ borderColor: "var(--border)" }}>
                <div className="mb-3 flex items-center justify-between"><span className="text-[11px] font-semibold" style={{ color: "var(--text-tertiary)" }}>#{i + 1}</span><DelBtn onClick={() => props.removeExperience(exp.id)} /></div>
                <div className="space-y-3">
                  <Fld label="Company" value={exp.company} onChange={v => props.updateExperience(exp.id, "company", v)} placeholder="Acme Inc." />
                  <Fld label="Role" value={exp.role} onChange={v => props.updateExperience(exp.id, "role", v)} placeholder="Sr. Developer" />
                  <Fld label="Location" value={exp.location} onChange={v => props.updateExperience(exp.id, "location", v)} placeholder="San Francisco, CA" />
                  <div className="grid grid-cols-2 gap-3">
                    <Fld label="Start" value={exp.startDate} onChange={v => props.updateExperience(exp.id, "startDate", v)} placeholder="2020" />
                    <Fld label="End" value={exp.endDate} onChange={v => props.updateExperience(exp.id, "endDate", v)} placeholder="Present" />
                  </div>
                  <label className="flex items-center gap-2 text-xs cursor-pointer" style={{ color: "var(--text-secondary)" }}>
                    <input type="checkbox" checked={exp.current} onChange={e => props.updateExperience(exp.id, "current", e.target.checked)} className="rounded" style={{ accentColor: "var(--accent)" }} />
                    Currently work here
                  </label>
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-[11px] font-medium" style={{ color: "var(--text-tertiary)" }}>Achievements</span>
                      <button onClick={() => props.addBullet(exp.id)} className="text-[11px] font-medium hover:underline" style={{ color: "var(--accent)" }}>+ Add bullet</button>
                    </div>
                    <div className="space-y-2">
                      {exp.bullets.map((b, bi) => (
                        <div key={bi} className="flex items-start gap-1">
                          <span className="mt-2 text-[10px] flex-shrink-0" style={{ color: "var(--text-tertiary)" }}>•</span>
                          <input value={b} onChange={e => props.updateBullet(exp.id, bi, e.target.value)} placeholder="What did you accomplish?"
                            className="flex-1 rounded-lg border px-2.5 py-1.5 text-[13px] placeholder:opacity-50 focus:outline-none focus:ring-2 transition-all"
                            style={{ borderColor: "var(--input-border)", background: "var(--input-bg)", color: "var(--text)" }}
                            onFocus={e => { e.target.style.borderColor = "var(--accent)"; e.target.style.boxShadow = `0 0 0 3px color-mix(in srgb, var(--accent) 20%, transparent)`; }}
                            onBlur={e => { e.target.style.borderColor = "var(--input-border)"; e.target.style.boxShadow = "none"; }}
                          />
                          <button onClick={() => props.removeBullet(exp.id, bi)} className="mt-1.5 flex-shrink-0 rounded p-0.5 hover:text-red-500" style={{ color: "var(--text-tertiary)" }}>
                            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M6 18L18 6M6 6l12 12"/></svg>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {open === "education" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between"><h3 className="text-sm font-semibold" style={{ color: "var(--text)" }}>Education</h3><AddBtn onClick={props.addEducation} label="Add" /></div>
            {data.education.length === 0 && <p className="py-8 text-center text-xs" style={{ color: "var(--text-tertiary)" }}>No education added.</p>}
            {data.education.map((edu, i) => (
              <div key={edu.id} className="rounded-xl border p-4" style={{ borderColor: "var(--border)" }}>
                <div className="mb-3 flex items-center justify-between"><span className="text-[11px] font-semibold" style={{ color: "var(--text-tertiary)" }}>#{i + 1}</span><DelBtn onClick={() => props.removeEducation(edu.id)} /></div>
                <div className="space-y-3">
                  <Fld label="School" value={edu.school} onChange={v => props.updateEducation(edu.id, "school", v)} placeholder="Stanford University" />
                  <Fld label="Degree" value={edu.degree} onChange={v => props.updateEducation(edu.id, "degree", v)} placeholder="B.S." />
                  <Fld label="Field" value={edu.field} onChange={v => props.updateEducation(edu.id, "field", v)} placeholder="Computer Science" />
                  <div className="grid grid-cols-3 gap-3">
                    <Fld label="GPA" value={edu.gpa} onChange={v => props.updateEducation(edu.id, "gpa", v)} placeholder="3.8" />
                    <Fld label="Start" value={edu.startDate} onChange={v => props.updateEducation(edu.id, "startDate", v)} placeholder="2016" />
                    <Fld label="End" value={edu.endDate} onChange={v => props.updateEducation(edu.id, "endDate", v)} placeholder="2020" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {open === "skills" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between"><h3 className="text-sm font-semibold" style={{ color: "var(--text)" }}>Skills</h3><AddBtn onClick={props.addSkill} label="Add" /></div>
            {data.skills.length === 0 && <p className="py-8 text-center text-xs" style={{ color: "var(--text-tertiary)" }}>No skills added.</p>}
            <div className="space-y-2">
              {data.skills.map(s => (
                <div key={s.id} className="flex items-center gap-2">
                  <input value={s.name} onChange={e => props.updateSkill(s.id, e.target.value)} placeholder="React, Figma, Python..."
                    className="flex-1 rounded-lg border px-3 py-2 text-[13px] placeholder:opacity-50 focus:outline-none focus:ring-2 transition-all"
                    style={{ borderColor: "var(--input-border)", background: "var(--input-bg)", color: "var(--text)" }}
                    onFocus={e => { e.target.style.borderColor = "var(--accent)"; e.target.style.boxShadow = `0 0 0 3px color-mix(in srgb, var(--accent) 20%, transparent)`; }}
                    onBlur={e => { e.target.style.borderColor = "var(--input-border)"; e.target.style.boxShadow = "none"; }}
                  />
                  <DelBtn onClick={() => props.removeSkill(s.id)} />
                </div>
              ))}
            </div>
          </div>
        )}

        {open === "projects" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between"><h3 className="text-sm font-semibold" style={{ color: "var(--text)" }}>Projects</h3><AddBtn onClick={props.addProject} label="Add" /></div>
            {data.projects.length === 0 && <p className="py-8 text-center text-xs" style={{ color: "var(--text-tertiary)" }}>No projects added.</p>}
            {data.projects.map((p, i) => (
              <div key={p.id} className="rounded-xl border p-4" style={{ borderColor: "var(--border)" }}>
                <div className="mb-3 flex items-center justify-between"><span className="text-[11px] font-semibold" style={{ color: "var(--text-tertiary)" }}>#{i + 1}</span><DelBtn onClick={() => props.removeProject(p.id)} /></div>
                <div className="space-y-3">
                  <Fld label="Name" value={p.name} onChange={v => props.updateProject(p.id, "name", v)} placeholder="My Project" />
                  <Fld label="URL" value={p.url} onChange={v => props.updateProject(p.id, "url", v)} placeholder="github.com/user/project" />
                  <Txa label="Description" value={p.description} onChange={v => props.updateProject(p.id, "description", v)} placeholder="What does it do?" rows={2} />
                  <Fld label="Technologies" value={p.technologies} onChange={v => props.updateProject(p.id, "technologies", v)} placeholder="React, Node.js, PostgreSQL" />
                </div>
              </div>
            ))}
          </div>
        )}

        {open === "certs" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between"><h3 className="text-sm font-semibold" style={{ color: "var(--text)" }}>Certifications</h3><AddBtn onClick={props.addCertification} label="Add" /></div>
            {data.certifications.length === 0 && <p className="py-8 text-center text-xs" style={{ color: "var(--text-tertiary)" }}>No certifications.</p>}
            {data.certifications.map((c, i) => (
              <div key={c.id} className="rounded-xl border p-4" style={{ borderColor: "var(--border)" }}>
                <div className="mb-3 flex items-center justify-between"><span className="text-[11px] font-semibold" style={{ color: "var(--text-tertiary)" }}>#{i + 1}</span><DelBtn onClick={() => props.removeCertification(c.id)} /></div>
                <div className="space-y-3">
                  <Fld label="Name" value={c.name} onChange={v => props.updateCertification(c.id, "name", v)} placeholder="AWS Solutions Architect" />
                  <Fld label="Issuer" value={c.issuer} onChange={v => props.updateCertification(c.id, "issuer", v)} placeholder="Amazon" />
                  <div className="grid grid-cols-2 gap-3">
                    <Fld label="Date" value={c.date} onChange={v => props.updateCertification(c.id, "date", v)} placeholder="2024" />
                    <Fld label="URL" value={c.url} onChange={v => props.updateCertification(c.id, "url", v)} placeholder="https://..." />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {open === "languages" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between"><h3 className="text-sm font-semibold" style={{ color: "var(--text)" }}>Languages</h3><AddBtn onClick={props.addLanguage} label="Add" /></div>
            {data.languages.length === 0 && <p className="py-8 text-center text-xs" style={{ color: "var(--text-tertiary)" }}>No languages.</p>}
            <div className="space-y-2">
              {data.languages.map(l => (
                <div key={l.id} className="flex items-center gap-2">
                  <input value={l.name} onChange={e => props.updateLanguage(l.id, "name", e.target.value)} placeholder="Language"
                    className="flex-1 rounded-lg border px-3 py-2 text-[13px] placeholder:opacity-50 focus:outline-none focus:ring-2 transition-all"
                    style={{ borderColor: "var(--input-border)", background: "var(--input-bg)", color: "var(--text)" }}
                    onFocus={e => { e.target.style.borderColor = "var(--accent)"; e.target.style.boxShadow = `0 0 0 3px color-mix(in srgb, var(--accent) 20%, transparent)`; }}
                    onBlur={e => { e.target.style.borderColor = "var(--input-border)"; e.target.style.boxShadow = "none"; }}
                  />
                  <select value={l.proficiency} onChange={e => props.updateLanguage(l.id, "proficiency", e.target.value)}
                    className="w-28 rounded-lg border px-2 py-2 text-[13px] focus:outline-none transition-all"
                    style={{ borderColor: "var(--input-border)", background: "var(--input-bg)", color: "var(--text)" }}
                  >
                    {["Native", "Fluent", "Advanced", "Intermediate", "Basic"].map(p => <option key={p}>{p}</option>)}
                  </select>
                  <DelBtn onClick={() => props.removeLanguage(l.id)} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
