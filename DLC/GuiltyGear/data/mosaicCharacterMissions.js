export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-guilty-gear", universe: "Guilty Gear", lead: "field", recall: [2, 3],
    heroId: "solbadguy", name: "Sol Badguy",
    itemId: "outrage_fragment", item: { name: t("Fragment d'Outrage", "Outrage Blade Fragment") },
    source: "DLC/GuiltyGear/data/heroes.js#solbadguy",
    sourceRefs: ["DLC/GuiltyGear/data/heroes.js#solbadguy", "DLC/GuiltyGear/data/heroes.js#outrage_fragment", "src/game/mosaicPlaceProfiles.js#Guilty Gear"],
    contentFile: "DLC/GuiltyGear/data/mosaicCharacterMissions.js",
    title: t("Rose mécanique", "Mechanical rose"),
    premise: t("La roseraie surchauffe.", "The garden overheats."),
    request: t("Vérifie la piste « Engrenage chaud » et reviens me raconter ce que tu as vu.", "Check the “Hot gear” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Roue de la roseraie ». Il faudra comparer ton constat avec la vitrine.", "Start at Rose garden wheel. Check your findings against the exhibit."),
    clue: t("Le fragment crépite.", "The shard crackles."),
    site: field("secure", point(490, 550, "Engrenage chaud", "Hot gear"),
      t("Sécuriser « Engrenage chaud » au repère « Roue de la roseraie ».", "Secure the hot gear at Rose garden wheel."),
      t("« Engrenage chaud » · La voie est sûre. Les deux itinéraires sont praticables.", "Hot gear · The way is safe. Both routes are clear.")),
    question: t("Quelle piste suivre pour « Rose mécanique » ?", "Which lead should you follow for “Mechanical rose”?"),
    paths: [
      route("western", t("Ouvrir la grille", "Open the gate"),
        t("Itinéraire retenu. Rejoins « Treuil de rappel », puis « Bosquet du belvédère » et termine au repère « Treuil de la grille ».", "Route chosen. Go to Return winch, then Lookout grove and finish at Gate winch."),
        t("L’air circule.", "Air circulates."),
        point(700, 790, "Treuil de rappel", "Return winch"),
        point(505, 285, "Bosquet du belvédère", "Lookout grove"),
        point(550, 1000, "Treuil de la grille", "Gate winch")),
      route("glass", t("Ventiler la serre", "Vent the greenhouse"),
        t("Itinéraire retenu. Rejoins « Rempart du palais », puis « Fontaine en fleur » et termine au repère « Serre royale ».", "Route chosen. Go to Palace rampart, then Flower fountain and finish at Royal greenhouse."),
        t("Les roses survivent.", "Roses survive."),
        point(1480, 550, "Rempart du palais", "Palace rampart"),
        point(1300, 380, "Fontaine en fleur", "Flower fountain"),
        point(820, 550, "Serre royale", "Royal greenhouse"))
    ],
    refused: [t("Ignorer le danger", "Ignore the danger"),
      t("Le passage par « Roue de la roseraie » doit rester sûr.", "The route past Rose garden wheel must stay safe.")]
  });
}
