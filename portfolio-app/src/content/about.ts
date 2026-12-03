import { defineCollection, skillGroupSchema, credentialSchema } from "./schema";

export const skillGroups = defineCollection(skillGroupSchema, [
  { title: "Languages", items: ["Python", "C++", "C#", "TypeScript", "JavaScript", "Java"] },
  {
    title: "ML / Data",
    items: ["PyTorch", "Transformers", "OpenCV", "NumPy", "Pandas", "scikit-learn", "t-SNE"],
  },
  {
    title: "Web & Backend",
    items: ["ReactJS", "Node.js", "FastAPI", "REST", "NATS", "PostgreSQL", "MySQL", "Vitest"],
  },
  { title: "Immersive & 3D", items: ["Unity", "Blender", "AutoCAD", "Interaction design (AR/VR)"] },
  { title: "Cloud & Tooling", items: ["Google Cloud", "Git", "Docker", "Linux", "Kaggle"] },
  {
    title: "Human API",
    items: ["Problem framing", "Ambiguity tolerance", "Cross-functional communication", "Mentoring"],
  },
]);

export const education = defineCollection(credentialSchema, [
  {
    title: "M.Tech (AR/VR)",
    place: "Indian Institute of Technology, Jodhpur",
    score: "8.03",
    year: "2025 — present",
  },
  {
    title: "B.Tech (Information Technology)",
    place: "V.B.S. Purvanchal University",
    score: "7.85",
    year: "2020 — 2024",
  },
  { title: "Senior Secondary (CISCE)", place: "CISCE Board", score: "80.4%", year: "2020" },
  { title: "Secondary (CISCE)", place: "CISCE Board", score: "85.66%", year: "2018" },
]);

export const certifications = Object.freeze([
  "GATE DA — qualified 2024 & 2025",
  "Associate Cloud Engineer — Google Cloud",
  "C# certification — Microsoft",
  "Responsive Web Design — freeCodeCamp",
  "Introduction to Game Development — Xamk, Finland",
  "100+ LeetCode problems solved in C++",
]);

export const community = Object.freeze([
  { role: "Project team lead", org: "IT, V.B.S. Purvanchal University", period: "2023 — 2024" },
  { role: "Frontend member", org: "Google Developer Student Club", period: "2021 — 2023" },
  { role: "Field volunteer", org: "Light de Literacy (NGO), Jhansi", period: "2023 — 2024" },
]);
