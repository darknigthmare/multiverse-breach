export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-brutal-legend", universe: "Brütal Legend", lead: "commission", recall: [3, 1],
    heroId: "brutal_legend_eddie_riggs", name: "Eddie Riggs",
    itemId: "brutal_legend_separator", item: { name: t("Separator", "Separator") },
    source: "DLC/BrutalLegend/data/canonRosterWavePartH.js#Eddie Riggs",
    sourceRefs: ["DLC/BrutalLegend/data/canonRosterWavePartH.js#Eddie Riggs", "DLC/BrutalLegend/data/canonRosterWavePartH.js#Separator", "src/game/mosaicPlaceProfiles.js#Brütal Legend"],
    contentFile: "DLC/BrutalLegend/data/mosaicCharacterMissions.js",
    title: t("Forge à volume", "Volume forge"),
    premise: t("Les amplis fondent.", "Amps melt."),
    request: t("On hésite entre « Forge du col » et « Mur des amplis ». Retrouve la bonne piste.", "We have two leads, Pass forge and Amp wall. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Montagne d’amplis ».", "Use the exhibit to pick a lead first. Then head for Amp mountain."),
    clue: t("Le métal garde les vibrations.", "Metal holds vibrations."),
    site: field("recover", point(410, 545, "Molette crantée", "Notched dial"),
      t("Récupérer « Molette crantée » au repère « Montagne d’amplis ».", "Collect the notched dial at Amp mountain."),
      t("« Molette crantée » · Objet en main. Transporte-le jusqu’au dernier repère.", "Notched dial · Carry this item to the last landmark."), "rotor"),
    question: t("Quelle piste suivre pour « Forge à volume » ?", "Which lead should you follow for “Volume forge”?"),
    paths: [
      route("flame", t("Couler une cloche", "Cast a bell"),
        t("Itinéraire retenu. Rejoins « Amplis de gauche », puis « Cercle des lames » et termine au repère « Forge du col ».", "Route chosen. Go to Left amps, then Circle of blades and finish at Pass forge."),
        t("Le col tonne.", "The pass thunders."),
        point(550, 1000, "Amplis de gauche", "Left amps"),
        point(820, 550, "Cercle des lames", "Circle of blades"),
        point(510, 760, "Forge du col", "Pass forge")),
      route("mount", t("Monter le mur", "Raise the wall"),
        t("Itinéraire retenu. Rejoins « Lame du versant », puis « Bloc du coude » et termine au repère « Mur des amplis ».", "Route chosen. Go to Hillside blade, then Boulder at the bend and finish at Amp wall."),
        t("La montagne résonne.", "The mountain resonates."),
        point(620, 570, "Lame du versant", "Hillside blade"),
        point(1480, 790, "Bloc du coude", "Boulder at the bend"),
        point(1300, 380, "Mur des amplis", "Amp wall"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Molette crantée » doit arriver à destination.", "The notched dial must reach its destination.")]
  });
}
