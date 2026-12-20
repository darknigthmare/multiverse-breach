// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "bullet-mirage", universe: "Sword Art Online: Gun Gale Online", lead: "exhibit", recall: [3, 2],
    heroId: "sinon_ggo", name: "Sinon",
    itemId: "optical_camouflage_ggo", item: { name: t("Camouflage optique GGO", "GGO Optical Camouflage") },
    source: "DLC/SwordArtOnlineGunGaleOnline/data/requestedUniverseWave.js#sinon_ggo",
    sourceRefs: ["DLC/SwordArtOnlineGunGaleOnline/data/requestedUniverseWave.js#sinon_ggo", "DLC/SwordArtOnlineGunGaleOnline/data/requestedUniverseWave.js#optical_camouflage_ggo",
      "src/game/mosaicPlaceProfiles.js#Sword Art Online: Gun Gale Online"],
    contentFile: "DLC/SwordArtOnlineGunGaleOnline/data/mosaicCharacterMissions.js",
    title: t("La silhouette fixe", "The still silhouette"),
    premise: t("Une silhouette immobile occupe deux positions dans les ruines du Bullet of Bullets.", "A motionless figure holds two positions in the Bullet of Bullets ruins."),
    request: t("Vérifie ce que le mirage fait au classement.", "Check what the mirage does to the standings."),
    dialogue: t("La silhouette de gauche disparaît quand le vent soulève le sable.", "The figure on the left vanishes when the wind kicks up sand."),
    clue: t("La doublure du camouflage reproduit les reflets des panneaux de piste.", "The camouflage lining mirrors the course signs."),
    site: field("recover", point(820, 550, "Plaque du viaduc", "Overpass plate"),
      t("Récupérer la plaque réfléchissante.", "Collect the reflective plate."),
      t("La plaque renvoie deux fois le même numéro de dossard.", "The plate reflects the same bib number twice."), "reflector"),
    question: t("Quel angle documenter pour les arbitres ?", "Which angle should the referees see?"),
    paths: [
      route("road", t("Suivre la lumière jusqu’au taxi.", "Trace the glare to the taxi."),
        t("Le pare-brise retourne un numéro inversé.", "The windshield sends back a reversed number."),
        t("Les arbitres ont les deux angles. Le joueur garde sa place.", "The referees have both angles. The player keeps their place."),
        point(1100, 550, "Bretelle", "Slip road"),
        point(1300, 380, "Étal", "Stall"),
        point(1480, 550, "Taxi", "Taxi")),
      route("dune", t("Placer le témoin au bord du cratère.", "Set the marker by the crater."),
        t("Le sable recouvre la plaque et le double disparaît.", "Sand covers the plate and the double vanishes."),
        t("La prochaine manche pourra se jouer même en pleine tempête.", "The next round can run even in a sandstorm."),
        point(820, 790, "Avenue", "Avenue"),
        point(980, 790, "Dune", "Dune"),
        point(1150, 1030, "Cratère", "Crater"))
    ],
    refused: [t("Éliminer les deux inscriptions.", "Disqualify both entries."),
      t("Il n’y a qu’une personne derrière ce numéro.", "There’s only one player behind that number.")]
  });
}
