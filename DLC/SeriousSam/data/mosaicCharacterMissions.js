export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-serious-sam", universe: "Serious Sam", lead: "exhibit", recall: [1, 2],
    heroId: "serious_sam_sam_stone", name: "Sam Stone",
    itemId: "serious_sam_minigun", item: { name: t("Minigun", "Minigun") },
    source: "DLC/SeriousSam/data/canonRosterWavePartK.js#Sam Stone",
    sourceRefs: ["DLC/SeriousSam/data/canonRosterWavePartK.js#Sam Stone", "DLC/SeriousSam/data/canonRosterWavePartK.js#Minigun", "src/game/mosaicPlaceProfiles.js#Serious Sam"],
    contentFile: "DLC/SeriousSam/data/mosaicCharacterMissions.js",
    title: t("Soleil partagé", "Shared sun"),
    premise: t("Deux armées chargent.", "Two armies charge."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Soleil votif ».", "Help me understand what is happening near Votive sun."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Soleil votif ».", "The display case holds a clue. Look for Votive sun as well."),
    clue: t("Le canon chauffe.", "The barrel heats."),
    site: field("recover", point(1480, 550, "Disque solaire", "Sun disc"),
      t("Récupérer « Disque solaire » au repère « Soleil votif ».", "Collect the sun disc at Votive sun."),
      t("« Disque solaire » · Objet en main. Transporte-le jusqu’au dernier repère.", "Sun disc · Carry this item to the last landmark."), "reflector"),
    question: t("Quelle piste suivre pour « Soleil partagé » ?", "Which lead should you follow for “Shared sun”?"),
    paths: [
      route("west", t("Éblouir l’ouest", "Dazzle the west flank"),
        t("Itinéraire retenu. Rejoins « Colonne des roseaux », puis « Bassin du parvis » et termine au repère « Portique occidental ».", "Route chosen. Go to Reed pillar, then Plaza pool and finish at Western portico."),
        t("Sam gagne du temps.", "Sam buys time."),
        point(1300, 380, "Colonne des roseaux", "Reed pillar"),
        point(550, 1000, "Bassin du parvis", "Plaza pool"),
        point(620, 570, "Portique occidental", "Western portico")),
      route("east", t("Illuminer l’est", "Light the east flank"),
        t("Itinéraire retenu. Rejoins « Pylône de la cour », puis « Lotus axial » et termine au repère « Portique oriental ».", "Route chosen. Go to Courtyard pylon, then Central lotus and finish at Eastern gate."),
        t("La porte s’ouvre.", "The gate opens."),
        point(1510, 305, "Pylône de la cour", "Courtyard pylon"),
        point(410, 545, "Lotus axial", "Central lotus"),
        point(990, 335, "Portique oriental", "Eastern gate"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Disque solaire » doit arriver à destination.", "The sun disc must reach its destination.")]
  });
}
