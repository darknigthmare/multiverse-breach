export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-wallace-gromit", universe: "Wallace & Gromit", lead: "exhibit", recall: [1, 2],
    heroId: "wallace_gromit_wallace", name: "Wallace",
    itemId: "wallace_gromit_techno_trousers", item: { name: t("Techno-pantalon", "Techno Trousers") },
    source: "DLC/WallaceGromit/data/canonRosterWavePartL.js#Wallace",
    sourceRefs: ["DLC/WallaceGromit/data/canonRosterWavePartL.js#Wallace", "DLC/WallaceGromit/data/canonRosterWavePartL.js#Techno Trousers", "src/game/mosaicPlaceProfiles.js#Wallace & Gromit"],
    contentFile: "DLC/WallaceGromit/data/mosaicCharacterMissions.js",
    title: t("Tartine automatique", "Automatic toast"),
    premise: t("Le pantalon livre le pain.", "Trousers deliver bread."),
    request: t("Rattrape le petit déjeuner avant que le pantalon ne le mange.", "Catch breakfast before those trousers eat it."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Grille-pain Aube mécanique ».", "The display case holds a clue. Look for Mechanical dawn toaster as well."),
    clue: t("Des miettes aux genoux.", "Crumbs on knees."),
    site: field("repair", point(1100, 550, "Levier à pain", "Bread lever"),
      t("Réparer « Levier à pain » au repère « Grille-pain Aube mécanique ».", "Repair the bread lever at Mechanical dawn toaster."),
      t("« Levier à pain » · Le mécanisme repart.", "Bread lever · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Tartine automatique » ?", "Which lead should you follow for “Automatic toast”?"),
    paths: [
      route("kennel", t("Livrer Gromit", "Deliver to Gromit"),
        t("Itinéraire retenu. Rejoins « Étroite façade anglaise en brique rouge, huisseries crème et porte de bois vert », puis « Maison atelier au numéro 62 » et termine au repère « Niche de brique sous de petites ardoises, baie cintrée de bois sombre au centre ».", "Route chosen. Go to Red brick house, then House and workshop at number 62 and finish at Brick kennel."),
        t("Petit déjeuner servi.", "Breakfast served."),
        point(505, 285, "Étroite façade anglaise en brique rouge, huisseries crème et porte de bois vert", "Red brick house"),
        point(765, 325, "Maison atelier au numéro 62", "House and workshop at number 62"),
        point(550, 1000, "Niche de brique sous de petites ardoises, baie cintrée de bois sombre au centre", "Brick kennel")),
      route("grocer", t("Reprendre les courses", "Resume shopping"),
        t("Itinéraire retenu. Rejoins « Roseraie basse le long du trottoir », puis « Tondeuse de fortune au boîtier bleu nuit » et termine au repère « Épicerie de brique à store de toile rayé vert et crème ».", "Route chosen. Go to Sidewalk rose garden, then Blue lawn mower and finish at Striped grocery shop."),
        t("Wallace récupère le fromage.", "Wallace gets cheese."),
        point(1480, 790, "Roseraie basse le long du trottoir", "Sidewalk rose garden"),
        point(1150, 1030, "Tondeuse de fortune au boîtier bleu nuit", "Blue lawn mower"),
        point(1300, 380, "Épicerie de brique à store de toile rayé vert et crème", "Striped grocery shop"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Grille-pain Aube mécanique » reste fragile.", "The mechanism at Mechanical dawn toaster is still fragile.")]
  });
}
