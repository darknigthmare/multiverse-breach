// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "ibis-spur", universe: "Dino Crisis", lead: "field", recall: [1, 2],
    heroId: "regina", name: "Regina",
    itemId: "plug_tool",
    item: { name: t("Prise de clé Ibis Island", "Ibis Island Key Plug"),
      inspection: t("Comparer les encoches de la prise de clé d’Ibis Island avec celles du sas.", "Match the notches on the Ibis Island key plug to the ones on the airlock.") },
    source: "DLC/DinoCrisis/data/heroes.js#regina",
    sourceRefs: ["DLC/DinoCrisis/data/heroes.js#regina",
      "DLC/DinoCrisis/data/heroes.js#plug_tool",
      "src/game/mosaicPlaceProfiles.js#Dino Crisis"],
    contentFile: "DLC/DinoCrisis/data/mosaicCharacterMissions.js",
    title: t("Trois doigts dans le béton", "Three toes in the concrete"),
    premise: t("À Ibis Island, une piste à trois doigts coupe le trajet prévu pour évacuer le bunker 03.", "On Ibis Island a trail of three-toed prints cuts across the evacuation route from Bunker 03."),
    request: t("Il me faut un passage où faire sortir les blessés sur une civière.", "Find me a way out wide enough for a stretcher."),
    dialogue: t("Les gouttes de pluie remplissent les grandes empreintes. Dans les petites, l’eau déborde déjà.", "The big prints are filling with rain. The little ones are already overflowing."),
    clue: t("La prise rouge commande un seul feu à la fois. Deux équipes attendent de savoir où se rejoindre.", "The red plug powers one light at a time. Two teams are waiting for a meeting point."),
    site: field("recover", point(1100, 550, "Feu du bunker 03", "Bunker 03 lamp"),
      t("Décrocher le feu de rassemblement du volet blindé.", "Unhook the rally light from the armored shutter."),
      t("La lentille porte deux marques, une pour le ravin et une pour le ponton.", "The lens has two marks, one for the ravine and one for the pier."), "lamp"),
    question: t("Sur quelle voie regrouper les équipes ?", "Where should the teams meet?"),
    paths: [
      route("ravine", t("Signaler la rampe du ravin.", "Light the ravine ramp."),
        t("Les traces bifurquent avant la commande du ravin. Les roues de la civière passent sur le béton sec.", "The tracks turn away before the ravine controls. The stretcher wheels stay on dry concrete."),
        t("Je vois les deux équipes au bout de la rampe. Je ferme la marche.", "Both teams are at the end of the ramp. I’ll bring up the rear."),
        point(765, 325, "Relais", "Relay"),
        point(560, 580, "Voiture lacérée", "Slashed car"),
        point(510, 760, "Commande du ravin", "Ravine controls")),
      route("pier", t("Guider les brancardiers vers le ponton.", "Guide the stretcher team to the pier."),
        t("Le halo révèle une voie étroite entre la clôture et la centrale du ponton.", "The beam reveals a narrow lane between the fence and the pier generator."),
        t("Le premier blessé est à bord. Laisse la lampe ici pour le second passage.", "The first casualty is aboard. Leave the light for the second trip."),
        point(1110, 790, "Clôture", "Fence"),
        point(1080, 1040, "Échangeur", "Heat exchanger"),
        point(550, 1000, "Centrale du ponton", "Pier generator"))
    ],
    refused: [t("Suivre les petites empreintes.", "Follow the small tracks."),
      t("La profondeur des traces ne dit rien sur la distance qui nous sépare de l’animal.", "The depth of a track can’t tell us how far away the animal is.")]
  });
}
