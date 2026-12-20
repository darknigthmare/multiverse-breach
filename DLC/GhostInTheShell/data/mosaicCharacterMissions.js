// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "canal-refraction", universe: "Ghost in the Shell", lead: "commission", recall: [2, 1],
    heroId: "togusa", name: "Togusa",
    itemId: "thermoptic_cam",
    item: { name: t("Camouflage Optique", "Thermoptic Camouflage"),
      inspection: t("Examiner le bord du camouflage optique sous la lampe de la vitrine.", "Check the edge of the thermoptic camouflage under the display light.") },
    source: "DLC/GhostInTheShell/data/heroes.js#togusa",
    sourceRefs: ["DLC/GhostInTheShell/data/heroes.js#togusa",
      "DLC/GhostInTheShell/data/heroes.js#thermoptic_cam",
      "src/game/mosaicPlaceProfiles.js#Ghost in the Shell"],
    contentFile: "DLC/GhostInTheShell/data/mosaicCharacterMissions.js",
    title: t("L’ombre de la vedette", "The launch’s shadow"),
    premise: t("Une caméra du canal de New Port City compte deux embarcations sous le pont. Le pilote de quart n’en a vu qu’une.", "A New Port City canal camera counted two boats under the bridge. The pilot on duty saw only one."),
    request: t("J’ai besoin d’un témoin qui ne dépende pas du réseau du port.", "I need a witness independent of the harbor network."),
    dialogue: t("J’ai pris une photo sur pellicule. La seconde coque n’y laisse aucun sillage.", "I took a picture on film. The second hull leaves no wake in it."),
    clue: t("Les gouttes dessinent une frange autour du tissu. Sur le cliché, la pluie traverse la seconde coque.", "Droplets fringe the fabric. In the photograph rain passes through the second hull."),
    site: field("recover", point(820, 550, "Miroir de visée", "Sighting mirror"),
      t("Détacher le miroir du pied des antennes.", "Detach the mirror from the antenna base."),
      t("Le verre porte encore le trait de niveau tracé par les pilotes du canal.", "The glass still bears the level line marked by the canal pilots."), "reflector"),
    question: t("Où confronter la photo au canal ?", "Where will you compare the photo with the canal?"),
    paths: [
      route("dock", t("Orienter le miroir depuis le quai bas.", "Aim the mirror from the lower quay."),
        t("La seconde coque disparaît sous la ligne de flottaison. L’image venait de la verrière.", "The second hull vanishes below the waterline. The image came from the glass canopy."),
        t("Je joins le négatif à la déposition du pilote. Il pourra reprendre son quart.", "I’ll attach the negative to the pilot’s statement. He can go back on duty."),
        point(490, 550, "Galerie nocturne", "Night arcade"),
        point(510, 760, "Pont mouillé", "Wet bridge"),
        point(550, 1000, "Vedette", "Launch")),
      route("screen", t("Cadrer l’écran de la passerelle.", "Frame the walkway screen."),
        t("Le bord du miroir coupe une publicité qui projette la même coque à chaque boucle.", "The mirror frames an ad projecting the same hull on every loop."),
        t("J’ai l’heure de diffusion. On peut effacer les portraits des passants du relevé.", "I have the broadcast time. We can remove the bystanders’ faces from the record."),
        point(1170, 580, "Relais du canal", "Canal relay"),
        point(1420, 550, "Darse", "Basin"),
        point(1510, 305, "Écran haut", "Upper screen"))
    ],
    refused: [t("Attribuer les deux traversées au pilote.", "Log both crossings under the pilot’s name."),
      t("Il manque toujours un second sillage.", "We’re still missing a second wake.")]
  });
}
