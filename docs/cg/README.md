# Production CG — fidélité et variantes

## Avancement au 14 décembre 2026 · Apogée

Les **84 séries originales** sont complètes. Le [bilan des originaux par thème et par univers](BILAN_OC_APOGEE_2026-12-14.md) couvre les 1 257 illustrations applicables. Les trois exclusions historiques de l’Ancre concernent la plage, le service et le changement de tenue. Les séries des autres héros comprennent quinze scènes chacune.

| Univers | Personnages qui passent de 1/15 à 15/15 | Avant | Après | Part |
|---|---|---:|---:|---:|
| Thalassa Mnémique | [Oryn Pell](oryn-pell-apogee-2026-12-14.json) et [Sio Lume](sio-lume-apogee-2026-12-14.json) | 17/45 | 45/45 | 100 % |
| Méridien Creux | [Ysolde Quarz](ysolde-quarz-apogee-2026-12-14.json) et [Bramm Treize](bramm-treize-apogee-2026-12-14.json) | 17/45 | 45/45 | 100 % |
| Viridienne Ultime | [Cael Rhizome](cael-rhizome-apogee-2026-12-14.json) et [Mousse-Nœud](mousse-noeud-apogee-2026-12-14.json) | 17/45 | 45/45 | 100 % |
| Aevum Fracture | [Élise Varenne](elise-varenne-apogee-2026-12-14.json) et [Tomas Grey](tomas-grey-apogee-2026-12-14.json) | 17/45 | 45/45 | 100 % |

| Indicateur | Essor | Apogée | Part |
|---|---:|---:|---:|
| Univers originaux entièrement illustrés | 21/25 | 25/25 | 100 % |
| Séries originales complètes | 76/84 | 84/84 | 100 % |
| Illustrations originales disponibles | 1 145/1 257 | 1 257/1 257 | 100 % |
| Séries complètes du catalogue entier | 103/1 912 | 111/1 912 | 5,81 % |
| Illustrations disponibles du catalogue entier | 1 840/28 672 | 1 952/28 672 | 6,81 % |

Le [bilan général](BILAN_APOGEE_2026-12-14.md) recense encore **26 720 scènes à produire**. Il reste 276 séries partielles et 1 525 sans illustration. Les [revues individuelles](reviews/README-apogee-2026-12-14.md) décrivent les écarts de pose et de costume. La mesure porte sur la disponibilité des médias et la couverture des scènes. La fidélité artistique reste à valider.

Le Journal calcule pour sa part la progression de la sauvegarde locale. Il tient compte des personnages recrutés, des univers masqués et des extensions présentes. Dans **Univers → Illustrations**, choisir **Voir les illustrations** ouvre la galerie sur les images obtenues dans ce monde. **Série** parcourt toutes les familles du personnage sélectionné. Le retour à la sélection conserve les filtres.

### Consulter la galerie hors ligne

Exécuter `python3 scripts/buildCgBibleGallery.py --no-zip /chemin/vers/nouveau-dossier` depuis la racine avec Node 22 et les médias installés. Ouvrir `index.html` pour consulter les 1 912 fiches et la sélection de 196 images, dont les 120 scènes des huit séries. Omettre `--no-zip` pour exporter aussi l’archive.

## Historique du 14 décembre 2026 · Essor

Les 84 personnages originaux ont désormais un portrait individuel dans la galerie. Cette livraison ajoute 35 illustrations à la version `50c8dde80`. Le [bilan par thème](BILAN_ESSOR_2026-12-14.md) et les [revues des dix personnages](reviews/README-essor-2026-12-14.md) décrivent les résultats.

| Mesure | Avant | Après | Avancement |
|---|---:|---:|---:|
| [Azael Vorn](azael-vorn-essor-2026-12-14.json) | 2/15 | 15/15 | 100 % |
| [Stage Light Tech](stage-light-mj-essor-2026-12-14.json) | 1/15 | 15/15 | 100 % |
| Personnages originaux avec une illustration | 76/84 | 84/84 | 100 % |
| Portraits CG01 des originaux | 74/84 | 84/84 | 100 % |
| Séries originales complètes | 74/84 | 76/84 | 90,48 % |
| Illustrations originales disponibles | 1 110/1 257 | 1 145/1 257 | 91,09 % |
| Séries complètes sur tous les univers | 101/1 912 | 103/1 912 | 5,39 % |
| Illustrations disponibles sur tous les univers | 1 805/28 672 | 1 840/28 672 | 6,42 % |

À la publication d’Essor, les 112 scènes originales restantes se répartissaient entre huit personnages. Chacun avait alors son portrait CG01.

| Univers | Personnages | Illustrations restantes |
|---|---|---:|
| Thalassa Mnémique | Oryn Pell et Sio Lume | 28 |
| Méridien Creux | Ysolde Quarz et Bramm Treize | 28 |
| Viridienne Ultime | Cael Rhizome et Mousse-Nœud | 28 |
| Aevum Fracture | Élise Varenne et Tomas Grey | 28 |

Les 112 scènes disposent d’une fiche de mise en scène et d’une référence vérifiée. Les trois exceptions documentées chez les originaux et les cinq autres exceptions du catalogue restent exclues. Les 94 versions archivées s’ajoutent aux 1 840 images actives pour les contrôles de fichiers. La fidélité 1:1 reste à évaluer. Le gant de Stage Light Tech en CG05 et la visibilité des cornes d’Azael en CG11 font notamment partie des écarts consignés.

