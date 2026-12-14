# Apogée · Revues du 14 décembre 2026

Les huit portraits CG01 proviennent de la [publication Essor](README-essor-2026-12-14.md). Chaque série reçoit quatorze illustrations distinctes, de CG02 à CG15. Les plans de préparation restent datés et les anciens reçus conservent leur portée historique.

| Personnage et revue | Univers | Référence de silhouette | Tenue empruntée en CG13 |
|---|---|---|---|
| [Oryn Pell](oryn-pell-apogee-2026-12-14.json) | Thalassa Mnémique | Planche de sprites | Sio Lume |
| [Sio Lume](sio-lume-apogee-2026-12-14.json) | Thalassa Mnémique | Planche de sprites | Oryn Pell |
| [Ysolde Quarz](ysolde-quarz-apogee-2026-12-14.json) | Méridien Creux | Planche de sprites | Bramm Treize |
| [Bramm Treize](bramm-treize-apogee-2026-12-14.json) | Méridien Creux | Planche de sprites | Ysolde Quarz |
| [Cael Rhizome](cael-rhizome-apogee-2026-12-14.json) | Viridienne Ultime | Planche de sprites | Eira Solenne |
| [Mousse-Nœud](mousse-noeud-apogee-2026-12-14.json) | Viridienne Ultime | Planche de sprites | Ixo-9 |
| [Élise Varenne](elise-varenne-apogee-2026-12-14.json) | Aevum Fracture | Portrait interne V2 | Tomas Grey |
| [Tomas Grey](tomas-grey-apogee-2026-12-14.json) | Aevum Fracture | Portrait interne V2 | Élise Varenne |

Chaque revue associe le texte exact de génération, l’empreinte de la source native, le titre et le résumé bilingues à la pose et au décor observés. Les reçus du dossier parent conservent les chemins des trois fichiers, avec leurs dimensions et empreintes. Les sources PNG RVB de 1 086 × 1 448 pixels donnent des WebP de 1 536 × 2 048 et des miniatures de 384 × 512 pixels. Les essais hors format sont exclus de la galerie.

## Limites de fidélité

La seconde référence de CG13 sert uniquement à la tenue. Les contrôles vérifient le rôle de la source, ses octets et le lien avec la scène prévue. La ressemblance demande une appréciation artistique. Par exemple, Ysolde est vue de trois quarts au lieu du profil prévu en CG13. Le manteau d’Élise est présenté plus frontalement dans sa variante CG13. En CG12, Mousse-Nœud se tourne vers le spectateur. Les remarques individuelles détaillent ces écarts.

## Reproduire les contrôles

Utiliser Node 22 avec les dépendances verrouillées du dépôt et les médias des extensions installés. Ces commandes Bash se lancent à la racine.

```sh
for review in docs/cg/reviews/*-apogee-2026-12-14.json
do
  node scripts/packageOriginalCg.mjs "$review" || exit 1
done
node --loader ./scripts/sourceSceneTestLoader.mjs scripts/installCgRosterDeliveries.mjs docs/cg/*-apogee-2026-12-14.json
node --max-old-space-size=4096 --loader ./scripts/sourceSceneTestLoader.mjs scripts/publishCgContinuations.mjs docs/cg/*-apogee-2026-12-14.json
node scripts/auditCgBibleProgress.mjs --oc --bilan
node scripts/auditCgBibleProgress.mjs --universes --bilan
```

Pour les contrôles en jeu, démarrer l’application locale, puis fournir son adresse à Playwright. Les deux parcours utilisent des profils temporaires. Le premier compare chaque scène applicable et sa miniature à la matrice de production, y compris les cas où la version visible a remplacé une ancienne image. Le second contrôle les déverrouillages partiels, les filtres et la navigation depuis le Journal.

```sh
python3 scripts/browserCgOriginalSeries.py --url http://127.0.0.1:4294/
python3 scripts/browserTraceJournal.py --url http://127.0.0.1:4294/
```
