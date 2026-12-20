// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "bebop-needle", universe: "Cowboy Bebop", lead: "field", recall: [2, 1],
    heroId: "jet_black", name: "Jet Black",
    itemId: "bebop_bounty_file",
    item: { name: t("Dossier de prime du Bebop", "Bebop Bounty File"),
      inspection: t("Comparer le numéro du jeton à celui du dossier de prime exposé.", "Match the token number to the bounty file on display.") },
    source: "DLC/CowboyBebop/data/requestedUniverseWave.js#jet_black",
    sourceRefs: ["DLC/CowboyBebop/data/requestedUniverseWave.js#jet_black",
      "DLC/CowboyBebop/data/requestedUniverseWave.js#bebop_bounty_file",
      "src/game/mosaicPlaceProfiles.js#Cowboy Bebop"],
    contentFile: "DLC/CowboyBebop/data/mosaicCharacterMissions.js",
    title: t("La prime en face B", "Bounty on the B-side"),
    premise: t("Le jukebox du hangar joue le même solo depuis l’arrivée du Bebop. Chaque reprise débite le compte du bord.", "The hangar jukebox has repeated the same solo since the Bebop docked. Each encore comes out of the ship’s account."),
    request: t("Je refuse de payer trois fois pour un solo de huit mesures. Retrouve la première pièce.", "I’m not paying three times for an eight-bar solo. Find that first coin."),
    dialogue: t("Le mécanicien a ouvert la caisse ce matin. Il n’y avait qu’un jeton frappé du numéro d’une vieille prime.", "The mechanic opened the cash box this morning. All he found was a token stamped with an old bounty number."),
    clue: t("Au dos du dossier, le même numéro ouvre droit à un remorquage ou à un repas de nuit.", "On the back of the file the same number is good for a tow or a late meal."),
    site: field("recover", point(490, 550, "Jeton du jukebox", "Jukebox token"),
      t("Retirer le jeton coincé sous la platine.", "Free the token caught under the turntable."),
      t("À chaque saut du disque, le jeton retombe sur le compteur.", "Each time the record skips the token drops back onto the counter."), "rotor"),
    question: t("Comment solder la note du bord ?", "How should we settle the ship’s tab?"),
    paths: [
      route("tow", t("Faire valoir le bon au palan des filets.", "Redeem the voucher at the net hoist."),
        t("Le remorqueur décroche le filet emmêlé dans l’amarre et annule les frais du quai.", "The tug frees the net tangled in the mooring line and clears the docking charges."),
        t("On peut décoller. Pour le dîner, j’ai encore un fond de riz.", "We’re clear to lift off. There’s a little rice left for dinner."),
        point(765, 325, "Extraction", "Exhaust fans"),
        point(820, 550, "Remorqueur", "Tug"),
        point(1170, 580, "Palan", "Hoist")),
      route("bar", t("Échanger le jeton au comptoir de nuit.", "Trade the token at the night counter."),
        t("Le comptoir sert trois bols brûlants avant de fermer ses volets.", "The counter serves three steaming bowls before closing its shutters."),
        t("J’ai négocié un rappel gratuit. Le saxophoniste finit enfin sa phrase.", "I talked them into a free encore. The sax player finally gets to finish the phrase."),
        point(550, 1000, "Fret", "Freight"),
        point(1150, 1030, "Fûts", "Drums"),
        point(1480, 550, "Comptoir de nuit", "Night counter"))
    ],
    refused: [t("Remettre le jeton dans le jukebox.", "Put the token back in the jukebox."),
      t("On vient de nous facturer une neuvième reprise.", "They’ve just charged us for a ninth encore.")]
  });
}
