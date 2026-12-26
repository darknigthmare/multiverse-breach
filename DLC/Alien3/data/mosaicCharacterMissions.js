export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-alien3", universe: "Alien 3", lead: "field", recall: [2, 3],
    heroId: "ripley_a3", name: "Ellen Ripley A3",
    itemId: "a3_furnace_key", item: { name: t("Clé de fourneau", "Furnace key") },
    source: "DLC/Alien3/data/expandedUniverses.js#ripley_a3",
    sourceRefs: ["DLC/Alien3/data/expandedUniverses.js#ripley_a3", "DLC/Alien3/data/expandedUniverses.js#a3_furnace_key", "src/game/mosaicPlaceProfiles.js#Alien 3"],
    contentFile: "DLC/Alien3/data/mosaicCharacterMissions.js",
    title: t("Le plomb froid", "Cold lead"),
    premise: t("La coulée se fige en plein vol.", "The pour freezes in midair."),
    request: t("Rends au plomb sa chaleur.", "Get the lead flowing again."),
    dialogue: t("Commence par le repère « Poche de coulée 161 ». Il faudra comparer ton constat avec la vitrine.", "Start at Casting ladle 161. Check your findings against the exhibit."),
    clue: t("Une dent a fondu.", "One tooth has melted."),
    site: field("repair", point(820, 550, "Axe de bascule", "Tipping shaft"),
      t("Réparer « Axe de bascule » au repère « Poche de coulée 161 ».", "Repair the tipping shaft at Casting ladle 161."),
      t("Un courant froid remonte la poche.", "A cold draught rises through the ladle.")),
    question: t("Quelle piste suivre pour « Le plomb froid » ?", "Which lead should you follow for “Cold lead”?"),
    paths: [
      route("pull", t("Fermer le tirage", "Shut the damper"),
        t("Itinéraire retenu. Rejoins « Four de reprise », puis « Batterie de cheminées » et termine au repère « Sortie des fumées ».", "Route chosen. Go to Reheat furnace, then Chimney bank and finish at Smoke outlet."),
        t("La chaleur reste dans le four.", "Heat stays in the furnace."),
        point(560, 580, "Four de reprise", "Reheat furnace"),
        point(1480, 550, "Batterie de cheminées", "Chimney bank"),
        point(1480, 790, "Sortie des fumées", "Smoke outlet")),
      route("moulds", t("Préchauffer les moules", "Preheat the moulds"),
        t("Itinéraire retenu. Rejoins « Four des soufflets », puis « Tambour de reprise » et termine au repère « Moules à plomb ».", "Route chosen. Go to Bellows furnace, then Return drum and finish at Lead moulds."),
        t("Les lingots sortent entiers.", "The ingots come out whole."),
        point(410, 545, "Four des soufflets", "Bellows furnace"),
        point(550, 1000, "Tambour de reprise", "Return drum"),
        point(1120, 550, "Moules à plomb", "Lead moulds"))
    ],
    refused: [t("Forcer la clé", "Force the key"),
      t("La serrure brûle encore.", "The lock is still red hot.")]
  });
}
