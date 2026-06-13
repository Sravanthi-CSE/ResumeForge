import {
  Document, Packer, Paragraph, TextRun,
  AlignmentType, BorderStyle, convertInchesToTwip,
} from "docx";
import { saveAs } from "file-saver";
import type { ResumeData } from "../types";

export async function exportDocx(data: ResumeData, filename: string) {
  const { personal, experiences, education, skills, projects, certifications, languages } = data;
  const children: any[] = [];

  // Header
  if (personal.fullName) {
    children.push(new Paragraph({
      children: [new TextRun({ text: personal.fullName, bold: true, size: 36 })],
      alignment: AlignmentType.CENTER, spacing: { after: 60 },
    }));
  }
  if (personal.title) {
    children.push(new Paragraph({
      children: [new TextRun({ text: personal.title, size: 22, color: "666666" })],
      alignment: AlignmentType.CENTER, spacing: { after: 100 },
    }));
  }

  const contacts = [personal.email, personal.phone, personal.location,
    personal.website,
    personal.linkedin ? `linkedin.com/in/${personal.linkedin.replace(/^https?:\/\//, "").replace(/^linkedin\.com\/in\//, "")}` : "",
    personal.github ? `github.com/${personal.github.replace(/^https?:\/\//, "").replace(/^github\.com\//, "")}` : "",
  ].filter(Boolean);
  if (contacts.length > 0) {
    children.push(new Paragraph({
      children: [new TextRun({ text: contacts.join("  |  "), size: 18, color: "888888" })],
      alignment: AlignmentType.CENTER, spacing: { after: 180 },
    }));
  }

  // Summary
  if (personal.summary) {
    children.push(sectionTitle("Professional Summary"));
    children.push(new Paragraph({
      children: [new TextRun({ text: personal.summary, size: 20 })],
      spacing: { after: 180 },
    }));
  }

  // Experience
  if (experiences.some(e => e.company || e.role)) {
    children.push(sectionTitle("Experience"));
    for (const exp of experiences) {
      if (!exp.company.trim() && !exp.role.trim()) continue;
      children.push(new Paragraph({
        children: [
          new TextRun({ text: exp.role || "Role", bold: true, size: 22 }),
          new TextRun({ text: `    ${exp.startDate} \u2014 ${exp.current ? "Present" : exp.endDate}`, size: 18, color: "888888" }),
        ],
        spacing: { after: 30 },
      }));
      children.push(new Paragraph({
        children: [new TextRun({ text: exp.company + (exp.location ? ` \u00b7 ${exp.location}` : ""), italics: true, size: 20, color: "555555" })],
        spacing: { after: 50 },
      }));
      for (const b of exp.bullets) {
        if (!b.trim()) continue;
        children.push(new Paragraph({
          children: [new TextRun({ text: `\u2022  ${b}`, size: 20 })],
          spacing: { after: 24 },
          indent: { left: convertInchesToTwip(0.25) },
        }));
      }
      children.push(new Paragraph({ children: [], spacing: { after: 80 } }));
    }
  }

  // Education
  if (education.some(e => e.school)) {
    children.push(sectionTitle("Education"));
    for (const edu of education) {
      const sub = [edu.degree, edu.field, edu.gpa ? `GPA: ${edu.gpa}` : ""].filter(Boolean).join(" \u00b7 ");
      children.push(new Paragraph({
        children: [
          new TextRun({ text: edu.school, bold: true, size: 22 }),
          new TextRun({ text: `    ${edu.startDate} \u2014 ${edu.endDate}`, size: 18, color: "888888" }),
        ],
        spacing: { after: 30 },
      }));
      children.push(new Paragraph({
        children: [new TextRun({ text: sub, size: 20, color: "555555" })],
        spacing: { after: 100 },
      }));
    }
  }

  // Skills
  if (skills.length > 0) {
    children.push(sectionTitle("Skills"));
    children.push(new Paragraph({
      children: [new TextRun({ text: skills.map(s => s.name).filter(Boolean).join("  \u00b7  "), size: 20 })],
      spacing: { after: 180 },
    }));
  }

  // Projects
  if (projects.some(p => p.name)) {
    children.push(sectionTitle("Projects"));
    for (const p of projects) {
      children.push(new Paragraph({
        children: [new TextRun({ text: p.name, bold: true, size: 22 })],
        spacing: { after: 30 },
      }));
      if (p.description) {
        children.push(new Paragraph({
          children: [new TextRun({ text: p.description, size: 20 })],
          spacing: { after: 24 },
        }));
      }
      if (p.technologies) {
        children.push(new Paragraph({
          children: [new TextRun({ text: `Tech: ${p.technologies}`, size: 18, color: "888888" })],
          spacing: { after: 80 },
        }));
      }
    }
  }

  // Certifications
  if (certifications.some(c => c.name)) {
    children.push(sectionTitle("Certifications"));
    for (const c of certifications) {
      children.push(new Paragraph({
        children: [
          new TextRun({ text: c.name, bold: true, size: 20 }),
          new TextRun({ text: `  \u2014  ${c.issuer}${c.date ? ` (${c.date})` : ""}`, size: 18, color: "888888" }),
        ],
        spacing: { after: 60 },
      }));
    }
  }

  // Languages
  if (languages.some(l => l.name)) {
    children.push(sectionTitle("Languages"));
    children.push(new Paragraph({
      children: [new TextRun({ text: languages.map(l => `${l.name} (${l.proficiency})`).join("  \u00b7  "), size: 20 })],
      spacing: { after: 80 },
    }));
  }

  const doc = new Document({
    sections: [{
      properties: { page: { margin: { top: convertInchesToTwip(0.8), bottom: convertInchesToTwip(0.8), left: convertInchesToTwip(1), right: convertInchesToTwip(1) } } },
      children,
    }],
  });

  const blob = await Packer.toBlob(doc);
  saveAs(blob, `${filename || "resume"}.docx`);
}

function sectionTitle(text: string): Paragraph {
  return new Paragraph({
    children: [new TextRun({ text: text.toUpperCase(), bold: true, size: 20, color: "555555" })],
    spacing: { before: 80, after: 80 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 1, color: "BBBBBB" } },
  });
}
