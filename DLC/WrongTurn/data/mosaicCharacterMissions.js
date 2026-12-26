export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "off-trail", universe: "Wrong Turn", lead: "field", recall: [2, 3],
    heroId: "jessie_wrongturn", name: "Jessie Burlingame",
    itemId: "wrong_turn_sigil", item: { name: t("Piège en fil barbelé", "Barbed wire trap") },
    source: "DLC/WrongTurn/data/expandedUniverses.js#jessie_wrongturn",
    sourceRefs: ["DLC/WrongTurn/data/expandedUniverses.js#jessie_wrongturn", "src/game/heroes.js#wrong_turn_sigil", "src/game/mosaicPlaceProfiles.js#Wrong Turn"],
    contentFile: "DLC/WrongTurn/data/mosaicCharacterMissions.js",
    title: t("La fourche invisible", "The hidden fork"),
    premise: t("La piste du sous-bois revient à la voiture abandonnée.", "The path through the trees loops back to the abandoned car."),
    request: t("Marque la bifurcation avant qu’on la dépasse encore.", "Mark the fork before we walk past it again."),
    dialogue: t("Commence par le repère « Arbre de la fourche ». Il faudra comparer ton constat avec la vitrine.", "Start at Fork tree. Check your findings against the exhibit."),
    clue: t("Un bout de ruban orange est resté sur le fil.", "Orange ribbon is still caught on the wire."),
    site: field("beacon", point(1480, 550, "Ruban de randonnée", "Trail ribbon"),
      t("Poser « Ruban de randonnée » au repère « Arbre de la fourche ».", "Place the trail ribbon at Fork tree."),
      t("Le ruban signale la branche qui quitte la route.", "The ribbon marks the trail away from the road.")),
    question: t("Quelle piste suivre pour « La fourche invisible » ?", "Which lead should you follow for “The hidden fork”?"),
    paths: [
      route("firewatch", t("Monter à la vigie des bois", "Climb to the forest lookout"),
        t("Itinéraire retenu. Rejoins « Sapins du virage », puis « Longue-vue des bois » et termine au repère « Vigie des bois ».", "Route chosen. Go to Bend firs, then Forest telescope and finish at Woods lookout."),
        t("Du haut de la vigie on distingue une deuxième route.", "From the lookout we can see a second road."),
        point(410, 545, "Sapins du virage", "Bend firs"),
        point(1150, 1030, "Longue-vue des bois", "Forest telescope"),
        point(820, 550, "Vigie des bois", "Woods lookout")),
      route("shed", t("Retrouver l’abri des forestiers", "Find the rangers’ shelter"),
        t("Itinéraire retenu. Rejoins « Coupé du chemin », puis « Bivouac de la route » et termine au repère « Abri des forestiers ».", "Route chosen. Go to Trail coupe, then Roadside camp and finish at Ranger shed."),
        t("Une carte sèche nous attendait dans l’abri.", "A dry map was waiting in the shelter."),
        point(1510, 305, "Coupé du chemin", "Trail coupe"),
        point(470, 1020, "Bivouac de la route", "Roadside camp"),
        point(1120, 550, "Abri des forestiers", "Ranger shed"))
    ],
    refused: [t("Suivre les mêmes traces", "Follow the same tracks"),
      t("Ces traces nous ramènent au véhicule.", "Those tracks lead back to the car.")]
  });
}
