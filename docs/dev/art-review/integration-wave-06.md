# Bilan des grands lots — vague 06

[Comparaisons](bulk-review.html?batch=wave-06) · [Bible](bible-wave-06.md) · [Données de contrôle](reviews/bulk-wave-06.json)

Source du jeu examinée : `de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67`. Trois agents ont traité **64 cibles** dans cette vague.

| Chantier | Cibles avec PNG courant | Refus | Revues visuelles consignées | Fidélité approuvée | Intégrées au jeu |
| --- | ---: | ---: | ---: | ---: | ---: |
| Sprites aux chemins absents | 13/24 — 54,17 % | 11 | 13/13 produites | 0/24 | 0/24 |
| Reprises et variantes de personnages | 21/24 — 87,50 % | 3 | 21/21 produites | 0/24 | 0/24 |
| Études de lieux | 16/16 — 100,00 % | 0 | 16/16 produites | 0/16 | 0/16 |

**50/64 — 78,13 % cibles avec PNG courant**, 14 cibles refusées, 0 cible non exécutée.

**66 appels consignés**, **51 PNG de génération conservés**, **15 refus d’appel** avec les corrections. Une cible compte une fois dans la production.

Cumul des grands lots : **89/128 — 69,53 % cibles avec PNG courant**, 90 PNG de génération conservés. Les compteurs de la page respectent la vague choisie, le cumul et les anciens liens.

Ces pourcentages mesurent la production de propositions. Une image générée, un fichier contrôlé et une revue visuelle avec limites ne constituent pas une approbation 1:1.

## Sources et décisions

- Les versions et lieux suivent les vues réellement disponibles. Les choix de production pour une incarnation initialement non spécifiée restent distingués des continuités déclarées du jeu.
- Une tenue d’une autre saison n’est pas déclarée globalement infidèle : les comparaisons de variantes sont bornées à leur version.
- Les références de modèles complets, portraits partiels, vues de lieux et planches canoniques OC internes gardent leur portée propre.
- Les cibles non qualifiées et leurs substitutions avant appel sont documentées dans les registres. Les acteurs remplacés dans le lot ne sont pas déclarés terminés.
- Les demandes refusées ne sont pas relancées. Les prompts et hashes réellement exécutés restent inchangés après revue.
- Les PNG natifs sont conservés sans nettoyage ni modification. Tout défaut de marge, alpha, proportions, costume ou lieu reste dans les observations.

Marge du corps opaque (alpha≥128) d’au moins8 % : **13/13** sprites du lot des chemins absents. Certification sans halo : **0** ; les faibles résidus alpha restent distincts de cette mesure du corps.

Bilan des corrections : Immortan Joe : correction refusée, essai actuel non retenu ; Robert the tire : sortie corrigée produite, version initiale conservée. Les anciennes sorties et leurs reçus restent conservés ; cela ne relance aucune demande refusée.

## Audit technique du reliquat

- **4937 acteurs actifs**, **1469 acteurs avec chemin de raster absent** et **19 quarantaines**. L’absence d’un chemin ne prouve pas l’absence de toute image de l’identité.
- **587/587 fichiers de décor déclarés vérifiés**, 507 manifestes et 525 quartiers recensés.
- **257 quartiers** sans lien à un profil de ce registre ; d’autres systèmes peuvent fournir leurs scènes.
- **1554 chemins de génération non suivis** à rapprocher des fallbacks ; aucun crash n’est déduit automatiquement.
- **25/25 homonymes triés** : 12 rapprochements entre franchises écartés, 13 pistes de même franchise encore à vérifier pour identité, édition et grille. Aucune liaison runtime n’a été changée.

## Vérifications réellement exécutées

- 469 fichiers référencés mesurés et hachés ; 193 copies vérifiées contre Git, dont 4 contenus hydratés validés contre leur pointeur GitLFS.
- Reconstruction reproductible des registres, audits et bible ; consignes exactes conservées en lignes JSON à concaténer.
- Chromium : 1280×920, 390×844, 320×568 et 568×320 ; vagues, cumul, rechargement, anciens liens, filtres, pagination, registre des acteurs, atlas, aperçu 72 px, fonds et téléchargements.
- Toutes les images concernées décodées ; aucune erreur JavaScript, HTTP ou requête externe dans la suite finale.
- **398 images antérieures inchangées**. Les données, rapports et assets propres à la vague05 restent conservés.
- La révision testée du registre et les captures sont archivées. Les modes du jeu et sa construction complète ne sont pas revendiqués comme testés par cette suite de documentation.

## Travail restant

Les nouveaux sprites restent des poses statiques. Les images de lieux ne créent pas de carte jouable : plans séparés, sols, objets, accès, collisions et test par moteur restent nécessaires.

Rejets visuels explicites de cette vague :

- `w06-missing-immortan-joe-warlord` : `failed-source-fidelity`.

Suites prioritaires :

1. Terminer les références et détails encore non qualifiés avant de retenir les modèles.
2. Examiner les treize pistes d’assets existants avant toute réparation de liaison.
3. Produire les poses et animations à partir des silhouettes retenues, avec ancrages mesurés.
4. Décomposer les lieux retenus et tester leurs géométries dans les modes concernés.
