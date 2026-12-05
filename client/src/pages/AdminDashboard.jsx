import { useCallback, useEffect, useState } from "react";
import { useLogout } from "./admin/adminHooks.js";
import {
  fetchProjects,
  createProject,
  updateProject,
  deleteProject,
  uploadImage,
  clearToken,
  assetUrl,
  errorMessage,
} from "../api/api.js";

const emptyForm = {
  title: "",
  category: "Full-Stack",
  description: "",
  highlights: "",
  techStack: "",
  imageUrl: "",
  liveUrl: "",
  githubUrl: "",
  order: 0,
  featured: false,
};

const toForm = (project) => ({
  ...emptyForm,
  ...project,
  highlights: (project.highlights || []).join("\n"),
  techStack: (project.techStack || []).join(", "),
});

function ProjectModal({ project, onClose, onSaved, onAuthError }) {
  const [form, setForm] = useState(project ? toForm(project) : emptyForm);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const set = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleError = (err, fallback) => {
    if (err?.response?.status === 401) return onAuthError();
    setError(errorMessage(err, fallback));
  };

  const onUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError("");
    setUploading(true);
    try {
      const url = await uploadImage(file);
      setForm((prev) => ({ ...prev, imageUrl: url }));
    } catch (err) {
      handleError(err, "Image upload failed");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      project ? await updateProject(project._id, form) : await createProject(form);
      onSaved(project ? "Project saved" : "Project added");
    } catch (err) {
      handleError(err, "Could not save the project");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Project form">
      <div className="modal">
        <div className="modal-head">
          <h2>{project ? "Edit project" : "Add project"}</h2>
          <button className="btn btn-ghost btn-sm" onClick={onClose} type="button">
            Close
          </button>
        </div>

        <form className="form" onSubmit={onSubmit}>
          <div className="field">
            <label htmlFor="title">Title</label>
            <input id="title" name="title" value={form.title} onChange={set} required />
          </div>

          <div className="form-row">
            <div className="field">
              <label htmlFor="category">Category</label>
              <select id="category" name="category" value={form.category} onChange={set}>
                <option>Full-Stack</option>
                <option>Frontend</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="order">Display order</label>
              <input id="order" name="order" type="number" value={form.order} onChange={set} />
              <span className="field-hint">Lower numbers appear first.</span>
            </div>
          </div>

          <div className="field">
            <label htmlFor="description">Description</label>
            <textarea id="description" name="description" value={form.description} onChange={set} required />
          </div>

          <div className="field">
            <label htmlFor="highlights">Key points</label>
            <textarea id="highlights" name="highlights" value={form.highlights} onChange={set} />
            <span className="field-hint">One point per line.</span>
          </div>

          <div className="field">
            <label htmlFor="techStack">Tech stack</label>
            <input id="techStack" name="techStack" value={form.techStack} onChange={set} placeholder="React, Node.js, MongoDB" />
            <span className="field-hint">Separate with commas.</span>
          </div>

          <div className="field">
            <label htmlFor="imageUrl">Screenshot</label>
            <input id="imageUrl" name="imageUrl" value={form.imageUrl} onChange={set} placeholder="https://… or upload below" />
            <div className="upload-row">
              <input type="file" accept="image/jpeg,image/png,image/webp" onChange={onUpload} aria-label="Upload screenshot" />
              {uploading && <span className="field-hint">Uploading…</span>}
              {form.imageUrl && <img className="thumb" src={assetUrl(form.imageUrl)} alt="Preview" />}
            </div>
          </div>

          <div className="form-row">
            <div className="field">
              <label htmlFor="liveUrl">Live site URL</label>
              <input id="liveUrl" name="liveUrl" value={form.liveUrl} onChange={set} placeholder="https://" />
            </div>
            <div className="field">
              <label htmlFor="githubUrl">GitHub URL</label>
              <input id="githubUrl" name="githubUrl" value={form.githubUrl} onChange={set} placeholder="https://github.com/…" />
            </div>
          </div>

          <label className="check">
            <input type="checkbox" name="featured" checked={form.featured} onChange={set} />
            Show a "Featured" badge
          </label>

          {error && <p className="notice notice-error" role="alert">{error}</p>}

          <div className="form-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving || uploading}>
              {saving ? "Saving…" : "Save project"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null); // null | "new" | project
  const [message, setMessage] = useState({ type: "", text: "" });

const logout = useLogout();

  const load = useCallback(async () => {
    try {
      setProjects(await fetchProjects());
    } catch {
      setMessage({ type: "error", text: "Could not load projects" });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const onSaved = (text) => {
    setModal(null);
    setMessage({ type: "success", text });
    load();
  };

  const onDelete = async (project) => {
    if (!window.confirm(`Delete "${project.title}"? This cannot be undone.`)) return;
    try {
      await deleteProject(project._id);
      setMessage({ type: "success", text: "Project deleted" });
      load();
    } catch (err) {
      if (err?.response?.status === 401) return logout();
      setMessage({ type: "error", text: errorMessage(err, "Could not delete the project") });
    }
  };

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Projects</h1>
          <p>Shown in the Projects section of your portfolio.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setModal("new")}>
          Add project
        </button>
      </div>

      {message.text && (
        <p
          className={`notice admin-toast ${message.type === "error" ? "notice-error" : "notice-success"}`}
          role="status"
        >
          {message.text}
        </p>
      )}

      {loading ? (
        <div className="skeleton" style={{ height: 200 }} />
      ) : projects.length === 0 ? (
        <div className="state-box">
          <p>No projects yet. Add your first one, or run <code>npm run seed</code> in the server folder.</p>
        </div>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Title</th>
                <th>Category</th>
                <th>Order</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => (
                <tr key={project._id}>
                  <td>
                    {project.imageUrl ? (
                      <img className="thumb" src={assetUrl(project.imageUrl)} alt="" />
                    ) : (
                      <span className="thumb" style={{ display: "block" }} />
                    )}
                  </td>
                  <td>
                    {project.title} {project.featured && <span className="chip">Featured</span>}
                  </td>
                  <td>{project.category}</td>
                  <td>{project.order}</td>
                  <td>
                    <div className="row-actions">
                      <button className="btn btn-ghost btn-sm" onClick={() => setModal(project)}>
                        Edit
                      </button>
                      <button className="btn btn-danger btn-sm" onClick={() => onDelete(project)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modal && (
        <ProjectModal
          project={modal === "new" ? null : modal}
          onClose={() => setModal(null)}
          onSaved={onSaved}
          onAuthError={logout}
        />
      )}
    </div>
  );
}