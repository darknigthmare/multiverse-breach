// The local route uses marked waypoints. No display item is consumed.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "hacienda-hour", universe: "Zorro", lead: "exhibit", recall: [1, 2],
    heroId: "diego_de_la_vega_zorro", name: "Diego de la Vega",
    itemId: "zorro_rapier", item: { name: t("Rapière de Zorro", "Zorro’s rapier") },
    source: "DLC/Zorro/data/expandedUniverses.js#diego_de_la_vega_zorro",
    sourceRefs: ["DLC/Zorro/data/expandedUniverses.js#diego_de_la_vega_zorro", "src/game/heroes.js#zorro_rapier", "src/game/mosaicPlaceProfiles.js#Zorro"],
    contentFile: "DLC/Zorro/data/mosaicCharacterMissions.js",
    title: t("L’heure du puits", "The hour of the well"),
    premise: t("La cloche sonne chaque fois que le seau remonte.", "The bell rings whenever the bucket rises."),
    request: t("Suis le cordon avant que la cour ne se réveille.", "Follow the cord before the courtyard wakes up."),
    dialogue: t("La vitrine garde un indice. Regarde aussi du côté de « Cloche de l’hacienda ».", "The display case holds a clue. Check Hacienda bell as well."),
    clue: t("La garde de la rapière reflète une corde tendue.", "The rapier guard reflects a taut rope."),
    site: field("recover", point(1300, 380, "Cordon de la cloche", "Bell cord"),
      t("Récupérer « Cordon de la cloche » au repère « Cloche de l’hacienda ».", "Collect the bell cord at Hacienda bell."),
      t("Tu emportes « Cordon de la cloche ». La pièce en vitrine reste sur place.", "You take the bell cord. The exhibit stays in its case."), "brace"),
    question: t("Quelle piste suivre pour « L’heure du puits » ?", "Which lead should you follow for “The hour of the well”?"),
    paths: [
      route("stable", t("Avertir les écuries", "Notify the stables"),
        t("Le trajet passe par « Charrette du domaine » et prend fin au repère « Portes de l’écurie ».", "The route passes Wooden cart and ends at Stable doors."),
        t("Les chevaux auront de l’eau avant la nuit.", "The horses will have water by nightfall."),
        point(765, 325, "Vignes du balcon", "Balcony vines"),
        point(1480, 550, "Charrette du domaine", "Wooden cart"),
        point(510, 550, "Portes de l’écurie", "Stable doors")),
      route("well", t("Rétablir le cordon du puits", "Restore the well cord"),
        t("Le trajet passe par « Fontaine de la cour » et prend fin au repère « Puits couvert ».", "The route passes Courtyard fountain and ends at Covered well."),
        t("La fontaine annonce enfin le bon niveau.", "The fountain finally shows the correct level."),
        point(470, 1020, "Oranger du jardin", "Orange tree"),
        point(1150, 1030, "Fontaine de la cour", "Courtyard fountain"),
        point(1450, 790, "Puits couvert", "Covered well"))
    ],
    refused: [t("Emporter la pièce de collection.", "Take the exhibit with you."),
      t("La vitrine doit rester intacte. Utilise plutôt « Cordon de la cloche ».", "The case must stay intact. Use the bell cord instead.")]
  });
}
