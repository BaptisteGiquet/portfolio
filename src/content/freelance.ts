import type { Language, MediaSlot, PortfolioProject, ProjectAction } from "./types";

export const prototypeSlugs = [
  "les-tunnels-anciens",
  "slot-crawler",
  "the-last-mage-2",
  "the-last-mage-3",
] as const;

export const freelanceProjectOrder = ["trap-testers", ...prototypeSlugs] as const;
export type FreelanceProjectSlug = (typeof freelanceProjectOrder)[number];

export const steamUrl = "https://store.steampowered.com/app/5131730/Trap_Testers/";

type ProjectText = {
  title: string;
  summary: string;
  captions: string[];
};

export const trapTestersContribution = {
  en: "I developed the gameplay systems and handled all aspects of online multiplayer.",
  fr: "J’ai développé les systèmes de gameplay et tout l’aspect multijoueur en ligne.",
} satisfies Record<Language, string>;

const projectDetails: Record<FreelanceProjectSlug, { technologies: string[]; playPath?: string }> = {
  "trap-testers": { technologies: ["Godot", "Multiplayer", "Gameplay systems", "Steam"] },
  "les-tunnels-anciens": { technologies: ["Godot", "GDScript", "2D"], playPath: "play/isaacxmagicka/index.html" },
  "slot-crawler": { technologies: ["Godot", "GDScript", "3D"], playPath: "play/slot-crawler/index.html" },
  "the-last-mage-2": { technologies: ["Godot", "GDScript", "3D", "Shaders"], playPath: "play/the-last-mage-2/index.html" },
  "the-last-mage-3": { technologies: ["Godot", "GDScript", "3D", "VFX"], playPath: "play/the-last-mage-3/index.html" },
};

const copy: Record<Language, Record<FreelanceProjectSlug, ProjectText>> = {
  en: {
    "trap-testers": {
      title: "Trap Testers",
      summary: "Trap Testers is a chaotic multiplayer deathrun where everyone places traps before racing to the finish. Sabotage your friends, dodge their traps, and try to avoid your own.",
      captions: ["Official Trap Testers gameplay trailer", "Four players race through the same course", "Trap placement before the race"],
    },
    "les-tunnels-anciens": {
      title: "IsaacXMagicka",
      summary: "A dungeon crawler that blends the roguelite side of The Binding of Isaac with Magicka’s spellcrafting.",
      captions: ["Grimnir fighting enemies in a dungeon room"],
    },
    "slot-crawler": {
      title: "Slot Crawler",
      summary: "Another dungeon crawler, this time an auto battler where slot machine combinations determine which spells are cast.",
      captions: ["An encounter in the tower with the three spell reels on screen"],
    },
    "the-last-mage-2": {
      title: "The Last Mage 2",
      summary: "A 3D bullet heaven prototype that keeps the slot machine mechanic to generate random spells.",
      captions: ["The first-person view of The Last Mage 2 in the eclipse clearing"],
    },
    "the-last-mage-3": {
      title: "The Last Mage 3",
      summary: "The same idea, with more work on the visuals and a more enclosed arena.",
      captions: ["Spellcasting and enemies inside the tower arena"],
    },
  },
  fr: {
    "trap-testers": {
      title: "Trap Testers",
      summary: "Trap Testers est un deathrun multijoueur chaotique où chacun pose ses pièges avant de foncer vers l'arrivée. Sabote tes amis, évite leurs pièges et essaie de ne pas tomber dans les tiens.",
      captions: ["Bande-annonce officielle de Trap Testers", "Quatre joueurs s’élancent sur le même parcours", "Pose d’un piège avant le départ"],
    },
    "les-tunnels-anciens": {
      title: "IsaacXMagicka",
      summary: "Un dungeon crawler qui mélange l’aspect roguelite de Binding of Isaac et le gameplay de fabrication de sorts de Magicka.",
      captions: ["Grimnir affronte des ennemis dans une salle du donjon"],
    },
    "slot-crawler": {
      title: "Slot Crawler",
      summary: "Un autre dungeon crawler mais cette fois en mode auto battler avec des sorts qui se lancent selon les combinaisons d’une machine à sous.",
      captions: ["Une rencontre dans la tour avec les trois rouleaux de sorts à l’écran"],
    },
    "the-last-mage-2": {
      title: "The Last Mage 2",
      summary: "Prototype en gardant la mécanique de machine à sous pour former des sorts randoms mais dans un contexte de bullet heaven 3D.",
      captions: ["Vue à la première personne dans la clairière de The Last Mage 2"],
    },
    "the-last-mage-3": {
      title: "The Last Mage 3",
      summary: "La même idée mais en travaillant plus sur les visuels et le contexte plus fermé.",
      captions: ["Sorts et ennemis dans l’arène de la tour"],
    },
  },
};

function imageSlot(id: string, source: string, caption: string): MediaSlot {
  return { id, type: "image", aspectRatio: "16 / 9", status: "ready", source, caption };
}

function makeProject(slug: FreelanceProjectSlug, language: Language): PortfolioProject {
  const text = copy[language][slug];
  const french = language === "fr";
  const released = slug === "trap-testers";
  const { technologies, playPath } = projectDetails[slug];
  const mediaSlots: MediaSlot[] = released
    ? [
        {
          id: "trailer",
          type: "video",
          aspectRatio: "16 / 9",
          status: "ready",
          source: "media/trap-testers/trailer.mp4",
          poster: "media/trap-testers/trailer-cover.webp",
          caption: text.captions[0],
        },
        imageSlot("multiplayer", "media/trap-testers/multiplayer.webp", text.captions[1]),
        imageSlot("traps", "media/trap-testers/trap-placement.webp", text.captions[2]),
      ]
    : [imageSlot("gameplay", "media/godot/" + slug + ".webp", text.captions[0])];

  const actions: ProjectAction[] = [];
  if (released) {
    actions.push({
      id: "steam",
      label: french ? "Voir sur Steam" : "View on Steam",
      href: steamUrl,
      kind: "external",
      status: "ready",
      opensInNewTab: true,
    });
  } else if (playPath) {
    actions.push({
      id: "play",
      label: french ? "Jouer dans le navigateur" : "Play in browser",
      href: playPath,
      kind: "build",
      status: "ready",
      opensInNewTab: true,
    });
  }

  return {
    slug,
    title: text.title,
    shortTitle: text.title,
    route: french ? `#/projects/${slug}?lang=fr` : `#/projects/${slug}`,
    visibility: "public",
    category: "original",
    summary: text.summary,
    technologies,
    mediaSlots,
    actions,
    page: {
      template: "original",
      sections: [],
      proof: [],
      improvements: [],
    },
    includeInPreviousNext: true,
  };
}

export function freelanceProjects(language: Language): Record<FreelanceProjectSlug, PortfolioProject> {
  return {
    "trap-testers": makeProject("trap-testers", language),
    "les-tunnels-anciens": makeProject("les-tunnels-anciens", language),
    "slot-crawler": makeProject("slot-crawler", language),
    "the-last-mage-2": makeProject("the-last-mage-2", language),
    "the-last-mage-3": makeProject("the-last-mage-3", language),
  };
}
