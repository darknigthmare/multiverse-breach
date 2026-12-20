// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "motorball-split", universe: "Gunnm", lead: "field", recall: [2, 3],
    heroId: "gally_gunnm", name: "Gally",
    itemId: "gunnm_armor", item: { name: t("Motorball", "Motorball") },
    source: "DLC/Gunnm/data/expandedUniverses.js#gally_gunnm",
    sourceRefs: ["DLC/Gunnm/data/expandedUniverses.js#gally_gunnm", "DLC/Gunnm/data/loreItemOverrides.js#gunnm_armor",
      "src/game/mosaicPlaceProfiles.js#Gunnm"],
    contentFile: "DLC/Gunnm/data/mosaicCharacterMissions.js",
    title: t("Le tour fantôme", "The ghost lap"),
    premise: t("Le tableau donne un tour d’avance à une piste vide.", "The board credits an empty track with a lap."),
    request: t("Cherche ce qui tourne encore sous les stands.", "Find out what’s still turning under the pits."),
    dialogue: t("Je reconnais le son de la balle. Ce cliquetis revient trop vite.", "I know the sound of the ball. That click comes around too fast."),
    clue: t("Les plaques du Motorball laissent une empreinte large. La trace au sol est étroite.", "The Motorball’s plates leave a broad print. The mark on the ground is narrow."),
    site: field("recover", point(820, 550, "Galet du compteur", "Counter roller"),
      t("Extraire le galet sous les stands.", "Pull the roller out from under the pits."),
      t("Le galet tourne encore par inertie après l’arrêt.", "The roller keeps spinning after the stop."), "rotor"),
    question: t("Où installer le galet témoin ?", "Where should the reference roller go?"),
    paths: [
      route("lap", t("Vérifier le temps du virage.", "Check the split at the bend."),
        t("Le virage ne compte que les passages lestés.", "The bend only registers a weighted pass."),
        t("Je peux prendre l’intérieur sans déclencher un second tour.", "I can take the inside line without tripping a second lap."),
        point(620, 570, "Panneau", "Scoreboard"),
        point(505, 285, "Grille", "Grate"),
        point(765, 325, "Virage relevé", "Banked turn")),
      route("pit", t("Isoler le chronomètre des stands.", "Isolate the pit timer."),
        t("Le banc d’essai cesse d’ajouter des tours à la course.", "The test rig stops adding laps to the race."),
        t("Les mécanos peuvent essayer mes roues pendant la manche.", "The crew can test my wheels during the race."),
        point(980, 790, "Sortie des stands", "Pit exit"),
        point(1380, 660, "Projecteurs", "Floodlights"),
        point(1170, 580, "Chronomètres", "Timers"))
    ],
    refused: [t("Effacer tous les temps.", "Clear all times."),
      t("On perdrait aussi les vrais passages.", "We’d lose the real laps too.")]
  });
}
