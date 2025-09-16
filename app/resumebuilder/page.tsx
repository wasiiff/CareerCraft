'use client';
import React, { useEffect } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  useCreateResumeMutation,
  useUpdateResumeMutation,
  useGetResumeQuery,
} from '../features/resumes/resumeApi';
import { FaSave, FaDownload } from 'react-icons/fa';
import { useSearchParams } from "next/navigation";


/* ---------------------- Schema + Types ---------------------- */
const educationSchema = z.object({
  school: z.string().min(1, 'School is required'),
  degree: z.string().optional(),
  startYear: z.string().optional(),
  endYear: z.string().optional(),
  description: z.string().optional(),
});

const experienceSchema = z.object({
  company: z.string().min(1, 'Company is required'),
  role: z.string().min(1, 'Role is required'),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  description: z.string().optional(),
});

const projectSchema = z.object({
  name: z.string().min(1, 'Project name is required'),
  url: z.string().optional(),
  description: z.string().optional(),
});

const resumeSchema = z.object({
  fullName: z.string().min(1, 'Full name is required'),
  title: z.string().optional(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  summary: z.string().optional(),
  skills: z.array(z.string()).optional(),
  education: z.array(educationSchema).optional(),
  experience: z.array(experienceSchema).optional(),
  projects: z.array(projectSchema).optional(),
  certifications: z.array(z.string()).optional(),
  languages: z.array(z.string()).optional(),
});

type FormValues = z.infer<typeof resumeSchema>;

/* ---------------------- Component ---------------------- */
export default function ResumeBuilder() {
    const searchParams = useSearchParams();
  const resumeId = searchParams.get("resumeId") || undefined;
  const { register, control, handleSubmit, reset, watch, formState } = useForm<FormValues>({
    resolver: zodResolver(resumeSchema),
    defaultValues: {
      skills: [''],
      education: [{ school: '', degree: '', startYear: '', endYear: '', description: '' }],
      experience: [{ company: '', role: '', startDate: '', endDate: '', description: '' }],
      projects: [{ name: '', url: '', description: '' }],
      certifications: [''],
      languages: [''],
    },
  });

  const { errors } = formState;
    const [savedId, setSavedId] = React.useState<string | undefined>(resumeId);

  const [createResume, { isLoading: creating }] = useCreateResumeMutation();
  const [updateResume, { isLoading: updating }] = useUpdateResumeMutation();

  // handle edit mode - fetch resume if resumeId provided
  const { data: fetchedResume, isLoading: fetching } = useGetResumeQuery(resumeId ?? '', {
    skip: !resumeId,
  });

  useEffect(() => {
    if (fetchedResume) {
      // sanitize/ensure arrays exist to avoid react-hook-form warning
      const sanitized = {
        ...fetchedResume,
        skills: fetchedResume.skills?.length ? fetchedResume.skills : [''],
        education: fetchedResume.education?.length
          ? fetchedResume.education
          : [{ school: '', degree: '', startYear: '', endYear: '', description: '' }],
        experience: fetchedResume.experience?.length
          ? fetchedResume.experience
          : [{ company: '', role: '', startDate: '', endDate: '', description: '' }],
        projects: fetchedResume.projects?.length
          ? fetchedResume.projects
          : [{ name: '', url: '', description: '' }],
        certifications: fetchedResume.certifications?.length ? fetchedResume.certifications : [''],
        languages: fetchedResume.languages?.length ? fetchedResume.languages : [''],
      };
      reset(sanitized);
    }
  }, [fetchedResume, reset]);

  const onSubmit = async (data: FormValues) => {
  try {
    if (savedId) {
      await updateResume({ id: savedId, body: data }).unwrap();
      alert('Resume updated');
    } else {
      const res = await createResume(data).unwrap();
      setSavedId(res._id); // store new resume id after creation
      alert('Resume saved');
    }
  } catch (err: any) {
    console.error(err);
    alert(err?.data?.message || 'Failed to save resume');
  }
};


  return (
    
    <div className="min-h-screen flex items-start justify-center bg-gradient-to-br from-indigo-50 via-white to-indigo-100 px-4 py-12">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-10 rounded-2xl shadow-2xl w-full max-w-4xl border border-gray-100 space-y-6 overflow-auto"
      >
        {/* Brand Title */}
        <div className="text-center mb-2">
          <h1 className="text-3xl font-extrabold text-indigo-600">CareerCraft — Resume Builder</h1>
          <p className="text-gray-500 mt-1">Create and export professional resumes quickly.</p>
        </div>

        {/* Personal Info */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full name</label>
            <input
              {...register('fullName')}
              placeholder="Full name"
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {errors.fullName && <p className="text-red-500 text-sm mt-1">{(errors.fullName as any).message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input
              {...register('title')}
              placeholder="Title e.g. Frontend Developer"
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {errors.title && <p className="text-red-500 text-sm mt-1">{(errors.title as any).message}</p>}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              {...register('email')}
              placeholder="Email"
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{(errors.email as any).message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
            <input
              {...register('phone')}
              placeholder="Phone"
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {errors.phone && <p className="text-red-500 text-sm mt-1">{(errors.phone as any).message}</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Professional summary</label>
          <textarea
            {...register('summary')}
            placeholder="Professional summary"
            className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 min-h-[80px]"
          />
          {errors.summary && <p className="text-red-500 text-sm mt-1">{(errors.summary as any).message}</p>}
        </div>

        {/* Skills */}
        <div className="border-t pt-4">
          <SkillsInput control={control} register={register} />
        </div>

        {/* Education */}
        <div className="border-t pt-4">
          <EducationInput control={control} register={register} />
        </div>

        {/* Experience */}
        <div className="border-t pt-4">
          <ExperienceInput control={control} register={register} />
        </div>

        {/* Projects */}
        <div className="border-t pt-4">
          <ProjectsInput control={control} register={register} />
        </div>

        {/* Certifications & Languages */}
        <div className="grid grid-cols-2 gap-4">
          <div className="border-t pt-4">
            <CertificationsInput control={control} register={register} />
          </div>
          <div className="border-t pt-4">
            <LanguagesInput control={control} register={register} />
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-3 justify-between">
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={creating || updating || fetching}
              className="w-full inline-flex items-center justify-center gap-2 p-3 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white font-semibold shadow-md transition disabled:opacity-60"
            >
              <FaSave /> {resumeId ? (updating ? 'Updating...' : 'Update') : creating ? 'Saving...' : 'Save'}
            </button>

            <DownloadButtons resumeId={savedId} watch={watch} />
          </div>

          <div className="text-sm text-gray-500">
            {resumeId ? (fetching ? 'Loading resume...' : 'Editing saved resume') : 'New resume (not saved yet)'}
          </div>
        </div>
      </form>
    </div>
  );
}

/* ---------------------- Skills ---------------------- */
function SkillsInput({ control, register }: { control: any; register: any }) {
  const { fields, append, remove } = useFieldArray({ control, name: 'skills' });
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">Skills</label>
      {fields.map((f, i) => (
        <div key={f.id} className="flex gap-2 items-center mb-3">
          <input
            {...register(`skills.${i}`)}
            className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder={`Skill ${i + 1}`}
          />
          <button
            onClick={() => remove(i)}
            type="button"
            className="p-2 rounded-md border border-red-300 text-red-600 hover:bg-red-50"
          >
            Remove
          </button>
        </div>
      ))}
      <button
        onClick={() => append('')}
        type="button"
        className="w-full p-3 mt-1 rounded-lg border border-gray-300 hover:bg-gray-50 text-gray-700"
      >
        + Add skill
      </button>
    </div>
  );
}

/* ---------------------- Education ---------------------- */
function EducationInput({ control, register }: { control: any; register: any }) {
  const { fields, append, remove } = useFieldArray({ control, name: 'education' });
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">Education</label>
      {fields.map((f, i) => (
        <div key={f.id} className="border p-4 mb-3 rounded-lg">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm text-gray-600">School</label>
              <input
                {...register(`education.${i}.school`)}
                placeholder="School"
                className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="text-sm text-gray-600">Degree</label>
              <input
                {...register(`education.${i}.degree`)}
                placeholder="Degree"
                className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-3">
            <input
              {...register(`education.${i}.startYear`)}
              placeholder="Start Year"
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              {...register(`education.${i}.endYear`)}
              placeholder="End Year"
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="mt-3">
            <label className="text-sm text-gray-600">Description</label>
            <textarea
              {...register(`education.${i}.description`)}
              placeholder="Description"
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 min-h-[60px]"
            />
          </div>

          <div className="flex justify-end mt-3">
            <button
              onClick={() => remove(i)}
              type="button"
              className="p-2 rounded-md border border-red-300 text-red-600 hover:bg-red-50"
            >
              Remove
            </button>
          </div>
        </div>
      ))}
      <button
        onClick={() => append({ school: '', degree: '', startYear: '', endYear: '', description: '' })}
        type="button"
        className="w-full p-3 rounded-lg border border-gray-300 hover:bg-gray-50 text-gray-700"
      >
        + Add Education
      </button>
    </div>
  );
}

/* ---------------------- Experience ---------------------- */
function ExperienceInput({ control, register }: { control: any; register: any }) {
  const { fields, append, remove } = useFieldArray({ control, name: 'experience' });
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">Experience</label>
      {fields.map((f, i) => (
        <div key={f.id} className="border p-4 mb-3 rounded-lg">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm text-gray-600">Company</label>
              <input
                {...register(`experience.${i}.company`)}
                placeholder="Company"
                className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="text-sm text-gray-600">Role</label>
              <input
                {...register(`experience.${i}.role`)}
                placeholder="Role"
                className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-3">
            <input
              {...register(`experience.${i}.startDate`)}
              placeholder="Start Date"
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              {...register(`experience.${i}.endDate`)}
              placeholder="End Date"
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="mt-3">
            <label className="text-sm text-gray-600">Description</label>
            <textarea
              {...register(`experience.${i}.description`)}
              placeholder="Description"
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 min-h-[60px]"
            />
          </div>

          <div className="flex justify-end mt-3">
            <button
              onClick={() => remove(i)}
              type="button"
              className="p-2 rounded-md border border-red-300 text-red-600 hover:bg-red-50"
            >
              Remove
            </button>
          </div>
        </div>
      ))}
      <button
        onClick={() => append({ company: '', role: '', startDate: '', endDate: '', description: '' })}
        type="button"
        className="w-full p-3 rounded-lg border border-gray-300 hover:bg-gray-50 text-gray-700"
      >
        + Add Experience
      </button>
    </div>
  );
}

/* ---------------------- Projects ---------------------- */
function ProjectsInput({ control, register }: { control: any; register: any }) {
  const { fields, append, remove } = useFieldArray({ control, name: 'projects' });
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">Projects</label>
      {fields.map((f, i) => (
        <div key={f.id} className="border p-4 mb-3 rounded-lg">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm text-gray-600">Project Name</label>
              <input
                {...register(`projects.${i}.name`)}
                placeholder="Project Name"
                className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="text-sm text-gray-600">Project URL</label>
              <input
                {...register(`projects.${i}.url`)}
                placeholder="Project URL"
                className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="mt-3">
            <label className="text-sm text-gray-600">Description</label>
            <textarea
              {...register(`projects.${i}.description`)}
              placeholder="Description"
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 min-h-[60px]"
            />
          </div>

          <div className="flex justify-end mt-3">
            <button
              onClick={() => remove(i)}
              type="button"
              className="p-2 rounded-md border border-red-300 text-red-600 hover:bg-red-50"
            >
              Remove
            </button>
          </div>
        </div>
      ))}
      <button
        onClick={() => append({ name: '', url: '', description: '' })}
        type="button"
        className="w-full p-3 rounded-lg border border-gray-300 hover:bg-gray-50 text-gray-700"
      >
        + Add Project
      </button>
    </div>
  );
}

/* ---------------------- Certifications ---------------------- */
function CertificationsInput({ control, register }: { control: any; register: any }) {
  const { fields, append, remove } = useFieldArray({ control, name: 'certifications' });
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">Certifications</label>
      {fields.map((f, i) => (
        <div key={f.id} className="flex gap-2 items-center mb-3">
          <input
            {...register(`certifications.${i}`)}
            className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder={`Certification ${i + 1}`}
          />
          <button
            onClick={() => remove(i)}
            type="button"
            className="p-2 rounded-md border border-red-300 text-red-600 hover:bg-red-50"
          >
            Remove
          </button>
        </div>
      ))}
      <button
        onClick={() => append('')}
        type="button"
        className="w-full p-3 rounded-lg border border-gray-300 hover:bg-gray-50 text-gray-700"
      >
        + Add Certification
      </button>
    </div>
  );
}

/* ---------------------- Languages ---------------------- */
function LanguagesInput({ control, register }: { control: any; register: any }) {
  const { fields, append, remove } = useFieldArray({ control, name: 'languages' });
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">Languages</label>
      {fields.map((f, i) => (
        <div key={f.id} className="flex gap-2 items-center mb-3">
          <input
            {...register(`languages.${i}`)}
            className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder={`Language ${i + 1}`}
          />
          <button
            onClick={() => remove(i)}
            type="button"
            className="p-2 rounded-md border border-red-300 text-red-600 hover:bg-red-50"
          >
            Remove
          </button>
        </div>
      ))}
      <button
        onClick={() => append('')}
        type="button"
        className="w-full p-3 rounded-lg border border-gray-300 hover:bg-gray-50 text-gray-700"
      >
        + Add Language
      </button>
    </div>
  );
}