### Exporter la galerie de suivi

Exécuter `python3 scripts/buildCgBibleGallery.py /chemin/vers/nouveau-dossier` à la racine, avec Node 22 sur le chemin de recherche et les médias déployés localement. Ouvrir le fichier `index.html` produit pour consulter les 1 912 fiches et les 84 illustrations sélectionnées. Le tri des séries partielles utilise les cases applicables et le filtre de préparation permet d’isoler les séries qui disposent de tous les briefs restants. Ajouter `--check` avant le chemin pour contrôler le dossier et l’archive.

## Historique du 14 décembre 2026 · deuxième livraison

Le [bilan par thème](BILAN_FINALE_2026-12-14.md) mesure les images qui s’ouvrent dans la galerie locale avec tous les médias installés. Les huit exceptions documentées restent hors du total applicable. Le classeur Excel du 20 novembre reste un instantané de cette date.

| Périmètre | Première livraison | Après cette livraison | Avancement |
|---|---:|---:|---:|
| [Brokk Embervein](brokk-embervein-finale-2026-12-14.json) | 5/15 | 15/15 | 100 % |
| [Korr Venn](korr-venn-finale-2026-12-14.json) | 0/15 | 15/15 | 100 % |
| [King of Pop Avatar](king-of-pop-avatar-finale-2026-12-14.json) | 14/15 | 15/15 | 100 % |
| Références d’identité des originaux | 76/84 | 84/84 | 100 % |
| Séries originales complètes | 71/84 | 74/84 | 88,10 % |
| Illustrations originales | 1 084/1 257 | 1 110/1 257 | 88,31 % |
| Séries complètes sur tous les univers | 98/1 912 | 101/1 912 | 5,28 % |
| Illustrations sur les 525 univers | 1 779/28 672 | 1 805/28 672 | 6,30 % |

Les dix personnages originaux encore incomplets disposent de **147 fiches de scène prêtes sur 147**. Chaque scène figure dans le plan, la bible et la file de production. L’audit exige le statut `ready-for-generation` et une référence d’identité vérifiée. Les 147 images restent à créer. Les sprites documentent l’identité à leur propre échelle. Les détails de costume qu’ils ne montrent pas demandent une revue.

Le catalogue compte 278 séries partielles et 1 533 sans illustration. Sur 26 867 cases à produire, 26 427 attendent une référence, 193 un brief individuel, 228 sont prêtes et 19 ont fait l’objet d’un refus. Les 94 variantes antérieures sont accessibles. Les [notes de revue](reviews/README-finale-2026-12-14.md) détaillent les écarts visuels et l’historique de la tenue Rhythm Guard. Aucune validation de fidélité 1:1 n’est déduite de ces chiffres.

### Consulter une copie hors ligne

La deuxième livraison proposait 46 images en pleine résolution. L’export Essor conserve ces 46 images dans sa sélection.

## Historique du 14 décembre 2026 · première livraison

La [bible](roster-fidelity-bible-2026-10-18.json), le [plan](roster-production-2026-10-18.json) et la [file de production](roster-global-batch-wave11-2026-10-26.json) conservent leurs noms historiques. Le classeur Excel du 20 novembre reste un instantané de cette date.

| Périmètre | Fiches | Cases applicables | CG livrées | À produire | Variantes conservées |
|---|---:|---:|---:|---:|---:|
| Ensemble des 525 univers | 1 912 | 28 672 | 1 779 | 26 893 | 94 |
| Créations originales selon la bible | 84 | 1 257 | 1 084 | 173 | 12 |

Sur 28 680 cases, huit ont une exception documentée. **98 fiches couvrent toutes les cases applicables**, 280 sont partielles et 1 534 ne présentent encore aucune CG. Parmi les cases sans illustration, 26 531 demandent une référence, 236 un brief, 106 sont prêtes pour la génération et 20 ont fait l’objet d’un refus. Une correction refusée concerne une œuvre déjà livrée et reste comptée séparément.

- [Ixo-9](ixo-9-continuation-2026-12-14.json) reçoit les huit scènes CG08 à CG15. La série couvre les quinze cases. La tenue de scène en CG13 est une interprétation hypothétique.
- [Brokk Embervein](brokk-embervein-continuation-2026-12-14.json) reçoit ses cinq premières CG. Le portrait montre une scène nocturne, un regard dirigé vers la droite et le marteau tête haute. Le brief initial prévoyait l’aube, un regard vers la gauche et la position inverse.
- [Korr Venn](korr-venn-wave14-plan-2026-12-14.json) dispose de quinze propositions de mise en scène. Elles restent hors de la galerie.
- La bible retrouve 56 portraits originaux dont l’image et le reçu correspondent aux empreintes déjà publiées. Elle contient désormais les 76 références internes documentées. Les fiches de 800 illustrations déjà livrées ont retrouvé le statut de production correspondant.

### Reproduire le décompte

Le [premier bilan du 14 décembre](BILAN_2026-12-14.md) reste consultable. Pour produire un bilan à jour, lancer `npm run --silent cg:bible:bilan`. Les options `-- --oc --gaps` ajoutent le détail des fiches originales incomplètes. L’option `-- --hero ixo_9` limite le calcul à un seul personnage. Une case sans objet sort du dénominateur. Un fichier inaccessible reste dans le dénominateur et déclenche une anomalie.

Depuis la racine, utiliser Node 22 avec les dépendances du dépôt et les médias déployés dans `public`, y compris les contenus DLC et Git LFS. Les trois premières commandes produisent du JSON sur la sortie standard.

