export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-rrrrrrr", universe: "RRRrrrr!!!", lead: "field", recall: [2, 3],
    heroId: "pierre_rrr", name: "Pierre",
    itemId: "rrrrrrr_sigil", item: { name: t("Bol de shampooing", "Shampoo Bowl") },
    source: "DLC/RRRrrrr/data/expandedUniverses.js#pierre_rrr",
    sourceRefs: ["DLC/RRRrrrr/data/expandedUniverses.js#pierre_rrr", "DLC/RRRrrrr/data/loreItemOverrides.js#Bol de shampooing", "src/game/mosaicPlaceProfiles.js#RRRrrrr!!!"],
    contentFile: "DLC/RRRrrrr/data/mosaicCharacterMissions.js",
    title: t("Pierre mousse", "Foamy Pierre"),
    premise: t("Les cheveux de Pierre moussent tout seuls.", "Pierre’s hair is foaming on its own."),
    request: t("Vérifie la piste « Robinet de pierre » et reviens me raconter ce que tu as vu.", "Check the “Stone tap” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Cuve de shampoing ». Il faudra comparer ton constat avec la vitrine.", "Start at Shampoo vat. Check your findings against the exhibit."),
    clue: t("Le bol déborde.", "The bowl spills."),
    site: field("repair", point(1150, 1030, "Robinet de pierre", "Stone tap"),
      t("Réparer « Robinet de pierre » au repère « Cuve de shampoing ».", "Repair the stone tap at Shampoo vat."),
      t("« Robinet de pierre » · Le mécanisme repart.", "Stone tap · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Pierre mousse » ?", "Which lead should you follow for “Foamy Pierre”?"),
    paths: [
      route("rack", t("Sécher les cheveux", "Dry the hair"),
        t("Itinéraire retenu. Rejoins « Cairn de la chasse », puis « Portique de pierre » et termine au repère « Séchoir du camp ».", "Route chosen. Go to Hunting cairn, then Stone gate and finish at Camp drying rack."),
        t("Pierre remercie Pierre.", "Pierre thanks Pierre."),
        point(1380, 660, "Cairn de la chasse", "Hunting cairn"),
        point(505, 285, "Portique de pierre", "Stone gate"),
        point(550, 1000, "Séchoir du camp", "Camp drying rack")),
      route("tent", t("Fermer la hutte", "Shut the hut"),
        t("Itinéraire retenu. Rejoins « Bosquet du village », puis « Bivouac » et termine au repère « Hutte de la clairière ».", "Route chosen. Go to Village grove, then Campsite and finish at Hut in the clearing."),
        t("Pierre reste sec.", "Pierre stays dry."),
        point(1510, 305, "Bosquet du village", "Village grove"),
        point(1450, 790, "Bivouac", "Campsite"),
        point(820, 550, "Hutte de la clairière", "Hut in the clearing"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Cuve de shampoing » reste fragile.", "The mechanism at Shampoo vat is still fragile.")]
  });
}
