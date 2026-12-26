export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-alien-vs-predator", universe: "Alien vs Predator", lead: "exhibit", recall: [1, 2],
    heroId: "lex_avp", name: "Alexa Woods",
    itemId: "avp_plasma_caster", item: { name: t("Canon plasma rituel", "Ritual plasma cannon") },
    source: "DLC/AlienVsPredator/data/expandedUniverses.js#lex_avp",
    sourceRefs: ["DLC/AlienVsPredator/data/expandedUniverses.js#lex_avp", "DLC/AlienVsPredator/data/expandedUniverses.js#avp_plasma_caster", "src/game/mosaicPlaceProfiles.js#Alien vs Predator"],
    contentFile: "DLC/AlienVsPredator/data/mosaicCharacterMissions.js",
    title: t("À chaque dégel", "With every thaw"),
    premise: t("Les murs effacent le chemin du retour.", "Moving walls erase the way back."),
    request: t("Lis la séquence des portes.", "Read the gate sequence."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Pilier des inscriptions ».", "The display case holds a clue. Look for Inscription pillar as well."),
    clue: t("Trois crans marquent la visée.", "Three notches mark the sight."),
    site: field("recover", point(1120, 550, "Miroir de visée", "Sighting mirror"),
      t("Récupérer « Miroir de visée » au repère « Pilier des inscriptions ».", "Collect the sighting mirror at Inscription pillar."),
      t("Trois glyphes se superposent.", "Three glyphs overlap."), "reflector"),
    question: t("Quelle piste suivre pour « À chaque dégel » ?", "Which lead should you follow for “With every thaw”?"),
    paths: [
      route("lock", t("Caler la porte", "Wedge the gate"),
        t("Itinéraire retenu. Rejoins « Tambour de la presse », puis « Contremarches du glacier » et termine au repère « Verrou de la chambre ».", "Route chosen. Go to Press drum, then Glacier steps and finish at Chamber lock."),
        t("Le mécanisme laisse un passage.", "The mechanism leaves a gap."),
        point(560, 580, "Tambour de la presse", "Press drum"),
        point(700, 790, "Contremarches du glacier", "Glacier steps"),
        point(410, 545, "Verrou de la chambre", "Chamber lock")),
      route("seal", t("Déchiffrer le sceau", "Read the seal"),
        t("Itinéraire retenu. Rejoins « Anneau du retour », puis « Pyramide sous la banquise » et termine au repère « Sceau du coude nord ».", "Route chosen. Go to Return ring, then Pyramid beneath the ice and finish at North bend seal."),
        t("Le nord reste ouvert dix secondes.", "North stays open for ten seconds."),
        point(1150, 1030, "Anneau du retour", "Return ring"),
        point(820, 550, "Pyramide sous la banquise", "Pyramid beneath the ice"),
        point(765, 325, "Sceau du coude nord", "North bend seal"))
    ],
    refused: [t("Tirer au hasard", "Fire blindly"),
      t("La glace céderait.", "The ice would give way.")]
  });
}
