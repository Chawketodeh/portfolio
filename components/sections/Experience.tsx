import { SectionLead } from "@/components/ui/SectionLead";
import { MapPin } from "lucide-react";
import { experiences } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";

export function Experience() {
  return (
    <section id="experience" className="section-block experience-section" aria-labelledby="experience-title">
      <div className="shell">
        <SectionLead
          id="experience-title"
          title="Experience"
          subtitle="Product, platform, and production work shaped by real constraints."
        />
        <div className="experience-timeline">
          <div className="experience-line" aria-hidden="true" />
          {experiences.map((experience, index) => (
            <Reveal key={`${experience.company}-${experience.period}`} delay={index * 0.08}>
              <article className="experience-item">
                <div className="experience-date">
                  <time>{experience.period}</time>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="experience-marker" aria-hidden="true"><i /></div>
                <div className="experience-card">
                  <div className="experience-heading">
                    <div>
                      <p>{experience.company}</p>
                      <h3>{experience.role}</h3>
                    </div>
                    <span><MapPin aria-hidden="true" size={14} />{experience.location}</span>
                  </div>
                  <ul className="experience-points">
                    {experience.description.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <div className="experience-tags" aria-label={`${experience.role} technologies`}>
                    {experience.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}


