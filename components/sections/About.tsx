import { SectionLead } from "@/components/ui/SectionLead";
import Image from "next/image";
import {
  BriefcaseBusiness,
  Check,
  GraduationCap,
  Layers3,
  MapPin,
} from "lucide-react";
import { aboutHighlights } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";

const facts = [
  { icon: MapPin, label: "Based in", value: "Sousse, Tunisia" },
  {
    icon: GraduationCap,
    label: "Education",
    value: "Software Engineering Graduate",
  },
  { icon: Layers3, label: "Focus", value: "Full-Stack Development" },
  { icon: BriefcaseBusiness, label: "Status", value: "Open to Opportunities" },
] as const;

export function About() {
  return (
    <section
      id="about"
      className="section-block about-section"
      aria-labelledby="about-title"
    >
      <div className="shell">
        <SectionLead
          id="about-title"
          title="About"
          subtitle="The person, principles, and practical focus behind my work."
        />

        <div className="about-grid">
          <Reveal className="about-profile" delay={0.06}>
            <div className="about-profile-visual">
              <div className="profile-orbit" aria-hidden="true" />
              <div className="profile-photo">
                <Image
                  src="/img/graduation.jpg"
                  alt="Portrait of Chawket Odeh"
                  fill
                  sizes="(max-width: 720px) 70vw, 280px"
                  priority
                />
              </div>
            </div>
            <div className="about-profile-label">
              <span>PROFILE / 2026</span>
              <i aria-hidden="true" />
              <strong>GRADUATE</strong>
            </div>
          </Reveal>

          <div className="about-copy">
            <Reveal delay={0.1}>
              <p className="about-lede">
                I am a Software Engineering graduate and junior full-stack
                developer with practical experience building responsive web
                applications, REST APIs, authentication systems, admin
                dashboards, database workflows and ERP integrations.
              </p>
              <p>
                I enjoy solving real technical problems, especially database
                migrations, production deployment and third-party system
                integration. My main stack includes React, Next.js, Node.js,
                Express.js, MySQL and MongoDB.
              </p>
            </Reveal>

            <Reveal className="about-facts" delay={0.14}>
              {facts.map(({ icon: Icon, label, value }) => (
                <div className="about-fact" key={label}>
                  <Icon aria-hidden="true" size={18} />
                  <div>
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </div>
                </div>
              ))}
            </Reveal>
          </div>
        </div>

        <Reveal className="about-highlights" delay={0.12}>
          <p>Capabilities</p>
          <div>
            {aboutHighlights.map((highlight) => (
              <span key={highlight}>
                <Check aria-hidden="true" size={14} />
                {highlight}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
