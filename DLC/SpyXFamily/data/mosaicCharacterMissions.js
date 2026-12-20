// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "eden-whistle", universe: "Spy x Family", lead: "exhibit", recall: [3, 2],
    heroId: "loid_forger", name: "Loid Forger",
    itemId: "sxf_spy_watch", item: { name: t("Montre espion Twilight", "Twilight Spy Watch") },
    source: "DLC/SpyXFamily/data/expandedUniverses.js#loid_forger",
    sourceRefs: ["DLC/SpyXFamily/data/expandedUniverses.js#loid_forger", "DLC/SpyXFamily/data/expandedUniverses.js#sxf_spy_watch",
      "src/game/mosaicPlaceProfiles.js#Spy x Family"],
    contentFile: "DLC/SpyXFamily/data/mosaicCharacterMissions.js",
    title: t("Une minute de récréation", "One minute of recess"),
    premise: t("Deux sonneries décalées interrompent la partie de ballon dans la cour d’Eden.", "Two bells ringing out of sync interrupt a ball game in Eden’s courtyard."),
    request: t("Synchronise le retour en classe sans désigner de fautif.", "Get everyone back to class together without blaming anyone."),
    dialogue: t("La balle a fait trois rebonds entre les sonneries. C’est trop long pour un écho.", "The ball bounced three times between bells. That’s too long for an echo."),
    clue: t("La trotteuse montre que les intervalles sont réguliers.", "The second hand shows the intervals are constant."),
    site: field("secure", point(1480, 550, "Pendule de la cour", "Courtyard clock"),
      t("Bloquer la seconde sonnerie.", "Hold the second bell."),
      t("Une minuterie de gymnastique commande le même carillon.", "A gym timer runs the same chime.")),
    question: t("Quel trajet rendre aux élèves ?", "Which way should the pupils go?"),
    paths: [
      route("gym", t("Faire rentrer les équipes par le gymnase.", "Bring the teams in through the gym."),
        t("Le filet est rangé à temps pour la reprise des cours.", "The net is packed away before class resumes."),
        t("Le professeur m’a demandé de revenir pour le tournoi.", "The teacher invited me back for the tournament."),
        point(1480, 790, "Filet", "Net"),
        point(1300, 680, "Banc", "Bench"),
        point(1100, 550, "Gymnase", "Gym")),
      route("garden", t("Faire passer la classe sous les arcades.", "Lead the class under the arches."),
        t("Les deux rangs se rejoignent devant le hall.", "Both lines meet outside the hall."),
        t("Personne n’a perdu de point pour retard. C’est déjà ça.", "Nobody lost points for being late. That’s a start."),
        point(1510, 305, "Arbres", "Trees"),
        point(505, 285, "Haie", "Hedge"),
        point(820, 550, "Hall", "Hall"))
    ],
    refused: [t("Punir l’équipe qui joue encore.", "Punish the team still playing."),
      t("Elle a suivi la seule sonnerie audible depuis le filet.", "They followed the only bell audible by the net.")]
  });
}
