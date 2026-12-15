import { createUniverseHubPlaces } from './mosaicUniversePlaces.js';

// Original City investigation in the reconstructed district. The archive
// display is a point of reference, not a requirement to own the item.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "mesa-late-shift", universe: "Half-Life", lead: "field",
    heroId: "shephard", name: "Adrian Shephard", place: createUniverseHubPlaces(),
    itemId: "hev_battery", item: { name: t("Batterie auxiliaire HEV", "HEV Auxiliary Battery") },
    source: "DLC/HalfLife/data/heroes.js#shephard",
    sourceRefs: ["DLC/HalfLife/data/heroes.js#shephard", "DLC/HalfLife/data/heroes.js#hev_battery",
      "DLC/HalfLife/data/mosaicUniversePlaces.js"],
    contentFile: "DLC/HalfLife/data/mosaicCharacterMissions.js",
    title: t("Le dernier chariot", "The last trolley"),
    premise: t("Un chariot vide tourne encore dans la reconstruction de Black Mesa.", "An empty trolley still circles the Black Mesa reconstruction."),
    request: t("Quelqu’un a laissé un voyant sur le rail. Peux-tu retrouver son dernier arrêt ?", "Someone left a light on the rail. Can you find the last stop?"),
    dialogue: t("Le voyant porte un numéro de laboratoire. Il doit figurer sur la fiche de la batterie.", "The light bears a lab number. It should be on the battery record."),
    clue: t("La batterie et le chariot étaient attendus au même laboratoire d’échantillons.", "The battery and trolley were due at the same sample lab."),
    site: field("recover", point(1240, 825, "Voyant du quai", "Platform light"),
      t("Récupérer le voyant posé au bord du quai.", "Collect the light from the platform edge."),
      t("Une flèche est restée imprimée sur le verre orange.", "An arrow remains printed on the orange glass."), "lamp"),
    question: t("À quel arrêt rapporter le voyant ?", "Which stop needs the light?"),
    paths: [
      route("sample", t("Rejoindre le laboratoire par les ascenseurs.", "Reach the lab by the lifts."),
        t("Un inventaire oublié donne le dernier arrêt du chariot.", "A forgotten inventory lists the trolley’s final stop."),
        t("On pourra rendre les prélèvements au bon service.", "Now the samples can go back to the right department."),
        point(1380, 570, "Monte-charge", "Freight lift"),
        point(1300, 380, "Échantillons", "Samples")),
      route("crew", t("Suivre le service de nuit jusqu’au vestiaire.", "Follow the night shift to the lockers."),
        t("Une blouse porte le nom du dernier convoyeur.", "A coat bears the last porter’s name."),
        t("Le voilà enfin inscrit sur la liste de relève.", "He’s finally on the shift list."),
        point(1080, 1040, "Rampe", "Ramp"),
        point(980, 790, "Passage", "Passage"),
        point(515, 775, "Casiers", "Lockers"))
    ],
    refused: [t("Prendre le rail pour une sortie.", "Assume the track leads outside."),
      t("Tu as vu le chariot. Il revient toujours ici.", "You saw the trolley. It always comes back here.")]
  });
}
