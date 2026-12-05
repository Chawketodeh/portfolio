import { SectionLead } from "@/components/ui/SectionLead";
import { projects } from "@/data/portfolio";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";

export function Projects() {
  const featuredProject = projects.find((project) => project.featured);
  const projectGrid = projects.filter((project) => !project.featured);

  return (
    <section id="projects" className="section-block projects-section" aria-labelledby="projects-title">
      <div className="shell">
        <SectionLead
          id="projects-title"
          title="Projects"
          subtitle="Selected builds designed around useful problems and clear outcomes."
        />
        {featuredProject ? (
          <Reveal className="featured-project-wrap" delay={0.08}>
            <ProjectCard project={featuredProject} />
          </Reveal>
        ) : null}

        <div className="project-grid">
          {projectGrid.map((project, index) => (
            <Reveal key={project.slug} delay={Math.min(index * 0.06, 0.18)}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}


