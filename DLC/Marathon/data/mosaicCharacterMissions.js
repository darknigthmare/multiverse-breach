export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-marathon", universe: "Marathon", lead: "commission", recall: [3, 1],
    heroId: "marathon_classic_security_officer", name: "UESC Marathon Security Officer",
    itemId: "marathon_classic_ma75b", item: { name: t("Fusil d’assaut MA-75B", "MA-75B Assault Rifle") },
    source: "DLC/Marathon/data/canonRosterWavePartF.js#UESC Marathon Security Officer",
    sourceRefs: ["DLC/Marathon/data/canonRosterWavePartF.js#UESC Marathon Security Officer", "DLC/Marathon/data/canonRosterWavePartF.js#Fusil d’assaut MA-75B", "src/game/mosaicPlaceProfiles.js#Marathon"],
    contentFile: "DLC/Marathon/data/mosaicCharacterMissions.js",
    title: t("Transit UESC", "UESC transfer"),
    premise: t("Le transfert boucle.", "Transfer loops."),
    request: t("On hésite entre « Terminal central » et « Sas de navette ». Retrouve la bonne piste.", "We have two leads, Central terminal and Shuttle airlock. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Téléporteur ».", "Use the exhibit to pick a lead first. Then head for Teleporter."),
    clue: t("Un tir enregistré deux fois.", "One shot logged twice."),
    site: field("repair", point(1300, 380, "Anneau de phase", "Phase ring"),
      t("Réparer « Anneau de phase » au repère « Téléporteur ».", "Repair the phase ring at Teleporter."),
      t("« Anneau de phase » · Le mécanisme repart.", "Phase ring · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Transit UESC » ?", "Which lead should you follow for “UESC transfer”?"),
    paths: [
      route("terminal", t("Consulter le terminal", "Read the terminal"),
        t("Itinéraire retenu. Rejoins « Faisceau de transfert », puis « Station de régulation » et termine au repère « Terminal central ».", "Route chosen. Go to Transfer beam, then Control station and finish at Central terminal."),
        t("L’IA signale un doublon.", "AI flags a duplicate."),
        point(1100, 550, "Faisceau de transfert", "Transfer beam"),
        point(490, 550, "Station de régulation", "Control station"),
        point(820, 550, "Terminal central", "Central terminal")),
      route("airlock", t("Rejoindre la navette", "Reach the shuttle"),
        t("Itinéraire retenu. Rejoins « Conduites basses », puis « Interrupteur de sas » et termine au repère « Sas de navette ».", "Route chosen. Go to Lower pipes, then Airlock switch and finish at Shuttle airlock."),
        t("Un passager revient.", "A passenger returns."),
        point(1150, 1030, "Conduites basses", "Lower pipes"),
        point(1380, 660, "Interrupteur de sas", "Airlock switch"),
        point(1480, 550, "Sas de navette", "Shuttle airlock"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Téléporteur » reste fragile.", "The mechanism at Teleporter is still fragile.")]
  });
}