```sh
node scripts/auditCgBibleProgress.mjs
node scripts/auditCgBibleProgress.mjs --oc --gaps
node scripts/auditCgBibleProgress.mjs --hero ixo_9
node --test scripts/auditCgBibleProgress.test.mjs
```

Pour chaque case livrée, le contrôle rapproche le plan, la bible, la file et le catalogue du jeu. Il lit le PNG source, le WebP 1 536 × 2 048 et sa miniature 384 × 512, puis compare les dimensions, le format RVB opaque et les empreintes SHA-256. Deux révisions intermédiaires utilisent les empreintes de [l’audit de novembre](fidelity-delivery-wave12-2026-11-01.json). Les alternatives des cases CG13 et CG15 partagent chacune une seule case. Les anciennes versions sont contrôlées séparément.

Une image active absente du poste, un pointeur LFS ou une empreinte différente produit un code de sortie non nul. La case concernée apparaît dans `unavailable`. Le champ `unproduced` recense les cases sans livraison et `--gaps` donne le détail par personnage. L’intégrité des fichiers ne certifie aucune fidélité visuelle 1:1.

## Historique

L’intégration W17 du 9 novembre conserve le plan et les preuves de production historiques. Les [annexes de références courantes](W17_REFERENCE_METADATA_AMENDMENTS_2026-11-09.md) décrivent les nouveaux candidats natifs et les descripteurs vérifiés par le contrôle partagé, sans nouvelle CG ni approbation de fidélité.

[Vérification d’intégration à master](MASTER_INTEGRATION_2026-11-02.md) : hub, galerie, variantes, références Rift et classeur synchronisés.

## Alien, Predator et Infernum du 20 novembre 2026

**51 nouveaux décors CG03** portent la famille Alien et Predator à **66/66** fiches équipées dans **16 univers**. **10 scènes de Morcant l’Enchaîné** portent sa série à **15/15** dans *Infernum: Nine Pits*. [Planches, sources et illustrations](reviews/horror-alien-predator-cg-2026-11-20/README.md).

## Univers d’horreur du 20 novembre 2026

Cette vague livre **66 décors CG03** répartis sur **17 univers d’horreur**. **3 variantes de Jonas Mire** portent le Testament des noyés à 45 CG sur 45. La galerie contient 70 décors pour les 70 fiches du roster dans les univers sélectionnés. [Planches, sources et illustrations](reviews/horror-cg-2026-11-20/README.md).

## Music par univers du 20 novembre 2026

Cette vague ajoute **79 décors CG03** pour **26 univers Music** et **21 scènes, poses ou accessoires**. La galerie livre **154 décors sur 154** pour la catégorie Music. Il reste **2 110 CG Music** à réaliser. [Planches, sources et illustrations](reviews/music-universes-2026-11-20/README.md).

## Série Music du 20 novembre 2026

Cette vague ajoute **55 CG Music** pour 41 personnages, dont **36 décors CG03** et **19 scènes, poses ou accessoires**. Ado Avatar possède **15 des 15 CG** de sa série. À l’issue de cette vague, 2 210 CG Music restaient à produire, dont 79 décors. Le roster complet compte **27 136 emplacements ouverts**. [Planches et illustration par personnage](reviews/music-long-2026-11-20/README.md).

## Portraits Music du 20 novembre 2026

La [planche des personnages Music](reviews/music-portraits-2026-11-20/README.md) présente **six CG01 en pied** intégrées à la galerie et **sept études de portrait** documentées. Chaque illustration a sa propre pose et son propre décor. Les essais précédents restent accessibles dans le dossier de revue. Parmi les 154 personnages Music, **148 CG01 restent à réaliser**, dont les sept personnages déjà étudiés. Le [classeur de fidélité](Multiverse_Breach_Fidelite_CG.xlsx) suit la livraison et la couverture des références.

## Décors Music du 20 novembre 2026

La [vague Music](reviews/music-domains-2026-11-20/README.md) ajoute **39 CG03** dans **11 univers**. Chaque personnage reçoit un décor seul, ancré dans la continuité du jeu, avec une composition propre. Le [classeur de fidélité](Multiverse_Breach_Fidelite_CG.xlsx) suit cette livraison. À l’issue de cette vague, 115 décors CG03 restaient à produire pour les 154 personnages Music.

## Reprise du 1er novembre 2026 — Alien et associés, vague 12

**60 nouvelles CG et quatre atlas de seize poses** sont livrés pour Bishop, Ellen Ripley, Jungle Hunter et Greyback ; les anciens atlas restent disponibles en variantes. Le catalogue compte **1 406 CG**. Le [bilan de la vague](FIDELITY_PROGRESS_WAVE12_2026-11-01.md), le [classeur](Multiverse_Breach_Fidelite_CG.xlsx) et la [file prioritaire de 40 + 26 personnages](alien-associated-priority-batches-wave12-2026-11-01.json) distinguent les quatre séries terminées des **62 personnages encore à produire** dans ce périmètre.

## Historique du 28 octobre 2026 — lots de 40, vague 11

