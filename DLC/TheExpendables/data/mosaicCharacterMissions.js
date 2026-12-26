export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "vilena-window", universe: "The Expendables", lead: "field", recall: [2, 3],
    heroId: "barney_ross_exp", name: "Barney Ross",
    itemId: "the_expendables_throwing_knife", item: { name: t("Couteau de lancer de Lee Christmas", "Lee Christmas’s throwing knife") },
    source: "DLC/TheExpendables/data/expandedUniverses.js#barney_ross_exp",
    sourceRefs: ["DLC/TheExpendables/data/expandedUniverses.js#barney_ross_exp", "src/game/heroes.js#the_expendables_throwing_knife", "src/game/mosaicPlaceProfiles.js#The Expendables"],
    contentFile: "DLC/TheExpendables/data/mosaicCharacterMissions.js",
    title: t("La dernière navette", "The last shuttle"),
    premise: t("La piste et le port annoncent deux heures de départ.", "The runway and harbour report different departure times."),
    request: t("Rétablis la radio avant de choisir un lieu de rassemblement.", "Restore the radio before you choose a meeting point."),
    dialogue: t("Commence par le repère « Radio du port ». Il faudra comparer ton constat avec la vitrine.", "Start at Harbour radio. Check your findings against the exhibit."),
    clue: t("Le manche porte un numéro de quai et une heure barrée.", "The grip bears a quay number and a crossed-out time."),
    site: field("repair", point(1110, 790, "Radio du port", "Harbour radio"),
      t("Réparer « Radio du port » au repère « Radio du port ».", "Repair the harbour radio at Harbour radio."),
      t("Les deux équipes ont enfin le même horaire.", "Both teams finally have the same timetable.")),
    question: t("Quelle piste suivre pour « La dernière navette » ?", "Which lead should you follow for “The last shuttle”?"),
    paths: [
      route("tower", t("Regrouper les pilotes à la tour", "Assemble the pilots at the tower"),
        t("Itinéraire retenu. Rejoins « Palmiers du tarmac », puis « Remorque de piste » et termine au repère « Tour de la piste ».", "Route chosen. Go to Apron palms, then Apron trailer and finish at Runway tower."),
        t("L’avion peut attendre le dernier groupe.", "The plane can wait for the last group."),
        point(490, 550, "Palmiers du tarmac", "Apron palms"),
        point(1450, 790, "Remorque de piste", "Apron trailer"),
        point(1120, 550, "Tour de la piste", "Runway tower")),
      route("fence", t("Rappeler l’équipe au ponton", "Recall the crew to the jetty"),
        t("Itinéraire retenu. Rejoins « Entrepôt du quai », puis « Bagages du départ » et termine au repère « Grille du ponton ».", "Route chosen. Go to Dock warehouse, then Departure luggage and finish at Jetty fence."),
        t("Le ponton est libre. Les bagages ont suivi.", "The jetty is clear. The luggage caught up."),
        point(1510, 305, "Entrepôt du quai", "Dock warehouse"),
        point(550, 1000, "Bagages du départ", "Departure luggage"),
        point(1480, 550, "Grille du ponton", "Jetty fence"))
    ],
    refused: [t("Couper la radio du port", "Silence the harbour radio"),
      t("La deuxième équipe attend notre confirmation.", "The second team is waiting for confirmation.")]
  });
}
