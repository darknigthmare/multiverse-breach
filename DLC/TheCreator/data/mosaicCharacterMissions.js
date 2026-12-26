export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "rice-memory", universe: "The Creator", lead: "exhibit", recall: [1, 2],
    heroId: "joshua_taylor_creator", name: "Joshua Taylor",
    itemId: "the_creator_simulant_core", item: { name: t("Noyau mémoire de simulant", "Simulant memory core") },
    source: "DLC/TheCreator/data/expandedUniverses.js#joshua_taylor_creator",
    sourceRefs: ["DLC/TheCreator/data/expandedUniverses.js#joshua_taylor_creator", "src/game/heroes.js#the_creator_simulant_core", "src/game/mosaicPlaceProfiles.js#The Creator"],
    contentFile: "DLC/TheCreator/data/mosaicCharacterMissions.js",
    title: t("Le tour de l’eau", "The water’s turn"),
    premise: t("La roue saute une dent à chaque passage du radeau.", "The wheel skips a tooth whenever the raft goes by."),
    request: t("Porte cette aube là où le canal change de niveau.", "Take this paddle to where the canal changes level."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Pompe du canal ».", "The display case holds a clue. Look for Canal pump as well."),
    clue: t("Un souvenir montre deux lignes d’eau sur les pilotis.", "A memory shows two waterlines on the stilts."),
    site: field("recover", point(410, 545, "Aube de rechange", "Spare paddle"),
      t("Récupérer « Aube de rechange » au repère « Pompe du canal ».", "Collect the spare paddle at Canal pump."),
      t("La pièce porte l’empreinte d’un roseau.", "A reed left its imprint on the part."), "rotor"),
    question: t("Quelle piste suivre pour « Le tour de l’eau » ?", "Which lead should you follow for “The water’s turn”?"),
    paths: [
      route("weir", t("Rétablir le débit des cultures", "Restore the irrigation flow"),
        t("Itinéraire retenu. Rejoins « Jeunes pousses », puis « Roue d’irrigation » et termine au repère « Vanne des cultures ».", "Route chosen. Go to Rice seedlings, then Irrigation wheel and finish at Water gate."),
        t("La dernière parcelle reçoit de nouveau de l’eau.", "Water reaches the far plot again."),
        point(700, 790, "Jeunes pousses", "Rice seedlings"),
        point(1300, 380, "Roue d’irrigation", "Irrigation wheel"),
        point(820, 550, "Vanne des cultures", "Water gate")),
      route("house", t("Remonter la petite roue des pilotis", "Restore the wheel under the house"),
        t("Itinéraire retenu. Rejoins « Abri des champs », puis « Bouquet de palmiers » et termine au repère « Maison sur pilotis ».", "Route chosen. Go to Field hut, then Palm grove and finish at Stilt house."),
        t("La maison peut de nouveau moudre sa récolte.", "The house can mill its own harvest again."),
        point(1150, 1030, "Abri des champs", "Field hut"),
        point(1480, 550, "Bouquet de palmiers", "Palm grove"),
        point(505, 285, "Maison sur pilotis", "Stilt house"))
    ],
    refused: [t("Assécher la rizière", "Drain the paddy"),
      t("Les jeunes pousses ont encore besoin d’eau.", "The seedlings still need water.")]
  });
}
