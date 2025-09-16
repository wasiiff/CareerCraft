import { Resume } from "../types/resume";
import {
  Mail,
  Phone,
  Briefcase,
  GraduationCap,
  FolderKanban,
  Award,
  Languages,
} from "lucide-react";

export default function ResumePreview({ data }: { data: Resume }) {
  return (
    <div
      id="resume-preview"
      className="bg-white p-8 rounded-2xl shadow-lg max-w-3xl mx-auto border border-gray-200"
    >
      {/* Header */}
      <header className="mb-6 border-b pb-4 text-center">
        <h1 className="text-3xl font-bold text-gray-900">{data.fullName}</h1>
        {data.title && (
          <div className="text-lg text-indigo-600 font-medium">{data.title}</div>
        )}
        <div className="mt-2 flex justify-center gap-4 text-sm text-gray-600">
          {data.email && (
            <span className="flex items-center gap-1">
              <Mail size={14} /> {data.email}
            </span>
          )}
          {data.phone && (
            <span className="flex items-center gap-1">
              <Phone size={14} /> {data.phone}
            </span>
          )}
        </div>
      </header>

      {/* Summary */}
      {data.summary && (
        <section className="mb-6">
          <h3 className="text-xl font-semibold text-gray-800 border-l-4 border-indigo-500 pl-2 mb-2">
            Summary
          </h3>
          <p className="text-gray-700 leading-relaxed">{data.summary}</p>
        </section>
      )}

      {/* Skills */}
      {data.skills?.length > 0 && (
        <section className="mb-6">
          <h3 className="text-xl font-semibold text-gray-800 border-l-4 border-indigo-500 pl-2 mb-2">
            Skills
          </h3>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((s, i) => (
              <span
                key={i}
                className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium"
              >
                {s}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Experience */}
      {data.experience?.length > 0 && (
        <section className="mb-6">
          <h3 className="flex items-center gap-2 text-xl font-semibold text-gray-800 border-l-4 border-indigo-500 pl-2 mb-3">
            <Briefcase size={18} /> Experience
          </h3>
          <div className="space-y-4">
            {data.experience.map((exp, i) => (
              <div key={i} className="p-4 bg-gray-50 rounded-lg shadow-sm">
                <div className="font-medium text-gray-900">
                  {exp.role} @ {exp.company}
                </div>
                <div className="text-sm text-gray-500 mb-1">
                  {exp.startDate} – {exp.endDate || "Present"}
                </div>
                {exp.description && (
                  <p className="text-gray-700 leading-relaxed">
                    {exp.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {data.education?.length > 0 && (
        <section className="mb-6">
          <h3 className="flex items-center gap-2 text-xl font-semibold text-gray-800 border-l-4 border-indigo-500 pl-2 mb-3">
            <GraduationCap size={18} /> Education
          </h3>
          <div className="space-y-4">
            {data.education.map((edu, i) => (
              <div key={i} className="p-4 bg-gray-50 rounded-lg shadow-sm">
                <div className="font-medium text-gray-900">
                  {edu.degree} - {edu.school}
                </div>
                <div className="text-sm text-gray-500 mb-1">
                  {edu.startYear} – {edu.endYear}
                </div>
                {edu.description && (
                  <p className="text-gray-700 leading-relaxed">
                    {edu.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {data.projects?.length > 0 && (
        <section className="mb-6">
          <h3 className="flex items-center gap-2 text-xl font-semibold text-gray-800 border-l-4 border-indigo-500 pl-2 mb-3">
            <FolderKanban size={18} /> Projects
          </h3>
          <div className="space-y-3">
            {data.projects.map((proj, i) => (
              <div key={i} className="p-4 bg-gray-50 rounded-lg shadow-sm">
                <div className="font-medium text-gray-900 flex items-center gap-2">
                  {proj.name}
                  {proj.url && (
                    <a
                      href={proj.url}
                      className="text-indigo-600 hover:underline text-sm"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      [Link]
                    </a>
                  )}
                </div>
                {proj.description && (
                  <p className="text-gray-700 leading-relaxed">
                    {proj.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Certifications */}
      {data.certifications?.length > 0 && (
        <section className="mb-6">
          <h3 className="flex items-center gap-2 text-xl font-semibold text-gray-800 border-l-4 border-indigo-500 pl-2 mb-2">
            <Award size={18} /> Certifications
          </h3>
          <ul className="list-disc ml-6 text-gray-700 space-y-1">
            {data.certifications?.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Languages */}
      {data.languages?.length > 0 && (
        <section>
          <h3 className="flex items-center gap-2 text-xl font-semibold text-gray-800 border-l-4 border-indigo-500 pl-2 mb-2">
            <Languages size={18} /> Languages
          </h3>
          <div className="flex flex-wrap gap-2">
            {data.languages?.map((l, i) => (
              <span
                key={i}
                className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm font-medium"
              >
                {l}
              </span>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
