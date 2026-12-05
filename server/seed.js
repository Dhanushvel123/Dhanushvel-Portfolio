import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "./config/db.js";
import Profile from "./models/Profile.js";
import Skill from "./models/Skill.js";
import Experience from "./models/Experience.js";
import Education from "./models/Education.js";

const profile = {
  key: "main",
  name: "Dhanushvel S",
  role: "MERN Full-Stack Developer",
  headline: "I build business software, from the database to the screen.",
  intro:
    "MERN developer with 1+ year of experience shipping CRM, HRM, inventory and e-commerce modules for real businesses.",
  about: [
    "I work across the whole stack: React interfaces, Node and Express APIs, and MongoDB data models. My focus is clean, maintainable code that other developers can pick up and extend.",
    "At Infygain Technologies I built and maintained core modules of Groworkz, an all-in-one business operating system for small and medium enterprises. Before moving into development, I managed IT operations as a system administrator, which gives me a practical view of how software is used day to day.",
  ],
  facts: [
    { label: "Experience", value: "1+ year" },
    { label: "Education", value: "B.Sc. Computer Science, 71.3%" },
    { label: "Certification", value: "Full-Stack Development (MERN), SDLC" },
    { label: "Languages", value: "Tamil, English" },
  ],
  email: "vdhanush480@gmail.com",
  phone: "+91 7010641265",
  location: "Tamil Nadu, India",
  linkedin: "https://linkedin.com/in/dhanushvel",
  github: "https://github.com/Dhanushvel123",
  resumeUrl: "/Dhanushvel_S_Resume.pdf",
  photoUrl: "/profile.webp",
};

const skillGroups = [
  ["Frontend", ["React.js", "Redux Toolkit", "JavaScript (ES6+)", "HTML5", "CSS3", "Bootstrap", "Material UI", "jQuery", "Vite", "Swiper"]],
  ["Backend and APIs", ["Node.js", "Express.js", "RESTful APIs", "JSON", "Authentication", "Axios", "EmailJS"]],
  ["Databases", ["MongoDB", "MySQL"]],
  ["Tools", ["Git", "GitHub", "Postman", "VS Code", "CRUD operations", "Responsive design"]],
];

let n = 0;
const skills = skillGroups.flatMap(([group, names]) =>
  names.map((name) => ({ group, name, order: ++n }))
);

const experience = [
  {
    role: "Full-Stack Developer",
    company: "Infygain Technologies",
    period: "Aug 2025 – Nov 2026",
    points: [
      "Developed and maintained core modules for Groworkz, an all-in-one business operating system for SMEs.",
      "Built end-to-end features across CRM, HRM, Sales, Purchase, Inventory and Accounts using React, Node.js, Express and MongoDB.",
      "Created REST APIs, dynamic form validations and database queries that support multi-module workflows.",
    ],
    order: 1,
  },
  {
    role: "System Administrator",
    company: "Sri Poomahal Agencies",
    period: "2023 – 2024",
    points: [
      "Managed daily IT operations, system configuration, hardware and software troubleshooting, and network maintenance.",
    ],
    order: 2,
  },
];

const education = [
  { title: "Certification in Full-Stack Development (MERN)", place: "SDLC, Namakkal", period: "2024 – 2025", order: 1 },
  { title: "Bachelor of Computer Science (71.3%)", place: "K S Rangasamy College of Arts and Science (Periyar University)", period: "2020 – 2023", order: 2 },
  { title: "HSC – Maths and Computer Science (65.6%)", place: "Surabi Matric Higher Secondary School", period: "2019 – 2020", order: 3 },
  { title: "SSLC (77.6%)", place: "Surabi Matric Higher Secondary School", period: "2017 – 2018", order: 4 },
];

const force = process.argv.includes("--force");

const seedCollection = async (label, Model, docs) => {
  const existing = await Model.countDocuments();
  if (existing > 0 && !force) {
    console.log(`${label}: skipped (${existing} already exist)`);
    return;
  }
  await Model.deleteMany({});
  await Model.insertMany(docs);
  console.log(`${label}: seeded ${docs.length}`);
};

const run = async () => {
  await connectDB();
  await seedCollection("Profile", Profile, [profile]);
  await seedCollection("Skills", Skill, skills);
  await seedCollection("Experience", Experience, experience);
  await seedCollection("Education", Education, education);
  await mongoose.disconnect();
};

run().catch((err) => {
  console.error(err.message);
  process.exit(1);
});