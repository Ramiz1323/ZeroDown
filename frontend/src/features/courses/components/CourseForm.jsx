import { useState } from "react";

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
    <section>
      <h3>Create a course</h3>
      <p>Share a new learning opportunity with your students.</p>

      <form onSubmit={handleSubmit}>
        <label>
          Course title
          <input
            name="title"
            type="text"
            placeholder="e.g. Introduction to Web Development"
            value={form.title}
            onChange={updateField}
            required
            disabled={loading}
          />
        </label>

        <label>
          Course level
          <select
            name="level"
            value={form.level}
            onChange={updateField}
            required
            disabled={loading}
          >
            <option value="" disabled>
              Choose a level
            </option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </label>

        <label>
          Instructor (optional)
          <input
            name="instructor"
            type="text"
            autoComplete="name"
            placeholder="Defaults to ZeroDown Mentor"
            value={form.instructor}
            onChange={updateField}
            disabled={loading}
          />
        </label>

        <label>
          Description
          <textarea
            name="description"
            rows="4"
            placeholder="What will students learn in this course?"
            value={form.description}
            onChange={updateField}
            required
            disabled={loading}
          />
        </label>

        {validationError && (
          <p role="alert">{validationError}</p>
        )}

        <button type="submit" disabled={loading}>
          {loading ? "Creating course..." : "Create course"}
        </button>
      </form>
    </section>
  );
}
