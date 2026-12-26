export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-dead-space", universe: "Dead Space", lead: "field", recall: [2, 3],
    heroId: "isaac", name: "Isaac Clarke",
    itemId: "plasma_cutter_item", item: { name: t("Cutter Plasma", "Industrial Plasma Cutter") },
    source: "DLC/DeadSpace/data/wardrobeOriginals.js#isaac",
    sourceRefs: ["DLC/DeadSpace/data/wardrobeOriginals.js#isaac", "DLC/DeadSpace/data/heroes.js#plasma_cutter_item", "src/game/mosaicPlaceProfiles.js#Dead Space"],
    contentFile: "DLC/DeadSpace/data/mosaicCharacterMissions.js",
    title: t("Vide partiel", "Partial vacuum"),
    premise: t("Le sas aspire les outils.", "The lock sucks tools away."),
    request: t("Vérifie la piste « Anneau du sas » et reviens me raconter ce que tu as vu.", "Check the “Airlock ring” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Couronne de serrage ». Il faudra comparer ton constat avec la vitrine.", "Start at Clamp ring. Check your findings against the exhibit."),
    clue: t("Un joint rompu.", "A torn seal."),
    site: field("repair", point(505, 285, "Anneau du sas", "Airlock ring"),
      t("Réparer « Anneau du sas » au repère « Couronne de serrage ».", "Repair the airlock ring at Clamp ring."),
      t("« Anneau du sas » · Le mécanisme repart.", "Airlock ring · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Vide partiel » ?", "Which lead should you follow for “Partial vacuum”?"),
    paths: [
      route("block", t("Bloquer le battant", "Block the hatch"),
        t("Itinéraire retenu. Rejoins « Banc de vérins », puis « Ancrage intérieur du sas » et termine au repère « Butée du sas ».", "Route chosen. Go to Piston bank, then Inner airlock anchor and finish at Airlock stop."),
        t("La pression remonte.", "Pressure rises."),
        point(1120, 550, "Banc de vérins", "Piston bank"),
        point(1340, 740, "Ancrage intérieur du sas", "Inner airlock anchor"),
        point(1480, 790, "Butée du sas", "Airlock stop")),
      route("cutter", t("Couper le cycle", "Stop the cycle"),
        t("Itinéraire retenu. Rejoins « Poste de pilotage », puis « Table d’extraction » et termine au repère « Coupe-circuit ».", "Route chosen. Go to Cockpit, then Mining console and finish at Circuit breaker."),
        t("Isaac récupère ses outils.", "Isaac recovers tools."),
        point(490, 550, "Poste de pilotage", "Cockpit"),
        point(820, 550, "Table d’extraction", "Mining console"),
        point(1300, 380, "Coupe-circuit", "Circuit breaker"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Couronne de serrage » reste fragile.", "The mechanism at Clamp ring is still fragile.")]
  });
}
