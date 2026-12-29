# Vague 06 — rasters de rencontres absents

Source contrôlée : `de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67`. Les 24 nouvelles cibles excluent les 24 cibles de la vague 05 et tous les sujets historiquement refusés. « Manquant » désigne leur chemin de raster actuellement résolu, et non une absence de toute image de leur identité.

| Indicateur | Résultat |
| --- | --- |
| Cibles tentées | 24/24 — 100 % du lot |
| Appels de génération | 26 : 24 initiaux et 2 corrections autorisées |
| Cibles avec PNG | 13/24 — 54,17 % |
| Cibles refusées, sans relance | 11/24 — 45,83 % |
| Fichiers PNG bruts obtenus | 14, dont le premier Robert conservé |
| Cibles avec image réelle inspectée avant premier appel | 24/24 — 100 % ; 23 images uniques initiales |
| Alpha réelle des candidats actifs | 13/13 |
| Marge du corps alpha≥128 d’au moins 8 % | 13/13 |
| Marge du corps alpha≥128 d’au moins 12 % | 6/13 |
| Marge de 8 % pour tous les pixels alpha>0 | 0/13 : résidus faibles persistants |
| Certification sans halo | 0/13 |
| Écart visible non retenu parmi les candidats actifs | 1 : costume d’Immortan Joe |
| Approbation canonique 1:1 / intégration | 0 / 0 |
| Chemins runtime réparés | 0/1 469 |

Chaque cible possède la véritable image de référence vue avant son premier appel, son URL, sa SHA256 et sa page de provenance copiée. Les 18 documents de déclaration des rencontres sont copiés octet pour octet et comparés aux blobs Git. Les incarnations choisies pour produire les candidats sont distinguées des incarnations déclarées par le jeu, souvent non spécifiées. Aucun contrat du runtime n’a changé.

Les vues de Palpatine, Imhotep, Immortan Joe, Drago et Spike sont partielles : le registre précise les zones visibles et les vêtements ou chaussures extrapolés. Maul vient de Solo (2018), Ocelot de MGSV (2015) ; ces références ne sont pas présentées comme des versions 1999 ou 1998. La référence I-No d’Epic Seven a été écartée avant toute génération et remplacée par le véritable rendu Strive, ensuite inspecté et décrit. La description Wikimedia de Testament contient une mention erronée de Persona 5 : l’image montre le modèle Strive reconnaissable, mais la vérification primaire reste une limite de provenance explicite.

Robert a reçu une correction de matière après une première sortie réussie. Deux véritables photogrammes du bon film, identifiés dans la galerie AlloCiné 179625, confirment le caoutchouc noir. Le PNG initial blanc et rouge, son prompt, ses entrées et son reçu restent immuables dans attempts[0]. L’unique nouvel événement conserve la géométrie et remplace les surfaces par du noir et de l’anthracite. Les pixels rouges saturés opaques passent de 52 630 à 0 ; les pixels neutres très clairs opaques de 60 632 à 0. La marge au seuil alpha128 est au minimum de 154/1254, soit 12,28 %. Cela corrige la matière visible, sans certifier la géométrie exacte de l’accessoire du film ni l’alpha complet. Une planche avant/après/source à 72 px est fournie. Aucun sujet refusé n’a été relancé.

Immortan Joe comporte toujours une tenue et une cape fantastiques non établies par le portrait. Ce candidat est explicitement non retenu en fidélité source. Les autres candidats restent soumis à comparaison des détails, du visage et des accessoires. Les corrections passent uniquement par image_gen ; aucun repaint Python/Sharp ni écrasement du PNG initial. Les sorties brutes originales et les prompts exécutés sont conservés.

Les silhouettes ont davantage d’espace que dans la vague 05 : 13/13 contre 0/12 au seuil alpha128. Des pixels alpha faibles dépassent encore les marges, ce qui empêche d’annoncer un export propre ou une absence de halo. Les planches comparent sources, candidats et lecture à 72 px sur fonds clair et sombre ; elles ne valent ni validation en jeu ni contrôle d’animation.

La suite utile consiste à qualifier les vues complètes manquantes, puis vérifier visage, accessoires, points d’appui et nettoyage alpha avant toute animation ou intégration. Le compteur global des chemins absents reste 1 469 tant qu’aucune réparation de raccordement approuvée n’est intégrée.

Une source de costume Joe a ensuite été qualifiée : photographie studio Fury Road (2015), AlloCiné21168623, tête→cuisses. Elle établit le plastron et les épaules translucides, les proportions du ventre, les chaînes/médailles, le ceinturon noir et les tissus beiges ; elle ne montre pas les jambes basses ni les pieds. L’unique correction bornée autorisée a été refusée (request ID `ffc0ab48-9185-4e79-bc2e-5f4473777940`). Aucun nouvel essai. Le PNG initial et son reçu restent inchangés, deux événements sont conservés et la tenue initiale demeure un écart non retenu. Le bilan est de 24 cibles, 26 appels, 14 PNG bruts et 12 événements refusés ; 13 cibles ont une image et 11 cibles ont été refusées dès leur appel initial.
