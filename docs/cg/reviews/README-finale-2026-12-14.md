# Revue des illustrations du 14 décembre 2026

La galerie contient une seule œuvre par case. Chaque œuvre associe le PNG natif, une image WebP de 1 536 × 2 048 pixels et une miniature WebP de 384 × 512 pixels. La consultation se débloque avec le héros. Les descriptions de pose et de décor du reçu rendent compte de l’image observée. Les plans conservent les intentions initiales.

| Personnage | Cases ajoutées | Références et limites |
| --- | --- | --- |
| [Brokk Embervein](brokk-embervein-finale-2026-12-14.json) | CG06 à CG15 | Portrait interne V2. Dans CG06, le marteau est orienté tête en haut. Dans CG12, la porte est encadrée de quatre colonnes. |
| [Korr Venn](korr-venn-finale-2026-12-14.json) | CG01 à CG15 | Portrait interne V2. Les appuis se superposent dans plusieurs scènes et le bord de CG10 coupe un pied. Dans CG13, [le voile d’Ixo-9](../korr-venn-costume-reference-evidence-wave14-2026-12-14.json) sert uniquement de modèle textile. |
| [King of Pop Avatar](king-of-pop-avatar-finale-2026-12-14.json) | CG13 | L’avatar et Rhythm Guard proviennent du DLC. Le premier portrait donne l’identité et le second la tenue. Le [reçu du 20 novembre](../king-of-pop-avatar-wave13-2026-11-20.json) conserve la tentative refusée avec les miniatures. Le [nouveau reçu](../king-of-pop-avatar-finale-2026-12-14.json) identifie les deux PNG utilisés et le même texte de demande. |

## Reproduire les contrôles

Utiliser Node 22 à la racine du projet, avec les dépendances et les médias complets. Les deux premières commandes recalculent les dérivés des personnages originaux à partir des PNG installés et les comparent aux fichiers et reçus. Les tests recoupent les 26 œuvres avec le catalogue du jeu et leurs 78 fichiers, y compris ceux du DLC.

```sh
node scripts/packageOriginalCg.mjs docs/cg/reviews/brokk-embervein-finale-2026-12-14.json
node scripts/packageOriginalCg.mjs docs/cg/reviews/korr-venn-finale-2026-12-14.json
node --test scripts/packageOriginalCg.test.mjs
node scripts/auditCgBibleProgress.mjs --oc --gaps
```

Pour conditionner un nouveau lot de personnages originaux, préparer une revue au format de Korr avec les textes français et anglais, une observation par case et les empreintes SHA-256 des sources. Le plan ou la revue doit indiquer le fichier du prompt et son empreinte. Passer à `scripts/packageOriginalCg.mjs` la revue, un argument `CGxx=chemin.png` par source à importer et `--write`. La commande prépare les fichiers et le reçu sans écraser les œuvres existantes. L’installation au registre se fait séparément avec `scripts/installCgRosterDeliveries.mjs`.

Les contrôles techniques vérifient les dimensions, l’unicité et la provenance des fichiers. L’approbation de fidélité visuelle à 1:1 reste ouverte.
