import { ArrowUp, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "@/components/ui/BrandIcons";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div className="footer-identity">
          <div>
            <strong>{profile.name}</strong>
            <p>{profile.title}</p>
          </div>
        </div>

        <div className="footer-links" aria-label="Social links">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chawket Odeh on GitHub"
          >
            <GitHubIcon aria-hidden="true" size={18} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chawket Odeh on LinkedIn"
          >
            <LinkedInIcon aria-hidden="true" size={18} />
          </a>          <a
            href={profile.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chawket Odeh on Instagram"
          >
            <InstagramIcon aria-hidden="true" size={18} />
          </a>
          <a
            href={profile.emailHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Email ${profile.name} with Gmail`}
          >
            <Mail aria-hidden="true" size={18} />
          </a>
        </div>

        <p className="footer-note">
          &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
      </div>
      <a className="floating-hire" href="#contact" aria-label="Go to contact section">
        Contact me
      </a>
      <a className="back-to-top" href="#home" aria-label="Back to top" title="Back to top">
        <ArrowUp aria-hidden="true" size={20} />
      </a>
    </footer>
  );
}
