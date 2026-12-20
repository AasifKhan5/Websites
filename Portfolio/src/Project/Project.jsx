import React from "react";
import ProjectCard from "../components/ProjectCard/ProjectCard.jsx";
import "./Project.css";

const projects = [
  {
    title: "AI Chatbot",
    description:
      "An intelligent chatbot built using LLMs and LangChain.",
    image: "https://placehold.co/600x400/0d141d/2dd4bf?text=AI+Chatbot",
    tech: ["Python", "LangChain", "LLM"],
    live: "https://your-live-project.com",
    github: "https://github.com/your-username/ai-chatbot",
  },
  {
    title: "Portfolio Website",
    description:
      "A responsive personal portfolio built using React and CSS.",
    image: "https://placehold.co/600x400/0d141d/2dd4bf?text=Portfolio",
    tech: ["React", "CSS", "JavaScript"],
    live: "https://your-portfolio.com",
    github: "https://github.com/your-username/portfolio",
  },
  {
    title: "AI Agent",
    description:
      "An autonomous AI agent for task automation.",
    image: "https://placehold.co/600x400/0d141d/2dd4bf?text=AI+Agent",
    tech: ["Python", "LangGraph", "AI"],
    live: "https://your-ai-agent.com",
    github: "https://github.com/your-username/ai-agent",
  },
];

function Project() {
  return (
    <section className="projects-section" id="projects">
      <h1 className="projects-title">My Projects</h1>

      <p className="projects-subtitle">
        Explore my latest projects and developments.
      </p>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <ProjectCard key={index} project={project} />
        ))}
      </div>
    </section>
  );
}

export default Project;