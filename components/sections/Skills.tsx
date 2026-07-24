import { SectionLead } from "@/components/ui/SectionLead";
import { BarChart3, Braces, Code2, Database, GitBranch, KeyRound, Network, ServerCog, Wrench } from "lucide-react";
import type { CSSProperties } from "react";
import type { IconType } from "react-icons";
import {
  SiCss,
  SiDart,
  SiDocker,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiHtml5,
  SiIntellijidea,
  SiJavascript,
  SiMariadb,
  SiMongodb,
  SiMongoose,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiOdoo,
  SiPhp,
  SiPostgresql,
  SiPostman,
  SiReact,
  SiSequelize,
  SiSpringboot,
  SiSwift,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { skillCategories } from "@/data/portfolio";

const categoryIcons = [Braces, Code2, ServerCog, Network, Database, BarChart3, Wrench] as const;

const technologyIcons: Record<string, IconType> = {
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  SQL: SiMysql,
  "PL/SQL": SiMysql,
  PHP: SiPhp,
  React: SiReact,
  "Next.js": SiNextdotjs,
  HTML5: SiHtml5,
  CSS3: SiCss,
  "Tailwind CSS": SiTailwindcss,
  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,
  "Spring Boot": SiSpringboot,
  MySQL: SiMysql,
  MariaDB: SiMariadb,
  MongoDB: SiMongodb,
  PostgreSQL: SiPostgresql,
  Sequelize: SiSequelize,
  Mongoose: SiMongoose,
  Git: SiGit,
  GitHub: SiGithub,
  "GitHub Actions": SiGithubactions,
  "Docker - Basic": SiDocker,
  Postman: SiPostman,
  "IntelliJ IDEA": SiIntellijidea,
  "Odoo ERP": SiOdoo,
  Figma: SiFigma,
  Canva: SiFigma,
  Dart: SiDart,
  Swift: SiSwift,
};

function fallbackIcon(skill: string) {
  if (skill.includes("API") || skill === "Microservices") return Network;
  if (skill.includes("JWT")) return KeyRound;
  if (skill.includes("CI/CD")) return GitBranch;
  if (skill === "Power BI") return BarChart3;
  return Code2;
}

export function Skills() {
  return (
    <section id="skills" className="section-block skills-section" aria-labelledby="skills-title">
      <div className="shell">
        <SectionLead
          id="skills-title"
          title="Skills"
          subtitle="The tools I use to design, build, and ship dependable products."
        />
        <div className="skills-grid">
          {skillCategories.map((category, categoryIndex) => {
            const CategoryIcon = categoryIcons[categoryIndex];

            return (
              <div className="skill-drop" key={category.name}>
                <article className="skill-card">
                  <div className="skill-card-heading">
                    <span>
                      <CategoryIcon aria-hidden="true" size={20} />
                    </span>
                    <div>
                      <h3>{category.name}</h3>
                    </div>
                  </div>
                  <p className="skill-description">{category.description}</p>
                  <div className="skill-list" aria-label={`${category.name} technologies`}>
                    {category.skills.map((skill, skillIndex) => {
                      const TechnologyIcon = technologyIcons[skill] ?? fallbackIcon(skill);

                      return (
                        <span
                          className="skill-chip"
                          key={skill}
                          style={
                            {
                              "--drop-delay": `${categoryIndex * 110 + skillIndex * 70}ms`,
                              "--wave-delay": `${1.2 + categoryIndex * 3.8 + skillIndex * 0.1}s`,
                            } as CSSProperties
                          }
                        >
                          <TechnologyIcon aria-hidden="true" className="skill-chip__icon" size={13} />
                          {skill}
                        </span>
                      );
                    })}
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}