import ResourceManager from "./ResourceManager.jsx";

export function SkillsManager() {
  return (
    <ResourceManager
      key="skills"
      resource="skills"
      noun="skill"
      title="Skills"
      description="Skills are grouped by their group name in the Skills section."
      empty={{ group: "", name: "", order: 1 }}
      splitOnCreate="name"
      columns={[
        { label: "Skill", render: (i) => i.name },
        { label: "Group", render: (i) => i.group },
        { label: "Order", render: (i) => i.order },
      ]}
      fields={[
        { name: "group", label: "Group", required: true, suggest: true, placeholder: "Frontend" },
        {
          name: "name",
          label: "Skill name",
          required: true,
          hint: "When adding, you can enter several skills separated by commas.",
        },
        {
          name: "order",
          label: "Display order",
          type: "number",
          hint: "Lower numbers appear first. Groups appear in the order of their first skill.",
        },
      ]}
    />
  );
}

export function ExperienceManager() {
  return (
    <ResourceManager
      key="experience"
      resource="experience"
      noun="experience"
      title="Experience"
      description="Jobs shown on the timeline, lowest order first."
      empty={{ role: "", company: "", period: "", points: "", order: 1 }}
      columns={[
        { label: "Role", render: (i) => i.role },
        { label: "Company", render: (i) => i.company },
        { label: "Period", render: (i) => i.period },
        { label: "Order", render: (i) => i.order },
      ]}
      fields={[
        { name: "role", label: "Role", required: true },
        { name: "company", label: "Company", required: true },
        { name: "period", label: "Period", required: true, placeholder: "Aug 2025 – Nov 2026" },
        { name: "points", label: "Key points", type: "textarea", rows: 6, hint: "One point per line." },
        { name: "order", label: "Display order", type: "number", hint: "Lower numbers appear first." },
      ]}
    />
  );
}

export function EducationManager() {
  return (
    <ResourceManager
      key="education"
      resource="education"
      noun="education"
      title="Education"
      description="Education and certifications, lowest order first."
      empty={{ title: "", place: "", period: "", order: 1 }}
      columns={[
        { label: "Title", render: (i) => i.title },
        { label: "Institution", render: (i) => i.place },
        { label: "Period", render: (i) => i.period },
        { label: "Order", render: (i) => i.order },
      ]}
      fields={[
        { name: "title", label: "Title", required: true },
        { name: "place", label: "Institution", required: true },
        { name: "period", label: "Period", required: true, placeholder: "2020 – 2023" },
        { name: "order", label: "Display order", type: "number", hint: "Lower numbers appear first." },
      ]}
    />
  );
}