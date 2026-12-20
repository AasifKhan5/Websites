import React from "react";
import Card from "../components/Card/Card.jsx";
import "./Skills.css";

const skills = [
  {
    title: "Programming",
    icon: "⌨",
    items: [
      { name: "C", percent: 88 },
      { name: "C++", percent: 88 },
      { name: "Java", percent: 82 },
      { name: "Python", percent: 90 },
      { name: "JavaScript", percent: 85 }
    ],
  },
  {
    title: "AI & ML",
    icon: "🧠",
    items: [
      { name: "Agentic AI", percent: 92 },
      { name: "LLMs", percent: 88 },
      { name: "AI Agent Development", percent: 90 },
      { name: "Prompt Engineering", percent: 85 },
    ],
  },
  {
    title: "Design",
    icon: "🎨",
    items: [
      { name: "UX/UI Design", percent: 87 },
      { name: "Figma", percent: 83 },
      { name: "User Research", percent: 85 },
      { name: "Prototyping", percent: 86 },
    ],
  },
  {
    title: "Backend",
    icon: "▤",
    items: [
      { name: "FastAPI", percent: 88 },
      { name: "API Integration", percent: 90 },
      { name: "Database Design", percent: 82 },
      { name: "PostgreSQL", percent: 80 },
    ],
  },
  {
    title: "Tools",
    icon: "🔧",
    items: [
      { name: "Git & GitHub", percent: 89 },
      { name: "VS Code", percent: 92 },
      { name: "Docker", percent: 78 },
      { name: "Vercel", percent: 85 },
    ],
  },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-grid">
        {skills.map((skill) => (
          <Card
            key={skill.title}
            title={skill.title}
            icon={skill.icon}
            items={skill.items}
          />
        ))}
      </div>
    </section>
  );
}

export default Skills;