export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "roof-wish", universe: "Kazaam", lead: "commission", recall: [3, 1],
    heroId: "kazaam_genie", name: "Kazaam",
    itemId: "kazaam_sigil", item: { name: t("Boombox abîmé", "Dented boombox") },
    source: "DLC/Kazaam/data/expandedUniverses.js#kazaam_genie",
    sourceRefs: ["DLC/Kazaam/data/expandedUniverses.js#kazaam_genie", "src/game/heroes.js#kazaam_sigil", "src/game/mosaicPlaceProfiles.js#Kazaam"],
    contentFile: "DLC/Kazaam/data/mosaicCharacterMissions.js",
    title: t("Le vœu en suspens", "The pending wish"),
    premise: t("Un voyant reste allumé dans le théâtre vide.", "One light stays on in the empty theatre."),
    request: t("Porte ce voyant là où mon dernier vœu s’est perdu.", "Take this light to where my last wish vanished."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Poste à poignée ».", "Use the exhibit to pick a lead first. Then head for Portable stereo."),
    clue: t("Le bouton de lecture est usé du côté du toit.", "The play button is worn on the rooftop side."),
    site: field("recover", point(765, 325, "Voyant du troisième vœu", "Third wish light"),
      t("Récupérer « Voyant du troisième vœu » au repère « Poste à poignée ».", "Collect the third wish light at Portable stereo."),
      t("Une voix chuchote sous le grésillement.", "A whisper comes through the static."), "lamp"),
    question: t("Quelle piste suivre pour « Le vœu en suspens » ?", "Which lead should you follow for “The pending wish”?"),
    paths: [
      route("roof", t("Éclairer la balustrade", "Light the rooftop rail"),
        t("Itinéraire retenu. Rejoins « Escalier à sept marches », puis « Échelle du toit » et termine au repère « Balustrade du toit ».", "Route chosen. Go to Seven steps, then Roof ladder and finish at Roof railing."),
        t("Le vœu voulait voir la ville depuis les toits.", "The wish wanted to see the city from above."),
        point(1480, 790, "Escalier à sept marches", "Seven steps"),
        point(1300, 380, "Échelle du toit", "Roof ladder"),
        point(1480, 550, "Balustrade du toit", "Roof railing")),
      route("amp", t("Rendre le voyant à l’ampli", "Fit the light to the amp"),
        t("Itinéraire retenu. Rejoins « Rideau à embrasses », puis « Micro sur potence » et termine au repère « Ampli à grille ».", "Route chosen. Go to Gathered curtains, then Boom microphone and finish at Slatted amplifier."),
        t("La voix a trouvé sa place au premier rang.", "The voice found a seat in the front row."),
        point(505, 285, "Rideau à embrasses", "Gathered curtains"),
        point(1150, 1030, "Micro sur potence", "Boom microphone"),
        point(550, 1000, "Ampli à grille", "Slatted amplifier"))
    ],
    refused: [t("Formuler un nouveau vœu", "Make another wish"),
      t("Chaque nouveau vœu efface le précédent.", "A new wish would erase the previous one.")]
  });
}
