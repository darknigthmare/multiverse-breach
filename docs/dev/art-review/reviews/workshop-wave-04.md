# Revue atelier — vague 4

Les 17 images principales sont produites. Douze plans et quatre équipements sont utilisables pour les aperçus du laboratoire. Le cycle de Chell reste une étude non validée ; la pose fixe antérieure est conservée. Aucune fidélité canonique absolue ou intégration aux modes de production n’est certifiée.

| Périmètre du lot | Avancement |
| --- | ---: |
| Images principales produites | 17/17 — **100 %** |
| Trois plans séparés pour les quatre familles | 12/12 — **100 %** |
| Pièces individuelles avec transparence et marge | 4/4 — **100 %** |
| Images techniquement utilisables en aperçu de développement | 16/17 — **94,12 %** |
| Cycle de marche Chell validé | 0/1 — **0 %** |
| Assemblages examinés visuellement | 4/4 — **100 %** |
| Images approuvées en fidélité canonique absolue | 0/17 — **0 %** |
| Images intégrées aux modes de jeu de production | 0/17 — **0 %** |

Ces chiffres décrivent ce lot de développement uniquement. Ils ne représentent pas la complétion du jeu ou des 525 quartiers.

## Plans et assemblages

Les calques `far`, `middle` et `ground` mesurent 1536 × 1024 pixels. Les quatre fonds sont opaques ; les huit autres plans ont une vraie transparence. Leur superposition réelle a été examinée dans les quatre scènes. Les sols sont visibles, les appuis sont alignés et les trous suivent les surfaces physiques.

Les plans sont reconstruits indépendamment à partir des illustrations précédentes : les zones auparavant masquées sont interprétées. Les repères uniques ne sont pas annoncés comme des textures raccordables. Les scènes sont des cartes de test originales du laboratoire, sans relevé de géographie canonique.

| Famille | Illustration conservée et nouveaux plans | Scène réelle | Ligne de sol source |
| --- | --- | --- | ---: |
| Final Fantasy VII — Final Fantasy VII (1997), Cloud en tenue SOLDIER-style violette du modèle de combat original, infrastructure Mako de Midgar. Aucune tenue Remake ou Advent Children. | [Comparaison](workshop-wave-04-captures/final-fantasy-vii.png) | [Canvas réel](workshop-wave-04-captures/scene-final-fantasy-vii.png) | 735 / 1024 |
| Crash Bandicoot — Crash Bandicoot 4: It’s About Time (2020), modèle de base Toys for Bob / Activision. Aucun mélange avec N. Sane Trilogy ou Titans. | [Comparaison](workshop-wave-04-captures/crash-bandicoot.png) | [Canvas réel](workshop-wave-04-captures/scene-crash-bandicoot.png) | 797 / 1024 |
| Spyro — Spyro Reignited Trilogy (2018), modèle quadrupède de base Toys for Bob / Activision. Aucun mélange avec Skylanders ou The Legend of Spyro. | [Comparaison](workshop-wave-04-captures/spyro.png) | [Canvas réel](workshop-wave-04-captures/scene-spyro.png) | 728 / 1024 |
| Portal — Portal 2 (Valve, 2011), Chell du modèle final avec combinaison orange abaissée et Long Fall Boots. Aucune combinaison fermée Portal 1. | [Comparaison](workshop-wave-04-captures/portal.png) | [Canvas réel](workshop-wave-04-captures/scene-portal.png) | 773 / 1024 |

La ligne de sol correspond à la première rangée contenant au moins 95 % de pixels d’opacité ≥ 230. Elle sert au placement sur la hauteur physique 389 ; elle ne décrit pas le contour exact de collision.

## Équipements et palettes

Les quatre pièces individuelles mesurent 1254 × 1254 pixels, chacune avec une vraie transparence et une marge sur les quatre côtés. Les baskets Crash conservent lacets et semelles clairs ; les Long Fall Boots conservent brides, semelles et ressort arrière. Le contour a été lu sur blanc, sombre et damier. Les côtés anatomiques, le raccord aux jambes et l’échelle finale restent à vérifier.

[Voir les quatre équipements sur trois fonds](workshop-wave-04-captures/components.png). Les masques de palette sont calculés dans la mémoire de l’aperçu et ne remplacent pas des masques peints ni des équipements riggés. Les contrôles de coloration sont consignés dans la vérification des palettes.

## Chell — animation non validée

La première tentative est conservée dans `assets/portal/animation/chell-walk-attempt-01.png`. La deuxième version courante améliore l’alternance des bras, mais les contacts 0 et 2 gardent le même placement des jambes. Les pointes des pieds débordent dans les cellules suivantes : les cellules 1 et 3 contiennent des fragments voisins. Le défaut se voit en lecture agrandie et à 72 pixels. Une différence de pixels entre les quatre cellules et des hauteurs presque constantes ne prouvent pas un cycle correct.

[Voir les cellules et les appuis de l’étude v2](workshop-wave-04-captures/animation.png). `technicalReady` et `runtimePreviewAllowed` restent `false`. Aucun remplacement de cellule n’est actif ; Chell utilise sa pose fixe antérieure.

La correction par contact indépendant a été refusée par le service (`moderation_blocked`, sortie, catégorie `other`, requête `8d561e79-284d-4ce4-94b8-b9451b4f4238`). Aucun PNG de contact opposé n’existe. Cette correction est arrêtée, sans relance ni substitution. Le [journal exact des générations et du refus](../execution-workshop-wave-04.json) conserve les 19 événements : 18 sorties incluant les deux atlas, puis un refus.

## Ancres et fichiers antérieurs

Les cellules 0, 4, 5, 6 et 7 des anciens atlas sont mesurées sans modifier leurs PNG. Le bas visible fournit Y ; un X commun médian évite les sauts horizontaux lorsque la bande basse change de pied d’appui. La hauteur de référence est de 72 pixels logiques du canvas, avant sa mise à l’échelle CSS. Ces pivots calculés ne constituent pas une nouvelle approbation artistique des animations historiques.

Les cellules 4 à 7 de Spyro correspondent à différents états de glissade, vol, saut et charge. Le laboratoire garde sa pose fixe et `previewAnimationAllowed: false`. Cloud et Crash conservent leurs états de développement antérieurs. Chell reste fixe tant que l’étude de marche n’est pas validée.

Les empreintes de la base ont été revérifiées : **173/173 images antérieures, 13/13 rapports antérieurs et 43/43 candidats de galerie inchangés**. Les images anciennes restent visibles dans les comparaisons.

## Portée de la vérification

Le [rapport JSON](workshop-wave-04.json) relie les 17 revues à leurs SHA et, pour l’atlas, à la séquence de cellules mesurée. Il contient les boîtes, marges, contrôles et captures. Les mesures sont reproductibles avec `node scripts/artReview/buildWorkshopAssets.mjs --check` ; ce contrôle, l’audit des assets et des contrats, la syntaxe Node et `git diff --check` passent. La dernière injection n’a changé que les libellés de revue ; sources et géométrie du manifeste sont identiques à l’instantané précédent. La revue visuelle couvre quatre vues réelles à 1280 × 1000 ; les traversées multi-formats, les collisions et les palettes relèvent des rapports de vérification séparés.
