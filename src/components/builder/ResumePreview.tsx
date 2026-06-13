import type { ResumeData, TemplateName } from "../../types";

interface Props { data: ResumeData; template: TemplateName; }

/* ─── SHARED HELPERS ─── */

function SecTitle({ children, color }: { children: React.ReactNode; color?: string }) {
  return <h3 className="mb-2 border-b pb-1 text-[10px] font-bold uppercase tracking-[0.15em]" style={{ borderColor: "var(--border)", color: color ?? "var(--accent)" }}>{children}</h3>;
}

function IC(props: { children: React.ReactNode }) {
  return <svg className="h-3 w-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>{props.children}</svg>;
}

function ContactRow({ icon, text }: { icon: React.ReactNode; text: string }) {
  return <div className="flex items-center gap-1.5 text-[10px] text-slate-600"><span className="text-slate-400 flex-shrink-0">{icon}</span><span className="truncate">{text}</span></div>;
}

function Bullet({ children }: { children: React.ReactNode }) {
  return <li className="text-[10px] leading-relaxed text-slate-700 before:mr-1.5 before:content-['•']" style={{color:"inherit"}}>{children}</li>;
}

/* ─── TEMPLATE 1: CLASSIC ─── */
function Classic({ data }: { data: ResumeData }) {
  const { personal, experiences, education, skills, projects, certifications, languages } = data;
  return (
    <div className="min-h-full bg-white px-10 py-8 text-slate-900">
      <div className="border-b-2 pb-4" style={{borderColor:"var(--accent)"}}>
        <h1 className="text-2xl font-bold">{personal.fullName||"Your Name"}</h1>
        <p className="mt-0.5 text-sm text-slate-500">{personal.title||"Title"}</p>
        <div className="mt-2 flex flex-wrap gap-x-5 gap-y-0.5 text-[10px] text-slate-500">
          {personal.email&&<span>{personal.email}</span>}
          {personal.phone&&<span>{personal.phone}</span>}
          {personal.location&&<span>{personal.location}</span>}
          {personal.website&&<span>{personal.website}</span>}
          {personal.linkedin&&<span>{personal.linkedin}</span>}
          {personal.github&&<span>{personal.github}</span>}
        </div>
      </div>
      {personal.summary&&<div className="mt-4"><SecTitle>Summary</SecTitle><p className="text-[11px] leading-relaxed text-slate-600">{personal.summary}</p></div>}
      {experiences.some(e=>e.company||e.role)&&<div className="mt-4"><SecTitle>Experience</SecTitle><div className="space-y-3">{experiences.map(exp=><div key={exp.id}><div className="flex items-baseline justify-between"><span className="text-xs font-bold">{exp.role||"Role"}</span><span className="text-[10px] text-slate-400">{exp.startDate}—{exp.current?"Present":exp.endDate}</span></div><p className="text-[11px] font-medium text-slate-500">{exp.company||"Company"}{exp.location?` · ${exp.location}`:""}</p>{exp.bullets.filter(Boolean).length>0&&<ul className="mt-1 space-y-0.5">{exp.bullets.filter(Boolean).map((b,i)=><Bullet key={i}>{b}</Bullet>)}</ul>}</div>)}</div></div>}
      {education.some(e=>e.school)&&<div className="mt-4"><SecTitle>Education</SecTitle><div className="space-y-2">{education.map(edu=><div key={edu.id}><div className="flex items-baseline justify-between"><span className="text-xs font-bold">{edu.school}</span><span className="text-[10px] text-slate-400">{edu.startDate}—{edu.endDate}</span></div><p className="text-[10px] text-slate-500">{[edu.degree,edu.field,edu.gpa?`GPA:${edu.gpa}`:""].filter(Boolean).join(" · ")}</p></div>)}</div></div>}
      {skills.length>0&&<div className="mt-4"><SecTitle>Skills</SecTitle><div className="flex flex-wrap gap-1.5">{skills.map(s=><span key={s.id} className="rounded-md px-2.5 py-1 text-[10px] font-medium" style={{background:"var(--accent-50)",color:"var(--accent)"}}>{s.name}</span>)}</div></div>}
      {projects.length>0&&<div className="mt-4"><SecTitle>Projects</SecTitle><div className="space-y-2">{projects.map(p=><div key={p.id}><div className="flex items-baseline justify-between"><span className="text-xs font-bold">{p.name}</span>{p.url&&<a href={p.url.startsWith("http")?p.url:`https://${p.url}`} className="text-[10px] underline" style={{color:"var(--accent)"}}>Link</a>}</div><p className="text-[10px] text-slate-600">{p.description}</p>{p.technologies&&<p className="mt-0.5 text-[9px] text-slate-400">{p.technologies}</p>}</div>)}</div></div>}
      {certifications.length>0&&<div className="mt-4"><SecTitle>Certifications</SecTitle><div className="space-y-1">{certifications.map(c=><p key={c.id} className="text-[10px] text-slate-600"><span className="font-semibold">{c.name}</span> — {c.issuer}{c.date?` (${c.date})`:""}</p>)}</div></div>}
      {languages.length>0&&<div className="mt-4"><SecTitle>Languages</SecTitle><div className="flex flex-wrap gap-2">{languages.map(l=><span key={l.id} className="text-[10px] text-slate-600"><span className="font-medium">{l.name}</span> <span className="text-slate-400">— {l.proficiency}</span></span>)}</div></div>}
    </div>
  );
}

