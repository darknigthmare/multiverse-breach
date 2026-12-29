# Vague07 — rencontres aux rasters résolus absents

Source contrôlée : `2e318811f3f27afe67edb4923aec65fd60f1d36c`. Le lot est clos. « Manquant » désigne chaque chemin actuellement résolu dans le jeu, vérifié absent dans l’arbre Git ; cela ne signifie pas qu’aucune autre image du personnage n’existe. Les candidats restent dans la galerie de développement.

| Indicateur | Résultat |
| --- | --- |
| Cibles avec références inspectées et tentative tracée | 24/24 — 100 % |
| Cibles ayant produit un PNG | 11/24 — 45,83 % |
| Cibles refusées sans relance | 13/24 — 54,17 % |
| Appels réels | 25 : 24 initiaux et 1 correction ciblée |
| PNG bruts distincts conservés | 12 : 11 candidats finaux et 1 premier essai de correction |
| Comparaisons avant/après de défauts de qualité | 2 : Defective Turret et Ash |
| Candidats finaux décodables avec transparence | 11/11 — 100 % |
| Marge minimale de 8 % au seuil alpha128 | 2/11 — 18,18 % : Wolf et Predalien |
| Marge minimale de 12 % au seuil alpha128 | 0/11 — 0 % |
| Marge de 8 % sur tous les pixels alpha>0 | 0/11 — 0 % |
| Export certifié sans halo | 0/11 — 0 % |
| Approbation canonique 1:1 / intégration runtime | 0 / 0 |
| Chemins runtime réparés | 0/1469 — 0 % |

Les 24 cibles disposent de 32 références envoyées, représentant 30 images uniques, avec URLs, SHA256, dimensions et portée observable. Les références ne sont pas toutes des modèles complets. Les 22 déclarations runtime ont été copiées depuis les blobs Git épinglés ; les deux anciens PNG v05 ont également été copiés octet pour octet. La validation contrôle 121 empreintes liées, les prompts réellement exécutés, les images réellement jointes, les 25 événements et les refus. Les archives v05 et v06 sont inchangées.

Defective Turret reprend enfin la véritable armature sombre de Portal2, grâce à une capture de jeu identifiée. Le premier PNG v07 comportait quatre appuis au lieu du trépied demandé. Une correction locale par imagegen a retiré le court quatrième appui central ; trois supports distincts sont confirmés par la revue native du lane et de root. Les deux sorties et leurs prompts/entrées sont conservés dans `attempts`, l’ancienne mauvaise proposition v05 reste `old`. La forme mécanique complète, l’optique partiellement masquée par le réticule source et la transparence ne sont pas certifiées 1:1.

Ash utilise désormais le bon Ian Holm tout à gauche d’une vraie vue Alien1979, avec veste gris-bleu et patch. L’ancienne proposition crème inspirée du mauvais personnage reste comparée sans modifier son historique. Le pantalon, la ceinture, les chaussures et la posture debout demeurent extrapolés : la source n’établit que le haut du corps. Le nouveau fichier plus détaillé appartient à la même scène de passerelle ; il n’est pas présenté comme une scène indépendante.

Kayako, Hannibal et Gus partent aussi de portraits partiels ; leurs parties inférieures restent non qualifiées. Gus est ancré par une vraie vue de Better Call Saul saison3 dans la continuité partagée, sans fausse attribution à un épisode de Breaking Bad. La Queen provient d’un buste promotionnel NECA sous licence : jambes, points d’appui, queue entière et posture ne sont pas validés par cet apport. Les costumes complets de Falconer et Scar s’appuient sur des photos NECA identifiées ; la sculpture commerciale et les détails ajoutés par le rendu ne valent pas une certification du modèle film. Wolf et Predalien reposent sur de véritables vues de Requiem2007, avec silhouettes inférieures encore extrapolées.

Les deux sources Squid Game sont correctement attribuées : Jang101 sur la gauche de l’affiche S1 et au premier plan droit de la photo de série ; Young-hee au centre supérieur avec blouse jaune et robe orange. La promotion « Rewatch Season1 » est hébergée comme campagne S2 et reste une référence de détail, pas un photogramme certifié S1. Les pieds restent cachés. Bat Gremlin a été requalifié par deux vraies photos du modèle NECA Gremlins2 ; l’ancien cliché de prop de tournage, impropre au modèle vivant, est explicitement exclu. Ces quatre dernières cibles ont été refusées par le fournisseur ; aucune sortie ni relance ne leur est attribuée.

La planche `assets/bulk-wave-07/missing/source-candidate-72px.png` compare les sources, les candidats à 220px et leur lecture à 72px sur fonds clair et sombre. Les pixels alpha faibles sont mesurés séparément du cœur alpha128. Les contrôles de décodage ne masquent donc pas les défauts de marge et ne certifient pas un détourage propre. Aucun PNG n’a été retouché par un traitement procédural.

Suite pertinente : qualifier les vues complètes manquantes des candidats produits, contrôler les détails de costume/visage, puis préparer une correction du cadrage et du détourage des seuls sujets jamais refusés avant toute animation et intégration. Les sujets refusés sont définitivement exclus des nouvelles demandes ; les compteurs d’intégration restent à zéro.
