export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "alley-watch", universe: "Spawn", lead: "field", recall: [2, 3],
    heroId: "al_simmons_spawn", name: "Spawn",
    itemId: "spawn_necroplasm", item: { name: t("Réserve de nécroplasme", "Necroplasm reserve") },
    source: "DLC/Spawn/data/expandedUniverses.js#al_simmons_spawn",
    sourceRefs: ["DLC/Spawn/data/expandedUniverses.js#al_simmons_spawn", "DLC/Spawn/data/expandedUniverses.js#spawn_necroplasm", "src/game/mosaicPlaceProfiles.js#Spawn"],
    contentFile: "DLC/Spawn/data/mosaicCharacterMissions.js",
    title: t("Un toit avant l’aube", "Shelter before dawn"),
    premise: t("Les habitants cherchent un refuge dans la ruelle sans lumière.", "The residents seek shelter in the unlit alley."),
    request: t("Trouve où laisser la veilleuse pour les derniers arrivants.", "Find a place to leave the lamp for the last arrivals."),
    dialogue: t("Commence par le repère « Néon défaillant ». Il faudra comparer ton constat avec la vitrine.", "Start at Broken neon sign. Check your findings against the exhibit."),
    clue: t("Une lueur persiste après chaque pulsation verte.", "A faint glow lingers after each green pulse."),
    site: field("recover", point(550, 1000, "Veilleuse rouge", "Red night light"),
      t("Récupérer « Veilleuse rouge » au repère « Néon défaillant ».", "Collect the red night light at Broken neon sign."),
      t("La veilleuse indique une piste au sol.", "The light reveals a trail on the ground."), "lamp"),
    question: t("Quelle piste suivre pour « Un toit avant l’aube » ?", "Which lead should you follow for “Shelter before dawn”?"),
    paths: [
      route("church", t("Éclairer le seuil de l’église", "Light the church threshold"),
        t("Itinéraire retenu. Rejoins « Auvent écarlate », puis « Escalier de secours » et termine au repère « Église abandonnée ».", "Route chosen. Go to Scarlet awning, then Fire escape and finish at Abandoned church."),
        t("La nef est sèche. Ils peuvent y dormir.", "The nave is dry. They can sleep there."),
        point(1460, 790, "Auvent écarlate", "Scarlet awning"),
        point(505, 285, "Escalier de secours", "Fire escape"),
        point(820, 550, "Église abandonnée", "Abandoned church")),
      route("stairs", t("Guider le groupe au sous-sol", "Lead the group to the basement"),
        t("Itinéraire retenu. Rejoins « Benne de la ruelle », puis « Bouche de ventilation » et termine au repère « Marches du sous-sol ».", "Route chosen. Go to Alley dumpster, then Rooftop vent and finish at Basement steps."),
        t("Le sous-sol est chaud. Je garde l’escalier.", "The basement is warm. I’ll guard the stairs."),
        point(1100, 680, "Benne de la ruelle", "Alley dumpster"),
        point(410, 545, "Bouche de ventilation", "Rooftop vent"),
        point(1150, 1030, "Marches du sous-sol", "Basement steps"))
    ],
    refused: [t("Éteindre les derniers néons", "Turn off the remaining lights"),
      t("Ce sont les seuls repères visibles depuis la rue.", "They are the only markers visible from the street.")]
  });
}