Les [lots par agent](roster-agent-batches-40-2026-10-26.json) couvrent les 1 848 séries initialement incomplètes, en groupes de 40 (dernier reliquat : 8). Le [point de livraison](FIDELITY_PROGRESS_WAVE11_2026-10-26.md) compte **376 nouvelles CG intégrées, soit 1346 CG au total**, et **15 nouveaux atlas**, avec chaque ancien accessible en variante. Les cinq lots de 40 restent incomplets et en pause technique après des coupures de l’exécuteur et la saturation du stockage. Le [classeur](Multiverse_Breach_Fidelite_CG.xlsx) couvre 1346 CG. La [consigne unique](PROMPT_GLOBAL_ROSTER_1_1.txt) et le [manifeste](roster-global-batch-wave11-2026-10-26.json) conservent les thèmes spéciaux, les poses et décors distincts ainsi que les limites des références.

## Historique du 25 octobre 2026 — vague 10 et consigne commune

La [consigne unique pour tout le roster](PROMPT_GLOBAL_ROSTER_1_1.txt) et le [manifeste complet du 25 octobre](roster-global-batch-wave10-2026-10-25.json) couvrent **1 912 personnages, 525 univers et 28 680 emplacements CG**. Les règles restent identiques ; seul le chemin d’entrée du manifeste est actualisé. Une fiche préparée ne devient pas une image produite.

Cette vague livre **75 nouvelles CG : cinq séries complètes de quinze** pour Thaleia de Naxos, Mei Zhen, Yrsa Lieuse-de-Runes, Sumaq Khipu et Rei Kagetsu, avec poses et décors distincts, ainsi que **cinq atlas, soit 80 poses redessinées et revues indépendamment**. Les anciens atlas restent accessibles en variantes ; les **2 967 médias CG antérieurs** sont inchangés.

À son terme, la galerie contenait **970 CG pour 71 personnages, dont 64 séries complètes applicables**, avec **1064 versions et 3 192 médias enregistrés**. Le [classeur Excel](Multiverse_Breach_Fidelite_CG.xlsx), son [guide](EXCEL_FIDELITE.md) et son [audit indépendant](Multiverse_Breach_Fidelite_CG.validation.json) suivent les références, variantes et vrais blocages. **27 702 emplacements restaient à produire à cette étape**, avec huit N/A inchangés. Les variantes familiales et les limites des sources restent documentées, sans certification absolue de fidélité 1:1.

Points d’entrée : [aperçu des cinq séries](screenshots/roster-wave10-overview-2026-10-25.webp), [bilan de la vague](FIDELITY_PROGRESS_WAVE10_2026-10-25.md), [quinze CG par personnage et comparaisons d’atlas](reviews/wave10-2026-10-25/README.md), [audit des médias](fidelity-delivery-wave10-2026-10-25.json). Le [plan](roster-production-2026-10-18.md) et la [bible](ROSTER_FIDELITY_BIBLE_2026-10-18.md) gardent leurs noms stables avec les données courantes.

Les rapports historiques restent figés. Le contrôle courant s’écrit dans un nouveau rapport : `node scripts/auditCgFidelityDelivery.mjs --write --date 2026-11-01 --output docs/cg/fidelity-delivery-wave12-2026-11-01.json`. `npm run cg:global:batch:check` contrôle le manifeste ; `npm run cg:global:prompt -- mei_zhen CG01` affiche une fiche sans générer une image. Les [manifestes du 23](roster-global-batch-2026-10-23.json), [du 24](roster-global-batch-2026-10-24.json) et [du 25, vague 9](roster-global-batch-2026-10-25.json) restent figés.

## Historique du 25 octobre 2026 — vague 9

Cette vague a livré **75 CG** pour Doros Main-de-Bronze, Lin Yue, Eira Hrafnsdóttir, Killa Mayu et Aoi Mikazuki, ainsi que cinq atlas de seize poses. À son terme, la galerie contenait **895 CG pour 66 personnages, dont 59 séries complètes applicables**, avec **989 versions et 2 967 médias**. **27 777 emplacements** restaient à produire, avec huit N/A inchangés. Les 2 742 médias CG antérieurs étaient conservés.

Le [bilan de la vague 9](FIDELITY_PROGRESS_WAVE9_2026-10-25.md), ses [planches et revues](reviews/wave9-2026-10-25/README.md), ses [contrôles finaux](reviews/wave9-2026-10-25/final-checks.json) et le [manifeste du 25](roster-global-batch-2026-10-25.json) sont historiques et figés. Le classeur, le guide, le plan, la bible et le nouveau manifeste portent les données courantes de la vague 11 ci-dessus.

## Historique du 24 octobre 2026 — vague 8

Cette vague a livré **75 CG** pour Imani Quell, Bram Quill, Lio Ferrante, Anton Rook et Khepri-Sen, ainsi que cinq atlas de seize poses. À son terme, la galerie contenait **820 CG pour 61 personnages, dont 54 séries complètes applicables**, avec **914 versions et 2 742 médias**. **27 852 emplacements** restaient à produire, avec huit N/A inchangés. Les 2 517 médias CG antérieurs étaient conservés.

Le [bilan de la vague 8](FIDELITY_PROGRESS_WAVE8_2026-10-24.md), ses [planches et revues](reviews/wave8-2026-10-24/README.md), ses [contrôles finaux](reviews/wave8-2026-10-24/final-checks.json) et le [manifeste du 24](roster-global-batch-2026-10-24.json) sont historiques et figés. Le classeur, le guide, le plan, la bible et le nouveau manifeste portent les données courantes de la vague 11 ci-dessus.

## Historique du 23 octobre 2026 — vague 7

La [consigne unique pour tout le roster](PROMPT_GLOBAL_ROSTER_1_1.txt) et son [manifeste complet](roster-global-batch-2026-10-23.json) couvrent **1 912 personnages, 525 univers et 28 680 emplacements CG**, avec incarnations, références, thèmes imposés, poses et décors distincts. Une entrée préparée reste distincte d’une image réellement produite.

