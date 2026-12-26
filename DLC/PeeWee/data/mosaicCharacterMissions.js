export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "red-bicycle", universe: "Pee-wee", lead: "commission", recall: [3, 1],
    heroId: "peewee_herman", name: "Pee-wee Herman",
    itemId: "pee_wee_sigil", item: { name: t("Vélo rouge", "Red bicycle") },
    source: "DLC/PeeWee/data/expandedUniverses.js#peewee_herman",
    sourceRefs: ["DLC/PeeWee/data/expandedUniverses.js#peewee_herman", "src/game/heroes.js#pee_wee_sigil", "src/game/mosaicPlaceProfiles.js#Pee-wee"],
    contentFile: "DLC/PeeWee/data/mosaicCharacterMissions.js",
    title: t("Une sonnette pour deux", "A bell for two"),
    premise: t("Une bicyclette invisible répond à chaque coup de sonnette.", "An invisible bicycle answers every ring."),
    request: t("Prends la sonnette de secours et trouve sa jumelle.", "Take the spare bell and find its twin."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Boîte à outils ».", "Use the exhibit to pick a lead first. Then head for Toolbox."),
    clue: t("Le guidon a deux petits anneaux de peinture écaillée.", "Two little rings of paint have worn off the handlebar."),
    site: field("recover", point(510, 550, "Sonnette à ressort", "Spring bell"),
      t("Récupérer « Sonnette à ressort » au repère « Boîte à outils ».", "Collect the spring bell at Toolbox."),
      t("La sonnette de secours joue une note plus grave.", "The spare bell has a lower pitch."), "rotor"),
    question: t("Quelle piste suivre pour « Une sonnette pour deux » ?", "Which lead should you follow for “A bell for two”?"),
    paths: [
      route("bike", t("Remonter la sonnette sur le vélo", "Refit the bicycle bell"),
        t("Itinéraire retenu. Rejoins « Boîte aux lettres », puis « Horloge de jeu » et termine au repère « Bicyclette rouge ».", "Route chosen. Go to Letter box, then Game timer and finish at Red bicycle."),
        t("Un coup pour partir et deux pour rentrer.", "One ring to leave and two to come home."),
        point(1280, 780, "Boîte aux lettres", "Letter box"),
        point(470, 1020, "Horloge de jeu", "Game timer"),
        point(765, 325, "Bicyclette rouge", "Red bicycle")),
      route("wheels", t("Essayer les roues de rechange", "Test the spare wheels"),
        t("Itinéraire retenu. Rejoins « Tabourets hauts », puis « Gramophone à pavillon » et termine au repère « Roues de rechange ».", "Route chosen. Go to Tall stools, then Horn gramophone and finish at Spare wheels."),
        t("La roue libre imitait ma sonnette. Elle vient avec moi.", "The freewheel copied my bell. It’s coming with me."),
        point(1300, 380, "Tabourets hauts", "Tall stools"),
        point(1510, 305, "Gramophone à pavillon", "Horn gramophone"),
        point(700, 790, "Roues de rechange", "Spare wheels"))
    ],
    refused: [t("Remiser le vélo", "Put the bicycle away"),
      t("On a besoin du vélo pour entendre les deux sons.", "We need the bike to hear both sounds.")]
  });
}
