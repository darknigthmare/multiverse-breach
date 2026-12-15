# Suivi du build de production — référence Naru

## Échec identifié

Le [build complet 49310105206](https://github.com/darknigthmare/multiverse-breach/actions/runs/49310105206)
du commit `5f82dc9a2dd1f40c98cff2c0133f5d38b2383efd` a échoué le
14 décembre 2026 dans `rift:audit`, sous Node 22.23.5. Le
[job 151725033104](https://github.com/darknigthmare/multiverse-breach/actions/runs/49310105206/job/151725033104)
signale :

```text
Character arc 9673 local-reference candidates drifted; refresh the quality audit
actual:   /sprites/generated/heroes/prey/naru-prey.png
expected: /sprites/generated/heroes/prey/naru-prey-v2-fidelity-2026-12-14.png
```

Le plan CG avait déjà été synchronisé. Cet échec concerne un autre document :
le rapport de qualité des références de personnages des dossiers de brèche.
Le jeu sélectionnait le nouveau PNG de Naru, mais ce rapport et le dossier
9673 conservaient le chemin, les mesures et les descriptions antérieurs.

## Correction limitée à l'arc Prey 9673

- Dans [le rapport qualité](../../rift-dossiers/character-reference-quality.json),
  le chemin de Naru et ses mesures sont recalculés à partir du PNG réellement
  suivi dans `DLC/Prey/assets/`. Le SHA-256 correspond au
  [reçu du 14 décembre](../naru-prey-reference-sprite-fidelity-2026-12-14.json) :
  `6f255be54db0b38d94108ca41b2d7bf598296ce795255429a0566f99e73d4c58`.
  Le fichier mesure 1024 × 1024, comporte un canal alpha et pèse 1 001 627 octets.
- Dans [le catalogue des dossiers](../../rift-dossiers/catalog.json), les cinq
  champs dérivés de l'entrée 9673 reprennent le héros courant : ancrages visuels,
  références locales, candidats d'audit, prompt et verrou d'incarnation.
  La tenue de chasse de 1719 et la hache à corde remplacent la description
  générique qui mentionnait un équipement `gun`.
- Les 3 198 autres dossiers sont identiques, ainsi que les 1 911 autres arcs du
  rapport qualité et ses 1 908 autres références. Les compteurs du rapport
  qualité restent identiques. L'autre acteur Naru, dans Predator, n'est pas
  modifié.
- La vignette de dossier 9673 était déjà `pending` et ne possède aucune entrée
  de génération dans le ledger des dossiers. Aucun PNG ni statut de vignette
  disponible n'est modifié ; le registre runtime des dossiers reste identique.

Le classement technique `approved` provient des seuils du script d'analyse
existant. Il ne certifie pas l'identité artistique : le héros et son reçu
conservent `canonicalFidelityApproved: false` et la revue `close-to-reference`.

## Vérification réalisée

Le générateur courant a d'abord produit un catalogue dans un chemin temporaire,
sans réécrire le catalogue de travail. La comparaison de ses 3 199 entrées a
confirmé que seule l'entrée 9673 et les cinq champs indiqués changeaient.
Les mesures du PNG ont été obtenues avec `analyze_bitmap` et `classify_metrics`
du script existant `auditCharacterReferenceQuality.py` ; les autres images
n'ont pas été réévaluées à partir de ce checkout partiel.

| Contrôle | Résultat observé |
| --- | --- |
| `node --test scripts/riftDossierCharacterSourceLocks.test.mjs` | 9 tests réussis, aucun échec ni test ignoré. |
| Première phase de `npm run rift:audit` : `node scripts/buildRiftDossierCatalog.mjs --check` | Réussie : 3 199 entrées validées, dont 1 912 arcs de personnages. |
| Seconde phase : `node scripts/buildRiftDossierAssetRegistry.mjs --check` | Échec local attendu avec les vignettes non matérialisées ; aucun registre réécrit. La commande globale `rift:audit` n'est donc pas annoncée réussie. |
| `git diff --check` sur les deux fichiers dérivés | Réussi. |

Les 72 variantes de personnages déjà référencées hors des sorties génériques
du manifeste ont été matérialisées pour que la sélection réelle du générateur
utilise les mêmes fichiers qu'en production. Sans ces médias, son repli local
vers les anciens chemins aurait produit de faux écarts, notamment pour
Master Chief. Les vignettes de scènes n'ont pas été récupérées globalement et
leur absence locale ne signifie pas qu'elles manquent sur GitHub.

Les vérifications locales ci-dessus utilisent Node 24.24.0. Aucun nouveau build
complet de production ni parcours navigateur n'est revendiqué pour ce correctif.

## Contrôles distants de la publication précédente

À 06 h 28, heure de Paris, le 15 décembre 2026, le commit
`c805d59d0024c134620d1193f6b946717e02897b` avait un workflow réussi
([Wardrobe regression](https://github.com/darknigthmare/multiverse-breach/actions/runs/49470361288)),
un en cours et quatorze encore en file d'attente. Le
[nouveau build complet](https://github.com/darknigthmare/multiverse-breach/actions/runs/49470361427)
n'avait donc pas encore validé ce commit. Cette photographie des contrôles
précède la publication du présent suivi Naru.

Le statut Vercel de `c805d59` reste `failure`, avec la cible
`build-rate-limit`. Il s'agit du motif renvoyé par le service ; aucun succès
de compilation ou de déploiement n'est déduit de ce statut.
