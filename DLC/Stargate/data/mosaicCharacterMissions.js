import { createUniverseHubPlaces } from './mosaicUniversePlaces.js';

// Original City investigation in the reconstructed district. The archive
// display is a point of reference, not a requirement to own the item.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "sgc-syllable", universe: "Stargate", lead: "archive",
    heroId: "daniel_jackson", name: "Daniel Jackson", place: createUniverseHubPlaces(),
    itemId: "gdo_key", item: { name: t("Transmetteur GDO iris SGC", "SGC GDO Iris Transmitter") },
    source: "DLC/Stargate/data/heroes.js#daniel_jackson",
    sourceRefs: ["DLC/Stargate/data/heroes.js#daniel_jackson", "DLC/Stargate/data/heroes.js#gdo_key",
      "DLC/Stargate/data/mosaicUniversePlaces.js"],
    contentFile: "DLC/Stargate/data/mosaicCharacterMissions.js",
    title: t("Une syllabe de trop", "One syllable too many"),
    premise: t("Le journal du SGC attribue le même retour à deux expéditions.", "The SGC log credits the same return to two expeditions."),
    request: t("On a traduit le nom d’un village comme un numéro d’équipe. Peux-tu retrouver la voix d’origine ?", "A village name was translated as a team number. Can you find the original voice?"),
    dialogue: t("Lis la légende de la photographie du transmetteur.", "Read the caption beneath the transmitter photograph."),
    clue: t("La légende indique une seule équipe et deux interprètes.", "The caption lists one team and two interpreters."),
    site: field("scan", point(1300, 380, "Bobine linguistique", "Language reel"),
      t("Écouter le retour de mission au pupitre.", "Play the team’s return at the lectern."),
      t("Une syllabe prononcée en écho a créé le second rapport.", "An echoed syllable created the second report.")),
    question: t("Où vérifier la prononciation ?", "Where can the pronunciation be checked?"),
    paths: [
      route("archive", t("Comparer les bandes du service linguistique.", "Compare the language service tapes."),
        t("Deux locuteurs décrivent le même village.", "Two speakers describe the same village."),
        t("Je peux garder les deux prononciations dans la marge.", "I can keep both pronunciations in the margin."),
        point(1380, 570, "Index", "Index"),
        point(1240, 825, "Écoute", "Listening desk"),
        point(1080, 1040, "Archives", "Archives")),
      route("map", t("Retrouver le village sur le relevé de terrain.", "Find the village on the field survey."),
        t("Un croquis porte les deux écritures sur une même rive.", "A sketch shows both spellings on one bank."),
        t("Le dessinateur avait déjà tout compris.", "The artist already had it all figured out."),
        point(410, 545, "Cartothèque", "Map room"),
        point(980, 790, "Croquis", "Sketch"))
    ],
    refused: [t("Effacer un interprète du rapport.", "Delete an interpreter from the report."),
      t("Les deux étaient présents à la Porte.", "Both were there at the Gate.")]
  });
}
