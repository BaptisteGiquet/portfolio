import type { ReactNode } from "react";
import { prototypeSlugs, steamUrl } from "./content/freelance";
import type { PortfolioContent } from "./content/types";
import { projectPath, roleHomePath } from "./router";
import "./freelance.css";

const homeCopy = {
  en: {
    role: "Freelance gameplay developer",
    write: "Get in touch",
    release: "Released on Steam · November 6, 2026",
    releaseAlt: "Trap Testers characters dodging a lava trap",
    steam: "View on Steam",
    caseStudy: "Case study & trailer",
    featuredWork: "Gameplay code, game systems and online multiplayer. My teammate designed the levels and interfaces.",
    prototypes: "Godot prototypes",
    workflow: "I use AI to speed up implementation and iteration, then playtest and adjust the systems in Godot. Each prototype tests a different approach to combat or spellcasting.",
    unreal: "Unreal Engine work",
    unrealLabel: "Online co-op · Gameplay Ability System · C++",
    unrealSummary: "An online co-op emergency room simulator with server-authoritative gameplay, patient AI and a CommonUI frontend.",
    contact: "Let’s work together",
    contactSummary: "I’m available for freelance gameplay work in Godot or Unreal Engine and open to studio roles.",
    github: "Code on GitHub",
    githubProfile: "GitHub profile",
  },
  fr: {
    role: "Développeur gameplay freelance",
    write: "Me contacter",
    release: "Sorti sur Steam · 6 novembre 2026",
    releaseAlt: "Les personnages de Trap Testers esquivent un piège de lave",
    steam: "Voir sur Steam",
    caseStudy: "Détails et bande-annonce",
    featuredWork: "J’ai développé le code, les systèmes de gameplay et le multijoueur en ligne. Mon coéquipier a conçu les niveaux et les interfaces.",
    prototypes: "Prototypes Godot",
    workflow: "J’utilise l’IA pour accélérer l’implémentation et les itérations, puis je teste et ajuste les systèmes dans Godot. Chaque prototype explore une mécanique de combat ou de sorts différente.",
    unreal: "Projet Unreal Engine",
    unrealLabel: "Coop en ligne · Gameplay Ability System · C++",
    unrealSummary: "Un simulateur d’urgences en coop, avec un gameplay piloté par le serveur, une IA pour les patients et une interface CommonUI.",
    contact: "Travaillons ensemble",
    contactSummary: "Je suis disponible pour des missions freelance en gameplay sur Godot ou Unreal Engine et ouvert aux postes en studio.",
    github: "Code sur GitHub",
    githubProfile: "Profil GitHub",
  },
};

export function FreelanceHeader({
  content,
  languageToggle,
}: {
  content: PortfolioContent;
  languageToggle: ReactNode;
}) {
  const copy = homeCopy[content.language];
  return (
    <header className="freelance-header">
      <a className="freelance-name" href={roleHomePath(content.roleVariant, content.language)}>
        {content.siteProfile.name}
      </a>
      <div className="freelance-header-actions">
        {languageToggle}
        <a className="freelance-header-contact" href={"mailto:" + content.siteProfile.contact.email}>
          {copy.write} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}

export function FreelanceHome({ content }: { content: PortfolioContent }) {
  const copy = homeCopy[content.language];
  const { siteProfile, projectRegistry, language } = content;
  const flagship = projectRegistry["trap-testers"];
  const unreal = projectRegistry["hospital-flow"];

  return (
    <>
      <section className="freelance-intro">
        <h1>{copy.role}<span>Godot &amp; Unreal Engine</span></h1>
        <p>{siteProfile.positioning}</p>
      </section>

      <section className="freelance-feature" aria-labelledby="featured-title">
        <div className="freelance-feature-copy">
          <p className="freelance-feature-release">{copy.release}</p>
          <h2 id="featured-title">{flagship.title}</h2>
          <p>{flagship.summary}</p>
          <p className="freelance-role">{copy.featuredWork}</p>
          <div className="freelance-feature-actions">
            <a className="freelance-button freelance-button-primary" href={steamUrl}>
              {copy.steam} <span aria-hidden="true">↗</span>
            </a>
            <a className="freelance-button" href={projectPath(flagship.slug, language)}>
              {copy.caseStudy}
            </a>
          </div>
        </div>
        <img
          className="freelance-feature-image"
          src="media/trap-testers/cover.webp"
          alt={copy.releaseAlt}
          width="1600"
          height="517"
          fetchPriority="high"
        />
      </section>

      <section className="freelance-section" aria-labelledby="godot-title">
        <div className="freelance-section-heading">
          <h2 id="godot-title">{copy.prototypes}</h2>
          <p>{copy.workflow}</p>
        </div>
        <div className="freelance-grid">
          {prototypeSlugs.map((slug) => {
            const project = projectRegistry[slug];
            const path = projectPath(slug, language);
            return (
              <article className="freelance-project" key={slug}>
                <a className="freelance-project-image" aria-label={project.title} href={path}>
                  <img src={project.mediaSlots[0].source} alt="" loading="lazy" />
                </a>
                <div className="freelance-project-copy">
                  <h3><a href={path}>{project.title}</a></h3>
                  <p>{project.summary}</p>
                  <a
                    className="freelance-link"
                    href={project.actions[0].href}
                    aria-label={copy.github + " · " + project.title}
                  >
                    {copy.github} <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="freelance-section" aria-labelledby="unreal-title">
        <div className="freelance-section-heading">
          <h2 id="unreal-title">{copy.unreal}</h2>
        </div>
        <article className="freelance-unreal">
          <a
            className="freelance-project-image"
            aria-label={unreal.title}
            href={projectPath(unreal.slug, language)}
          >
            <img src="media/hospital-flow/portfolio-cover.webp" alt="" loading="lazy" />
          </a>
          <div className="freelance-unreal-copy">
            <p className="freelance-unreal-label">{copy.unrealLabel}</p>
            <h3>{unreal.title}</h3>
            <p>{copy.unrealSummary}</p>
            <a className="freelance-link" href={projectPath(unreal.slug, language)}>
              {content.ui.viewProject} <span aria-hidden="true">→</span>
            </a>
          </div>
        </article>
      </section>

      <footer className="freelance-footer">
        <div>
          <h2>{copy.contact}</h2>
          <p>{copy.contactSummary}</p>
        </div>
        <div className="freelance-footer-links">
          <a className="freelance-link" href={"mailto:" + siteProfile.contact.email}>
            {siteProfile.contact.email}
          </a>
          <a className="freelance-link" href="https://github.com/BaptisteGiquet">
            {copy.githubProfile} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </footer>
    </>
  );
}
