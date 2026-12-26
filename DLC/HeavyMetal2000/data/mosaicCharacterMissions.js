// The local route uses marked waypoints. No display item is consumed.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "eden-hoist", universe: "Heavy Metal 2000", lead: "commission", recall: [3, 1],
    heroId: "julie_hm2000", name: "Julie",
    itemId: "heavy_metal_2000_sigil", item: { name: t("Épée de Julie", "Julie’s sword") },
    source: "DLC/HeavyMetal2000/data/expandedUniverses.js#julie_hm2000",
    sourceRefs: ["DLC/HeavyMetal2000/data/expandedUniverses.js#julie_hm2000", "src/game/heroes.js#heavy_metal_2000_sigil", "src/game/mosaicPlaceProfiles.js#Heavy Metal 2000"],
    contentFile: "DLC/HeavyMetal2000/data/mosaicCharacterMissions.js",
    title: t("Le poids d’Eden", "The weight of Eden"),
    premise: t("Une charge oubliée oscille au-dessus des rails.", "A forgotten load rocks above the rails."),
    request: t("Personne ne passe tant que cette charge se balance.", "Nobody crosses while that load is swinging."),
    dialogue: t("Choisis d’abord une piste grâce à la vitrine. Tu pourras ensuite partir de « Levier des rails ».", "Use the exhibit to pick a lead first. Then set out from Track lever."),
    clue: t("La lame reflète un éclat venu de la soute.", "The blade catches a glint from the hold."),
    site: field("recover", point(490, 580, "Goupille du treuil", "Hoist pin"),
      t("Récupérer « Goupille du treuil » au repère « Levier des rails ».", "Collect the hoist pin at Track lever."),
      t("Tu emportes « Goupille du treuil ». La pièce en vitrine reste sur place.", "You take the hoist pin. The exhibit stays in its case."), "brace"),
    question: t("Quelle piste suivre pour « Le poids d’Eden » ?", "Which lead should you follow for “The weight of Eden”?"),
    paths: [
      route("winch", t("Ramener le crochet au treuil", "Return the hook to the hoist"),
        t("Le trajet passe par « Puits d’aération » et prend fin au repère « Treuil du puits ».", "The route passes Vent shaft and ends at Pit winch."),
        t("La benne touche enfin le sol de la mine.", "The skip finally touches the mine floor."),
        point(490, 790, "Conteneur du minerai", "Ore container"),
        point(1480, 550, "Puits d’aération", "Vent shaft"),
        point(1300, 380, "Treuil du puits", "Pit winch")),
      route("hold", t("Dégager la soute", "Clear the cargo hold"),
        t("Le trajet passe par « Convoyeur haut » et prend fin au repère « Citadelle d’Odin ».", "The route passes Upper conveyor and ends at Odin’s citadel."),
        t("Le chariot trouve sa voie sous le chargement.", "The cart finds its way under the load."),
        point(1420, 790, "Pilier de cristal", "Crystal pylon"),
        point(765, 325, "Convoyeur haut", "Upper conveyor"),
        point(820, 550, "Citadelle d’Odin", "Odin’s citadel"))
    ],
    refused: [t("Emporter la pièce de collection.", "Take the exhibit with you."),
      t("La vitrine doit rester intacte. Utilise plutôt « Goupille du treuil ».", "The case must stay intact. Use the hoist pin instead.")]
  });
}
