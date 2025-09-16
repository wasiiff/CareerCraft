"use client";
import { useParams, useRouter } from "next/navigation";
import { useGetResumeQuery, useUpdateResumeMutation } from "../features/resumes/resumeApi";
import { useForm } from "react-hook-form";
import ResumePreview from "../components/ResumePreview";
import { useEffect } from "react";

export default function ResumeEditor() {
  const { id } = useParams<{ id: string }>();
  const { data: resume, isLoading } = useGetResumeQuery(id);
  const [updateResume, { isLoading: isUpdating }] = useUpdateResumeMutation();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: resume,
  });

  useEffect(() => {
    if (resume) reset(resume);
  }, [resume, reset]);

  if (isLoading) return <p className="text-gray-500">Loading...</p>;

  const onSubmit = async (values: any) => {
    await updateResume({ id, body: values }).unwrap();
    router.push("/resumes");
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
      {/* Edit Form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5 bg-white p-6 rounded-2xl shadow-lg"
      >
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">✏️ Edit Resume</h2>

        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Title
          </label>
          <input
            {...register("title", { required: "Title is required" })}
            placeholder="e.g. Software Engineer Resume"
            className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.title ? "border-red-500" : "border-gray-300"
            }`}
          />
          {errors.title && (
            <p className="text-sm text-red-500 mt-1">{errors.title.message}</p>
          )}
        </div>

        {/* Summary */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Summary
          </label>
          <textarea
            {...register("summary", { required: "Summary is required" })}
            placeholder="Briefly describe yourself..."
            rows={4}
            className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.summary ? "border-red-500" : "border-gray-300"
            }`}
          />
          {errors.summary && (
            <p className="text-sm text-red-500 mt-1">{errors.summary.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isUpdating}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-medium transition disabled:opacity-50"
        >
          {isUpdating ? "Saving..." : "Save Changes"}
        </button>
      </form>

      {/* Resume Preview */}
      <div className="bg-gray-50 p-6 rounded-2xl shadow-lg">
        {resume ? (
          <ResumePreview data={resume} />
        ) : (
          <p className="text-gray-400 italic">No preview available</p>
        )}
      </div>
    </div>
  );
}
