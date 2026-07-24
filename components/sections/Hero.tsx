import { ArrowDown, ArrowRight } from "lucide-react";
import { profile } from "@/data/portfolio";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { HeroPhotoMotion } from "@/components/ui/HeroPhotoMotion";
import { Reveal } from "@/components/ui/Reveal";
import { TypingHeroTitle } from "@/components/ui/TypingHeroTitle";

export function Hero() {
  return (
    <section id="home" className="hero-section" aria-labelledby="hero-title">
      <div className="shell hero-grid">
        <div className="hero-copy">
          <Reveal>
            <div className="availability-badge">
              <i aria-hidden="true" />
              <span>Available for opportunities</span>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <p className="hero-eyebrow">Hello, I&apos;m Chawket Odeh</p>
          </Reveal>

          <Reveal delay={0.12} y={28}>
            <TypingHeroTitle />
          </Reveal>

          <Reveal delay={0.18}>
            <p className="hero-lede">
              I build responsive web applications, reliable REST APIs and
              production-ready digital platforms using React, Next.js, Node.js
              and modern databases.
            </p>
            <p className="hero-location">
              Software Engineering graduate based in Sousse, Tunisia.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="hero-actions">
              <ButtonLink href="#projects" icon={ArrowRight}>
                View My Work
              </ButtonLink>
              <ButtonLink href={profile.resume} variant="secondary" external>
                Download Resume
              </ButtonLink>
              <a href="#contact" className="hero-text-link">
                Let&apos;s Talk <ArrowRight aria-hidden="true" size={16} />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="hero-socials" aria-label="Social profiles">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Chawket Odeh on GitHub"
              >
                <GitHubIcon aria-hidden="true" size={18} />
                GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Chawket Odeh on LinkedIn"
              >
                <LinkedInIcon aria-hidden="true" size={18} />
                LinkedIn
              </a>              <a
                href={profile.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Chawket Odeh on Instagram"
              >
                <InstagramIcon aria-hidden="true" size={18} />
                Instagram
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal className="hero-visual-wrap" delay={0.16} y={16}>
          <HeroPhotoMotion />
        </Reveal>
      </div>

      <a
        href="#about"
        className="scroll-cue"
        aria-label="Scroll to about section"
      >
        <span>Scroll to explore</span>
        <ArrowDown aria-hidden="true" size={15} />
      </a>
    </section>
  );
}
