export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-black-eyed-peas", universe: "Black Eyed Peas", lead: "exhibit", recall: [1, 2],
    heroId: "bep_unit", name: "Black Eyed Peas Unit",
    itemId: "black_eyed_peas_sigil", item: { name: t("Jeton-cube The E.N.D.", "The E.N.D. Cube Token") },
    source: "DLC/BlackEyedPeas/data/expandedUniverses.js#bep_unit",
    sourceRefs: ["DLC/BlackEyedPeas/data/expandedUniverses.js#bep_unit", "DLC/BlackEyedPeas/data/loreItemOverrides.js#Jeton-cube The E.N.D.", "src/game/mosaicPlaceProfiles.js#Black Eyed Peas"],
    contentFile: "DLC/BlackEyedPeas/data/mosaicCharacterMissions.js",
    title: t("Cube de retour", "Return cube"),
    premise: t("Le cube perd une face.", "The cube loses a face."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Panneaux pivotants ouest ».", "Help me understand what is happening near West pivot panels."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Panneaux pivotants ouest ».", "The display case holds a clue. Look for West pivot panels as well."),
    clue: t("Une arête capte la lumière.", "One edge catches light."),
    site: field("recover", point(765, 325, "Axe du panneau", "Panel axle"),
      t("Récupérer « Axe du panneau » au repère « Panneaux pivotants ouest ».", "Collect the panel axle at West pivot panels."),
      t("« Axe du panneau » · Objet en main. Transporte-le jusqu’au dernier repère.", "Panel axle · Carry this item to the last landmark."), "rotor"),
    question: t("Quelle piste suivre pour « Cube de retour » ?", "Which lead should you follow for “Return cube”?"),
    paths: [
      route("mirror", t("Replier le reflet", "Fold the reflection"),
        t("Itinéraire retenu. Rejoins « Tour des séquences », puis « Projecteur est » et termine au repère « Miroir vertical de retour ».", "Route chosen. Go to Sequence tower, then East projector and finish at Vertical return mirror."),
        t("Le volume revient.", "Volume returns."),
        point(505, 285, "Tour des séquences", "Sequence tower"),
        point(1480, 550, "Projecteur est", "East projector"),
        point(1300, 380, "Miroir vertical de retour", "Vertical return mirror")),
      route("beamB", t("Éclairer de face", "Light from the front"),
        t("Itinéraire retenu. Rejoins « Diffuseur du studio », puis « Niveau de sortie » et termine au repère « Projecteur axial ».", "Route chosen. Go to Studio diffuser, then Output meter and finish at Central projector."),
        t("Six carrés apparaissent.", "Six squares appear."),
        point(550, 1000, "Diffuseur du studio", "Studio diffuser"),
        point(1150, 1030, "Niveau de sortie", "Output meter"),
        point(980, 790, "Projecteur axial", "Central projector"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Axe du panneau » doit arriver à destination.", "The panel axle must reach its destination.")]
  });
}