Cette vague a livré **75 nouvelles CG : cinq séries complètes de quinze** pour Nessa Vire, Aelwen Starbough, Capitaine Ysara Flint, Aurelia Marcellina et Seyra Tal. **Cinq atlas, soit 80 poses**, ont été redessinés et revus indépendamment. Les anciens atlas restent accessibles en variantes ; les **2 292 médias CG antérieurs** sont inchangés.

À son terme, la galerie contenait **745 CG pour 56 personnages, dont 49 séries complètes applicables**, avec **839 versions et 2 517 médias enregistrés**. Le [classeur Excel courant](Multiverse_Breach_Fidelite_CG.xlsx), son [guide](EXCEL_FIDELITE.md) et son [audit indépendant](Multiverse_Breach_Fidelite_CG.validation.json) suivent les références, comparaisons, variantes et vrais blocages. **27 927 emplacements restaient à produire** ; les huit N/A documentés restent inchangés. La tenue empruntée à Aurelia pour Seyra CG13 ne devient pas une référence d’identité ou d’anatomie. Aucune case ne certifie automatiquement une fidélité parfaite 1:1.

Points d’entrée : [aperçu des cinq séries](screenshots/roster-wave7-overview-2026-10-23.webp), [bilan de la vague](FIDELITY_PROGRESS_WAVE7_2026-10-23.md), [index des CG et comparaisons d’atlas](reviews/wave7-2026-10-23/README.md), [audit des médias](fidelity-delivery-wave7-2026-10-23.json). Le [plan](roster-production-2026-10-18.md) et la [bible](ROSTER_FIDELITY_BIBLE_2026-10-18.md) gardent leurs noms stables avec les données courantes.

Le manifeste du 23 et les rapports de cette vague restent figés. Le classeur, le guide, le plan, la bible et le nouveau manifeste portent les données courantes de la vague 11 ci-dessus.

## Historique du 23 octobre 2026 — vague 6

La [consigne unique pour tout le roster](PROMPT_GLOBAL_ROSTER_1_1.txt) et son [manifeste complet](roster-global-batch-2026-10-23.json) couvrent **1 912 personnages, 525 univers et 28 680 emplacements CG**. Ils conservent les incarnations, les références, les thèmes imposés, les poses et décors distincts, les variantes et les états réels de production. Une consigne commune permet de poursuivre tous les sujets sans réécrire la demande ; elle ne produit pas les milliers d’images par un seul appel.

Cette vague a livré **75 nouvelles CG : cinq séries complètes de quinze** pour Brann Crow, Lyra Hexwind, Mercy Ash, Dr Mara Ell et Orin Vale. **Cinq atlas, soit 80 poses**, ont été réellement redessinés d’après leurs portraits V2 sélectionnés et revus indépendamment. Les anciens atlas restent accessibles en variantes ; les **2 067 médias CG antérieurs** sont inchangés.

À son terme, la galerie contenait **670 CG pour 51 personnages, dont 44 séries complètes applicables**, avec **764 versions et 2 292 médias enregistrés**. Le [classeur Excel courant](Multiverse_Breach_Fidelite_CG.xlsx), son [guide](EXCEL_FIDELITE.md) et son [audit indépendant](Multiverse_Breach_Fidelite_CG.validation.json) donnent accès aux références, aux comparaisons et à la consigne commune. **28 002 emplacements restaient à produire** ; les huit N/A documentés restent inchangés. Les lacunes de référence, refus réels et créneaux non tentés sont distincts. Aucune case ne certifie automatiquement une fidélité parfaite 1:1.

Points d’entrée : [aperçu des cinq séries](screenshots/roster-wave6-overview-2026-10-23.webp), [bilan de la vague](FIDELITY_PROGRESS_WAVE6_2026-10-23.md), [index des CG et comparaisons d’atlas](reviews/wave6-2026-10-23/README.md), [audit des médias](fidelity-delivery-wave6-2026-10-23.json). Le [plan](roster-production-2026-10-18.md) et la [bible](ROSTER_FIDELITY_BIBLE_2026-10-18.md) gardent leurs noms stables avec les données courantes.

Les rapports de cette vague restent figés ; le classeur, le guide, le plan, la bible et le manifeste portent les données courantes de la vague 11 ci-dessus.

## Historique du 22 octobre 2026 — vague 5

Cette reprise ajoute **75 nouvelles CG : cinq séries complètes de quinze** pour Jax Rook, Seraphine Meridius, Mara Veylan, Dr Celeste Ray et Nefra de la Balance. Chaque CG conserve son thème, avec une pose ou composition et un décor distincts. Les portraits V2 sélectionnés servent de références internes pour ces personnages originaux ; les limites des détails hors champ restent documentées.

À l’issue de cette vague, la galerie comptait **595 CG pour 46 personnages, dont 39 séries complètes applicables**, avec 689 versions et 2 067 médias enregistrés. **Six nouveaux atlas, soit 96 poses revues**, corrigeaient Crash dans son incarnation Crash 4 (2020) et les cinq personnages ci-dessus. Les anciens atlas restent accessibles en variantes ; les 1 842 médias CG antérieurs étaient inchangés.

