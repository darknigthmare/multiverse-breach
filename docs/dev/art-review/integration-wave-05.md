# Bilan des grands lots — vague 05

[Page de comparaison](bulk-review.html) · [Bible et consignes exactes](bible-wave-05.md) · [Contrôles détaillés](reviews/bulk-wave-05.json)

Trois agents ont traité les personnages aux chemins de sprite absents, les identités
à reprendre et les stages à rapprocher de leur univers. Le lot suit 64 cibles,
distinctes des milliers d’acteurs et des centaines de quartiers du jeu.

| Chantier | Images produites | Refus | À produire | Fidélité approuvée | Intégration au jeu |
| --- | ---: | ---: | ---: | ---: | ---: |
| Sprites aux chemins absents | 12/24 — 50,00 % | 12 | 0 | 0/24 | 0/24 |
| Personnages à reprendre | 11/24 — 45,83 % | 13 | 0 | 0/24 | 0/24 |
| Études de décors | 16/16 — 100,00 % | 0 | 0 | 0/16 | 0/16 |

Total : **39/64 — 60,94 % images produites**, 25 refus tracés.

La production d’un PNG, sa transparence ou son nom de fichier ne prouvent pas
la ressemblance 1:1. Les refus restent enregistrés sans nouvelle tentative ni
changement de fournisseur. Les résultats éloignés de leur cible et les essais
remplacés sont conservés avec leurs limites. Les références incomplètes sont
signalées ; certaines ne documentent que les matériaux ou le contexte.

## Audit de tout le registre actif

- **4 937 acteurs actifs**, dont **1 912 héros**, dans **525 univers**.
- **1 469 acteurs** ont au moins un chemin de raster actuellement résolu absent ; **0 héros** dans ce cas. **19 héros** ont des rasters en quarantaine.
- **25** de ces chemins absents ont un fichier homonyme ailleurs : identité, variante et compatibilité restent à vérifier avant toute liaison.
- Ces absences de chemin ne prouvent pas l’absence de toute image du personnage sous un autre nom.
- Le résumé a été reproduit indépendamment avec le code courant et l’arbre Git complet, sans utiliser l’absence de fichiers du checkout partiel.

[Audit complet des acteurs](bulk/wave-05/missing-global-audit.json). Le panneau de la page de revue filtre toutes les identités, leurs chemins et leur appartenance au lot.

## Audit des décors et des profils de scène

- **587/587 — 100,00 %** fichiers de décor déclarés vérifiés, avec 507 manifestes sources contrôlés.
- **268 profils univers et 30 profils d’arcs**, soit **1 192 plans de mode au total** (298 par mode) dans `stageLoreProfiles`.
- **268/525 quartiers** sont reliés à un profil de ce registre ; **257** restent sans ce lien. D’autres registres peuvent fournir leur scène.
- **2 086 chemins d’image prévus** : **532 suivis dans Git**, **1 554 non suivis**. Ce sont des intentions à rapprocher des fallbacks ; aucun crash ou asset de production absent n’est déduit automatiquement.
- Kart, FPS/Extinction, sites RPG, géométries de la cité, campagnes et autres registres ne sont pas tous couverts. Le nombre de niveaux jouables total n’est pas calculé.

[Inventaire et backlog complets des scènes](bulk/wave-05/stage-global-audit.json).

## Résultats visuels et limites

Les silhouettes se comparent à 72 px, sur fond sombre, blanc et quadrillé.
Les anciens atlas proposent leurs poses individuellement et leur planche complète.
Chaque PNG natif, son empreinte, ses références et sa consigne restent accessibles.

Sur les 11 reprises de personnages, 9 conservent des franges ou halos d’alpha ;
deux seulement passent le contrôle minimal des bords de ce lot. Le casque de
Barbara présente encore une interprétation erronée. Ces limites s’ajoutent aux
trois rejets explicites d’identité ou de lieu et empêchent toute validation 1:1.

- `missing-defective-red-eye-turret` : `failed-identity`. Voir les observations de sa fiche ; candidat non retenu comme correction fidèle.
- `missing-ash-synthetic-saboteur` : `failed-identity`. Voir les observations de sa fiche ; candidat non retenu comme correction fidèle.
- `dragonball-cell` : `failed-location`. Voir les observations de sa fiche ; candidat non retenu comme correction fidèle.

Tous les nouveaux sprites sont des poses fixes. Les nouvelles scènes restent
des études visuelles : plans séparés, collisions, accès, topologie, HUD et
intégration par mode restent à produire ou vérifier. Aucune ressource chargée
par le jeu, aucun moteur ni aucune sauvegarde n’a été modifié dans ce lot.

## Vérification réellement exécutée

- Reconstruction et contrôle reproductible du catalogue, de la bible et du registre des acteurs.
- 203 fichiers référencés mesurés et hachés ; 87 copies vérifiées contre leurs révisions Git.
- Navigateur Chromium : 1280×920, 390×844, 320×568 et 568×320 ; filtres, pagination, registre complet, liens directs, atlas, aperçu 72 px, fonds, fermeture et retour du focus.
- Toutes les images de ces fiches décodées ; aucune erreur JavaScript, HTTP ou requête externe dans la suite finale.
- **211 images antérieures inchangées** ; seuls les liens de navigation et le README de la galerie ont évolué parmi ses fichiers existants.
- Le rapport navigateur conserve l’empreinte du registre testé. La construction complète du jeu et ses modes ne sont pas revendiqués comme testés par cette suite de documentation.

## Suites pertinentes

1. Vérifier les 25 homonymes, leurs variantes et leurs grilles avant de réparer les liaisons de sprites existants.
2. Compléter les vues de référence manquantes puis retenir les silhouettes réellement conformes avant de produire leurs animations.
3. Découper les décors retenus en plans, sols et objets indépendants, puis construire et tester leurs collisions par mode.
4. Continuer les lots par univers avec continuité verrouillée et priorité aux chemins absents et aux profils de scène encore incomplets.
