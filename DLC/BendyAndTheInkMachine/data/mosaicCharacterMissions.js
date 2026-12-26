export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-bendy-and-the-ink-machine", universe: "Bendy and the Ink Machine", lead: "commission", recall: [3, 1],
    heroId: "bendy_ink_machine_henry", name: "Henry Stein",
    itemId: "bendy_ink_machine_gent_pipe", item: { name: t("Tuyau Gent", "Gent Pipe") },
    source: "DLC/BendyAndTheInkMachine/data/canonRosterWavePartG.js#Henry Stein",
    sourceRefs: ["DLC/BendyAndTheInkMachine/data/canonRosterWavePartG.js#Henry Stein", "DLC/BendyAndTheInkMachine/data/canonRosterWavePartG.js#Gent Pipe", "src/game/mosaicPlaceProfiles.js#Bendy and the Ink Machine"],
    contentFile: "DLC/BendyAndTheInkMachine/data/mosaicCharacterMissions.js",
    title: t("Encre fugitive", "Runaway ink"),
    premise: t("Un dessin quitte la feuille.", "A drawing leaves paper."),
    request: t("On hésite entre « Arrivée d’encre » et « Dernières épreuves ». Retrouve la bonne piste.", "We have two leads, Ink feed and Final proofs. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Presse à encre ».", "Use the exhibit to pick a lead first. Then head for Ink press."),
    clue: t("Les traces remontent.", "Tracks lead upwards."),
    site: field("secure", point(990, 335, "Plaque tachée", "Stained plate"),
      t("Sécuriser « Plaque tachée » au repère « Presse à encre ».", "Secure the stained plate at Ink press."),
      t("« Plaque tachée » · La voie est sûre. Les deux itinéraires sont praticables.", "Stained plate · The way is safe. Both routes are clear.")),
    question: t("Quelle piste suivre pour « Encre fugitive » ?", "Which lead should you follow for “Runaway ink”?"),
    paths: [
      route("supply", t("Fermer l’arrivée", "Shut the feed"),
        t("Itinéraire retenu. Rejoins « Stock de papier », puis « Table de calque » et termine au repère « Arrivée d’encre ».", "Route chosen. Go to Paper store, then Tracing table and finish at Ink feed."),
        t("La silhouette sèche.", "The shape dries."),
        point(1300, 380, "Stock de papier", "Paper store"),
        point(410, 545, "Table de calque", "Tracing table"),
        point(765, 325, "Arrivée d’encre", "Ink feed")),
      route("sheets", t("Réimprimer le cadre", "Reprint the frame"),
        t("Itinéraire retenu. Rejoins « Bobine sur son support », puis « Tabouret du dessinateur » et termine au repère « Dernières épreuves ».", "Route chosen. Go to Mounted reel, then Artist’s stool and finish at Final proofs."),
        t("Le dessin rentre.", "The drawing returns."),
        point(1480, 550, "Bobine sur son support", "Mounted reel"),
        point(1080, 1040, "Tabouret du dessinateur", "Artist’s stool"),
        point(550, 1000, "Dernières épreuves", "Final proofs"))
    ],
    refused: [t("Ignorer le danger", "Ignore the danger"),
      t("Le passage par « Presse à encre » doit rester sûr.", "The route past Ink press must stay safe.")]
  });
}
