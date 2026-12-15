import { createUniverseHubPlaces } from './mosaicUniversePlaces.js';

// Original City investigation in the reconstructed district. The archive
// display is a point of reference, not a requirement to own the item.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "circuit-window", universe: "Spider: The Video Game", lead: "archive",
    heroId: "cyber_spider_kelly", name: "Dr Kelly", place: createUniverseHubPlaces(),
    itemId: "electro_beam_spider", item: { name: t("Photographie des circuits", "Circuit photograph"),
      inspection: t("Observer le quadrillage au fond de la vitrine de droite.", "Study the grid behind the right-hand display.") },
    source: "DLC/SpiderTheVideoGame/data/expandedUniverses.js#cyber_spider_kelly",
    sourceRefs: ["DLC/SpiderTheVideoGame/data/expandedUniverses.js#cyber_spider_kelly", "DLC/SpiderTheVideoGame/data/expandedUniverses.js#electro_beam_spider",
      "DLC/SpiderTheVideoGame/data/mosaicUniversePlaces.js"],
    contentFile: "DLC/SpiderTheVideoGame/data/mosaicCharacterMissions.js",
    title: t("Le laboratoire sous verre", "The lab beneath glass"),
    premise: t("Un reflet de la paillasse masque le chemin à l’échelle du Dr Kelly.", "A workbench reflection hides the path at Dr Kelly’s scale."),
    request: t("Le plan montre un gouffre. D’ici je vois des traces de pattes sur le verre.", "The map shows a gulf. From here I see footprints on the glass."),
    dialogue: t("Compare la photo d’archive au quadrillage des circuits.", "Compare the archive photograph with the circuit grid."),
    clue: t("Les deux quadrillages sont décalés de la largeur d’une patte.", "The two grids are offset by one foot’s width."),
    site: field("scan", point(550, 1000, "Lame de verre", "Glass slide"),
      t("Observer la lame de verre au ras du sol.", "View the glass slide from ground level."),
      t("Au-dessous, une trace de poussière continue au-delà du faux bord.", "A trail of dust continues beneath the apparent edge.")),
    question: t("Quelle piste reporter sur la carte miniature ?", "Which trail belongs on the miniature map?"),
    paths: [
      route("dust", t("Suivre le chemin de poussière.", "Follow the dust trail."),
        t("Les empreintes contournent le reflet par la gauche.", "The footprints skirt the reflection on the left."),
        t("Ce que tu appelles poussière m’arrive presque aux yeux.", "What you call dust comes almost up to my eyes."),
        point(515, 775, "Empreintes", "Prints"),
        point(410, 545, "Rainure", "Groove"),
        point(505, 285, "Angle du verre", "Glass corner")),
      route("light", t("Suivre le trait de lumière.", "Follow the strip of light."),
        t("La lumière souligne un pont de verre transparent.", "Light picks out a transparent glass bridge."),
        t("Je vois mes huit pattes se refléter dessus.", "I can see all eight of my legs reflected in it."),
        point(980, 790, "Éclat", "Glint"),
        point(1240, 825, "Prisme", "Prism"),
        point(1380, 570, "Pont de verre", "Glass bridge"))
    ],
    refused: [t("Marquer le gouffre infranchissable.", "Mark the gulf impassable."),
      t("Les empreintes continuent de l’autre côté.", "The footprints continue on the far side.")]
  });
}
