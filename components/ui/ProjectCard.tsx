"use client";

import { useRef, type PointerEvent } from "react";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";

function ProjectArtwork({ project }: { project: Project }) {
  if (project.featured) {
    const flow = ["Odoo", "REST API", "Node.js", "MySQL", "React"];
    return (
      <div className="featured-project-art" aria-hidden="true">
        <div className="abstract-label">System flow / concept visual</div>
        <div className="system-window">
          <div className="system-window-bar">
            <div>
              <i />
              <i />
              <i />
            </div>
            <span>vfx-seal / integration</span>
          </div>
          <div className="data-flow">
            {flow.map((item, index) => (
              <div className="data-flow-step" key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{item}</strong>
                {index < flow.length - 1 ? <ArrowRight size={15} /> : null}
              </div>
            ))}
          </div>
         </div>
      </div>
    );
  }

  if (project.image) {
    return (
      <div className="project-art">
        <div className="abstract-label">Project preview</div>
        <div className="mini-browser project-browser-preview">
          <div className="mini-browser-bar">
            <div>
              <i />
              <i />
              <i />
            </div>
            <span>{project.slug}.app</span>
          </div>
          <div className="project-screenshot">
            <Image
              src={project.image}
              alt={`${project.name} project screenshot`}
              fill
              sizes="(max-width: 720px) 84vw, (max-width: 1200px) 42vw, 520px"
            />
          </div>
        </div>
        <span className="project-year-mark">{project.year}</span>
      </div>
    );
  }

  return (
    <div className="project-art" aria-hidden="true">
      <div className="abstract-label">Abstract project visual</div>
      <div className="mini-browser">
        <div className="mini-browser-bar">
          <div>
            <i />
            <i />
            <i />
          </div>
          <span>{project.slug}.app</span>
        </div>
        <div className="mini-browser-body">
          <div className="mini-sidebar">
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="mini-content">
            <div className="mini-title">{project.name}</div>
            <div className="mini-line mini-line--wide" />
            <div className="mini-line" />
            <div className="mini-cards">
              <i />
              <i />
              <i />
            </div>
          </div>
        </div>
      </div>
      <span className="project-year-mark">{project.year}</span>
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLElement>(null);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--pointer-x",
      `${event.clientX - rect.left}px`,
    );
    event.currentTarget.style.setProperty(
      "--pointer-y",
      `${event.clientY - rect.top}px`,
    );
  };

  return (
    <article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      className={cn(
        "project-card",
        `project-card--${project.accent}`,
        project.featured && "project-card--featured",
      )}
    >
      <div className="project-pointer-light" aria-hidden="true" />
      <ProjectArtwork project={project} />

      <div className="project-content">
        <div className="project-meta">
          <span>{project.category}</span>
          <time>{project.year}</time>
        </div>
        <h3>{project.name}</h3>
        <p className="project-description">{project.description}</p>

        <div
          className="project-tags"
          aria-label={`${project.name} technologies`}
        >
          {project.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>

        <div className="project-contributions">
          <h4>My contribution</h4>
          <ul>
            {project.contributions.map((contribution) => (
              <li key={contribution}>
                <Check aria-hidden="true" size={14} />
                <span>{contribution}</span>
              </li>
            ))}
          </ul>
        </div>

        {project.liveDemo ? (
          <div className="project-actions">
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.name} live demo`}
            >
              Live demo{" "}
              <ArrowRight
                className="action-arrow"
                aria-hidden="true"
                size={15}
              />
            </a>
          </div>
        ) : null}
      </div>
    </article>
  );
}
