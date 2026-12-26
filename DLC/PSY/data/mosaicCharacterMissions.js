export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-psy", universe: "PSY", lead: "commission", recall: [3, 1],
    heroId: "psy_avatar", name: "PSY Avatar",
    itemId: "psy_sigil", item: { name: t("Lunettes noires", "Black Sunglasses") },
    source: "DLC/PSY/data/expandedUniverses.js#psy_avatar",
    sourceRefs: ["DLC/PSY/data/expandedUniverses.js#psy_avatar", "DLC/PSY/data/loreItemOverrides.js#Lunettes noires", "src/game/mosaicPlaceProfiles.js#PSY"],
    contentFile: "DLC/PSY/data/mosaicCharacterMissions.js",
    title: t("Virage bleu", "Blue bend"),
    premise: t("Le garage se met à danser.", "The garage starts dancing."),
    request: t("On hésite entre « Piste de danse bleue » et « Berline argentée ». Retrouve la bonne piste.", "We have two leads, Blue dance floor and Silver sedan. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Platine de mixage ».", "Use the exhibit to pick a lead first. Then head for DJ turntable."),
    clue: t("Les lunettes reflètent la piste.", "Glasses reflect the floor."),
    site: field("recover", point(1480, 550, "Disque miroir", "Mirror disc"),
      t("Récupérer « Disque miroir » au repère « Platine de mixage ».", "Collect the mirror disc at DJ turntable."),
      t("« Disque miroir » · Objet en main. Transporte-le jusqu’au dernier repère.", "Mirror disc · Carry this item to the last landmark."), "reflector"),
    question: t("Quelle piste suivre pour « Virage bleu » ?", "Which lead should you follow for “Blue bend”?"),
    paths: [
      route("rig", t("Colorer le béton", "Tint the concrete"),
        t("Itinéraire retenu. Rejoins « Amplificateur », puis « Box de la sportive » et termine au repère « Piste de danse bleue ».", "Route chosen. Go to Amplifier, then Sports car bay and finish at Blue dance floor."),
        t("Les passants dansent.", "Passersby dance."),
        point(1480, 790, "Amplificateur", "Amplifier"),
        point(1300, 380, "Box de la sportive", "Sports car bay"),
        point(820, 550, "Piste de danse bleue", "Blue dance floor")),
      route("sedan", t("Illuminer la berline", "Light the sedan"),
        t("Itinéraire retenu. Rejoins « Garage orange », puis « Distributeur de boissons » et termine au repère « Berline argentée ».", "Route chosen. Go to Orange garage, then Drinks machine and finish at Silver sedan."),
        t("Les phares clignent.", "Headlights blink."),
        point(410, 545, "Garage orange", "Orange garage"),
        point(550, 1000, "Distributeur de boissons", "Drinks machine"),
        point(1150, 1030, "Berline argentée", "Silver sedan"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Disque miroir » doit arriver à destination.", "The mirror disc must reach its destination.")]
  });
}