/* ─── TEMPLATE 2: MODERN ─── */
function Modern({ data }: { data: ResumeData }) {
  const { personal, experiences, education, skills, projects, certifications, languages } = data;
  return (
    <div className="flex min-h-full">
      <div className="w-[165px] flex-shrink-0 px-5 py-8 text-white" style={{background:"var(--text)"}}>
        {personal.photo?<img src={personal.photo} alt="" className="mx-auto mb-4 h-20 w-20 rounded-full object-cover border-2 border-white/20"/>:<div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full text-xl font-bold text-white" style={{background:"var(--accent)"}}>{(personal.fullName||"YN").split(" ").map(n=>n[0]).join("").slice(0,2).toUpperCase()}</div>}
        <div className="space-y-2"><h3 className="border-b border-white/20 pb-1 text-[9px] font-bold uppercase tracking-[0.15em] text-white/60">Contact</h3>
          {personal.email&&<ContactRow icon={<IC><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></IC>} text={personal.email}/>}
          {personal.phone&&<ContactRow icon={<IC><path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></IC>} text={personal.phone}/>}
          {personal.location&&<ContactRow icon={<IC><><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><circle cx="12" cy="10" r="3"/></></IC>} text={personal.location}/>}
          {personal.linkedin&&<ContactRow icon={<IC><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 6a2 2 0 100-4 2 2 0 000 4z"/></IC>} text={personal.linkedin.replace(/^https?:\/\//,"").replace(/^linkedin\.com\/in\//,"")}/>}
          {personal.github&&<ContactRow icon={<IC><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></IC>} text={personal.github.replace(/^https?:\/\//,"").replace(/^github\.com\//,"")}/>}
        </div>
        {skills.length>0&&<div className="mt-4"><h3 className="border-b border-white/20 pb-1 text-[9px] font-bold uppercase tracking-[0.15em] text-white/60">Skills</h3><div className="mt-1.5 flex flex-wrap gap-1">{skills.map(s=><span key={s.id} className="rounded px-1.5 py-0.5 text-[9px]" style={{background:"var(--accent)",color:"white"}}>{s.name}</span>)}</div></div>}
        {languages.length>0&&<div className="mt-4"><h3 className="border-b border-white/20 pb-1 text-[9px] font-bold uppercase tracking-[0.15em] text-white/60">Languages</h3><div className="mt-1.5 space-y-0.5">{languages.map(l=><p key={l.id} className="text-[9px] text-white/70"><span className="font-medium">{l.name}</span> — {l.proficiency}</p>)}</div></div>}
      </div>
      <div className="flex-1 bg-white px-7 py-7">
        <div className="border-b-2 pb-3" style={{borderColor:"var(--accent)"}}><h1 className="text-xl font-bold">{personal.fullName||"Your Name"}</h1><p className="mt-0.5 text-sm font-medium" style={{color:"var(--accent)"}}>{personal.title||"Title"}</p></div>
        {personal.summary&&<div className="mt-4"><SecTitle>Profile</SecTitle><p className="text-[11px] leading-relaxed text-slate-600">{personal.summary}</p></div>}
        {experiences.some(e=>e.company||e.role)&&<div className="mt-4"><SecTitle>Experience</SecTitle><div className="space-y-3">{experiences.map(exp=><div key={exp.id}><div className="flex items-baseline justify-between"><span className="text-xs font-bold">{exp.role||"Role"}</span><span className="text-[10px] text-slate-400">{exp.startDate}—{exp.current?"Present":exp.endDate}</span></div><p className="text-[11px] font-medium" style={{color:"var(--accent)"}}>{exp.company||"Company"}{exp.location?` · ${exp.location}`:""}</p>{exp.bullets.filter(Boolean).length>0&&<ul className="mt-1 space-y-0.5">{exp.bullets.filter(Boolean).map((b,i)=><Bullet key={i}>{b}</Bullet>)}</ul>}</div>)}</div></div>}
        {education.some(e=>e.school)&&<div className="mt-4"><SecTitle>Education</SecTitle><div className="space-y-2">{education.map(edu=><div key={edu.id}><div className="flex items-baseline justify-between"><span className="text-xs font-bold">{edu.school}</span><span className="text-[10px] text-slate-400">{edu.startDate}—{edu.endDate}</span></div><p className="text-[10px] text-slate-500">{[edu.degree,edu.field,edu.gpa?`GPA:${edu.gpa}`:""].filter(Boolean).join(" · ")}</p></div>)}</div></div>}
        {projects.length>0&&<div className="mt-4"><SecTitle>Projects</SecTitle><div className="space-y-2">{projects.map(p=><div key={p.id}><span className="text-xs font-bold">{p.name}</span><p className="text-[10px] text-slate-500">{p.description}</p>{p.technologies&&<p className="mt-0.5 text-[9px]" style={{color:"var(--accent)"}}>{p.technologies}</p>}</div>)}</div></div>}
        {certifications.length>0&&<div className="mt-4"><SecTitle>Certifications</SecTitle><div className="space-y-1">{certifications.map(c=><p key={c.id} className="text-[10px] text-slate-600"><span className="font-semibold">{c.name}</span> — {c.issuer}{c.date?` (${c.date})`:""}</p>)}</div></div>}
      </div>
    </div>
  );
}

/* ─── TEMPLATE 3: MINIMAL ─── */
function Minimal({ data }: { data: ResumeData }) {
  const { personal, experiences, education, skills, projects, certifications, languages } = data;
  return (
    <div className="mx-auto min-h-full max-w-[520px] bg-white px-8 py-10 text-slate-800">
      <h1 className="text-center text-2xl font-light tracking-[0.2em] uppercase">{personal.fullName||"Your Name"}</h1>
      <p className="mt-1 text-center text-xs font-light tracking-widest text-slate-400 uppercase">{personal.title||"Title"}</p>
      <div className="mt-3 flex justify-center gap-3 text-[9px] text-slate-400">{personal.email&&<span>{personal.email}</span>}{personal.phone&&<span>{personal.phone}</span>}{personal.location&&<span>{personal.location}</span>}{personal.linkedin&&<span>LinkedIn</span>}{personal.github&&<span>GitHub</span>}</div>
      <hr className="my-5" style={{borderColor:"var(--border)"}}/>
      {personal.summary&&<p className="text-center text-[11px] leading-relaxed text-slate-500">{personal.summary}</p>}
      {experiences.some(e=>e.company||e.role)&&<div className="mt-6"><h3 className="text-center text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">Experience</h3><div className="mt-4 space-y-4">{experiences.map(exp=><div key={exp.id} className="text-center"><p className="text-sm font-semibold">{exp.role||"Role"}</p><p className="text-[10px] text-slate-400">{exp.company||"Company"} · {exp.startDate}—{exp.current?"Present":exp.endDate}</p>{exp.bullets.filter(Boolean).length>0&&exp.bullets.filter(Boolean).map((b,i)=><p key={i} className="mt-0.5 text-[10px] text-slate-500">{b}</p>)}</div>)}</div></div>}
      {education.some(e=>e.school)&&<div className="mt-6"><h3 className="text-center text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">Education</h3><div className="mt-4 space-y-3">{education.map(edu=><div key={edu.id} className="text-center"><p className="text-sm font-semibold">{edu.school}</p><p className="text-[10px] text-slate-400">{[edu.degree,edu.field,edu.gpa?`GPA:${edu.gpa}`:""].filter(Boolean).join(" · ")} · {edu.startDate}—{edu.endDate}</p></div>)}</div></div>}
      {skills.length>0&&<div className="mt-6"><h3 className="text-center text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">Skills</h3><div className="mt-3 flex flex-wrap justify-center gap-2">{skills.map(s=><span key={s.id} className="text-[10px] text-slate-500">{s.name}</span>)}</div></div>}
      {projects.length>0&&<div className="mt-6"><h3 className="text-center text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">Projects</h3><div className="mt-4 space-y-3">{projects.map(p=><div key={p.id} className="text-center"><p className="text-sm font-semibold">{p.name}</p><p className="text-[10px] text-slate-400">{p.description}</p>{p.technologies&&<p className="mt-0.5 text-[9px] text-slate-400">{p.technologies}</p>}</div>)}</div></div>}
      {certifications.length>0&&<div className="mt-6"><h3 className="text-center text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">Certifications</h3><div className="mt-4 space-y-2">{certifications.map(c=><p key={c.id} className="text-center text-[10px] text-slate-500"><span className="font-semibold">{c.name}</span> — {c.issuer}{c.date?` (${c.date})`:""}</p>)}</div></div>}
      {languages.length>0&&<div className="mt-6"><h3 className="text-center text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">Languages</h3><div className="mt-4 flex justify-center gap-3 text-[10px] text-slate-500">{languages.map(l=><span key={l.id}><span className="font-medium">{l.name}</span> — {l.proficiency}</span>)}</div></div>}
    </div>
  );
}

/* ─── TEMPLATE 4: EXECUTIVE ─── */
function Executive({ data }: { data: ResumeData }) {
  const { personal, experiences, education, skills, projects, certifications, languages } = data;
  return (
    <div className="min-h-full bg-white text-slate-900">
      <div className="px-10 py-6 text-white" style={{background:"var(--text)"}}>
        <h1 className="text-2xl font-bold">{personal.fullName||"Your Name"}</h1>
        <p className="mt-0.5 text-sm text-white/70">{personal.title||"Title"}</p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-0.5 text-[10px] text-white/60">{personal.email&&<span>{personal.email}</span>}{personal.phone&&<span>{personal.phone}</span>}{personal.location&&<span>{personal.location}</span>}{personal.linkedin&&<span>linkedin.com/in/{personal.linkedin.replace(/^https?:\/\//,"").replace(/^linkedin\.com\/in\//,"")}</span>}{personal.github&&<span>github.com/{personal.github.replace(/^https?:\/\//,"").replace(/^github\.com\//,"")}</span>}</div>
      </div>
      <div className="px-10 py-6">
        {personal.summary&&<div className="mb-5"><SecTitle color="var(--text-secondary)">Summary</SecTitle><p className="text-[11px] leading-relaxed text-slate-600">{personal.summary}</p></div>}
        {experiences.some(e=>e.company||e.role)&&<div className="mb-5"><SecTitle color="var(--text-secondary)">Experience</SecTitle><div className="space-y-3">{experiences.map(exp=><div key={exp.id}><div className="flex items-baseline justify-between"><span className="text-xs font-bold">{exp.role||"Role"}</span><span className="text-[10px] text-slate-400">{exp.startDate}—{exp.current?"Present":exp.endDate}</span></div><p className="text-[11px] font-medium italic text-slate-500">{exp.company}{exp.location?`, ${exp.location}`:""}</p>{exp.bullets.filter(Boolean).length>0&&<ul className="mt-1 space-y-0.5">{exp.bullets.filter(Boolean).map((b,i)=><Bullet key={i}>{b}</Bullet>)}</ul>}</div>)}</div></div>}
        {education.some(e=>e.school)&&<div className="mb-5"><SecTitle color="var(--text-secondary)">Education</SecTitle><div className="space-y-2">{education.map(edu=><div key={edu.id}><div className="flex items-baseline justify-between"><span className="text-xs font-bold">{edu.school}</span><span className="text-[10px] text-slate-400">{edu.startDate}—{edu.endDate}</span></div><p className="text-[10px] text-slate-500">{[edu.degree,edu.field,edu.gpa?`GPA:${edu.gpa}`:""].filter(Boolean).join(" · ")}</p></div>)}</div></div>}
        {skills.length>0&&<div className="mb-5"><SecTitle color="var(--text-secondary)">Skills</SecTitle><div className="flex flex-wrap gap-1.5">{skills.map(s=><span key={s.id} className="rounded-md px-2.5 py-1 text-[10px] font-medium" style={{background:"var(--accent-50)",color:"var(--accent)"}}>{s.name}</span>)}</div></div>}
        {projects.length>0&&<div className="mb-5"><SecTitle color="var(--text-secondary)">Projects</SecTitle><div className="space-y-2">{projects.map(p=><div key={p.id}><span className="text-xs font-bold">{p.name}</span><p className="text-[10px] text-slate-500">{p.description}</p>{p.technologies&&<p className="mt-0.5 text-[9px] text-slate-500">{p.technologies}</p>}</div>)}</div></div>}
        {certifications.length>0&&<div className="mb-5"><SecTitle color="var(--text-secondary)">Certifications</SecTitle><div className="space-y-1">{certifications.map(c=><p key={c.id} className="text-[10px] text-slate-600"><span className="font-semibold">{c.name}</span> — {c.issuer}{c.date?` (${c.date})`:""}</p>)}</div></div>}
        {languages.length>0&&<div><SecTitle color="var(--text-secondary)">Languages</SecTitle><div className="flex flex-wrap gap-2">{languages.map(l=><span key={l.id} className="text-[10px] text-slate-600"><span className="font-medium">{l.name}</span> — {l.proficiency}</span>)}</div></div>}
      </div>
    </div>
  );
}

/* ─── TEMPLATE 5: CREATIVE ─── */
function Creative({ data }: { data: ResumeData }) {
  const { personal, experiences, education, skills, projects, certifications, languages } = data;
  return (
    <div className="min-h-full bg-white text-slate-800">
      <div className="px-10 py-7 text-white" style={{background:"var(--accent)"}}>
        <div className="flex items-start gap-5">
          {personal.photo?<img src={personal.photo} alt="" className="h-16 w-16 flex-shrink-0 rounded-full border-2 border-white/40 object-cover"/>:<div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-white/20 text-xl font-bold">{(personal.fullName||"YN").split(" ").map(n=>n[0]).join("").slice(0,2).toUpperCase()}</div>}
          <div><h1 className="text-2xl font-bold">{personal.fullName||"Your Name"}</h1><p className="text-sm text-white/80">{personal.title||"Title"}</p></div>
        </div>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-0.5 text-[10px] text-white/70">{personal.email&&<span>{personal.email}</span>}{personal.phone&&<span>{personal.phone}</span>}{personal.location&&<span>{personal.location}</span>}{personal.linkedin&&<span>LinkedIn</span>}{personal.github&&<span>GitHub</span>}</div>
      </div>
      <div className="px-10 py-6">
        {personal.summary&&<div className="mb-5"><SecTitle>About</SecTitle><p className="text-[11px] leading-relaxed text-slate-600">{personal.summary}</p></div>}
        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2">
            {experiences.some(e=>e.company||e.role)&&<div className="mb-5"><SecTitle>Experience</SecTitle><div className="space-y-3">{experiences.map(exp=><div key={exp.id}><div className="flex items-baseline justify-between"><span className="text-xs font-bold">{exp.role||"Role"}</span><span className="text-[10px] text-slate-400">{exp.startDate}—{exp.current?"Present":exp.endDate}</span></div><p className="text-[11px] font-medium" style={{color:"var(--accent)"}}>{exp.company}</p>{exp.bullets.filter(Boolean).length>0&&<ul className="mt-1 space-y-0.5">{exp.bullets.filter(Boolean).map((b,i)=><Bullet key={i}>{b}</Bullet>)}</ul>}</div>)}</div></div>}
            {education.some(e=>e.school)&&<div className="mb-5"><SecTitle>Education</SecTitle><div className="space-y-2">{education.map(edu=><div key={edu.id}><span className="text-xs font-bold">{edu.school}</span><p className="text-[10px] text-slate-500">{[edu.degree,edu.field,edu.gpa?`GPA:${edu.gpa}`:""].filter(Boolean).join(" · ")} · {edu.startDate}—{edu.endDate}</p></div>)}</div></div>}
          </div>
          <div>
            {skills.length>0&&<div className="mb-5"><SecTitle>Skills</SecTitle><div className="flex flex-wrap gap-1.5">{skills.map(s=><span key={s.id} className="rounded-full px-2.5 py-0.5 text-[10px] font-medium" style={{background:"var(--accent-50)",color:"var(--accent)"}}>{s.name}</span>)}</div></div>}
            {projects.length>0&&<div className="mb-5"><SecTitle>Projects</SecTitle><div className="space-y-2">{projects.map(p=><div key={p.id}><p className="text-xs font-bold">{p.name}</p><p className="text-[10px] text-slate-500">{p.description}</p>{p.technologies&&<p className="mt-0.5 text-[9px]" style={{color:"var(--accent)"}}>{p.technologies}</p>}</div>)}</div></div>}
            {certifications.length>0&&<div className="mb-5"><SecTitle>Certifications</SecTitle><div className="space-y-1">{certifications.map(c=><p key={c.id} className="text-[10px] text-slate-500"><span className="font-semibold">{c.name}</span> — {c.issuer}</p>)}</div></div>}
            {languages.length>0&&<div><SecTitle>Languages</SecTitle><div className="space-y-0.5">{languages.map(l=><p key={l.id} className="text-[10px] text-slate-500"><span className="font-medium">{l.name}</span> — {l.proficiency}</p>)}</div></div>}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── TEMPLATE 6: COMPACT ─── */
function Compact({ data }: { data: ResumeData }) {
  const { personal, experiences, education, skills, projects, certifications, languages } = data;
  const cl = [personal.email,personal.phone,personal.location,personal.linkedin?`linkedin.com/in/${personal.linkedin.replace(/^https?:\/\//,"").replace(/^linkedin\.com\/in\//,"")}`:"",personal.github?`github.com/${personal.github.replace(/^https?:\/\//,"").replace(/^github\.com\//,"")}`:""].filter(Boolean).join("  |  ");
  return (
    <div className="min-h-full bg-white px-8 py-6 text-slate-900">
      <div className="text-center"><h1 className="text-lg font-extrabold">{personal.fullName||"Your Name"}</h1><p className="text-[10px] text-slate-500">{personal.title||"Title"}</p><p className="mt-1 text-[9px] text-slate-400">{cl}</p></div>
      {personal.summary&&<p className="mt-3 border-t pt-3 text-[10px] leading-relaxed text-slate-600" style={{borderColor:"var(--border)"}}>{personal.summary}</p>}
      {experiences.some(e=>e.company||e.role)&&<div className="mt-3"><SecTitle color="var(--text-secondary)">Experience</SecTitle><div className="space-y-2">{experiences.map(exp=><div key={exp.id}><div className="flex items-baseline justify-between"><span className="text-[11px] font-bold">{exp.role||"Role"}</span><span className="text-[9px] text-slate-400">{exp.startDate}–{exp.current?"Present":exp.endDate}</span></div><p className="text-[10px] font-medium text-slate-500">{exp.company}</p>{exp.bullets.filter(Boolean).length>0&&<ul className="mt-0.5 space-y-0">{exp.bullets.filter(Boolean).map((b,i)=><Bullet key={i}>{b}</Bullet>)}</ul>}</div>)}</div></div>}
      <div className="mt-3 grid grid-cols-2 gap-4">
        {education.some(e=>e.school)&&<div><SecTitle color="var(--text-secondary)">Education</SecTitle><div className="space-y-1.5">{education.map(edu=><div key={edu.id}><span className="text-[11px] font-bold">{edu.school}</span><p className="text-[9px] text-slate-500">{[edu.degree,edu.field].filter(Boolean).join(" · ")} · {edu.startDate}–{edu.endDate}</p></div>)}</div></div>}
        <div>{skills.length>0&&<div className="mb-3"><SecTitle color="var(--text-secondary)">Skills</SecTitle><div className="flex flex-wrap gap-1">{skills.map(s=><span key={s.id} className="rounded px-1.5 py-0.5 text-[9px]" style={{background:"var(--accent-50)",color:"var(--accent)"}}>{s.name}</span>)}</div></div>}{projects.length>0&&<div className="mb-3"><SecTitle color="var(--text-secondary)">Projects</SecTitle><div className="space-y-0.5">{projects.map(p=><p key={p.id} className="text-[9px] text-slate-500"><span className="font-semibold">{p.name}</span>{p.description?` — ${p.description}`:""}</p>)}</div></div>}{certifications.length>0&&<div className="mb-3"><SecTitle color="var(--text-secondary)">Certs</SecTitle><div className="space-y-0.5">{certifications.map(c=><p key={c.id} className="text-[9px] text-slate-500"><span className="font-semibold">{c.name}</span></p>)}</div></div>}{languages.length>0&&<div><SecTitle color="var(--text-secondary)">Languages</SecTitle><div className="flex flex-wrap gap-2 text-[9px] text-slate-500">{languages.map(l=><span key={l.id}><span className="font-medium">{l.name}</span> {l.proficiency}</span>)}</div></div>}</div>
      </div>
    </div>
  );
}

/* ─── TEMPLATE 7: PROFESSIONAL ─── */
function Professional({ data }: { data: ResumeData }) {
  const { personal, experiences, education, skills, projects, certifications, languages } = data;
  return (
    <div className="min-h-full bg-white text-slate-800">
      <div className="px-8 py-6">
        <div className="border-b pb-4" style={{borderColor:"var(--border)"}}>
          <h1 className="text-2xl font-bold" style={{color:"var(--text)"}}>{personal.fullName||"Your Name"}</h1>
          <p className="mt-0.5 text-sm font-medium" style={{color:"var(--accent)"}}>{personal.title||"Title"}</p>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-0.5 text-[10px] text-slate-500">
            {personal.email&&<span>{personal.email}</span>}{personal.phone&&<span>{personal.phone}</span>}{personal.location&&<span>{personal.location}</span>}{personal.website&&<span>{personal.website}</span>}{personal.linkedin&&<span>LinkedIn</span>}{personal.github&&<span>GitHub</span>}
          </div>
        </div>
        {personal.summary&&<div className="mt-4"><SecTitle color="var(--text-secondary)">Professional Summary</SecTitle><p className="text-[11px] leading-relaxed text-slate-600">{personal.summary}</p></div>}
        <div className="mt-4 grid grid-cols-12 gap-5">
          <div className="col-span-8">
            {experiences.some(e=>e.company||e.role)&&<div className="mb-4"><SecTitle color="var(--text-secondary)">Experience</SecTitle><div className="space-y-3">{experiences.map(exp=><div key={exp.id} className="border-l-2 pl-3" style={{borderColor:"var(--accent-200)"}}><div className="flex items-baseline justify-between"><span className="text-xs font-bold">{exp.role||"Role"}</span><span className="text-[10px] text-slate-400">{exp.startDate}—{exp.current?"Present":exp.endDate}</span></div><p className="text-[11px] font-medium" style={{color:"var(--accent)"}}>{exp.company||"Company"}{exp.location?` · ${exp.location}`:""}</p>{exp.bullets.filter(Boolean).length>0&&<ul className="mt-1 space-y-0.5">{exp.bullets.filter(Boolean).map((b,i)=><Bullet key={i}>{b}</Bullet>)}</ul>}</div>)}</div></div>}
            {education.some(e=>e.school)&&<div className="mb-4"><SecTitle color="var(--text-secondary)">Education</SecTitle><div className="space-y-2">{education.map(edu=><div key={edu.id}><div className="flex items-baseline justify-between"><span className="text-xs font-bold">{edu.school}</span><span className="text-[10px] text-slate-400">{edu.startDate}—{edu.endDate}</span></div><p className="text-[10px] text-slate-500">{[edu.degree,edu.field,edu.gpa?`GPA:${edu.gpa}`:""].filter(Boolean).join(" · ")}</p></div>)}</div></div>}
            {projects.length>0&&<div className="mb-4"><SecTitle color="var(--text-secondary)">Projects</SecTitle><div className="space-y-2">{projects.map(p=><div key={p.id}><span className="text-xs font-bold">{p.name}</span><p className="text-[10px] text-slate-500">{p.description}</p>{p.technologies&&<p className="text-[9px]" style={{color:"var(--accent)"}}>{p.technologies}</p>}</div>)}</div></div>}
          </div>
          <div className="col-span-4">
            {skills.length>0&&<div className="mb-4"><SecTitle color="var(--text-secondary)">Skills</SecTitle><div className="flex flex-wrap gap-1.5">{skills.map(s=><span key={s.id} className="rounded-md px-2 py-0.5 text-[10px] font-medium" style={{background:"var(--accent-50)",color:"var(--accent)"}}>{s.name}</span>)}</div></div>}
            {certifications.length>0&&<div className="mb-4"><SecTitle color="var(--text-secondary)">Certifications</SecTitle><div className="space-y-1">{certifications.map(c=><p key={c.id} className="text-[10px] text-slate-600"><span className="font-semibold">{c.name}</span><br/><span className="text-slate-400">{c.issuer}{c.date?` (${c.date})`:""}</span></p>)}</div></div>}
            {languages.length>0&&<div><SecTitle color="var(--text-secondary)">Languages</SecTitle><div className="space-y-0.5">{languages.map(l=><p key={l.id} className="text-[10px] text-slate-600"><span className="font-medium">{l.name}</span> <span className="text-slate-400">— {l.proficiency}</span></p>)}</div></div>}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── TEMPLATE 8: BOLD ─── */
function Bold({ data }: { data: ResumeData }) {
  const { personal, experiences, education, skills, projects, certifications, languages } = data;
  return (
    <div className="min-h-full bg-white">
      <div className="px-0 py-0">
        <div className="px-8 py-6 text-white" style={{background:"var(--text)"}}>
          <h1 className="text-3xl font-black tracking-tight uppercase">{personal.fullName||"Your Name"}</h1>
          <p className="mt-1 text-sm font-bold tracking-wide opacity-80" style={{color:"var(--accent-200)"}}>{personal.title||"Title"}</p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-0.5 text-[10px] text-white/70">
            {personal.email&&<span>{personal.email}</span>}{personal.phone&&<span>{personal.phone}</span>}{personal.location&&<span>{personal.location}</span>}{personal.linkedin&&<span>LinkedIn</span>}{personal.github&&<span>GitHub</span>}
          </div>
        </div>
        <div className="px-8 py-5">
          {personal.summary&&<div className="mb-5"><SecTitle>Professional Summary</SecTitle><p className="text-[11px] leading-relaxed text-slate-600">{personal.summary}</p></div>}
          {experiences.some(e=>e.company||e.role)&&<div className="mb-5"><SecTitle>Experience</SecTitle><div className="space-y-4">{experiences.map(exp=><div key={exp.id}><div className="flex items-baseline justify-between"><span className="text-sm font-black uppercase tracking-wide text-slate-800">{exp.role||"Role"}</span><span className="text-[10px] font-bold px-2 py-0.5 rounded" style={{background:"var(--accent-50)",color:"var(--accent)"}}>{exp.startDate}–{exp.current?"Present":exp.endDate}</span></div><p className="text-[11px] font-bold text-slate-500">{exp.company||"Company"}{exp.location?` — ${exp.location}`:""}</p>{exp.bullets.filter(Boolean).length>0&&<ul className="mt-1.5 space-y-1">{exp.bullets.filter(Boolean).map((b,i)=><Bullet key={i}>{b}</Bullet>)}</ul>}</div>)}</div></div>}
          {education.some(e=>e.school)&&<div className="mb-5"><SecTitle>Education</SecTitle><div className="space-y-2">{education.map(edu=><div key={edu.id}><div className="flex items-baseline justify-between"><span className="text-xs font-black">{edu.school}</span><span className="text-[10px] font-bold text-slate-400">{edu.startDate}–{edu.endDate}</span></div><p className="text-[10px] text-slate-500">{[edu.degree,edu.field,edu.gpa?`GPA: ${edu.gpa}`:""].filter(Boolean).join(" · ")}</p></div>)}</div></div>}
          <div className="grid grid-cols-2 gap-5">
            <div>{skills.length>0&&<div className="mb-4"><SecTitle>Skills</SecTitle><div className="flex flex-wrap gap-1.5">{skills.map(s=><span key={s.id} className="rounded px-2.5 py-0.5 text-[10px] font-bold" style={{background:"var(--accent-50)",color:"var(--accent)"}}>{s.name}</span>)}</div></div>}{languages.length>0&&<div><SecTitle>Languages</SecTitle><div className="space-y-0.5">{languages.map(l=><p key={l.id} className="text-[10px] text-slate-600"><span className="font-bold">{l.name}</span> — {l.proficiency}</p>)}</div></div>}</div>
            <div>{projects.length>0&&<div className="mb-4"><SecTitle>Projects</SecTitle><div className="space-y-2">{projects.map(p=><div key={p.id}><span className="text-xs font-black">{p.name}</span><p className="text-[10px] text-slate-500">{p.description}</p></div>)}</div></div>}{certifications.length>0&&<div><SecTitle>Certifications</SecTitle><div className="space-y-1">{certifications.map(c=><p key={c.id} className="text-[10px] text-slate-600"><span className="font-bold">{c.name}</span> — {c.issuer}</p>)}</div></div>}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── TEMPLATE 9: ELEGANT ─── */
function Elegant({ data }: { data: ResumeData }) {
  const { personal, experiences, education, skills, projects, certifications, languages } = data;
  return (
    <div className="min-h-full bg-white px-10 py-8 text-slate-700">
      <div className="mb-6 border-b pb-5 text-center" style={{borderColor:"var(--border)"}}>
        <h1 className="text-3xl font-light tracking-[0.15em] uppercase" style={{color:"var(--text)"}}>{personal.fullName||"Your Name"}</h1>
        <p className="mt-1 text-sm font-light tracking-[0.1em] uppercase" style={{color:"var(--accent)"}}>{personal.title||"Title"}</p>
        <div className="mt-3 flex justify-center gap-x-5 gap-y-0.5 text-[10px] text-slate-400 font-light tracking-wide">
          {personal.email&&<span>{personal.email}</span>}{personal.phone&&<span>{personal.phone}</span>}{personal.location&&<span>{personal.location}</span>}{personal.website&&<span>{personal.website}</span>}{personal.linkedin&&<span>LinkedIn</span>}{personal.github&&<span>GitHub</span>}
        </div>
      </div>
      {personal.summary&&<p className="mb-6 text-center text-[11px] leading-relaxed italic text-slate-500">{personal.summary}</p>}
      <div className="max-w-[460px] mx-auto">
        {experiences.some(e=>e.company||e.role)&&<div className="mb-6"><h3 className="mb-3 text-center text-[11px] font-light uppercase tracking-[0.25em] text-slate-400">Experience</h3><div className="space-y-4">{experiences.map(exp=><div key={exp.id}><p className="text-center text-sm font-medium">{exp.role||"Role"}</p><p className="text-center text-[10px] text-slate-400">{exp.company||"Company"} · {exp.startDate}—{exp.current?"Present":exp.endDate}</p>{exp.bullets.filter(Boolean).length>0&&<div className="mt-1.5 space-y-0.5">{exp.bullets.filter(Boolean).map((b,i)=><p key={i} className="text-center text-[10px] text-slate-500">{b}</p>)}</div>}</div>)}</div></div>}
        {education.some(e=>e.school)&&<div className="mb-6"><h3 className="mb-3 text-center text-[11px] font-light uppercase tracking-[0.25em] text-slate-400">Education</h3><div className="space-y-2">{education.map(edu=><div key={edu.id}><p className="text-center text-xs font-medium">{edu.school}</p><p className="text-center text-[10px] text-slate-400">{[edu.degree,edu.field,edu.gpa?`GPA: ${edu.gpa}`:""].filter(Boolean).join(" · ")} · {edu.startDate}—{edu.endDate}</p></div>)}</div></div>}
        {skills.length>0&&<div className="mb-6"><h3 className="mb-3 text-center text-[11px] font-light uppercase tracking-[0.25em] text-slate-400">Skills</h3><div className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-[10px] text-slate-500">{skills.map((s,i)=><span key={s.id}>{s.name}{i<skills.length-1?<span className="mx-2 text-slate-300">·</span>:null}</span>)}</div></div>}
        {projects.length>0&&<div className="mb-6"><h3 className="mb-3 text-center text-[11px] font-light uppercase tracking-[0.25em] text-slate-400">Projects</h3><div className="space-y-2">{projects.map(p=><div key={p.id} className="text-center"><p className="text-xs font-medium">{p.name}</p><p className="text-[10px] text-slate-400">{p.description}</p></div>)}</div></div>}
        {certifications.length>0&&<div className="mb-6"><h3 className="mb-3 text-center text-[11px] font-light uppercase tracking-[0.25em] text-slate-400">Certifications</h3><div className="space-y-1">{certifications.map(c=><p key={c.id} className="text-center text-[10px] text-slate-500"><span className="font-medium">{c.name}</span> — {c.issuer}</p>)}</div></div>}
        {languages.length>0&&<div><h3 className="mb-3 text-center text-[11px] font-light uppercase tracking-[0.25em] text-slate-400">Languages</h3><div className="flex justify-center gap-x-4 text-[10px] text-slate-500">{languages.map(l=><span key={l.id}><span className="font-medium">{l.name}</span> — {l.proficiency}</span>)}</div></div>}
      </div>
    </div>
  );
}

/* ─── TEMPLATE 10: TECH ─── */
function Tech({ data }: { data: ResumeData }) {
  const { personal, experiences, education, skills, projects, certifications, languages } = data;
  return (
    <div className="min-h-full bg-white font-mono">
      <div className="px-8 py-6 border-b-2" style={{borderColor:"var(--accent)"}}>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-900">{personal.fullName||"Your Name"}</h1>
            <p className="text-sm font-medium" style={{color:"var(--accent)"}}>{personal.title||"Title"}</p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-0.5 text-[10px] text-slate-500">
              {personal.email&&<span className="flex items-center gap-1"><span className="text-[11px]">✉</span>{personal.email}</span>}
              {personal.location&&<span className="flex items-center gap-1"><span className="text-[11px]">📍</span>{personal.location}</span>}
              {personal.website&&<span className="flex items-center gap-1"><span className="text-[11px]">🔗</span>{personal.website}</span>}
              {personal.linkedin&&<span className="flex items-center gap-1"><span className="text-[11px]">💼</span>LinkedIn</span>}
              {personal.github&&<span className="flex items-center gap-1"><span className="text-[11px]">⌨</span>GitHub</span>}
            </div>
          </div>
          <div className="text-right text-[10px] text-slate-400 space-y-0.5">
            {personal.phone&&<p>{personal.phone}</p>}
            <p>Updated {new Date().toISOString().slice(0,10)}</p>
          </div>
        </div>
      </div>
      <div className="px-8 py-5">
        {personal.summary&&<p className="mb-5 text-[11px] leading-relaxed text-slate-600 border-l-2 pl-3 py-1" style={{borderColor:"var(--accent-200)"}}>{personal.summary}</p>}
        {skills.length>0&&<div className="mb-5"><SecTitle color="var(--text-secondary)">Technical Skills</SecTitle><div className="space-y-1.5">{skills.map(s=><div key={s.id} className="flex items-center gap-2"><span className="w-20 text-[10px] font-medium text-slate-600">{s.name}</span><div className="flex-1 h-2 rounded-full overflow-hidden" style={{background:"var(--bg-tertiary)"}}><div className="h-full rounded-full" style={{width:`${Math.max(40,Math.min(100,s.name.length*12))}%`,background:"var(--accent)"}}/></div></div>)}</div></div>}
        {experiences.some(e=>e.company||e.role)&&<div className="mb-5"><SecTitle color="var(--text-secondary)">Experience</SecTitle><div className="space-y-3">{experiences.map(exp=><div key={exp.id}><div className="flex items-baseline justify-between"><span className="text-xs font-bold">{exp.role||"Role"}</span><code className="text-[9px] px-1.5 py-0.5 rounded" style={{background:"var(--accent-50)",color:"var(--accent)"}}>{exp.startDate}→{exp.current?"Present":exp.endDate}</code></div><p className="text-[11px] text-slate-500">{exp.company||"Company"}{exp.location?` · ${exp.location}`:""}</p>{exp.bullets.filter(Boolean).length>0&&<ul className="mt-1 space-y-0.5">{exp.bullets.filter(Boolean).map((b,i)=><Bullet key={i}>{b}</Bullet>)}</ul>}</div>)}</div></div>}
        <div className="grid grid-cols-3 gap-4">
          <div className="col-span-2">{education.some(e=>e.school)&&<div className="mb-4"><SecTitle color="var(--text-secondary)">Education</SecTitle><div className="space-y-1.5">{education.map(edu=><div key={edu.id}><div className="flex items-baseline justify-between"><span className="text-[11px] font-bold">{edu.school}</span><code className="text-[9px] text-slate-400">{edu.startDate}→{edu.endDate}</code></div><p className="text-[10px] text-slate-500">{[edu.degree,edu.field,edu.gpa?`GPA:${edu.gpa}`:""].filter(Boolean).join(" · ")}</p></div>)}</div></div>}{projects.length>0&&<div><SecTitle color="var(--text-secondary)">Projects</SecTitle><div className="space-y-1.5">{projects.map(p=><div key={p.id}><span className="text-[11px] font-bold">{p.name}</span><p className="text-[10px] text-slate-500">{p.description}</p></div>)}</div></div>}</div>
          <div>{certifications.length>0&&<div className="mb-4"><SecTitle color="var(--text-secondary)">Certs</SecTitle><div className="space-y-1">{certifications.map(c=><p key={c.id} className="text-[10px] text-slate-600"><span className="font-semibold">{c.name}</span><br/><span className="text-slate-400 text-[9px]">{c.issuer}</span></p>)}</div></div>}{languages.length>0&&<div><SecTitle color="var(--text-secondary)">Languages</SecTitle><div className="space-y-0.5">{languages.map(l=><p key={l.id} className="text-[10px] text-slate-500"><span className="font-medium">{l.name}</span> — {l.proficiency}</p>)}</div></div>}</div>
        </div>
      </div>
    </div>
  );
}

/* ─── ROUTER ─── */
export default function ResumePreview({ data, template }: Props) {
  return (
    <div className="h-full overflow-auto bg-slate-200 p-4" style={{background:"var(--bg-tertiary)"}}>
      <div className="resume-page mx-auto min-h-[297mm] w-[210mm] max-w-full origin-top shadow-2xl print:shadow-none print:min-h-0 print:w-full bg-white">
        {template==="classic"&&<Classic data={data}/>}
        {template==="modern"&&<Modern data={data}/>}
        {template==="minimal"&&<Minimal data={data}/>}
        {template==="executive"&&<Executive data={data}/>}
        {template==="creative"&&<Creative data={data}/>}
        {template==="compact"&&<Compact data={data}/>}
        {template==="professional"&&<Professional data={data}/>}
        {template==="bold"&&<Bold data={data}/>}
        {template==="elegant"&&<Elegant data={data}/>}
        {template==="tech"&&<Tech data={data}/>}
      </div>
    </div>
  );
}
