import { SectionLead } from "@/components/ui/SectionLead";
import { Download, Mail, MapPin, Phone } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { profile } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";

export function Contact() {
  return (
    <section
      id="contact"
      className="section-block contact-section"
      aria-labelledby="contact-title"
    >
      <div className="shell">
        <SectionLead
          id="contact-title"
          title="Contact"
          subtitle="Open to roles, collaborations, and meaningful technical work."
        />
        <Reveal>
          <div className="contact-card">
            <div className="contact-grid-lines" aria-hidden="true" />
            <div className="contact-copy">
              <p>
                I&apos;m currently open to junior software engineering and
                full-stack development opportunities. Feel free to contact me
                about a role, collaboration or technical project.
              </p>
              <div className="contact-details">
                <a
                  href={profile.emailHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Mail aria-hidden="true" size={17} />
                  {profile.email}
                </a>
                <span>
                  <MapPin aria-hidden="true" size={17} />
                  {profile.location}
                </span>
                <a href={profile.phoneHref}>
                  <Phone aria-hidden="true" size={17} />
                  {profile.phone}
                </a>
              </div>
            </div>

            <div className="contact-actions">
              <ButtonLink href={profile.emailHref} icon={Mail} external>
                Send Email
              </ButtonLink>
              <ButtonLink
                href={profile.whatsapp}
                variant="secondary"
                icon={SiWhatsapp}
                external
              >
                WhatsApp
              </ButtonLink>
              <ButtonLink
                href={profile.linkedin}
                variant="secondary"
                icon={LinkedInIcon}
                external
              >
                LinkedIn
              </ButtonLink>
              <ButtonLink
                href={profile.github}
                variant="secondary"
                icon={GitHubIcon}
                external
              >
                GitHub
              </ButtonLink>
              <ButtonLink
                href={profile.resume}
                variant="ghost"
                icon={Download}
                external
              >
                Download Resume
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