Points d’entrée : [aperçu des cinq séries](screenshots/roster-wave5-overview-2026-10-22.webp), [bilan de la vague](FIDELITY_PROGRESS_WAVE5_2026-10-22.md), [index des quinze CG par personnage et des six comparaisons d’atlas](reviews/wave5-2026-10-22/README.md), [audit des médias](fidelity-delivery-wave5-2026-10-22.json).

À cette étape, **28 077 emplacements restaient à produire** ; les huit N/A documentés étaient inchangés. Les 11 écarts majeurs de sprites encore ouverts, les refus réels du service et les créneaux non tentés restaient distincts. Le classeur, le plan et la bible portent maintenant les données de la vague 10 décrite plus haut.

Le bilan et l’audit de cette vague restent figés. Le contrôle courant utilise la commande explicite de la vague 10 indiquée plus haut.

## Historique du 20 octobre 2026 — vague 4

Cette reprise ajoute **135 nouvelles CG : neuf séries complètes** pour Crash Bandicoot, Spyro, Rayman, Chell, Elara Voss, Neris Vale, Kael Venn, Eira Solenne et Nyra Vale. Chaque série conserve ses quinze thèmes, avec une pose et un décor propres à chaque CG. Les références individuelles et incarnations ont été inspectées ; les essais remplacés restent conservés.

À l’issue de cette vague, la galerie comptait **520 CG pour 41 personnages, dont 34 séries complètes applicables**, avec 614 versions conservées et 1 842 fichiers CG vérifiés. Les deux atlas d’Elara et de Nyra ont aussi reçu de vrais nouveaux dessins référencés V2, 32 poses revues ; leurs anciens atlas restent accessibles en variantes. Les 385 sélections CG antérieures, 302 définitions hors pilote, 94 révisions et 1 437 médias de la vague précédente sont inchangés.

Points d’entrée historiques : [aperçu des neuf séries](screenshots/roster-wave4-overview-2026-10-20.webp), [bilan de la vague 4](FIDELITY_PROGRESS_WAVE4_2026-10-20.md), [index des quinze CG par personnage et revues](reviews/wave4-2026-10-20/README.md), [comparaison Elara](screenshots/elara-voss-sprite-comparison-wave4-2026-10-20.webp), [comparaison Nyra](screenshots/nyra-vale-sprite-comparison-wave4-2026-10-20.webp).

À cette étape, le classeur regroupait les 1 912 personnages, 525 univers et 28 680 emplacements, avec **28 152 emplacements restant à produire** et 12 écarts majeurs de sprites encore ouverts. Les huit N/A documentés et les refus historiques demeuraient distincts. Le [classeur](Multiverse_Breach_Fidelite_CG.xlsx), son [audit](Multiverse_Breach_Fidelite_CG.validation.json), son [guide](EXCEL_FIDELITE.md), le [plan](roster-production-2026-10-18.md) et la [bible](ROSTER_FIDELITY_BIBLE_2026-10-18.md) ont depuis été actualisés à la vague 10 décrite plus haut.

L’[audit CG de cette vague](fidelity-delivery-wave4-2026-10-20.json) contrôle 1 842 fichiers distincts, dont les 249 du pilote historique. Ce rapport historique reste figé ; pour contrôler les données courantes, utiliser la commande de la vague 11 indiquée plus haut avec son nom de sortie explicite.

## Historique du 20 octobre 2026 — vague 3

Cette reprise ajoute **116 nouvelles CG pour onze personnages**, dont sept séries complètes de quinze : Sable, Loom, Tessera, Quillon, Nadir, Elyra et Oryn. Raven, Stitch, Starfire et Jack ont des séries partielles explicitement suivies. La galerie compte désormais **385 CG pour 32 personnages, dont 25 séries complètes applicables**. Les poses, décors et thèmes spéciaux ont une revue visuelle ; les anciennes images restent conservées.

L’[aperçu de cette étape](screenshots/roster-wave3-overview-2026-10-20.webp), le [bilan de cette reprise](FIDELITY_PROGRESS_2026-10-20.md) et les [planches et revues de la vague](reviews/wave3-2026-10-20/README.md) montrent les images livrées et leurs limites. Le [contrôle global daté du 20](fidelity-delivery-2026-10-20.json) vérifie 1 437 fichiers, dont les 249 fichiers historiques intacts. Le registre hors pilote contient 302 CG, sans image ajoutée pour un créneau seulement planifié.

Les seize poses du sprite existant d’Elyra ont aussi un [cadrage corrigé](reviews/wave3-2026-10-20/elyra-frame-packing-before-after.webp), sans nouveau dessin. L’aperçu du Hub présente les versions courantes et anciennes des huit héros concernés. Le suivi distingue neuf nouveaux refus CG et quarante créneaux non tentés, sans exception N/A inventée. **28 287 emplacements restent à produire sur le roster entier ; aucune fidélité parfaite 1:1 n’est certifiée automatiquement.**

À l’issue de cette vague 3, le classeur comptait 385 CG, 479 versions et 2 600 images incorporées ; son audit avait vérifié les 1 912 sprites sélectionnés et 9 395 liens locaux. Les fichiers stables du [classeur](Multiverse_Breach_Fidelite_CG.xlsx), du [guide](EXCEL_FIDELITE.md), de la [bible](ROSTER_FIDELITY_BIBLE_2026-10-18.md) et du [plan complet](roster-production-2026-10-18.md) reflètent maintenant la vague 10 décrite plus haut. Le rapport historique à 385 CG reste figé ; les nouveaux audits utilisent un nom de sortie propre à leur vague.

## Historique du 18 octobre 2026

