import { HttpError } from "../middleware/httpError.js";

const text = (value, label, { required = false, max = 200 } = {}) => {
  const out = String(value ?? "").trim();
  if (required && !out) throw new HttpError(400, `${label} is required`);
  if (out.length > max) throw new HttpError(400, `${label} must be ${max} characters or fewer`);
  return out;
};

const list = (value, separator) =>
  (Array.isArray(value) ? value : String(value ?? "").split(separator))
    .map((item) => String(item).trim())
    .filter(Boolean);

// Allows http(s) links and site-relative paths such as /profile.webp (but not //host).
const link = (value, label) => {
  const url = String(value ?? "").trim();
  if (!url) return "";
  if (/^https?:\/\//i.test(url) || /^\/(?!\/)/.test(url)) return url;
  throw new HttpError(400, `${label} must start with http://, https:// or /`);
};

const order = (value) => (Number.isFinite(Number(value)) ? Number(value) : 0);

// Accepts [{label, value}] or text lines like "Experience: 1+ year".
const parseFacts = (value) => {
  const rows = Array.isArray(value) ? value : String(value ?? "").split("\n");
  return rows
    .map((row) => {
      if (row && typeof row === "object") {
        return {
          label: text(row.label, "Fact label", { max: 60 }),
          value: text(row.value, "Fact value", { max: 120 }),
        };
      }
      const line = String(row).trim();
      const colon = line.indexOf(":");
      if (colon < 1) return null;
      return {
        label: text(line.slice(0, colon), "Fact label", { max: 60 }),
        value: text(line.slice(colon + 1), "Fact value", { max: 120 }),
      };
    })
    .filter((fact) => fact && fact.label && fact.value);
};

export const sanitizeSkill = (input = {}) => ({
  group: text(input.group, "Group", { required: true, max: 60 }),
  name: text(input.name, "Skill name", { required: true, max: 60 }),
  order: order(input.order),
});

export const sanitizeExperience = (input = {}) => ({
  role: text(input.role, "Role", { required: true, max: 100 }),
  company: text(input.company, "Company", { required: true, max: 100 }),
  period: text(input.period, "Period", { required: true, max: 60 }),
  points: list(input.points, "\n"),
  order: order(input.order),
});

export const sanitizeEducation = (input = {}) => ({
  title: text(input.title, "Title", { required: true, max: 150 }),
  place: text(input.place, "Institution", { required: true, max: 150 }),
  period: text(input.period, "Period", { required: true, max: 60 }),
  order: order(input.order),
});

export const sanitizeProfile = (input = {}) => ({
  name: text(input.name, "Name", { required: true, max: 80 }),
  role: text(input.role, "Role", { max: 100 }),
  headline: text(input.headline, "Headline", { max: 200 }),
  intro: text(input.intro, "Intro", { max: 500 }),
  about: list(input.about, /\n\s*\n/),
  facts: parseFacts(input.facts),
  email: text(input.email, "Email", { max: 120 }),
  phone: text(input.phone, "Phone", { max: 40 }),
  location: text(input.location, "Location", { max: 100 }),
  linkedin: link(input.linkedin, "LinkedIn URL"),
  github: link(input.github, "GitHub URL"),
  resumeUrl: link(input.resumeUrl, "Resume link"),
  photoUrl: link(input.photoUrl, "Photo URL"),
});