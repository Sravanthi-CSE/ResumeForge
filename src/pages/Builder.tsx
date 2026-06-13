import { useEffect, useState, useRef, useCallback } from "react";
import type { ThemeName } from "../types";
import { useResume } from "../hooks/useResume";
import { useATS } from "../hooks/useATS";
import TemplateSelector from "../components/builder/TemplateSelector";
import ThemePicker from "../components/builder/ThemePicker";
import Sidebar from "../components/builder/Sidebar";
import ResumePreview from "../components/builder/ResumePreview";
import ATSPanel from "../components/builder/ATSPanel";
import { exportPdf } from "../utils/exportPdf";
import { exportDocx } from "../utils/exportDocx";

interface BuilderProps {
  theme: ThemeName;
  setTheme: (t: ThemeName) => void;
  onBack: () => void;
}

export default function Builder({ theme, setTheme, onBack }: BuilderProps) {
  const r = useResume();
  const ats = useATS(r.data);
  const [showMobileEditor, setShowMobileEditor] = useState(false);
  const [showATS, setShowATS] = useState(false);
  const [downloading, setDownloading] = useState<"pdf" | "docx" | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  // Auto-save on data/template change
  useEffect(() => {
    const t = setTimeout(() => r.saveCurrent(theme, ats.total), 2000);
    return () => clearTimeout(t);
  }, [r.data, r.template, theme, ats.total]);

  const fileName = r.data.personal.fullName?.trim() || "resume";

  const handlePdf = useCallback(async () => {
    const el = previewRef.current?.querySelector(".resume-page") as HTMLElement;
    if (!el) return;
    setDownloading("pdf");
    try { await exportPdf(el, fileName); } catch (e) { console.error(e); }
    setDownloading(null);
  }, [fileName]);

  const handleDocx = useCallback(async () => {
    setDownloading("docx");
    try { await exportDocx(r.data, fileName); } catch (e) { console.error(e); }
    setDownloading(null);
  }, [r.data, fileName]);

  const sp = {
    data: r.data,
    updatePersonal: r.updatePersonal,
    addExperience: r.addExperience, updateExperience: r.updateExperience, updateBullet: r.updateBullet,
    addBullet: r.addBullet, removeBullet: r.removeBullet, removeExperience: r.removeExperience,
    addEducation: r.addEducation, updateEducation: r.updateEducation, removeEducation: r.removeEducation,
    addSkill: r.addSkill, updateSkill: r.updateSkill, removeSkill: r.removeSkill,
    addProject: r.addProject, updateProject: r.updateProject, removeProject: r.removeProject,
    addCertification: r.addCertification, updateCertification: r.updateCertification, removeCertification: r.removeCertification,
    addLanguage: r.addLanguage, updateLanguage: r.updateLanguage, removeLanguage: r.removeLanguage,
  };

  return (
    <div className="flex h-screen flex-col overflow-hidden" style={{ background: "var(--bg)", color: "var(--text)" }}>
      {/* Top bar */}
      <header className="flex-shrink-0 flex items-center justify-between border-b px-4 py-2" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="flex items-center gap-1 text-[13px] font-medium transition-colors hover:opacity-70" style={{ color: "var(--text-secondary)" }}>
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            Back
          </button>
          <div className="h-5 w-px" style={{ background: "var(--border)" }} />
          <div className="flex items-center gap-2">
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>
            </svg>
            <span className="text-[14px] font-bold">ResumeForge</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Resume manager */}
          <div className="hidden items-center gap-1.5 sm:flex">
            <button onClick={r.createNew} className="rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition-all hover:opacity-80" style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}>+ New</button>
            {r.savedResumes.length > 0 && (
              <select
                value={r.activeId}
                onChange={e => { if (e.target.value === "__new") r.createNew(); else r.switchResume(e.target.value); }}
                className="rounded-lg border px-2 py-1.5 text-[11px] max-w-[140px] truncate focus:outline-none"
                style={{ borderColor: "var(--border)", background: "var(--surface)", color: "var(--text)" }}
              >
                <option value="__new">+ New Resume</option>
                {r.savedResumes.map(s => (
                  <option key={s.id} value={s.id}>{s.name || "Untitled"}</option>
                ))}
              </select>
            )}
            {r.activeId && (
              <>
                <button onClick={() => r.duplicateResume(r.activeId)} className="rounded-lg border px-2 py-1.5 text-[11px] transition-all hover:opacity-80" style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }} title="Duplicate">
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2"/></svg>
                </button>
                <button onClick={() => r.deleteResume(r.activeId)} className="rounded-lg border px-2 py-1.5 text-[11px] transition-all hover:opacity-80" style={{ borderColor: "var(--border)", color: "var(--danger)" }} title="Delete">
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                </button>
              </>
            )}
          </div>

          <div className="hidden sm:block"><ThemePicker selected={theme} onChange={setTheme} /></div>
          <div className="hidden sm:block"><TemplateSelector selected={r.template} onChange={r.setTemplate} /></div>
          <button onClick={() => setShowATS(!showATS)} className="hidden rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition-all hover:opacity-80 sm:inline-flex items-center gap-1" style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}>
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
            ATS {ats.total}
          </button>

          <div className="hidden h-5 w-px sm:block" style={{ background: "var(--border)" }} />

          {/* Download buttons */}
          <button onClick={() => window.print()} className="hidden rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition-all hover:opacity-80 sm:inline-flex items-center gap-1.5" style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}>
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2"/><path d="M6 14h12v8H6z"/></svg>
            Print
          </button>
          <button
            onClick={handlePdf}
            disabled={downloading === "pdf"}
            className="hidden rounded-lg px-2.5 py-1.5 text-[11px] font-semibold text-white transition-all hover:opacity-90 sm:inline-flex items-center gap-1.5 disabled:opacity-60"
            style={{ background: "var(--accent)" }}
          >
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M12 18v-6M9 15l3 3 3-3"/></svg>
            {downloading === "pdf" ? "..." : "PDF"}
          </button>
          <button
            onClick={handleDocx}
            disabled={downloading === "docx"}
            className="hidden rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition-all hover:opacity-80 sm:inline-flex items-center gap-1.5 disabled:opacity-60"
            style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}
          >
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M4 7V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2"/><path d="M12 6v12M9 14l3 3 3-3"/></svg>
            {downloading === "docx" ? "..." : "DOCX"}
          </button>
        </div>
      </header>

      {/* Main content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-[340px] flex-shrink-0 overflow-hidden border-r max-lg:hidden" style={{ borderColor: "var(--border)" }}>
          <Sidebar {...sp} />
        </div>

        {/* Preview */}
        <div ref={previewRef} className="flex-1 overflow-hidden">
          <ResumePreview data={r.data} template={r.template} />
        </div>

        {/* ATS Panel */}
        {showATS && (
          <div className="w-[240px] flex-shrink-0 overflow-hidden border-l max-lg:hidden" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
            <ATSPanel scores={ats} />
          </div>
        )}
      </div>

      {/* Mobile bottom bar */}
      <div className="flex-shrink-0 border-t lg:hidden" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
        <div className="flex items-center gap-1 px-2 py-2 overflow-x-auto">
          <button onClick={() => setShowMobileEditor(true)} className="flex-1 rounded-lg py-2 text-[12px] font-medium transition-all" style={{ background: "var(--accent-50)", color: "var(--accent)" }}>Edit</button>
          <button onClick={handlePdf} disabled={downloading === "pdf"} className="flex-shrink-0 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold text-white disabled:opacity-60" style={{ background: "var(--accent)" }}>
            {downloading === "pdf" ? "…" : "PDF"}
          </button>
          <button onClick={handleDocx} disabled={downloading === "docx"} className="flex-shrink-0 rounded-lg border px-2.5 py-1.5 text-[11px] font-medium disabled:opacity-60" style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}>
            {downloading === "docx" ? "…" : "DOCX"}
          </button>
          <div className="flex-shrink-0 px-1"><ThemePicker selected={theme} onChange={setTheme} /></div>
          <button onClick={() => setShowATS(!showATS)} className="flex-shrink-0 rounded-lg border px-2 py-1.5 text-[11px] font-medium" style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}>
            ATS {ats.total}
          </button>
          <button onClick={onBack} className="flex-shrink-0 rounded-lg border px-2 py-1.5 text-[11px] font-medium" style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}>← Back</button>
        </div>
      </div>

      {/* Mobile editor overlay */}
      {showMobileEditor && (
        <div className="fixed inset-0 z-50 flex flex-col lg:hidden" style={{ background: "var(--surface)" }}>
          <div className="flex items-center justify-between border-b px-4 py-3" style={{ borderColor: "var(--border)" }}>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold">Editor</span>
              <TemplateSelector selected={r.template} onChange={r.setTemplate} />
            </div>
            <button onClick={() => setShowMobileEditor(false)} className="rounded-lg p-1.5" style={{ color: "var(--text-secondary)" }}>
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>
          <div className="flex-1 overflow-hidden"><Sidebar {...sp} /></div>
        </div>
      )}
    </div>
  );
}
