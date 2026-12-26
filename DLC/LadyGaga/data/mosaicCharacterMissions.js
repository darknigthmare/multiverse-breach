export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-lady-gaga", universe: "Lady Gaga", lead: "field", recall: [2, 3],
    heroId: "gaga_avatar", name: "Gaga Avatar",
    itemId: "lady_gaga_sigil", item: { name: t("Disco Stick", "Disco Stick") },
    source: "DLC/LadyGaga/data/expandedUniverses.js#gaga_avatar",
    sourceRefs: ["DLC/LadyGaga/data/expandedUniverses.js#gaga_avatar", "DLC/LadyGaga/data/loreItemOverrides.js#Disco Stick", "src/game/mosaicPlaceProfiles.js#Lady Gaga"],
    contentFile: "DLC/LadyGaga/data/mosaicCharacterMissions.js",
    title: t("Pluie disco", "Disco rain"),
    premise: t("Une averse coupe la scène.", "Rain splits the stage."),
    request: t("Vérifie la piste « Goutte rose » et reviens me raconter ce que tu as vu.", "Check the “Pink drop” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Fontaine de la place ». Il faudra comparer ton constat avec la vitrine.", "Start at Plaza fountain. Check your findings against the exhibit."),
    clue: t("Le bâton capte la pluie.", "The stick catches rain."),
    site: field("recover", point(820, 550, "Goutte rose", "Pink drop"),
      t("Récupérer « Goutte rose » au repère « Fontaine de la place ».", "Collect the pink drop at Plaza fountain."),
      t("« Goutte rose » · Objet en main. Transporte-le jusqu’au dernier repère.", "Pink drop · Carry this item to the last landmark."), "lamp"),
    question: t("Quelle piste suivre pour « Pluie disco » ?", "Which lead should you follow for “Disco rain”?"),
    paths: [
      route("orb", t("Colorer l’anneau", "Tint the ring"),
        t("Itinéraire retenu. Rejoins « Anneau cyan », puis « Harpe des pluies » et termine au repère « Anneau rose ».", "Route chosen. Go to Cyan ring, then Rain harp and finish at Pink ring."),
        t("Un halo apparaît.", "A halo appears."),
        point(1120, 790, "Anneau cyan", "Cyan ring"),
        point(490, 550, "Harpe des pluies", "Rain harp"),
        point(550, 1000, "Anneau rose", "Pink ring")),
      route("harp-east", t("Éclairer les gouttières", "Light the gutters"),
        t("Itinéraire retenu. Rejoins « Flèche violette », puis « Degrés de l’est » et termine au repère « Orgue des gouttières ».", "Route chosen. Go to Violet spire, then East steps and finish at Downspout organ."),
        t("Les tuyaux scintillent.", "Pipes sparkle."),
        point(1480, 550, "Flèche violette", "Violet spire"),
        point(1460, 790, "Degrés de l’est", "East steps"),
        point(1300, 380, "Orgue des gouttières", "Downspout organ"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Goutte rose » doit arriver à destination.", "The pink drop must reach its destination.")]
  });
}
