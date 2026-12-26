export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-meet-the-feebles", universe: "Meet the Feebles", lead: "commission", recall: [3, 1],
    heroId: "heidi_feebles", name: "Heidi",
    itemId: "feebles_sigil", item: { name: t("Microphone de Heidi", "Heidi's Microphone") },
    source: "DLC/MeetTheFeebles/data/expandedUniverses.js#heidi_feebles",
    sourceRefs: ["DLC/MeetTheFeebles/data/expandedUniverses.js#heidi_feebles", "DLC/MeetTheFeebles/data/loreItemOverrides.js#Microphone de Heidi", "src/game/mosaicPlaceProfiles.js#Meet the Feebles"],
    contentFile: "DLC/MeetTheFeebles/data/mosaicCharacterMissions.js",
    title: t("Malle de scène", "Stage trunk"),
    premise: t("La malle chante faux.", "The trunk sings flat."),
    request: t("On hésite entre « Portant des costumes » et « Micro sur pied ». Retrouve la bonne piste.", "We have two leads, Costume rack and Stage microphone. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Malle renforcée ».", "Use the exhibit to pick a lead first. Then head for Reinforced trunk."),
    clue: t("Le micro sent la laine.", "The mic smells woolly."),
    site: field("secure", point(1510, 305, "Fermoir tendu", "Tight clasp"),
      t("Sécuriser « Fermoir tendu » au repère « Malle renforcée ».", "Secure the tight clasp at Reinforced trunk."),
      t("« Fermoir tendu » · La voie est sûre. Les deux itinéraires sont praticables.", "Tight clasp · The way is safe. Both routes are clear.")),
    question: t("Quelle piste suivre pour « Malle de scène » ?", "Which lead should you follow for “Stage trunk”?"),
    paths: [
      route("wardrobe", t("Libérer les costumes", "Free the costumes"),
        t("Itinéraire retenu. Rejoins « Rangée de sièges », puis « Piano droit » et termine au repère « Portant des costumes ».", "Route chosen. Go to Row of seats, then Upright piano and finish at Costume rack."),
        t("Un choriste surgit.", "A singer emerges."),
        point(1300, 380, "Rangée de sièges", "Row of seats"),
        point(510, 550, "Piano droit", "Upright piano"),
        point(820, 550, "Portant des costumes", "Costume rack")),
      route("mic", t("Rendre le micro", "Return the mic"),
        t("Itinéraire retenu. Rejoins « Tabourets hauts », puis « Caméra sur pied » et termine au repère « Micro sur pied ».", "Route chosen. Go to Tall stools, then Tripod camera and finish at Stage microphone."),
        t("Heidi reprend la scène.", "Heidi takes over."),
        point(1280, 780, "Tabourets hauts", "Tall stools"),
        point(470, 1020, "Caméra sur pied", "Tripod camera"),
        point(700, 790, "Micro sur pied", "Stage microphone"))
    ],
    refused: [t("Ignorer le danger", "Ignore the danger"),
      t("Le passage par « Malle renforcée » doit rester sûr.", "The route past Reinforced trunk must stay safe.")]
  });
}
