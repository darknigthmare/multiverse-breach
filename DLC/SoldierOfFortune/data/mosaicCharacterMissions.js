export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-soldier-of-fortune", universe: "Soldier of Fortune", lead: "exhibit", recall: [1, 2],
    heroId: "soldier_of_fortune_john_mullins", name: "John Mullins",
    itemId: "soldier_of_fortune_shop_goggles", item: { name: t("Lunettes nocturnes de The Shop", "Shop Night-Vision Goggles") },
    source: "DLC/SoldierOfFortune/data/canonRosterWavePartF.js#John Mullins",
    sourceRefs: ["DLC/SoldierOfFortune/data/canonRosterWavePartF.js#John Mullins", "DLC/SoldierOfFortune/data/canonRosterWavePartF.js#Lunettes nocturnes de The Shop", "src/game/mosaicPlaceProfiles.js#Soldier of Fortune"],
    contentFile: "DLC/SoldierOfFortune/data/mosaicCharacterMissions.js",
    title: t("Quai obscur", "Dark platform"),
    premise: t("Le tunnel reste noir.", "The tunnel stays dark."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Mât des directions ».", "Help me understand what is happening near Signpost."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Mât des directions ».", "The display case holds a clue. Look for Signpost as well."),
    clue: t("Les lunettes verdissent.", "Goggles glow green."),
    site: field("recover", point(1280, 780, "Sonde nocturne", "Night probe"),
      t("Récupérer « Sonde nocturne » au repère « Mât des directions ».", "Collect the night probe at Signpost."),
      t("« Sonde nocturne » · Objet en main. Transporte-le jusqu’au dernier repère.", "Night probe · Carry this item to the last landmark."), "probe"),
    question: t("Quelle piste suivre pour « Quai obscur » ?", "Which lead should you follow for “Dark platform”?"),
    paths: [
      route("tunnel", t("Écouter le tunnel", "Listen below"),
        t("Itinéraire retenu. Rejoins « Réverbère de quartier », puis « Aubette de rue » et termine au repère « Entrée du tunnel ».", "Route chosen. Go to Street lantern, then Street booth and finish at Tunnel mouth."),
        t("Un train approche.", "A train approaches."),
        point(1510, 305, "Réverbère de quartier", "Street lantern"),
        point(1460, 790, "Aubette de rue", "Street booth"),
        point(820, 550, "Entrée du tunnel", "Tunnel mouth")),
      route("train", t("Repérer la rame", "Locate the train"),
        t("Itinéraire retenu. Rejoins « Banc à lattes », puis « Bouche d’aération » et termine au repère « Rame du quai ».", "Route chosen. Go to Slatted bench, then Air vent and finish at Platform train."),
        t("Le quai se dégage.", "The platform clears."),
        point(470, 1020, "Banc à lattes", "Slatted bench"),
        point(490, 550, "Bouche d’aération", "Air vent"),
        point(1300, 380, "Rame du quai", "Platform train"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Sonde nocturne » doit arriver à destination.", "The night probe must reach its destination.")]
  });
}
