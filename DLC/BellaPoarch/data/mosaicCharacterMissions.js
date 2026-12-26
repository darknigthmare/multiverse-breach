export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-bella-poarch", universe: "Bella Poarch", lead: "field", recall: [2, 3],
    heroId: "bella_poarch_avatar", name: "Bella Avatar",
    itemId: "bella_poarch_sigil", item: { name: t("Clé de poupée", "Doll Key") },
    source: "DLC/BellaPoarch/data/expandedUniverses.js#bella_poarch_avatar",
    sourceRefs: ["DLC/BellaPoarch/data/expandedUniverses.js#bella_poarch_avatar", "DLC/BellaPoarch/data/loreItemOverrides.js#Cle de poupee", "src/game/mosaicPlaceProfiles.js#Bella Poarch"],
    contentFile: "DLC/BellaPoarch/data/mosaicCharacterMissions.js",
    title: t("Poupée libre", "Free doll"),
    premise: t("Une poupée tire ses fils.", "A doll pulls strings."),
    request: t("Vérifie la piste « Bobine rose » et reviens me raconter ce que tu as vu.", "Check the “Pink spool” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Dévidoir supérieur ». Il faudra comparer ton constat avec la vitrine.", "Start at Overhead spools. Check your findings against the exhibit."),
    clue: t("La clé tourne seule.", "The key turns itself."),
    site: field("recover", point(1300, 380, "Bobine rose", "Pink spool"),
      t("Récupérer « Bobine rose » au repère « Dévidoir supérieur ».", "Collect the pink spool at Overhead spools."),
      t("« Bobine rose » · Objet en main. Transporte-le jusqu’au dernier repère.", "Pink spool · Carry this item to the last landmark."), "rotor"),
    question: t("Quelle piste suivre pour « Poupée libre » ?", "Which lead should you follow for “Free doll”?"),
    paths: [
      route("sew", t("Inverser le point", "Reverse the stitch"),
        t("Itinéraire retenu. Rejoins « Chaîne des mannequins », puis « Palan de maintenance » et termine au repère « Poste de couture ».", "Route chosen. Go to Dress form conveyor, then Maintenance hoist and finish at Sewing station."),
        t("Le fil se détache.", "Thread falls free."),
        point(820, 550, "Chaîne des mannequins", "Dress form conveyor"),
        point(1420, 790, "Palan de maintenance", "Maintenance hoist"),
        point(1150, 1030, "Poste de couture", "Sewing station")),
      route("sample", t("Couper le patron", "Cut the pattern"),
        t("Itinéraire retenu. Rejoins « Cuves de teinture », puis « Bras de montage » et termine au repère « Table de coupe ».", "Route chosen. Go to Dye vats, then Assembly arm and finish at Cutting table."),
        t("Elle choisit sa tenue.", "She picks her outfit."),
        point(505, 285, "Cuves de teinture", "Dye vats"),
        point(610, 570, "Bras de montage", "Assembly arm"),
        point(550, 1000, "Table de coupe", "Cutting table"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Bobine rose » doit arriver à destination.", "The pink spool must reach its destination.")]
  });
}
