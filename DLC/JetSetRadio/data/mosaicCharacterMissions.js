export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-jet-set-radio", universe: "Jet Set Radio", lead: "field", recall: [2, 3],
    heroId: "jet_set_radio_beat_casque_vert", name: "Beat - casque vert",
    itemId: "jet_set_radio_inline_skates", item: { name: t("Inline Skates", "Inline skates") },
    source: "DLC/JetSetRadio/data/expandedUniverses.js#Jet Set Radio",
    sourceRefs: ["DLC/JetSetRadio/data/expandedUniverses.js#Jet Set Radio", "DLC/JetSetRadio/data/loreItemOverrides.js#Inline Skates", "src/game/mosaicPlaceProfiles.js#Jet Set Radio"],
    contentFile: "DLC/JetSetRadio/data/mosaicCharacterMissions.js",
    title: t("Roulette muette", "Silent wheel"),
    premise: t("Un tag coupe le son du rail.", "A tag mutes the rail."),
    request: t("Rends au grind son rythme.", "Bring back the grind beat."),
    dialogue: t("Commence par le repère « Rambarde à roulettes ». Il faudra comparer ton constat avec la vitrine.", "Start at Grind rail. Check your findings against the exhibit."),
    clue: t("La peinture colle aux roues.", "Paint sticks to the wheels."),
    site: field("repair", point(1150, 1030, "Roulement peint", "Painted bearing"),
      t("Réparer « Roulement peint » au repère « Rambarde à roulettes ».", "Repair the painted bearing at Grind rail."),
      t("Un pochoir amortit le choc.", "A stencil cushions the impact.")),
    question: t("Quelle piste suivre pour « Roulette muette » ?", "Which lead should you follow for “Silent wheel”?"),
    paths: [
      route("ramp", t("Prendre de l’élan", "Build speed"),
        t("Itinéraire retenu. Rejoins « Feu de sortie », puis « Signal du quai » et termine au repère « Rampe des quais ».", "Route chosen. Go to Exit light, then Platform signal and finish at Platform ramp."),
        t("La rampe résonne à nouveau.", "The ramp rings again."),
        point(1480, 550, "Feu de sortie", "Exit light"),
        point(1300, 380, "Signal du quai", "Platform signal"),
        point(550, 1000, "Rampe des quais", "Platform ramp")),
      route("sound", t("Sampler le rail", "Sample the rail"),
        t("Itinéraire retenu. Rejoins « Bus du terminus », puis « Panneau du toit » et termine au repère « Mur du son ».", "Route chosen. Go to Terminal bus, then Rooftop sign and finish at Wall of sound."),
        t("Le quartier reprend le refrain.", "The block joins the chorus."),
        point(1120, 550, "Bus du terminus", "Terminal bus"),
        point(505, 285, "Panneau du toit", "Rooftop sign"),
        point(820, 550, "Mur du son", "Wall of sound"))
    ],
    refused: [t("Effacer le tag", "Erase the tag"),
      t("C’est notre signature.", "That’s our signature.")]
  });
}
