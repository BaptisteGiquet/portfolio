import type { ReactNode } from "react";
import { prototypeSlugs, steamUrl, trapTestersContribution } from "./content/freelance";
import type { PortfolioContent } from "./content/types";
import { projectPath, roleHomePath } from "./router";
import "./freelance.css";

const homeCopy = {
  en: {
    role: "Freelance gameplay developer",
    write: "Get in touch",
    release: "Released on Steam · November 6, 2026",
    releaseAlt: "Official Trap Testers Steam capsule",
    steam: "View on Steam",
    caseStudy: "Details & trailer",
    prototypes: "Godot prototypes",
    workflow: "I use AI tools to build quick prototypes and try out gameplay ideas or art directions.",
    unreal: "Unreal Engine work",
    unrealLabel: "Online co-op · Gameplay Ability System · C++",
    unrealSummary: "A co-op hospital emergency room simulator.",
    unrealPortfolio: "Unreal portfolio",
    contact: "Let’s work together",
    contactSummary: "I’m available for game development projects in Godot or Unreal Engine and also open to studio roles.",
  },
  fr: {
    role: "Développeur gameplay freelance",
    write: "Me contacter",
    release: "Sorti sur Steam · 6 novembre 2026",
    releaseAlt: "Capsule officielle de Trap Testers sur Steam",
    steam: "Voir sur Steam",
    caseStudy: "Détails et bande-annonce",
    prototypes: "Prototypes Godot",
    workflow: "J’utilise des outils d’IA pour me permettre de réaliser des prototypes rapides afin de tester des idées de mécanique ou de direction artistique.",
    unreal: "Projet Unreal Engine",
    unrealLabel: "Coop en ligne · Gameplay Ability System · C++",
    unrealSummary: "Un simulateur d’urgences hospitalières en coop",
    unrealPortfolio: "Portfolio Unreal",
    contact: "Travaillons ensemble",
    contactSummary: "Je suis disponible pour des missions de développement de jeux sur Godot ou Unreal Engine et je suis aussi ouvert aux postes en studio.",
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
          <p className="freelance-role">{trapTestersContribution[language]}</p>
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
          src="media/trap-testers/steam-capsule.webp"
          alt={copy.releaseAlt}
          width="460"
          height="215"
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
            const play = project.actions.find((action) => action.id === "play");
            return (
              <article className="freelance-project" key={slug}>
                <a className="freelance-project-image" aria-label={project.title} href={path}>
                  <img src={project.mediaSlots[0].source} alt="" loading="lazy" />
                </a>
                <div className="freelance-project-copy">
                  <h3><a href={path}>{project.title}</a></h3>
                  <p>{project.summary}</p>
                  {play?.href && (
                    <a
                      className="freelance-link"
                      href={play.href}
                      aria-label={play.label + " · " + project.title}
                      rel="noopener"
                      target="_blank"
                    >
                      {play.label} <span aria-hidden="true">↗</span>
                    </a>
                  )}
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
            <div className="freelance-unreal-actions">
              <a className="freelance-link" href={projectPath(unreal.slug, language)}>
                {content.ui.viewProject} <span aria-hidden="true">→</span>
              </a>
              <a className="freelance-link" href={roleHomePath("unreal-engine-programmer", language)}>
                {copy.unrealPortfolio} <span aria-hidden="true">→</span>
              </a>
            </div>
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
        </div>
      </footer>
    </>
  );
}
