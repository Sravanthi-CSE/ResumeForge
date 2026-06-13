import { useState, useCallback, useEffect, useRef } from "react";
import type { ResumeData, SavedResume, TemplateName, ThemeName } from "../types";

const STORAGE_KEY = "rf-resumes";
const DRAFT_KEY = "rf-draft";
const SAVE_DELAY = 1500;

function makeId() { return crypto.randomUUID(); }

function emptyResume(): ResumeData {
  return {
    personal: { fullName: "", title: "", email: "", phone: "", location: "", website: "", linkedin: "", github: "", photo: "", summary: "" },
    experiences: [],
    education: [],
    skills: [],
    projects: [],
    certifications: [],
    languages: [],
  };
}

function defaultResume(): ResumeData {
  return {
    personal: {
      fullName: "Alex Chen", title: "Senior Product Designer", email: "alex@example.com",
      phone: "+1 (555) 123-4567", location: "San Francisco, CA", website: "alexchen.design",
      linkedin: "linkedin.com/in/alexchen", github: "github.com/alexchen", photo: "",
      summary: "Product designer with 8+ years crafting intuitive interfaces for B2B SaaS. Led design systems scaling across 40+ teams. Data-driven, user-obsessed.",
    },
    experiences: [
      { id: "e1", company: "Dropbox", role: "Sr Product Designer", location: "San Francisco, CA", startDate: "2021", endDate: "", current: true, bullets: ["Led Paper redesign — grew MAU 2M→8M in 18 months", "Built design system adopted by 12 product teams", "50+ user interviews shaping 3 major releases"] },
      { id: "e2", company: "Stripe", role: "Product Designer", location: "San Francisco, CA", startDate: "2018", endDate: "2021", current: false, bullets: ["Overhauled Dashboard nav — 40% faster time-to-action", "User research across 6 countries", "Shipped 15+ features to millions of users"] },
    ],
    education: [{ id: "ed1", school: "Stanford University", degree: "B.S.", field: "Human-Computer Interaction", gpa: "3.8", startDate: "2014", endDate: "2018" }],
    skills: [{ id: "s1", name: "Figma" },{ id: "s2", name: "Design Systems" },{ id: "s3", name: "User Research" },{ id: "s4", name: "Prototyping" },{ id: "s5", name: "HTML/CSS" },{ id: "s6", name: "Accessibility" }],
    projects: [{ id: "p1", name: "Design System Manager", url: "github.com/alexchen/dsm", description: "Open-source tool for multi-platform design systems with Figma sync", technologies: "React, Node.js, Figma API" }],
    certifications: [{ id: "c1", name: "Google UX Professional", issuer: "Google / Coursera", date: "2022", url: "" }],
    languages: [{ id: "l1", name: "English", proficiency: "Native" as const },{ id: "l2", name: "Spanish", proficiency: "Fluent" as const }],
  };
}

function loadResumes(): SavedResume[] {
  try { const d = localStorage.getItem(STORAGE_KEY); return d ? JSON.parse(d) : []; } catch { return []; }
}
function saveResumes(arr: SavedResume[]) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(arr)); } catch {}
}

