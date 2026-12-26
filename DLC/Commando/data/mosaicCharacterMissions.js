// The local route uses marked waypoints. No display item is consumed.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "island-water", universe: "Commando", lead: "commission", recall: [3, 1],
    heroId: "john_matrix_commando", name: "John Matrix",
    itemId: "commando_launcher", item: { name: t("Lance-roquettes M202 FLASH", "M202 FLASH launcher") },
    source: "DLC/Commando/data/expandedUniverses.js#john_matrix_commando",
    sourceRefs: ["DLC/Commando/data/expandedUniverses.js#john_matrix_commando", "src/game/heroes.js#commando_launcher", "src/game/mosaicPlaceProfiles.js#Commando"],
    contentFile: "DLC/Commando/data/mosaicCharacterMissions.js",
    title: t("Le bassin tari", "The dry pool"),
    premise: t("Le bassin de la villa se vide à chaque sonnerie.", "The villa pool drains every time the bell rings."),
    request: t("Retrouve la branche du canal qui mène encore à la maison.", "Find the branch of the channel that still leads to the house."),
    dialogue: t("Choisis d’abord une piste grâce à la vitrine. Tu pourras ensuite partir de « Fontaine du jardin ».", "Use the exhibit to pick a lead first. Then set out from Garden fountain."),
    clue: t("La photo de la vitrine montre l’ancien tracé du jardin.", "The exhibit photo shows the former garden paths."),
    site: field("recover", point(1480, 790, "Clef de fontaine", "Fountain key"),
      t("Récupérer « Clef de fontaine » au repère « Fontaine du jardin ».", "Collect the fountain key at Garden fountain."),
      t("Tu emportes « Clef de fontaine ». La pièce en vitrine reste sur place.", "You take the fountain key. The exhibit stays in its case."), "brace"),
    question: t("Quelle piste suivre pour « Le bassin tari » ?", "Which lead should you follow for “The dry pool”?"),
    paths: [
      route("gazebo", t("Rétablir la fontaine du kiosque", "Restore the gazebo fountain"),
        t("Le trajet passe par « Urne du jardin » et prend fin au repère « Pavillon à deux arches ».", "The route passes Garden urn and ends at Twin-arched pavilion."),
        t("Les palmes se reflètent de nouveau dans le bassin.", "The palm leaves are mirrored in the pool again."),
        point(1510, 305, "Massif de fleurs roses", "Pink flowering shrub"),
        point(410, 545, "Urne du jardin", "Garden urn"),
        point(505, 285, "Pavillon à deux arches", "Twin-arched pavilion")),
      route("villa", t("Ouvrir l’arrivée de la villa", "Open the villa inlet"),
        t("Le trajet passe par « Perron de pierre » et prend fin au repère « Villa de l’île ».", "The route passes Garden steps and ends at Island villa."),
        t("La citerne alimente de nouveau la cour.", "The cistern is feeding the courtyard again."),
        point(470, 1020, "Bosquet de palmiers", "Twin palms"),
        point(1560, 985, "Perron de pierre", "Garden steps"),
        point(820, 550, "Villa de l’île", "Island villa"))
    ],
    refused: [t("Emporter la pièce de collection.", "Take the exhibit with you."),
      t("La vitrine doit rester intacte. Utilise plutôt « Clef de fontaine ».", "The case must stay intact. Use the fountain key instead.")]
  });
}
