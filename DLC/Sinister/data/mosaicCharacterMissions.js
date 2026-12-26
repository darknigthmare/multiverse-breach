export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "attic-frames", universe: "Sinister", lead: "commission", recall: [3, 1],
    heroId: "ellison_sinister", name: "Ellison Oswalt",
    itemId: "sinister_sigil", item: { name: t("Bobine Super 8", "Super 8 reel") },
    source: "DLC/Sinister/data/expandedUniverses.js#ellison_sinister",
    sourceRefs: ["DLC/Sinister/data/expandedUniverses.js#ellison_sinister", "src/game/heroes.js#sinister_sigil", "src/game/mosaicPlaceProfiles.js#Sinister"],
    contentFile: "DLC/Sinister/data/mosaicCharacterMissions.js",
    title: t("Le grenier en plein jour", "Daylight in the attic"),
    premise: t("Une lumière traverse le grenier à heure fixe.", "Light crosses the attic at the same time every night."),
    request: t("Ferme le boîtier avant de chercher la source du rayon.", "Seal the canister before you look for the beam’s source."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Bobines de film ».", "Use the exhibit to pick a lead first. Then head for Film reels."),
    clue: t("Le bord du film est voilé sur sept images.", "The edge of the film fogs over for seven frames."),
    site: field("secure", point(1510, 305, "Boîtier de pellicule", "Film canister"),
      t("Sécuriser « Boîtier de pellicule » au repère « Bobines de film ».", "Secure the film canister at Film reels."),
      t("Le boîtier ne laisse plus passer la lumière.", "The canister now keeps the light out.")),
    question: t("Quelle piste suivre pour « Le grenier en plein jour » ?", "Which lead should you follow for “Daylight in the attic”?"),
    paths: [
      route("projector", t("Contrôler le projecteur", "Check the projector"),
        t("Itinéraire retenu. Rejoins « Rangée de sièges », puis « Pendule de palier » et termine au repère « Projecteur du grenier ».", "Route chosen. Go to Row of seats, then Landing clock and finish at Attic projector."),
        t("La minuterie a gardé l’heure du précédent locataire.", "The timer kept the previous tenant’s schedule."),
        point(700, 790, "Rangée de sièges", "Row of seats"),
        point(1280, 780, "Pendule de palier", "Landing clock"),
        point(765, 325, "Projecteur du grenier", "Attic projector")),
      route("trunk", t("Inspecter la malle", "Inspect the trunk"),
        t("Itinéraire retenu. Rejoins « Gramophone à pavillon », puis « Carnet ouvert » et termine au repère « Malle renforcée ».", "Route chosen. Go to Horn gramophone, then Open notebook and finish at Reinforced trunk."),
        t("Le reflet de la serrure donne droit sur le velux.", "The lock reflects the skylight straight back."),
        point(1300, 380, "Gramophone à pavillon", "Horn gramophone"),
        point(470, 1020, "Carnet ouvert", "Open notebook"),
        point(510, 550, "Malle renforcée", "Reinforced trunk"))
    ],
    refused: [t("Dérouler la pellicule au soleil", "Unroll the film in sunlight"),
      t("La lumière effacerait les sept images.", "The light would erase all seven frames.")]
  });
}
