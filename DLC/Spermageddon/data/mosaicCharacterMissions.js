export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-spermageddon", universe: "Spermageddon", lead: "commission", recall: [3, 1],
    heroId: "simen_spermageddon", name: "Simen",
    itemId: "sperm_mic", item: { name: t("Micro miniature", "Tiny Musical Mic") },
    source: "DLC/Spermageddon/data/expandedUniverses.js#simen_spermageddon",
    sourceRefs: ["DLC/Spermageddon/data/expandedUniverses.js#simen_spermageddon", "DLC/Spermageddon/data/expandedUniverses.js#sperm_mic", "src/game/mosaicPlaceProfiles.js#Spermageddon"],
    contentFile: "DLC/Spermageddon/data/mosaicCharacterMissions.js",
    title: t("Écho minuscule", "Tiny echo"),
    premise: t("Le micro capte la marée.", "The mic catches tides."),
    request: t("On hésite entre « Conque de lumière » et « Anneau de marée ». Retrouve la bonne piste.", "We have two leads, Shell of light and Tide loop. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Globe irisé ».", "Use the exhibit to pick a lead first. Then head for Iridescent orb."),
    clue: t("Une bulle chante.", "A bubble sings."),
    site: field("recover", point(1510, 305, "Globe vibrant", "Vibrating sphere"),
      t("Récupérer « Globe vibrant » au repère « Globe irisé ».", "Collect the vibrating sphere at Iridescent orb."),
      t("« Globe vibrant » · Objet en main. Transporte-le jusqu’au dernier repère.", "Vibrating sphere · Carry this item to the last landmark."), "rotor"),
    question: t("Quelle piste suivre pour « Écho minuscule » ?", "Which lead should you follow for “Tiny echo”?"),
    paths: [
      route("shell", t("Amplifier la conque", "Amplify the shell"),
        t("Itinéraire retenu. Rejoins « Lame de nacre », puis « Réverbère de quartier » et termine au repère « Conque de lumière ».", "Route chosen. Go to Mother-of-pearl wave, then Street lantern and finish at Shell of light."),
        t("Simen entend sa voix.", "Simen hears himself."),
        point(1300, 380, "Lame de nacre", "Mother-of-pearl wave"),
        point(470, 1020, "Réverbère de quartier", "Street lantern"),
        point(765, 325, "Conque de lumière", "Shell of light")),
      route("loop", t("Suivre l’anneau", "Follow the ring"),
        t("Itinéraire retenu. Rejoins « Couronne d’écume », puis « Étoile suspendue » et termine au repère « Anneau de marée ».", "Route chosen. Go to Foam crown, then Hanging star and finish at Tide loop."),
        t("Une ronde commence.", "A circle forms."),
        point(700, 790, "Couronne d’écume", "Foam crown"),
        point(510, 550, "Étoile suspendue", "Hanging star"),
        point(1280, 780, "Anneau de marée", "Tide loop"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Globe vibrant » doit arriver à destination.", "The vibrating sphere must reach its destination.")]
  });
}
