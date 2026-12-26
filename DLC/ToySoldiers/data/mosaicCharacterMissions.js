export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-toy-soldiers", universe: "Toy Soldiers", lead: "field", recall: [2, 3],
    heroId: "tin_commander", name: "Tin Commander",
    itemId: "toy_soldiers_sigil", item: { name: t("Clé de remontage", "Wind-up Key") },
    source: "DLC/ToySoldiers/data/expandedUniverses.js#tin_commander",
    sourceRefs: ["DLC/ToySoldiers/data/expandedUniverses.js#tin_commander", "DLC/ToySoldiers/data/loreItemOverrides.js#Cle de remontage", "src/game/mosaicPlaceProfiles.js#Toy Soldiers"],
    contentFile: "DLC/ToySoldiers/data/mosaicCharacterMissions.js",
    title: t("Bataille de table", "Table battle"),
    premise: t("Le blindé se coince.", "The tank sticks."),
    request: t("Vérifie la piste « Trappe miniature » et reviens me raconter ce que tu as vu.", "Check the “Toy hatch” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Trappe du poste ». Il faudra comparer ton constat avec la vitrine.", "Start at Post hatch. Check your findings against the exhibit."),
    clue: t("La clé plie.", "The key bends."),
    site: field("recover", point(1480, 550, "Trappe miniature", "Toy hatch"),
      t("Récupérer « Trappe miniature » au repère « Trappe du poste ».", "Collect the toy hatch at Post hatch."),
      t("« Trappe miniature » · Objet en main. Transporte-le jusqu’au dernier repère.", "Toy hatch · Carry this item to the last landmark."), "brace"),
    question: t("Quelle piste suivre pour « Bataille de table » ?", "Which lead should you follow for “Table battle”?"),
    paths: [
      route("tank", t("Remonter le blindé", "Wind the tank"),
        t("Itinéraire retenu. Rejoins « Concertina », puis « Hangar miniature » et termine au repère « Blindé de collection ».", "Route chosen. Go to Coils of barbed wire, then Model hangar and finish at Model tank."),
        t("Les roues avancent.", "Wheels roll."),
        point(1480, 790, "Concertina", "Coils of barbed wire"),
        point(820, 550, "Hangar miniature", "Model hangar"),
        point(510, 550, "Blindé de collection", "Model tank")),
      route("drums", t("Dégager le dépôt", "Clear the depot"),
        t("Itinéraire retenu. Rejoins « Abri de table », puis « Carte de campagne » et termine au repère « Dépôt de carburant ».", "Route chosen. Go to Tabletop shelter, then Campaign map and finish at Fuel depot."),
        t("Le convoi passe.", "Convoy crosses."),
        point(1120, 550, "Abri de table", "Tabletop shelter"),
        point(980, 790, "Carte de campagne", "Campaign map"),
        point(550, 1000, "Dépôt de carburant", "Fuel depot"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Trappe miniature » doit arriver à destination.", "The toy hatch must reach its destination.")]
  });
}
