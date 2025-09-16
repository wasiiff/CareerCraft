'use client';
import React from 'react';
import { FaDownload } from 'react-icons/fa';

export default function DownloadButtons({ resumeId, watch }: { resumeId?: string; watch: any }) {
  const data = watch();

  /* ------------ PDF Download ------------ */
  const downloadPdf = async () => {
    if (!resumeId) {
      alert('Please save the resume first to download PDF');
      return;
    }
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/resumes/${resumeId}/pdf`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!res.ok) throw new Error('Failed to download PDF');
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${(data.fullName || 'resume').replace(/\s+/g, '')}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err: any) {
      console.error(err);
      alert(err.message || 'Error downloading PDF');
    }
  };

  /* ------------ DOCX Download ------------ */
  const downloadDocx = async () => {
    const { Document, Packer, Paragraph, TextRun } = await import('docx');

    const children: any[] = [];

    // --- Header ---
    if (data.fullName) {
      children.push(
        new Paragraph({
          children: [new TextRun({ text: data.fullName, bold: true, size: 32 })],
        })
      );
    }
    if (data.title) children.push(new Paragraph({ text: data.title }));
    if (data.email || data.phone) {
      children.push(
        new Paragraph({
          text: `${data.email || ''}${data.email && data.phone ? ' | ' : ''}${data.phone || ''}`,
        })
      );
    }

    children.push(new Paragraph({ text: '' })); // spacer

    // --- Sections ---
    if (data.summary) {
      children.push(new Paragraph({ children: [new TextRun({ text: 'Summary', bold: true })] }));
      children.push(new Paragraph({ text: data.summary }));
      children.push(new Paragraph({ text: '' }));
    }

    if (data.skills?.length) {
      children.push(new Paragraph({ children: [new TextRun({ text: 'Skills', bold: true })] }));
      data.skills.forEach((s: string) => children.push(new Paragraph({ text: `• ${s}` })));
      children.push(new Paragraph({ text: '' }));
    }

    if (data.education?.length) {
      children.push(new Paragraph({ children: [new TextRun({ text: 'Education', bold: true })] }));
      data.education.forEach((edu: any) => {
        children.push(
          new Paragraph({
            text: `${edu.degree || ''} — ${edu.school || ''} (${edu.startYear || ''} - ${edu.endYear || ''})`,
          }),
          edu.description ? new Paragraph({ text: edu.description }) : null
        );
      });
      children.push(new Paragraph({ text: '' }));
    }

    if (data.experience?.length) {
      children.push(new Paragraph({ children: [new TextRun({ text: 'Experience', bold: true })] }));
      data.experience.forEach((exp: any) => {
        children.push(
          new Paragraph({
            text: `${exp.role || ''} — ${exp.company || ''} (${exp.startDate || ''} - ${exp.endDate || 'Present'})`,
          }),
          exp.description ? new Paragraph({ text: exp.description }) : null
        );
      });
      children.push(new Paragraph({ text: '' }));
    }

    if (data.projects?.length) {
      children.push(new Paragraph({ children: [new TextRun({ text: 'Projects', bold: true })] }));
      data.projects.forEach((proj: any) => {
        children.push(
          new Paragraph({
            text: `${proj.name || ''}${proj.url ? ` (${proj.url})` : ''}`,
          }),
          proj.description ? new Paragraph({ text: proj.description }) : null
        );
      });
      children.push(new Paragraph({ text: '' }));
    }

    if (data.certifications?.length) {
      children.push(new Paragraph({ children: [new TextRun({ text: 'Certifications', bold: true })] }));
      data.certifications.forEach((cert: string) => children.push(new Paragraph({ text: `• ${cert}` })));
      children.push(new Paragraph({ text: '' }));
    }

    if (data.languages?.length) {
      children.push(new Paragraph({ children: [new TextRun({ text: 'Languages', bold: true })] }));
      data.languages.forEach((lang: string) => children.push(new Paragraph({ text: `• ${lang}` })));
      children.push(new Paragraph({ text: '' }));
    }

    const doc = new Document({
      sections: [{ children: children.filter(Boolean) }],
    });

    const blob = await Packer.toBlob(doc);
    const fileName = `${(data.fullName || 'resume').replace(/\s+/g, '_')}.docx`;
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex gap-2">
      <button
        onClick={downloadPdf}
        type="button"
        className="inline-flex items-center gap-2 p-3 rounded-lg border border-gray-300 hover:bg-gray-50"
      >
        <FaDownload /> PDF
      </button>
      <button
        onClick={downloadDocx}
        type="button"
        className="inline-flex items-center gap-2 p-3 rounded-lg border border-gray-300 hover:bg-gray-50"
      >
        <FaDownload /> DOCX
      </button>
    </div>
  );
}
