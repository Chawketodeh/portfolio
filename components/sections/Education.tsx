import { SectionLead } from "@/components/ui/SectionLead";
import { Award, Languages as LanguagesIcon, Sparkles } from "lucide-react";
import {
  certifications,
  education,
  languages,
  softSkills,
} from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";

export function Education() {
  return (
    <section
      id="education"
      className="section-block education-section"
      aria-labelledby="education-title"
    >
      <div className="shell">
        <SectionLead
          id="education-title"
          title="Education"
          subtitle="Engineering foundations, continuous learning, and professional growth."
        />
        <div className="education-layout">
          <Reveal className="education-panel" delay={0.06}>
            <div className="panel-heading">
              <span>Academic path</span>
              <strong>COMPLETED</strong>
            </div>
            <div className="education-list">
              {education.map((item, index) => (
                <article key={item.qualification}>
                  <div className="education-index">0{index + 1}</div>
                  <div>
                    <time>{item.period}</time>
                    <h3>{item.qualification}</h3>
                    {item.school ? <p>{item.school}</p> : null}
                  </div>
                  <span>{item.status}</span>
                </article>
              ))}
            </div>
          </Reveal>

          <Reveal className="certifications-panel" delay={0.1}>
            <div className="panel-heading">
              <span>Certifications</span>
              <Award aria-hidden="true" size={18} />
            </div>
            <div className="certification-list">
              {certifications.map((certificate, index) => (
                <article key={certificate.name}>
                  <span>0{index + 1}</span>
                  <div>
                    <h3>{certificate.name}</h3>
                    <p>{certificate.issuer}</p>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="profile-skills-row">
          <Reveal className="language-panel" delay={0.1}>
            <div className="panel-heading">
              <span>Languages</span>
              <LanguagesIcon aria-hidden="true" size={18} />
            </div>
            <div className="language-list">
              {languages.map((language) => (
                <div key={language.name}>
                  <strong>{language.name}</strong>
                  <span>{language.level}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="soft-skills-panel" delay={0.14}>
            <div className="panel-heading">
              <span>Soft Skills</span>
              <Sparkles aria-hidden="true" size={18} />
            </div>
            <div className="soft-skill-list">
              {softSkills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
