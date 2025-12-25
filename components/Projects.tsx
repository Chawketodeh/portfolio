"use client";

import { useState } from "react";

interface Project {
  title: string;
  year: string;
  description: string;
  longDescription: string;
  tech: string[];
  repoUrl: string;
  gradient: string;
}

const projects: Project[] = [
  {
    title: "Eventy",
    year: "2025",
    description: "Event booking platform with user authentication and admin dashboard",
    longDescription: "A comprehensive event management platform that allows users to discover, book, and manage events. Features include secure authentication, admin dashboard for event organizers, user management, and interactive booking system.",
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    repoUrl: "https://github.com/Chawketodeh/eventy",
    gradient: "from-purple-500 to-indigo-600",
  },
  {
    title: "DarHub",
    year: "2025",
    description: "MERN real estate app with listings and advanced search",
    longDescription: "A full-stack real estate application built with the MERN stack. Users can browse property listings, upload images, and use advanced search filters. Features CRUD operations for property management and responsive design.",
    tech: ["React", "Node.js", "MongoDB", "Tailwind"],
    repoUrl: "https://github.com/Chawketodeh/darhub",
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    title: "E-Learning Platform",
    year: "2024",
    description: "Educational platform with courses, quizzes, and progress tracking",
    longDescription: "An online learning platform that enables students to enroll in courses, take quizzes, and track their learning progress. Includes features for course management, progress visualization, and interactive assessments.",
    tech: ["JavaScript", "PHP", "MySQL"],
    repoUrl: "https://github.com/Chawketodeh/e-learning",
    gradient: "from-green-500 to-emerald-600",
  },
  {
    title: "ShopMe",
    year: "2023",
    description: "PHP e-commerce site with cart and responsive UI",
    longDescription: "A full-featured e-commerce website built with PHP. Includes shopping cart functionality, product catalog, user authentication, and a fully responsive design that works across all devices.",
    tech: ["PHP", "MySQL", "JavaScript", "CSS"],
    repoUrl: "https://github.com/Chawketodeh/shopme",
    gradient: "from-orange-500 to-red-600",
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="section bg-[var(--bg-secondary)]">
      <div className="container-custom">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Some of my recent work
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {projects.map((project) => (
            <div
              key={project.title}
              className="card overflow-hidden cursor-pointer group"
              onClick={() => setSelectedProject(project)}
            >
              {/* Image placeholder with gradient */}
              <div
                className={`h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}
              >
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white/80 text-6xl font-bold opacity-20 group-hover:opacity-30 transition-opacity">
                    {project.title[0]}
                  </span>
                </div>
                {/* Year badge */}
                <span className="absolute top-4 right-4 px-3 py-1 bg-black/30 backdrop-blur-sm rounded-full text-white text-xs font-medium">
                  {project.year}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2 group-hover:text-[var(--accent-primary)] transition-colors">
                  {project.title}
                </h3>
                <p className="text-[var(--text-secondary)] text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.slice(0, 4).map((tech) => (
                    <span key={tech} className="tag text-xs">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex-1 py-2 px-4 text-center text-sm font-medium rounded-lg bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] hover:bg-[var(--accent-primary)]/20 transition-colors flex items-center justify-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                    View on GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-[var(--bg-card)] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header with gradient */}
            <div
              className={`h-32 bg-gradient-to-br ${selectedProject.gradient} relative`}
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/50 transition-colors"
                aria-label="Close modal"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Modal content */}
            <div className="p-6 md:p-8">
              <div className="flex items-center gap-3 mb-4">
                <h3 className="text-2xl font-bold text-[var(--text-primary)]">
                  {selectedProject.title}
                </h3>
                <span className="px-3 py-1 text-xs font-medium rounded-full bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]">
                  {selectedProject.year}
                </span>
              </div>

              <p className="text-[var(--text-secondary)] mb-6 leading-relaxed">
                {selectedProject.longDescription}
              </p>

              <div className="mb-6">
                <h4 className="text-sm font-medium text-[var(--text-primary)] mb-3">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={selectedProject.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full justify-center"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                View on GitHub
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