Le [classeur Excel de fidélité et de production](Multiverse_Breach_Fidelite_CG.xlsx) rassemble les **1 912 personnages, 525 univers et 28 680 emplacements CG**, avec vignettes incorporées, références, comparaisons, contrôles et variantes. Le [guide du classeur](EXCEL_FIDELITE.md) explique les filtres et les champs de revue conservés lors des reconstructions. La [bible de continuité](ROSTER_FIDELITY_BIBLE_2026-10-18.md) documente les incarnations retenues ou proposées et les critères visuels propres aux personnages.

Le [bilan de livraison et les planches de contrôle](FIDELITY_PROGRESS_2026-10-18.md) présentent les images réellement intégrées, les variantes conservées et le travail encore ouvert sur le reste du roster.

La demande actuelle couvre l’ensemble du roster, au-delà des six personnages du pilote. Chaque nouvelle CG doit préserver son incarnation et son thème, utiliser une pose réellement différente et un décor distinct. Les CG spéciales suivent les thèmes déjà définis dans le catalogue : une nouvelle pose ou un nouveau fond ne remplace pas le thème demandé.

Les anciennes sources, masters et miniatures du pilote restent disponibles comme variantes antérieures. Le registre [`cgRevisions.generated.json`](../../src/game/cg/cgRevisions.generated.json) sélectionne les corrections courantes sans changer les identifiants de collection, favoris ou déblocages. Le registre [`cgRosterArtwork.generated.json`](../../src/game/cg/cgRosterArtwork.generated.json) ajoute 186 CG réellement livrées hors pilote. La [nouvelle vague de 120 CG](reviews/wave2-2026-10-18/README.md) complète Doom Slayer Eternal, Sonic moderne, Aloy, Bastion Korr, Dante DMC5, Chris Redfield RE1 1996, Nova Vey et Marrow Kade. Avec le pilote, la galerie contient **269 CG pour 21 personnages, dont 18 séries complètes**; le reste du roster reste à produire. Elle propose la sélection d’une version et sa comparaison à la version antérieure ou à la CG01 du même personnage.

L’[aperçu des huit séries](screenshots/roster-wave2-overview-2026-10-18.webp) et la [comparaison des trois sprites corrigés](reviews/wave2-2026-10-18/sprite-before-after.webp) donnent accès aux visuels courants. Les anciens atlas de Dante, Doom Slayer et Chris sont conservés en variantes. Le classeur consigne les incarnations inspectées, la portée exacte de chaque référence et les écarts encore ouverts, sans attribuer automatiquement une fidélité parfaite 1:1.

Le [suivi complet du roster](roster-production-2026-10-18.md) recense 1 912 personnages et la matrice des 15 types. Il distingue les fichiers livrés, les emplacements non produits, les incarnations à préciser et les thèmes spéciaux encore à documenter. Un emplacement prévu n’est jamais installé comme image terminée.

Pour les données courantes, le contrôle de livraison se lance avec `node scripts/auditCgFidelityDelivery.mjs --write --date 2026-10-25 --output docs/cg/fidelity-delivery-wave10-2026-10-25.json`. Ce nom de sortie conserve les rapports historiques. Le contrôle compare notamment les 249 anciens fichiers à leur manifeste historique, vérifie les nouveaux fichiers et compte uniquement les versions réellement enregistrées. Les empreintes et dimensions ne prouvent pas à elles seules une pose distincte ou une fidélité 1:1 : les images doivent aussi être examinées visuellement.

Pour intégrer des séries supplémentaires, `node scripts/installCgRosterDeliveries.mjs <reçu.json> --write` valide les identités, les fichiers, les poses et les exceptions N/A avant d’ajouter les seules images livrées. Les preuves privées et chemins de génération restent hors du registre utilisé par le jeu. Régénérer ensuite le plan, la bible et le classeur avec `npm run cg:roster:plan`, `npm run cg:fidelity:bible` et `npm run cg:fidelity:excel`.

## Registres

