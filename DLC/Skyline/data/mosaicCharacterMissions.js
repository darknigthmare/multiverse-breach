// The local route uses marked waypoints. No display item is consumed.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "blue-glare", universe: "Skyline", lead: "exhibit", recall: [1, 2],
    heroId: "jarrod_skyline", name: "Jarrod",
    itemId: "skyline_blackout_goggles", item: { name: t("Lunettes occultantes", "Blackout goggles") },
    source: "DLC/Skyline/data/expandedUniverses.js#jarrod_skyline",
    sourceRefs: ["DLC/Skyline/data/expandedUniverses.js#jarrod_skyline", "DLC/Skyline/data/canonRosterWavePartA.js#skyline_blackout_goggles", "src/game/mosaicPlaceProfiles.js#Skyline"],
    contentFile: "DLC/Skyline/data/mosaicCharacterMissions.js",
    title: t("L’autre ciel", "The other sky"),
    premise: t("Une colonne bleue se dédouble au-dessus du port.", "A blue column splits in two over the harbour."),
    request: t("Garde les lunettes et cherche un trajet à couvert.", "Keep the goggles on and look for a sheltered route."),
    dialogue: t("La vitrine garde un indice. Regarde aussi du côté de « Jumelles de terrasse ».", "The display case holds a clue. Check Viewing binoculars as well."),
    clue: t("Les lunettes éliminent le reflet sur l’eau.", "The goggles block the reflection off the water."),
    site: field("recover", point(1300, 380, "Filtre ambré", "Amber filter"),
      t("Récupérer « Filtre ambré » au repère « Jumelles de terrasse ».", "Collect the amber filter at Viewing binoculars."),
      t("Tu emportes « Filtre ambré ». La pièce en vitrine reste sur place.", "You take the amber filter. The exhibit stays in its case."), "reflector"),
    question: t("Quelle piste suivre pour « L’autre ciel » ?", "Which lead should you follow for “The other sky”?"),
    paths: [
      route("villa", t("Protéger les fenêtres de la villa", "Shield the villa windows"),
        t("Le trajet passe par « Palmier en bac » et prend fin au repère « Résidence du port ».", "The route passes Terrace palm and ends at Marina residence."),
        t("Le salon est à nouveau dans l’ombre.", "The living room is in shadow again."),
        point(510, 550, "Piscine de la terrasse", "Terrace pool"),
        point(510, 760, "Palmier en bac", "Terrace palm"),
        point(505, 285, "Résidence du port", "Marina residence")),
      route("boat", t("Guider le bateau hors du reflet", "Guide the boat out of the glare"),
        t("Le trajet passe par « Vedette à quai » et prend fin au repère « Voilier de la marina ».", "The route passes Moored launch and ends at Marina sailboat."),
        t("Le pilote reconnaît la jetée.", "The pilot recognises the pier."),
        point(590, 690, "Garde-corps de terrasse", "Terrace railing"),
        point(1150, 1030, "Vedette à quai", "Moored launch"),
        point(700, 790, "Voilier de la marina", "Marina sailboat"))
    ],
    refused: [t("Emporter la pièce de collection.", "Take the exhibit with you."),
      t("La vitrine doit rester intacte. Utilise plutôt « Filtre ambré ».", "The case must stay intact. Use the amber filter instead.")]
  });
}
