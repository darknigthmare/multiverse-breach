// Alternate full-body art for the Thalassa rescue watch. These plates have
// their own silhouettes. The four tailored cuts still use the original body.
function watch(heroId, heroName, fr, en, storyFr, storyEn, glow) {
  return Object.freeze({
    id: 'nexus-outfit-v1:watch-' + heroId, key: 'watch-' + heroId, heroId, heroName,
    universe: 'Thalassa Mnémique', name: { fr, en }, story: { fr: storyFr, en: storyEn },
    collection: 'field', src: '/visuals/nexus/veille/' + heroId + '.svg',
    nature: 'generated-static-costume', provenance: 'original', category: 'other',
    equippable: true, canonical: false, glow, patrol: Object.freeze({marine:heroId})
  });
}

export const NEXUS_WATCH = Object.freeze([
  watch('neris_vale', 'Neris Vale', 'Veille des embruns · Cartographe', 'Spray Watch · Chartmaker',
    'Sous son ciré de quart, Neris conserve la carte des noms engloutis. Chaque son du compas allume un cran sur sa bouée. Au dernier signal, elle lance la ligne vers les naufragés.',
    'Neris keeps the chart of drowned names under her oilskins. Each ping of the compass lights a notch on her buoy. At the final signal she casts her line towards the survivors.',
    ['#93ffe6', [8, 58], [14, 50], [24, 50], [30, 58], [24, 68], [14, 68], [8, 58]]),
  watch('oryn_pell', 'Oryn Pell', 'Veille des embruns · Treuilliste', 'Spray Watch · Winch operator',
    'Oryn bloque ses semelles de fonte sur le pont de la Neuvième. Le câble remonte deux plongeurs à la fois, avec assez d’air pour le dernier palier.',
    'Oryn locks his cast-iron boots to the deck of the Ninth. The cable brings up two divers together, with enough air for their last stop.',
    ['#87ffff', [56, 38], [65, 36], [72, 43], [69, 50], [60, 53], [55, 47]]),
  watch('sio_lume', 'Sio Lume', 'Veille des embruns · Vigie', 'Spray Watch · Lookout',
    'Dans la brume, Sio distingue le choc des vagues du battement d’un cœur. Elle ouvre son éventail de sel et renvoie la note manquante aux Archives.',
    'In the fog, Sio picks out a heartbeat amid the crashing waves. Opening her salt fan, she sends the missing note back to the Archives.',
    ['#ffdaed', [56, 51], [53, 38], [60, 42], [67, 38], [72, 44], [65, 53]])
]);
