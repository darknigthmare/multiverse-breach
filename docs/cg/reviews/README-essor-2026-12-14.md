# Publication des illustrations du 14 décembre 2026

Le lot `essor` complète Azael Vorn et Stage Light Tech. Les autres personnages reçoivent leur premier portrait individuel. Les fichiers de revue de ce dossier consignent pour chaque image le texte français et anglais, les limites du contrôle visuel et les empreintes du PNG natif et du prompt. Les reçus de livraison portent les mêmes noms dans le dossier parent.

| Personnage | Nouvelles cases | Source retenue |
| --- | --- | --- |
| [Azael Vorn](azael-vorn-essor-2026-12-14.json) | CG01 et CG04 à CG15 | Portrait individuel V2. Les compositions respectent les limites du cadrage de référence. Le [reçu initial](../azael-vorn-wave11-2026-10-26.json) conserve les treize scènes non tentées à cette date et les deux premières livraisons. |
| [Stage Light Tech](stage-light-mj-essor-2026-12-14.json) | CG01, CG02 et CG04 à CG15 | Planche de sprites du DLC. La scène CG03 déjà livrée garde son décor et ses médias. |
| [Oryn Pell](oryn-pell-essor-2026-12-14.json) et [Sio Lume](sio-lume-essor-2026-12-14.json) | CG01 | Planches de Thalassa Mnémique |
| [Ysolde Quarz](ysolde-quarz-essor-2026-12-14.json) et [Bramm Treize](bramm-treize-essor-2026-12-14.json) | CG01 | Planches de Méridien Creux |
| [Cael Rhizome](cael-rhizome-essor-2026-12-14.json) et [Mousse-Nœud](mousse-noeud-essor-2026-12-14.json) | CG01 | Planches de Viridienne Ultime |
| [Élise Varenne](elise-varenne-essor-2026-12-14.json) et [Tomas Grey](tomas-grey-essor-2026-12-14.json) | CG01 | Portraits individuels V2 d’Aevum Fracture |

Pour Bramm, une première sortie native mesurait 1 087 × 1 447 pixels. Son empreinte SHA-256 est `d6de1d99900e6886225d33be4aac370500a0878b971794d27de1abd898211267`. Cet essai reste hors du registre. La scène publiée provient d’une seconde génération au format 1 086 × 1 448, à partir du même texte.

## Contrôler une publication

Utiliser Node 22 à la racine du dépôt, avec les dépendances et les médias installés. Lancer les commandes suivantes dans un shell Bash. Elles vérifient la publication en lecture seule.

```sh
node --test scripts/packageOriginalCg.test.mjs scripts/publishCgContinuations.test.mjs
node --max-old-space-size=3072 --loader ./scripts/sourceSceneTestLoader.mjs scripts/publishCgContinuations.mjs docs/cg/*-essor-2026-12-14.json
node scripts/auditCgBibleProgress.mjs --oc --gaps
```

Pour recalculer les fichiers WebP de chaque lot et comparer leurs octets aux versions livrées, utiliser la même version de Sharp que pour le conditionnement.

```sh
for review in docs/cg/reviews/*-essor-2026-12-14.json
do
  node scripts/packageOriginalCg.mjs "$review" || exit 1
done
```

## Publier une nouvelle série à partir de scènes planifiées

1. Vérifier le plan, la référence du personnage et le type choisi pour chaque scène. Consigner le prompt exact et une revue individuelle après comparaison visuelle. Séparer les reçus historiques des références de costume.
2. Préparer le reçu avec `node scripts/packageOriginalCg.mjs chemin-revue.json CG01=source.png --write`, en indiquant chaque PNG inédit. Les originaux sont installés par liens physiques sur le même système de fichiers. Garder ces fichiers immuables, car modifier une copie liée change aussi l’autre. Les WebP proviennent du PNG entier. Pour un DLC, le dossier canonique est dans `DLC/<nom>/assets` et les médias sont liés vers `public`.
3. Vérifier les livraisons avec `node --loader ./scripts/sourceSceneTestLoader.mjs scripts/installCgRosterDeliveries.mjs chemin-reçu.json --write`. Cette étape installe les nouvelles cases dans le registre utilisé par la galerie. Actualiser les inventaires des médias et les exclusions des copies publiques des DLC.
4. Exécuter `node --max-old-space-size=3072 --loader ./scripts/sourceSceneTestLoader.mjs scripts/publishCgContinuations.mjs chemin-reçu.json --write` avec tous les reçus nouvellement installés. La commande recalcule le plan et son rapport, la bible et la file des travaux. Les anciennes scènes et les faits d’historique restent conservés. Une révision d’une scène livrée suit la procédure de révision distincte.
5. Recontrôler la publication sans `--write` et vérifier les empreintes des instantanés publiés. Un contrôle de fichiers réussi laisse ouverte la décision de fidélité visuelle.
