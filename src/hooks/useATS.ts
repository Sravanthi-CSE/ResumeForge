import { useMemo } from "react";
import type { ResumeData, ATSScores } from "../types";

export function useATS(data: ResumeData) {
  return useMemo(() => {
    const p = data.personal;
    let contact = 0;
    if (p.fullName.trim()) contact += 15;
    if (p.email.trim()) contact += 15;
    if (p.phone.trim()) contact += 10;
    if (p.location.trim()) contact += 10;

    let summary = 0;
    if (p.summary.trim().length > 20) summary = Math.min(50, Math.floor(p.summary.trim().length / 10));
    else if (p.summary.trim()) summary = 5;

    let experience = 0;
    for (const exp of data.experiences) {
      if (exp.company.trim() && exp.role.trim()) experience += 30;
      const bulletScore = exp.bullets.filter(b => b.trim().length > 5).length * 8;
      experience += bulletScore;
    }
    experience = Math.min(100, experience);

    let education = 0;
    for (const edu of data.education) {
      if (edu.school.trim() && edu.field.trim()) education += 30;
      if (edu.gpa.trim()) education += 10;
    }
    education = Math.min(60, education);

    let skills = Math.min(40, data.skills.filter(s => s.name.trim()).length * 6);
    let projects = Math.min(30, data.projects.filter(pr => pr.name.trim()).length * 15);
    let certifications = Math.min(20, data.certifications.filter(c => c.name.trim()).length * 10);
    let linkedin = p.linkedin.trim() ? 10 : 0;
    let github = p.github.trim() ? 10 : 0;

    const total = Math.min(100, Math.floor(
      (contact / 50) * 15 +
      (summary / 50) * 15 +
      (experience / 100) * 30 +
      (education / 60) * 10 +
      (skills / 40) * 10 +
      (projects / 30) * 10 +
      (certifications / 20) * 5 +
      (linkedin / 10) * 3 +
      (github / 10) * 2
    ));

    const scores: ATSScores = { contact, summary, experience, education, skills, projects, certifications, linkedin, github, total };
    return scores;
  }, [data]);
}