- [`CG_PILOT_REFERENCE_AUDIT.md`](./CG_PILOT_REFERENCE_AUDIT.md) — périmètre, continuités, références officielles et gates de production;
- [`CG_PILOT_PROMPTS.md`](./CG_PILOT_PROMPTS.md) — prompts exacts des six références personnage CG 01;
- [`prompts/halo-chief-arbiter-cg02-05-openai-v1.md`](./prompts/halo-chief-arbiter-cg02-05-openai-v1.md) — prompts et QA Halo CG 02–05;
- [`prompts/resident-evil-wesker-jill-cg02-05-openai-v1.md`](./prompts/resident-evil-wesker-jill-cg02-05-openai-v1.md) — prompts et QA Wesker/Jill CG 02–05;
- [`prompts/leon-anchor-cg02-05-openai-v1.md`](./prompts/leon-anchor-cg02-05-openai-v1.md) — prompts et QA Leon/Ancre CG 02–05;
- [`prompts/halo-chief-arbiter-cg06-08-openai-v1.md`](./prompts/halo-chief-arbiter-cg06-08-openai-v1.md) — prompts et QA Halo CG 06–08;
- [`prompts/resident-evil-wesker-jill-cg06-08-openai-v1.md`](./prompts/resident-evil-wesker-jill-cg06-08-openai-v1.md) — prompts et QA Wesker/Jill CG 06–08;
- [`prompts/leon-anchor-cg06-08-openai-v1.md`](./prompts/leon-anchor-cg06-08-openai-v1.md) — prompts et QA Leon/Ancre CG 06–08;
- [`CG_VARIANT_WAVE_AUDIT.md`](./CG_VARIANT_WAVE_AUDIT.md) — matrice d’applicabilité, garde-fous et références officielles factuelles CG09–CG15;
- [`prompts/halo-chief-arbiter-cg09-15-openai-v1.md`](./prompts/halo-chief-arbiter-cg09-15-openai-v1.md) — prompts et QA Halo CG09–CG15;
- [`prompts/resident-evil-wesker-jill-cg09-15-openai-v1.md`](./prompts/resident-evil-wesker-jill-cg09-15-openai-v1.md) — prompts et QA Wesker/Jill CG09–CG15;
- [`prompts/leon-anchor-cg09-15-openai-v1.md`](./prompts/leon-anchor-cg09-15-openai-v1.md) — prompts et QA Leon/Ancre CG09–CG15;
- [`prompts/jill-goofy-alignment-style-corrections-openai-v1.md`](./prompts/jill-goofy-alignment-style-corrections-openai-v1.md) — corrections ImageGen ciblées et QA pixel-art de Jill CG11–CG12;
- [`prompts/jill-gender-zombie-style-corrections-openai-v1.md`](./prompts/jill-gender-zombie-style-corrections-openai-v1.md) — corrections ImageGen ciblées et QA pixel-art de Jill CG13–CG14;
- [`character-reference-approvals.json`](./character-reference-approvals.json) — gate `Continue` et empreintes SHA-256 des six CG 01 approuvées;
- [`wave-approvals.json`](./wave-approvals.json) — baseline CG 01–05 et gate `Continue` ouvrant strictement CG 06–08;
- [`variant-wave-approvals.json`](./variant-wave-approvals.json) — baseline CG01–CG08 et gate `Continue` ouvrant les 35 variantes applicables CG09–CG15;
- [`../../public/cg/cg-manifest.json`](../../public/cg/cg-manifest.json) — manifeste machine des 83 entrées et 249 fichiers de livraison;
- [`screenshots/cg-pilot-review-sheet.webp`](./screenshots/cg-pilot-review-sheet.webp) — planche finale 6 personnages × 5 types.
- [`screenshots/cg-pilot-cg01-08-review-sheet.webp`](./screenshots/cg-pilot-cg01-08-review-sheet.webp) — planche finale étendue 6 personnages × 8 types.
- [`screenshots/cg-pilot-cg09-15-review-sheet.webp`](./screenshots/cg-pilot-cg09-15-review-sheet.webp) — planche des 35 variantes et des 7 cellules `N/A` CG09–CG15.
- [`screenshots/cg-gallery-cg09-15-desktop.png`](./screenshots/cg-gallery-cg09-15-desktop.png) et [`screenshots/cg-gallery-cg09-15-mobile.png`](./screenshots/cg-gallery-cg09-15-mobile.png) — QA runtime fraîche de la famille `What If` avec 23 résultats;
- [`screenshots/cg-gallery-variant-compare-desktop.png`](./screenshots/cg-gallery-variant-compare-desktop.png) et [`screenshots/cg-gallery-variant-compare-mobile.png`](./screenshots/cg-gallery-variant-compare-mobile.png) — comparaison runtime CG01/variante, desktop et mobile sans débordement horizontal;
- [`screenshots/cg-gallery-cg01-08-desktop.png`](./screenshots/cg-gallery-cg01-08-desktop.png) et [`screenshots/cg-gallery-cg01-08-mobile.png`](./screenshots/cg-gallery-cg01-08-mobile.png) — QA runtime fraîche desktop/mobile;
- [`screenshots/cg-gallery-cg07-all-owned-desktop.png`](./screenshots/cg-gallery-cg07-all-owned-desktop.png) — les six poses de victoire chargées avec tous les héros possédés;
- [`screenshots/cg-gallery-arbiter-victory-corrected-desktop.png`](./screenshots/cg-gallery-arbiter-victory-corrected-desktop.png) — contrôle du master corrigé de l’Arbiter.

## Contrat de livraison

Chaque entrée conserve trois fichiers distincts : source OpenAI PNG au ratio exact 3:4, master WebP 1536×2048 et miniature WebP 384×512. Pour une CG verrouillée, la galerie n’insère aucun chemin média dans le DOM et ne déclenche donc aucune requête d’image. Les fichiers restant statiques sous `public/cg`, ce verrou est une règle de progression et d’affichage, pas un contrôle d’accès serveur.

Dans le pilote, les CG 01–04 et 06–08 appartiennent à la famille `Canon` (fan-art original fidèle à une continuité précise pour Halo/Resident Evil). Les CG 05 utilisent des capacités propres au jeu et sont donc classées `Nexus`, jamais présentées comme canon des franchises tierces. CG09–CG11 sont classées `Fan Art`; CG12–CG15 sont classées `What If`, même lorsque la version temporelle repose sur une époque officielle réelle. La lightbox permet de comparer une variante à la CG01 du même personnage lorsque celle-ci est livrée. Pour les séries supplémentaires, un accessoire imaginé est également classé What If, même au créneau CG02.

L’extension au roster inclut des animaux et de jeunes personnages. Les scènes familiales de loisir et de service peuvent donc conserver `unknown-family-safe-only`, avec un contenu familial et sans romance, sans inventer un âge adulte. Leurs proportions et leur anatomie restent celles de l’incarnation source. Les anciennes restrictions et décisions N/A du pilote restent documentées dans ses registres historiques.
