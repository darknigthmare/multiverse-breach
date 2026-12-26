export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-guitar-hero", universe: "Guitar Hero", lead: "commission", recall: [3, 1],
    heroId: "guitar_hero_avatar", name: "Guitar Hero",
    itemId: "whammy_bar", item: { name: t("Barre de vibrato", "Whammy Bar") },
    source: "DLC/GuitarHero/data/expandedUniverses.js#guitar_hero_avatar",
    sourceRefs: ["DLC/GuitarHero/data/expandedUniverses.js#guitar_hero_avatar", "DLC/GuitarHero/data/expandedUniverses.js#whammy_bar", "src/game/mosaicPlaceProfiles.js#Guitar Hero"],
    contentFile: "DLC/GuitarHero/data/mosaicCharacterMissions.js",
    title: t("Vibrato tardif", "Late vibrato"),
    premise: t("Une note arrive tard.", "One note arrives late."),
    request: t("On hésite entre « Retour cour » et « Batterie de coulisse ». Retrouve la bonne piste.", "We have two leads, Stage right monitor and Backstage drum kit. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Retour jardin ».", "Use the exhibit to pick a lead first. Then head for Stage left monitor."),
    clue: t("La barre oscille.", "The bar shakes."),
    site: field("repair", point(620, 570, "Retour de scène", "Stage monitor"),
      t("Réparer « Retour de scène » au repère « Retour jardin ».", "Repair the stage monitor at Stage left monitor."),
      t("« Retour de scène » · Le mécanisme repart.", "Stage monitor · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Vibrato tardif » ?", "Which lead should you follow for “Late vibrato”?"),
    paths: [
      route("cabinet", t("Aligner les retours", "Align the monitors"),
        t("Itinéraire retenu. Rejoins « Évent de fosse », puis « Totem de scène » et termine au repère « Retour cour ».", "Route chosen. Go to Pit vent, then Guitar stage totem and finish at Stage right monitor."),
        t("Le solo se recentre.", "The solo centres."),
        point(550, 1000, "Évent de fosse", "Pit vent"),
        point(820, 550, "Totem de scène", "Guitar stage totem"),
        point(1300, 380, "Retour cour", "Stage right monitor")),
      route("drums", t("Suivre la batterie", "Follow the drums"),
        t("Itinéraire retenu. Rejoins « Poursuite de gauche », puis « Pyrotechnie latérale » et termine au repère « Batterie de coulisse ».", "Route chosen. Go to Left spotlight, then Side pyrotechnics and finish at Backstage drum kit."),
        t("Les frappes coïncident.", "Hits align."),
        point(410, 545, "Poursuite de gauche", "Left spotlight"),
        point(1420, 550, "Pyrotechnie latérale", "Side pyrotechnics"),
        point(1510, 305, "Batterie de coulisse", "Backstage drum kit"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Retour jardin » reste fragile.", "The mechanism at Stage left monitor is still fragile.")]
  });
}
