export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-turok", universe: "Turok", lead: "exhibit", recall: [1, 2],
    heroId: "turok_tal_set_turok", name: "Tal’Set",
    itemId: "turok_tek_bow", item: { name: t("Arc Tek", "Tek Bow") },
    source: "DLC/Turok/data/canonRosterWavePartL.js#Tal’Set — Turok",
    sourceRefs: ["DLC/Turok/data/canonRosterWavePartL.js#Tal’Set — Turok", "DLC/Turok/data/canonRosterWavePartL.js#Tek Bow", "src/game/mosaicPlaceProfiles.js#Turok"],
    contentFile: "DLC/Turok/data/mosaicCharacterMissions.js",
    title: t("Croc perdu", "Lost fang"),
    premise: t("Le gué gronde.", "The ford growls."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Croc pétrifié ».", "Help me understand what is happening near Petrified fang."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Croc pétrifié ».", "The display case holds a clue. Look for Petrified fang as well."),
    clue: t("L’arc tremble.", "The bow shakes."),
    site: field("beacon", point(1480, 550, "Empreinte fossile", "Fossil mark"),
      t("Poser « Empreinte fossile » au repère « Croc pétrifié ».", "Place the fossil mark at Petrified fang."),
      t("« Empreinte fossile » · Le signal est visible depuis les deux chemins.", "Fossil mark · The signal is visible from both paths.")),
    question: t("Quelle piste suivre pour « Croc perdu » ?", "Which lead should you follow for “Lost fang”?"),
    paths: [
      route("boulder", t("Guetter le rocher", "Watch the rock"),
        t("Itinéraire retenu. Rejoins « Dalle du sentier », puis « Arbre du gué » et termine au repère « Rocher du gué ».", "Route chosen. Go to Trail slab, then Ford tree and finish at Ford rock."),
        t("Tal’Set voit la bête.", "Tal’Set sees the beast."),
        point(1150, 1030, "Dalle du sentier", "Trail slab"),
        point(1460, 790, "Arbre du gué", "Ford tree"),
        point(1380, 660, "Rocher du gué", "Ford rock")),
      route("shelter", t("Marquer le refuge", "Mark the shelter"),
        t("Itinéraire retenu. Rejoins « Porte du torrent », puis « Arche des lianes » et termine au repère « Abri de rive ».", "Route chosen. Go to River gate, then Vine arch and finish at Bank shelter."),
        t("Les voyageurs passent.", "Travellers cross."),
        point(820, 550, "Porte du torrent", "River gate"),
        point(410, 545, "Arche des lianes", "Vine arch"),
        point(550, 1000, "Abri de rive", "Bank shelter"))
    ],
    refused: [t("Masquer le signal", "Hide the signal"),
      t("Les témoins doivent voir le signal de « Croc pétrifié ».", "Witnesses need to see the signal from Petrified fang.")]
  });
}
