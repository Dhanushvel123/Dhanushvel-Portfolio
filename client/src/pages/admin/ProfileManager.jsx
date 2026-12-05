import { useEffect, useState } from "react";
import { profile as defaults } from "../../data/profile.js";
import { fetchProfile, saveProfile, uploadImage, assetUrl, errorMessage } from "../../api/api.js";
import { useLogout } from "./adminHooks.js";

const filled = (value, alt) => (Array.isArray(value) ? (value.length ? value : alt) : value || alt);

// Shows saved values, falling back to the static defaults while the database is empty.
const toForm = (saved) => ({
  name: filled(saved.name, defaults.name),
  role: filled(saved.role, defaults.role),
  headline: filled(saved.headline, defaults.headline),
  intro: filled(saved.intro, defaults.intro),
  about: filled(saved.about, defaults.about).join("\n\n"),
  facts: filled(saved.facts, defaults.facts)
    .map((fact) => `${fact.label}: ${fact.value}`)
    .join("\n"),
  email: filled(saved.email, defaults.email),
  phone: filled(saved.phone, defaults.phone),
  location: filled(saved.location, defaults.location),
  linkedin: filled(saved.linkedin, defaults.linkedin),
  github: filled(saved.github, defaults.github),
  resumeUrl: filled(saved.resumeUrl, defaults.resume),
  photoUrl: filled(saved.photoUrl, defaults.photo),
});

export default function ProfileManager() {
  const logout = useLogout();
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  useEffect(() => {
    fetchProfile()
      .then((saved) => setForm(toForm(saved)))
      .catch(() => {
        setForm(toForm({}));
        setMessage({ type: "error", text: "Could not load the saved profile" });
      });
  }, []);

  if (!form) return <div className="skeleton" style={{ height: 300 }} />;

  const set = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleError = (err, fallback) => {
    if (err?.response?.status === 401) return logout();
    setMessage({ type: "error", text: errorMessage(err, fallback) });
  };

  const onUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setMessage({ type: "", text: "" });
    setUploading(true);
    try {
      const url = await uploadImage(file);
      setForm((prev) => ({ ...prev, photoUrl: url }));
    } catch (err) {
      handleError(err, "Photo upload failed");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: "", text: "" });
    setSaving(true);
    try {
      await saveProfile(form);
      setMessage({ type: "success", text: "Profile saved. Reload the site to see the changes." });
    } catch (err) {
      handleError(err, "Could not save the profile");
    } finally {
      setSaving(false);
    }
  };

  const field = (name, label, props = {}) => (
    <div className="field">
      <label htmlFor={`p-${name}`}>{label}</label>
      {props.textarea ? (
        <textarea id={`p-${name}`} name={name} rows={props.rows || 4} value={form[name]} onChange={set} />
      ) : (
        <input id={`p-${name}`} name={name} value={form[name]} onChange={set} required={props.required} />
      )}
      {props.hint && <span className="field-hint">{props.hint}</span>}
    </div>
  );

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Profile</h1>
          <p>Your photo, headline, about text and contact details.</p>
        </div>
      </div>

      {message.text && (
        <p
          className={`notice admin-toast ${message.type === "error" ? "notice-error" : "notice-success"}`}
          role="status"
        >
          {message.text}
        </p>
      )}

      <div className="panel">
        <form className="form" onSubmit={onSubmit}>
          <div className="field">
            <label htmlFor="p-photo">Profile photo</label>
            <div className="upload-row">
              {form.photoUrl && (
                <img className="photo-preview" src={assetUrl(form.photoUrl)} alt="Current profile" />
              )}
              <input id="p-photo" type="file" accept="image/jpeg,image/png,image/webp" onChange={onUpload} />
              {uploading && <span className="field-hint">Uploading…</span>}
            </div>
            <span className="field-hint">Portrait or square, JPG, PNG or WebP, up to 3 MB.</span>
          </div>

          <div className="form-row">
            {field("name", "Name", { required: true })}
            {field("role", "Role")}
          </div>
          {field("headline", "Headline", { hint: "The large text at the top of the home page." })}
          {field("intro", "Intro", { textarea: true, rows: 3 })}
          {field("about", "About me", {
            textarea: true,
            rows: 8,
            hint: "Separate paragraphs with a blank line.",
          })}
          {field("facts", "Quick facts", {
            textarea: true,
            rows: 5,
            hint: 'One per line, written as "Label: value", for example "Experience: 1+ year".',
          })}

          <div className="form-row">
            {field("email", "Email")}
            {field("phone", "Phone")}
          </div>
          {field("location", "Location")}
          <div className="form-row">
            {field("linkedin", "LinkedIn URL")}
            {field("github", "GitHub URL")}
          </div>
          {field("resumeUrl", "Resume link", {
            hint: "A hosted PDF link, or a file in client/public such as /Dhanushvel_S_Resume.pdf.",
          })}

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={saving || uploading}>
              {saving ? "Saving…" : "Save profile"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}