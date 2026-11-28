import type { Language, MediaSlot, PortfolioProject } from "./types";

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
  overview: string;
  role: string;
  points: string[];
  captions: string[];
};

const projectDetails = {
  "trap-testers": { technologies: ["Godot", "Multiplayer", "Gameplay systems", "Steam"] },
  "les-tunnels-anciens": { technologies: ["Godot", "GDScript", "2D"] },
  "slot-crawler": { technologies: ["Godot", "GDScript", "3D"] },
  "the-last-mage-2": { technologies: ["Godot", "GDScript", "3D", "Shaders"] },
  "the-last-mage-3": { technologies: ["Godot", "GDScript", "3D", "VFX"] },
} satisfies Record<FreelanceProjectSlug, { technologies: string[] }>;

const copy: Record<Language, Record<FreelanceProjectSlug, ProjectText>> = {
  en: {
    "trap-testers": {
      title: "Trap Testers",
      summary: "An online party game for up to eight players. Place traps, then race through a course that everyone has sabotaged.",
      overview: "Trap Testers is a Godot game I made with a teammate as Very Serious Games. We released it on Steam on November 6, 2026. Each round goes from picking and placing traps to a physics-based race for the finish.",
      role: "I wrote the game code and built the gameplay systems and online multiplayer. My teammate designed the levels and interfaces.",
      points: [
        "Round flow, trap selection and placement, scoring, and the race to the finish.",
        "Character movement and trap interactions in a physics-based 3D game.",
        "Online multiplayer for up to eight players, with a server browser and shared match state.",
      ],
      captions: ["Official Trap Testers gameplay trailer", "Four players race through the same course", "Trap placement before the race"],
    },
    "les-tunnels-anciens": {
      title: "Les Tunnels anciens",
      summary: "A top-down dungeon crawler where you combine elements in real time to change the spell you cast.",
      overview: "Grimnir descends into a pixel-art dungeon, learns a second element at an altar and explores connected rooms on the way to the larval queen.",
      role: "I built this Godot prototype with AI assistance to test whether spell combinations stay easy to use under pressure.",
      points: [
        "Two element inputs within a timing window prepare a combined spell that stays ready between casts.",
        "The first floor connects encounters, secrets, shops and a boss through a seeded layout.",
      ],
      captions: ["Grimnir fighting enemies in a dungeon room"],
    },
    "slot-crawler": {
      title: "Slot Crawler",
      summary: "A first-person dungeon crawler where three slot reels determine the spells you cast in automatic combat.",
      overview: "Explore a procedural 3D tower one tile at a time. Each spell roll combines an element, a form and an affix. Equipment and reel upgrades change what you can roll as you climb.",
      role: "I used AI-assisted iteration to bring exploration, combat and progression together in one playable prototype.",
      points: [
        "Procedural floors with choices at intersections and movement between encounters.",
        "Three configurable reels drive mana costs, spell effects, and combat modifiers.",
        "Run progression includes equipment, levels, shops and a local save.",
      ],
      captions: ["An encounter in the tower with the three spell reels on screen"],
    },
    "the-last-mage-2": {
      title: "The Last Mage 2",
      summary: "A first-person wave-defense prototype built around a three-reel staff and a moonlit forest clearing.",
      overview: "Defend the bastion from waves of enemies. Each draw of the Staffomizer resolves into a spell and an extra effect. The Godot project also contains a separate arena in an eclipse-lit clearing.",
      role: "I built the Godot prototype with AI assistance to test the spell system in first person and iterate on the visual direction in-engine.",
      points: [
        "Wave combat and an elemental draw system in a first-person prototype.",
        "A separate eclipse arena with pixelated textures, animated haze and spell lighting.",
      ],
      captions: ["The first-person view of The Last Mage 2 in the eclipse clearing"],
    },
    "the-last-mage-3": {
      title: "The Last Mage 3",
      summary: "A first-person arena prototype with randomized spells and item choices between enemy waves.",
      overview: "Defend a tower room with the Staffomizer. Its first two reels decide the spell and the third adds an effect. Between waves, a vendor offers a choice of three items.",
      role: "I used AI-assisted development to iterate on spell interactions, enemy waves, item synergies and effects in Godot.",
      points: [
        "Order-sensitive elemental recipes, with a third element that modifies the result.",
        "Item choices can change spell behavior or weight the reels toward specific elements.",
        "Enemy waves, persistent item discoveries and a stylized pixelated 3D presentation.",
      ],
      captions: ["Spellcasting and enemies inside the tower arena"],
    },
  },
  fr: {
    "trap-testers": {
      title: "Trap Testers",
      summary: "Un jeu multijoueur en ligne jusqu’à huit. Chacun pose des pièges avant de courir sur le parcours que tout le monde a saboté.",
      overview: "J’ai développé Trap Testers sur Godot avec un coéquipier au sein de Very Serious Games. Le jeu est sorti sur Steam le 6 novembre 2026. Chaque manche commence par le choix et la pose des pièges, puis les joueurs s’élancent dans une course où la physique fait partie du jeu.",
      role: "J’ai écrit le code du jeu et développé les systèmes de gameplay et le multijoueur en ligne. Mon coéquipier a conçu les niveaux et les interfaces.",
      points: [
        "Déroulement des manches, choix et placement des pièges, score et course jusqu’à l’arrivée.",
        "Déplacements des personnages et interactions physiques avec les pièges en 3D.",
        "Multijoueur en ligne jusqu’à huit joueurs, avec liste de serveurs et synchronisation de l’état des parties.",
      ],
      captions: ["Bande-annonce officielle de Trap Testers", "Quatre joueurs s’élancent sur le même parcours", "Pose d’un piège avant le départ"],
    },
    "les-tunnels-anciens": {
      title: "Les Tunnels anciens",
      summary: "Un dungeon crawler en vue de dessus où l’on combine des éléments en temps réel pour changer de sort.",
      overview: "Grimnir descend dans des galeries en pixel art, acquiert un deuxième élément à un autel et explore les salles jusqu’à la reine larvaire.",
      role: "J’ai développé ce prototype Godot avec l’aide de l’IA pour vérifier que les combinaisons de sorts restent faciles à utiliser au milieu d’un combat.",
      points: [
        "Deux éléments saisis dans une courte fenêtre préparent un sort combiné, qui reste équipé entre les lancers.",
        "L’étage relie combats, secrets, boutiques et boss dans un plan généré à partir d’une graine.",
      ],
      captions: ["Grimnir affronte des ennemis dans une salle du donjon"],
    },
    "slot-crawler": {
      title: "Slot Crawler",
      summary: "Un dungeon crawler en vue subjective où trois rouleaux composent les sorts lors de combats automatiques.",
      overview: "On explore une tour 3D procédurale case par case. Chaque tirage associe un élément, une forme et un affixe. L’équipement et les améliorations des rouleaux font évoluer les tirages au fil de l’ascension.",
      role: "J’ai utilisé l’IA pour itérer rapidement et réunir exploration, combat et progression dans un prototype jouable.",
      points: [
        "Étages procéduraux avec choix de direction aux intersections et déplacement entre les rencontres.",
        "Trois rouleaux configurables qui déterminent les coûts en mana, les sorts et leurs effets.",
        "Progression en partie avec équipement, niveaux, boutiques et sauvegarde locale.",
      ],
      captions: ["Une rencontre dans la tour avec les trois rouleaux de sorts à l’écran"],
    },
    "the-last-mage-2": {
      title: "The Last Mage 2",
      summary: "Un prototype de défense en vue subjective, avec un bâton à trois rouleaux et une clairière sous une éclipse.",
      overview: "On défend le bastion contre des vagues d’ennemis. Chaque tirage du Staffomizer produit un sort et un effet supplémentaire. Le projet Godot contient aussi une arène distincte, située dans une clairière éclairée par une éclipse.",
      role: "J’ai développé ce prototype Godot avec l’aide de l’IA pour tester les sorts en vue subjective et itérer sur la direction visuelle dans le moteur.",
      points: [
        "Vagues d’ennemis et tirages élémentaires dans un prototype en vue subjective.",
        "Arène de la clairière avec textures pixélisées, brume animée et éclairage réactif aux sorts.",
      ],
      captions: ["Vue à la première personne dans la clairière de The Last Mage 2"],
    },
    "the-last-mage-3": {
      title: "The Last Mage 3",
      summary: "Un prototype d’arène en vue subjective, avec des sorts aléatoires et des choix d’objets entre les vagues.",
      overview: "On défend la dernière salle d’une tour avec le Staffomizer. Les deux premiers rouleaux déterminent le sort et le troisième ajoute un effet. Entre deux vagues, un intendant propose trois objets.",
      role: "J’ai utilisé l’IA pour accélérer les itérations sur les sorts, les vagues d’ennemis, les synergies d’objets et les effets dans Godot.",
      points: [
        "Recettes élémentaires sensibles à l’ordre du tirage, avec un troisième élément qui modifie le résultat.",
        "Objets capables de modifier un sort ou de favoriser certains éléments sur les rouleaux.",
        "Vagues d’ennemis, découverte persistante des objets et rendu 3D pixélisé.",
      ],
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

  return {
    slug,
    title: text.title,
    shortTitle: text.title,
    route: french ? `#/projects/${slug}?lang=fr` : `#/projects/${slug}`,
    visibility: "public",
    category: "original",
    summary: text.summary,
    technologies: projectDetails[slug].technologies,
    mediaSlots,
    actions: [{
      id: released ? "steam" : "github",
      label: released ? (french ? "Voir sur Steam" : "View on Steam") : (french ? "Voir sur GitHub" : "View on GitHub"),
      href: released ? steamUrl : "https://github.com/BaptisteGiquet/" + slug,
      kind: "external",
      status: "ready",
      opensInNewTab: true,
    }],
    page: {
      template: "original",
      overview: text.overview,
      roleScope: text.role,
      sections: [{
        title: french ? "Mon travail sur le projet" : "My work on the project",
        body: text.role,
        points: text.points,
        mediaSlotId: released ? "traps" : undefined,
      }],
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