export function useResume() {
  const [savedResumes, setSavedResumes] = useState<SavedResume[]>(loadResumes);
  const [activeId, setActiveId] = useState<string>(() => savedResumes[0]?.id ?? "");
  const [data, setData] = useState<ResumeData>(() => {
    try { const d = localStorage.getItem(DRAFT_KEY); if (d) return JSON.parse(d); } catch {}
    return defaultResume();
  });
  const [template, setTemplate] = useState<TemplateName>("modern");
  const saveTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const isInitial = useRef(true);

  const active = savedResumes.find(r => r.id === activeId);

  // Auto-save draft
  useEffect(() => {
    if (isInitial.current) { isInitial.current = false; return; }
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      try { localStorage.setItem(DRAFT_KEY, JSON.stringify(data)); } catch {}
    }, SAVE_DELAY);
    return () => clearTimeout(saveTimer.current);
  }, [data]);

  const saveCurrent = useCallback((theme: ThemeName, atsScore: number) => {
    setSavedResumes(prev => {
      const now = Date.now();
      const existing = prev.find(r => r.id === activeId);
      const updated: SavedResume = existing
        ? { ...existing, data, template, theme, updatedAt: now, atsScore, name: data.personal.fullName || "Untitled" }
        : { id: activeId || makeId(), name: data.personal.fullName || "Untitled", data, template, theme, updatedAt: now, atsScore };
      const next = existing
        ? prev.map(r => r.id === activeId ? updated : r)
        : [updated, ...prev];
      if (!existing) setActiveId(updated.id);
      saveResumes(next);
      return next;
    });
  }, [data, template, activeId]);

  const createNew = useCallback(() => {
    const id = makeId();
    setActiveId(id);
    setData(emptyResume());
    setTemplate("modern");
  }, []);

  const switchResume = useCallback((id: string) => {
    const found = savedResumes.find(r => r.id === id);
    if (found) { setActiveId(id); setData(found.data); setTemplate(found.template); }
  }, [savedResumes]);

  const duplicateResume = useCallback((id: string) => {
    const found = savedResumes.find(r => r.id === id);
    if (!found) return;
    const newId = makeId();
    const dup: SavedResume = { ...found, id: newId, name: `${found.name} (Copy)`, updatedAt: Date.now() };
    setSavedResumes(prev => { const n = [dup, ...prev]; saveResumes(n); return n; });
    setActiveId(newId);
  }, [savedResumes]);

  const deleteResume = useCallback((id: string) => {
    setSavedResumes(prev => {
      const next = prev.filter(r => r.id !== id);
      saveResumes(next);
      if (id === activeId) {
        const newActive = next[0];
        if (newActive) { setActiveId(newActive.id); setData(newActive.data); setTemplate(newActive.template); }
        else { const e = emptyResume(); setActiveId(""); setData(e); setTemplate("modern"); }
      }
      return next;
    });
  }, [activeId]);

  // ── Mutators ──
  const update = useCallback((fn: (prev: ResumeData) => ResumeData) => setData(fn), []);

  const updatePersonal = useCallback((field: string, value: string) => update(prev => ({ ...prev, personal: { ...prev.personal, [field]: value } })), [update]);

  const addExperience = useCallback(() => update(prev => ({ ...prev, experiences: [...prev.experiences, { id: makeId(), company: "", role: "", location: "", startDate: "", endDate: "", current: false, bullets: [""] }] })), [update]);
  const updateExperience = useCallback((id: string, field: string, value: string | boolean) => update(prev => ({ ...prev, experiences: prev.experiences.map(e => e.id === id ? { ...e, [field]: value } : e) })), [update]);
  const updateBullet = useCallback((expId: string, idx: number, value: string) => update(prev => ({ ...prev, experiences: prev.experiences.map(e => e.id === expId ? { ...e, bullets: e.bullets.map((b, i) => i === idx ? value : b) } : e) })), [update]);
  const addBullet = useCallback((expId: string) => update(prev => ({ ...prev, experiences: prev.experiences.map(e => e.id === expId ? { ...e, bullets: [...e.bullets, ""] } : e) })), [update]);
  const removeBullet = useCallback((expId: string, idx: number) => update(prev => ({ ...prev, experiences: prev.experiences.map(e => e.id === expId ? { ...e, bullets: e.bullets.filter((_, i) => i !== idx) } : e) })), [update]);
  const removeExperience = useCallback((id: string) => update(prev => ({ ...prev, experiences: prev.experiences.filter(e => e.id !== id) })), [update]);

  const addEducation = useCallback(() => update(prev => ({ ...prev, education: [...prev.education, { id: makeId(), school: "", degree: "", field: "", gpa: "", startDate: "", endDate: "" }] })), [update]);
  const updateEducation = useCallback((id: string, field: string, value: string) => update(prev => ({ ...prev, education: prev.education.map(e => e.id === id ? { ...e, [field]: value } : e) })), [update]);
  const removeEducation = useCallback((id: string) => update(prev => ({ ...prev, education: prev.education.filter(e => e.id !== id) })), [update]);

  const addSkill = useCallback(() => update(prev => ({ ...prev, skills: [...prev.skills, { id: makeId(), name: "" }] })), [update]);
  const updateSkill = useCallback((id: string, name: string) => update(prev => ({ ...prev, skills: prev.skills.map(s => s.id === id ? { ...s, name } : s) })), [update]);
  const removeSkill = useCallback((id: string) => update(prev => ({ ...prev, skills: prev.skills.filter(s => s.id !== id) })), [update]);

  const addProject = useCallback(() => update(prev => ({ ...prev, projects: [...prev.projects, { id: makeId(), name: "", url: "", description: "", technologies: "" }] })), [update]);
  const updateProject = useCallback((id: string, field: string, value: string) => update(prev => ({ ...prev, projects: prev.projects.map(p => p.id === id ? { ...p, [field]: value } : p) })), [update]);
  const removeProject = useCallback((id: string) => update(prev => ({ ...prev, projects: prev.projects.filter(p => p.id !== id) })), [update]);

  const addCertification = useCallback(() => update(prev => ({ ...prev, certifications: [...prev.certifications, { id: makeId(), name: "", issuer: "", date: "", url: "" }] })), [update]);
  const updateCertification = useCallback((id: string, field: string, value: string) => update(prev => ({ ...prev, certifications: prev.certifications.map(c => c.id === id ? { ...c, [field]: value } : c) })), [update]);
  const removeCertification = useCallback((id: string) => update(prev => ({ ...prev, certifications: prev.certifications.filter(c => c.id !== id) })), [update]);

  const addLanguage = useCallback(() => update(prev => ({ ...prev, languages: [...prev.languages, { id: makeId(), name: "", proficiency: "Intermediate" }] })), [update]);
  const updateLanguage = useCallback((id: string, field: string, value: string) => update(prev => ({ ...prev, languages: prev.languages.map(l => l.id === id ? { ...l, [field]: value } : l) })), [update]);
  const removeLanguage = useCallback((id: string) => update(prev => ({ ...prev, languages: prev.languages.filter(l => l.id !== id) })), [update]);

  return {
    data, setData, template, setTemplate,
    savedResumes, activeId, active,
    createNew, switchResume, duplicateResume, deleteResume, saveCurrent,
    updatePersonal,
    addExperience, updateExperience, updateBullet, addBullet, removeBullet, removeExperience,
    addEducation, updateEducation, removeEducation,
    addSkill, updateSkill, removeSkill,
    addProject, updateProject, removeProject,
    addCertification, updateCertification, removeCertification,
    addLanguage, updateLanguage, removeLanguage,
  };
}