/* ---------------------- Download Buttons ---------------------- */
function DownloadButtons({ resumeId, watch }: { resumeId?: string; watch: any }) {
  const data = watch();

const downloadPdf = async () => {
  if (!resumeId) {
    alert("Save resume first!");
    return;
  }

  try {
    const token = localStorage.getItem("token"); // your JWT
    const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER}resumes/${resumeId}/pdf`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const err = await response.json();
      throw new Error(err.message || "PDF generation failed");
    }

    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(data.fullName || "resume").replace(/\s+/g, "")}.pdf`;
    a.click();
    URL.revokeObjectURL(url);
  } catch (err: any) {
    console.error("PDF download error:", err);
    alert(err.message || "Failed to download PDF");
  }
};




const downloadDocx = async () => {
  const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType } = await import("docx");

  const children: any[] = [];

  // --- Header ---
  if (data.fullName) {
    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: data.fullName, bold: true, size: 48, font: "Calibri" })],
      })
    );
  }
  if (data.title) {
    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: data.title, italics: true, size: 28, font: "Calibri" })],
      })
    );
  }
  if (data.email || data.phone) {
    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [
          new TextRun({ text: data.email || "", font: "Calibri" }),
          new TextRun({ text: data.email && data.phone ? " | " : "", font: "Calibri" }),
          new TextRun({ text: data.phone || "", font: "Calibri" }),
        ],
      })
    );
  }

  children.push(new Paragraph({ text: "" }));

  // --- Helper for section headers ---
  const sectionHeader = (title: string) =>
    new Paragraph({
      spacing: { before: 200, after: 100 },
      children: [new TextRun({ text: title, bold: true, size: 28, font: "Calibri" })],
    });

  // --- Summary ---
  if (data.summary) {
    children.push(sectionHeader("Summary"));
    children.push(new Paragraph({ text: data.summary, font: "Calibri" }));
  }

  // --- Skills ---
  if (data.skills?.length) {
    children.push(sectionHeader("Skills"));
    data.skills.forEach((skill: any) =>
      children.push(new Paragraph({ text: skill, bullet: { level: 0 }, font: "Calibri" }))
    );
  }

  // --- Education ---
  if (data.education?.length) {
    children.push(sectionHeader("Education"));
    data.education.forEach((edu: any) => {
      children.push(
        new Paragraph({
          children: [
            new TextRun({ text: `${edu.degree || ""}`, bold: true, font: "Calibri" }),
            new TextRun({ text: ` — ${edu.school || ""}`, font: "Calibri" }),
            new TextRun({ text: ` (${edu.startYear || ""} - ${edu.endYear || ""})`, italics: true, font: "Calibri" }),
          ],
        })
      );
      if (edu.description) {
        children.push(new Paragraph({ text: edu.description, bullet: { level: 0 }, font: "Calibri" }));
      }
    });
  }

  // --- Experience ---
  if (data.experience?.length) {
    children.push(sectionHeader("Experience"));
    data.experience.forEach((exp: any) => {
      children.push(
        new Paragraph({
          children: [
            new TextRun({ text: `${exp.role || ""}`, bold: true, font: "Calibri" }),
            new TextRun({ text: ` — ${exp.company || ""}`, font: "Calibri" }),
            new TextRun({ text: ` (${exp.startDate || ""} - ${exp.endDate || "Present"})`, italics: true, font: "Calibri" }),
          ],
        })
      );
      if (exp.description) {
        children.push(new Paragraph({ text: exp.description, bullet: { level: 0 }, font: "Calibri" }));
      }
    });
  }

  // --- Projects ---
  if (data.projects?.length) {
    children.push(sectionHeader("Projects"));
    data.projects.forEach((proj: any) => {
      children.push(
        new Paragraph({
          children: [
            new TextRun({ text: proj.name || "", bold: true, font: "Calibri" }),
            proj.url ? new TextRun({ text: ` (${proj.url})`, font: "Calibri", color: "0563C1", underline: {} }) : null,
          ].filter(Boolean),
        })
      );
      if (proj.description) {
        children.push(new Paragraph({ text: proj.description, bullet: { level: 0 }, font: "Calibri" }));
      }
    });
  }

  // --- Certifications ---
  if (data.certifications?.length) {
    children.push(sectionHeader("Certifications"));
    data.certifications.forEach((cert: any) =>
      children.push(new Paragraph({ text: cert, bullet: { level: 0 }, font: "Calibri" }))
    );
  }

  // --- Languages ---
  if (data.languages?.length) {
    children.push(sectionHeader("Languages"));
    data.languages.forEach((lang: any) =>
      children.push(new Paragraph({ text: lang, bullet: { level: 0 }, font: "Calibri" }))
    );
  }

  // --- Build DOC ---
  const doc = new Document({
    sections: [{ properties: {}, children: children.filter(Boolean) }],
  });

  const blob = await Packer.toBlob(doc);
  const fileName = `${(data.fullName || "resume").replace(/\s+/g, "_")}.docx`;
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(url);
};



  return (
    <>
      <button
        onClick={downloadPdf}
        type="button"
        className="inline-flex items-center gap-2 p-3 rounded-lg border border-gray-300 hover:bg-gray-50"
      >
        <FaDownload /> Download PDF
      </button>
      <button
        onClick={downloadDocx}
        type="button"
        className="inline-flex items-center gap-2 p-3 rounded-lg border border-gray-300 hover:bg-gray-50"
      >
        <FaDownload /> Download DOCX
      </button>
    </>
  );
}
