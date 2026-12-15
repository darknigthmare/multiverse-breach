import { createUniverseHubPlaces } from './mosaicUniversePlaces.js';

// Original City investigation in the reconstructed district. The archive
// display is a point of reference, not a requirement to own the item.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "midgar-tags", universe: "Final Fantasy VII", lead: "field",
    heroId: "tifa_ff7", name: "Tifa Lockhart", place: createUniverseHubPlaces(),
    itemId: "materia_bracer", item: { name: t("Brassard à matéria", "Materia Bracer") },
    source: "DLC/FinalFantasyVII/data/expandedUniverses.js#tifa_ff7",
    sourceRefs: ["DLC/FinalFantasyVII/data/expandedUniverses.js#tifa_ff7", "DLC/FinalFantasyVII/data/expandedUniverses.js#materia_bracer",
      "DLC/FinalFantasyVII/data/mosaicUniversePlaces.js"],
    contentFile: "DLC/FinalFantasyVII/data/mosaicCharacterMissions.js",
    title: t("Le casier de nuit", "The night locker"),
    premise: t("Sous la passerelle du réacteur, une consigne de Midgar rend deux fois le même numéro.", "Beneath the reactor catwalk a Midgar locker returns the same number twice."),
    request: t("Deux personnes du secteur ont perdu leur paie. Je crois que leurs casiers ont été confondus.", "Two people from the sector lost their pay. I think their lockers got mixed up."),
    dialogue: t("Le cadre du casier a laissé une marque sur le brassard.", "The locker frame left a mark on the bracer."),
    clue: t("La marque du brassard vient du local de jour. La vapeur a effacé la lettre de l’équipe de nuit.", "The bracer mark comes from the day room. Vapour has erased the night shift letter."),
    site: field("recover", point(1240, 825, "Cadre de consigne", "Locker frame"),
      t("Récupérer le cadre tombé sous la passerelle.", "Recover the frame beneath the catwalk."),
      t("Le numéro est gravé sur deux faces de couleurs différentes.", "The number is engraved on two faces in different colours."), "brace"),
    question: t("À qui remettre le cadre pour distinguer les équipes ?", "Who should get the frame to tell the shifts apart?"),
    paths: [
      route("day", t("Remonter au vestiaire de jour.", "Climb to the day lockers."),
        t("Une marque de craie rend le numéro lisible de jour.", "A chalk mark makes the day number clear."),
        t("La première enveloppe a retrouvé sa propriétaire.", "The first envelope found its owner."),
        point(1120, 550, "Escalier", "Stairs"),
        point(1300, 380, "Vestiaire", "Lockers")),
      route("night", t("Passer par la relève du soir.", "Join the evening shift change."),
        t("La face sombre retrouve sa lettre de nuit.", "The dark face gets its night letter back."),
        t("Au bar on paie déjà la prochaine tournée.", "The next round at the bar is already paid for."),
        point(1080, 1040, "Quai de relève", "Shift platform"),
        point(550, 1000, "Rampe sombre", "Dark ramp"),
        point(515, 775, "Guichet", "Window"))
    ],
    refused: [t("Jeter une des deux étiquettes.", "Discard one of the tags."),
      t("Les deux équipes ont travaillé.", "Both shifts worked.")]
  });
}
