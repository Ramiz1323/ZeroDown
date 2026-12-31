import { useState } from "react";
import { ProgressButton } from "../../../shared/ui/LiquidPrimitives";

const initialForm = {
  title: "",
  description: "",
  level: "",
  instructor: "",
};

export function CourseForm({ onCreate, loading }) {
  const [form, setForm] = useState(initialForm);
  const [validationError, setValidationError] = useState("");

  function updateField(event) {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
    setValidationError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const title = form.title.trim();
    const description = form.description.trim();

    if (!title || !description) {
      setValidationError("Enter a title and description to create a course.");
      return;
    }

    const payload = {
      title,
      description,
      level: form.level,
    };
    const instructor = form.instructor.trim();

    if (instructor) {
      payload.instructor = instructor;
    }

    const created = await onCreate(payload);
    if (created) {
      setForm(initialForm);
      setValidationError("");
    }
  }

  return (
    <div className="stitch-card rounded-2xl p-6">
      <h3 className="mb-4 text-base font-semibold tracking-tight text-white">
        Create a course
      </h3>

      <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-1.5 text-xs font-medium text-slate-400">
          <span>Course title</span>
          <input
            name="title"
            type="text"
            placeholder="Blue-Green Traffic Shifting"
            value={form.title}
            onChange={updateField}
            required
            disabled={loading}
            className="stitch-input w-full rounded-md px-3 py-2 text-xs placeholder:text-slate-500"
          />
        </label>

        <label className="block space-y-1.5 text-xs font-medium text-slate-400">
          <span>Course level</span>
          <select
            name="level"
            value={form.level}
            onChange={updateField}
            required
            disabled={loading}
            className="stitch-input w-full rounded-md px-3 py-2 text-xs"
          >
            <option value="" disabled>
              Choose a level
            </option>
            <option value="beginner">beginner</option>
            <option value="intermediate">intermediate</option>
            <option value="advanced">advanced</option>
          </select>
        </label>

        <label className="block space-y-1.5 text-xs font-medium text-slate-400 sm:col-span-2">
          <span>Instructor (optional)</span>
          <input
            name="instructor"
            type="text"
            autoComplete="name"
            placeholder="Defaults to ZeroDown Mentor"
            value={form.instructor}
            onChange={updateField}
            disabled={loading}
            className="stitch-input w-full rounded-md px-3 py-2 text-xs placeholder:text-slate-500"
          />
        </label>

        <label className="block space-y-1.5 text-xs font-medium text-slate-400 sm:col-span-2">
          <span>Description</span>
          <textarea
            name="description"
            rows="3"
            placeholder="Outline deployment strategies, readiness probes, and live verification steps."
            value={form.description}
            onChange={updateField}
            required
            disabled={loading}
            className="stitch-input w-full rounded-md px-3 py-2 text-xs placeholder:text-slate-500"
          />
        </label>

        {validationError && (
          <p
            role="alert"
            className="rounded-md border border-rose-500/30 bg-rose-500/15 px-3 py-2 text-xs font-medium text-rose-300 sm:col-span-2"
          >
            {validationError}
          </p>
        )}

        <div className="flex justify-end sm:col-span-2">
          <ProgressButton
            type="submit"
            loading={loading}
            loadingText="Creating course..."
            className="rounded-md bg-white px-4 py-2 text-xs font-semibold text-[#0d1016] hover:bg-slate-200"
          >
            Create course
          </ProgressButton>
        </div>
      </form>
    </div>
  );
}
