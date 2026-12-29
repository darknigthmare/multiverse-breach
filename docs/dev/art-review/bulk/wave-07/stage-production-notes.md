# Décors — vague07

16cibles closes,16appels uniques,16PNG bruts produits,0refus. La production de ce lot atteint16/16(100%); cela ne mesure ni fidélité canonique absolue ni intégration jouable.

## Reprise d’un échec de qualité

Le résultatCellGamesv05 est conservé sans changement: il montrait un palais et des sabliers incompatibles avec l’arène demandée. La nouvelle entrée `w07-stage-cell-games-retake` conserve ce PNG dans `old`, avec son empreinte Git et un lien `retryOf` vers `dragonball-cell`/vague05.

Deux vraies références ont été trouvées sur le site officielDragonBall, puis inspectées avant appel: le panneau manga de l’article InvestigationFile003/CentralCity (`01_203`), explicitement légendéCellGamesArena, et une vue de l’anime dans CharacterShowcase161/Piroshiki (`01_2664`) pour les couleurs. L’ancien palais n’a pas été fourni au modèle. Le nouveau PNG montre une dalle carrée isolée sans palais ni sablier. L’erreur de lieu est corrigée à l’inspection; dimensions métriques, nombre exact de carreaux et raccords de terrain restent non certifiés.

Aucune demande précédemment refusée par l’outil n’a été relancée.

## Autres lieux

Les15études sont: atelierIshimura(DeadSpace2023), hallRPD(RE2remake2019), sas aux combinaisons(AlienIsolation2014), épave d’avion(MadMaxjeu2015), villageZeffo(JediFallenOrder), placeCity17(HalfLife2), chambre délabrée avec sortie(Portal2), fonderie(Doom2016), tour/porteNaPali(UnrealGold), hall du blason(HogwartsLegacy), plateforme enneigée(StargateTimekeepers), pontParish(L4D2), terrasseIllium(ME2), hallBaker(RE7), galerie de contrôle(DinoCrisisoriginal1999).

Les noms officiels de certaines salles/missions restent en attente et sont explicitement signalés dans chaque entrée. On ne déduit pas le lieu d’un simple nom de fichier. La sélection a notamment évité les substitutionsBogano/Zeffo, Sevastopol/Nostromo non établies, CitadelleFuryRoad/jeuMadMax, SGC/plateformeTimekeepers et remakeDinoCrisis/architectureoriginale.

## Provenance et QA

Source du jeu épinglée: `2e318811f3f27afe67edb4923aec65fd60f1d36c`. Les16anciens fichiers sont des copies exactes vérifiées contre Git; pourCell, l’ancien est le PNG rejeté de la vague05. Les18références sont des images source complètes, jamais recadrées ni utilisées depuis une image du projet comme autorité. Les2pagesDragonBall sont archivées en texte brut inerte `*.source.txt`, avec leurs octets d’origine et leurs empreintes.

Chaque sortie est le PNG natif fourni par `image_gen.imagegen`, sans retouche, recadrage ou redimensionnement. Les16sorties sont opaques:11en1536×1024,3en1672×941,1en1728×910,1en1585×992. Les tailles exactes sont enregistrées, sans les déclarer toutes identiques. Les50enregistrements images(anciens/références/sorties), les empreintes des2captures texte, les16prompts exécutés et les16copiesGit sont contrôlés.

Chaque sortie a été inspectée en taille native et dans4planchesavant/source/après. La planche générale et les4comparaisons sont des aperçusQA; elles ne modifient jamais les PNG sources. Les observations et limites figurent dans `stage-qa.json` et dans les fiches du registre.

Les fosses dePortal2, le puits de fonderie et les ravinsZeffo restent des vides; ils ne sont pas transformés en faux sol. Le pontL4D2 inclut un toit de camion au premierplan. La terrasseIllium développe une zone horschamp explicitement interprétée. Les hauteurs, collisions, distances, puzzles, routesFPS et raccords entre quartiers exigent une intégration de niveau séparée.

0/16approbation canonique1:1,0/16intégrationruntime. Aucune source du jeu, scène jouable, commande ou collision modifiée; aucun build global du jeu revendiqué par ce lot.
