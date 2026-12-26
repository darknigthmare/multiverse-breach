export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-starship-troopers", universe: "Starship Troopers", lead: "exhibit", recall: [1, 2],
    heroId: "starship_troopers_1997_johnny_rico", name: "Johnny Rico",
    itemId: "starship_troopers_1997_morita_rifle", item: { name: t("Morita Rifle", "Morita rifle") },
    source: "DLC/StarshipTroopers/data/expandedUniverses.js#Starship Troopers",
    sourceRefs: ["DLC/StarshipTroopers/data/expandedUniverses.js#Starship Troopers", "DLC/StarshipTroopers/data/canonRosterWavePartK.js#Morita Rifle", "src/game/mosaicPlaceProfiles.js#Starship Troopers"],
    contentFile: "DLC/StarshipTroopers/data/mosaicCharacterMissions.js",
    title: t("Extraction à pied", "On foot"),
    premise: t("Le sol bouge sous la section.", "Ground shifts beneath the squad."),
    request: t("Guide les survivants.", "Guide survivors."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Fragment de fuselage ».", "The display case holds a clue. Look for Fuselage scrap as well."),
    clue: t("La crosse est fendue.", "The stock is split."),
    site: field("recover", point(1150, 1030, "Feu de détresse", "Rescue light"),
      t("Récupérer « Feu de détresse » au repère « Fragment de fuselage ».", "Collect the rescue light at Fuselage scrap."),
      t("Des casques émergent du sable.", "Helmets rise from sand."), "lamp"),
    question: t("Quelle piste suivre pour « Extraction à pied » ?", "Which lead should you follow for “On foot”?"),
    paths: [
      route("shuttle", t("Rappeler la navette", "Recall the lander"),
        t("Itinéraire retenu. Rejoins « Dents du versant sud », puis « Nid de la plaine » et termine au repère « Navette de débarquement ».", "Route chosen. Go to South ridge teeth, then Plain nest and finish at Landing shuttle."),
        t("La soute accueille les blessés.", "The hold takes the wounded."),
        point(1450, 790, "Dents du versant sud", "South ridge teeth"),
        point(505, 285, "Nid de la plaine", "Plain nest"),
        point(820, 550, "Navette de débarquement", "Landing shuttle")),
      route("spire", t("Gagner le plateau", "Reach the plateau"),
        t("Itinéraire retenu. Rejoins « Cratère de ponte », puis « Coque de pierre » et termine au repère « Flèche du plateau ».", "Route chosen. Go to Egg crater, then Stone shell and finish at Plateau spire."),
        t("Le roc résiste aux tunnels.", "Stone holds against tunnels."),
        point(550, 1000, "Cratère de ponte", "Egg crater"),
        point(1380, 660, "Coque de pierre", "Stone shell"),
        point(1510, 305, "Flèche du plateau", "Plateau spire"))
    ],
    refused: [t("Camper sur place", "Camp here"),
      t("Le sol est creux.", "The ground is hollow.")]
  });
}
