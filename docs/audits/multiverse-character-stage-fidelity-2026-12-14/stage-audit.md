# Audit de continuation — décors enregistrés et plan historique

Date : **14 décembre 2026**. Base figée : **36aa8b2788352c7b122b358b49437f43b24cf1ac**.

**Le registre de la base référence 532 fichiers de décor, tous présents dans l’arbre Git projeté. Le plan historique prévoit 1 192 sorties principales de stage : 304 sont présentes et 888 sont absentes.** Le détail exhaustif est dans [stage-backlog.json](stage-backlog.json).

**888 sorties du plan historique absentes ≠ 888 stages jouables manquants. Présence de 532 fichiers ≠ fidélité visuelle revue.** Ces distinctions définissent le périmètre de cet audit.

Ce rapport décrit exclusivement la base 36aa8b2. Les nouveaux décors de scènes, les nouvelles images Naru/Sarii et toute autre modification ultérieure ou non commitée sont exclus. Il ne constitue pas le bilan final du lot livré après cette base. Seuls ce rapport et son JSON sont créés par cet audit ; aucun rendu ou fichier runtime n’est modifié.

## Périmètres distincts

| Population contrôlée | Profils | Images principales | Compagnons de rendu | Résultat de présence |
|---|---:|---:|---:|---|
| Registre generatedStageAssets.json | 76 | 304 | 228 | 532 chemins sur 532 présents |
| Plan historique, lignes kind=stage | 298 clés de profil | 1 192 | Comptés séparément | 304 sorties principales présentes, 888 absentes |

Les 228 compagnons du registre sont **76 arrière-plans complémentaires de mêlée, 76 textures de plateformes et 76 textures de cases tactiques**. Ce mot désigne ici des fichiers de rendu ; il ne désigne pas les compagnons narratifs comme Sarii. Les 304 sorties principales du plan trouvées dans Git correspondent exactement aux 304 images principales du registre.

Chaque profil enregistré possède une image pour Combat, Melee, RPG et Tactics. Le plan historique contient 298 clés de profil et 288 valeurs d’univers. Les absences concernent 222 clés de profil réparties sur 215 valeurs d’univers. Toutes les clés de profil du plan ont quatre modes : 76 disposent de leurs quatre sorties principales ; 222 n’en possèdent aucune dans la base. Il n’y a pas de profil partiellement couvert dans cette comparaison.

## Méthode figée sur Git

Les données proviennent exclusivement de git show BASE:src/game/generatedStageAssets.json et de git show BASE:public/sprites/generated/openai-sprite-prompts.jsonl. Les modules de projection scripts/exportAssetTree.mjs et scripts/dlcAssetPaths.mjs sont également chargés depuis les blobs de la base, même si le worktree change en parallèle.

L’inventaire complet est obtenu par git ls-tree -r -z --full-tree BASE : **34 059 blobs**, sans troncature et sans demander la taille des médias. Les fichiers absents du checkout sparse ne sont pas déclarés manquants pour cette seule raison. La fonction de base projectExportAssetTree projette les sources DLC/<propriétaire>/assets/** et public/** vers les URL publiques attendues. Aucune collision de propriétaire n’est observée.

Le JSON conserve le commit, l’arbre Git, l’empreinte SHA-256 de l’inventaire, les empreintes des deux données et des modules de projection. Pour chaque fichier enregistré, il conserve la source physique et le blob Git correspondant. Aucun média n’a été décodé ou comparé à une référence visuelle dans cet audit.

## Les 888 sorties principales absentes

| Mode déclaré dans le plan | Chemins attendus absents |
|---|---:|
| Combat | 222 |
| Melee | 222 |
| RPG | 222 |
| Tactics | 222 |
| **Total** | **888** |

La collection missingHistoricalStageOutputs du JSON contient exactement **888 lignes et 888 chemins distincts**. Chaque ligne conserve l’ID existant du plan, le nom, l’univers, profileKey, le mode et la caméra, l’URL exacte attendue, la ligne JSONL d’origine, les références déclarées et les indicateurs historiques. Aucun ID de scène jouable ou de sauvegarde n’est déduit ou inventé. Les références sont recopiées pour traçabilité ; elles ne sont pas revérifiées ici.

Exemple réel de ligne absente : ID cells-at-work-combat, univers et profileKey « Cells at Work! », mode Combat, nom « Red Bone Marrow production hall opening into a blood-vessel infection front », sortie /backgrounds/lore-stages/cells-at-work/combat.webp. Son absence concerne cette sortie du plan ; elle ne décrit pas à elle seule l’existence ou le rendu d’un stage jouable.

### Indicateurs historiques à ne pas traiter comme une nouvelle validation

| Statut recopié du plan | Sorties principales aujourd’hui absentes dans la base |
|---|---:|
| A-VERIFIER | 44 |
| ABSENT-VISUEL | 780 |
| DEJA-FAIT | 56 |
| FALLBACK | 8 |

Le libellé DEJA-FAIT apparaît ainsi sur 56 sorties dont le chemin exact n’existe pas dans cette base. Le rapport conserve ce libellé comme historique et fonde le verdict de présence sur l’inventaire Git. De même, generationBlocked=false dans le plan n’est pas une approbation visuelle.

| Priorité historique | Sorties principales absentes |
|---|---:|
| P0 | 100 |
| P1 | 484 |
| P2 | 248 |
| P3 | 56 |

Les champs companionOutputs du plan déclarent aussi 894 chemins distincts : 228 présents et 666 absents. **Ces 666 chemins ne sont pas inclus dans les 888 sorties principales** ; ce sont des images complémentaires de rendu et non des stages jouables supplémentaires. Ils restent rattachés à leurs lignes de plan dans le JSON.

## Ce que la présence ne prouve pas

Les résolveurs de base de src/game/generatedStageAssets.js consultent le registre ; une entrée inexistante renvoie null et le dessin renvoie false tant qu’une image n’est pas utilisable. Ce contrat ne suffit pas à inventorier tous les autres chemins de rendu, décors procéduraux ou stages jouables. Le plan historique n’est donc pas utilisé comme catalogue de gameplay.

Les 532 fichiers présents ne sont pas approuvés graphiquement par cet audit. Leur décodabilité, leurs proportions, la fidélité à une scène ou une édition, la topologie jouable, les collisions, la lisibilité à l’échelle réelle et l’intégration des différents modes restent hors de ce contrôle. **Aucune nouvelle validation 1:1 n’est accordée.**

## Reproduction minimale des chiffres

Depuis la racine du dépôt, ce contrôle lit les données et le code de projection à la base exacte. Il ne dépend pas de la matérialisation des médias. La génération complète du JSON suit les mêmes sondes et conserve chaque ligne absente avec ses champs source.

```js
// node --input-type=module (Node 24)
import { execFileSync } from 'node:child_process';
import { registerHooks } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
const root = process.cwd();
const base = '36aa8b2788352c7b122b358b49437f43b24cf1ac';
const git = args => execFileSync('git', args, { cwd: root, maxBuffer: 64 * 1024 * 1024 });
const readBase = path => git(['show', base + ':' + path]).toString('utf8');
registerHooks({ load(url, context, next) {
  if (url.startsWith('file:') && fileURLToPath(url).startsWith(root + '/')) {
    return { format: 'module', source: readBase(fileURLToPath(url).slice(root.length + 1)), shortCircuit: true };
  }
  return next(url, context);
} });
const { projectExportAssetTree } = await import(pathToFileURL(root + '/scripts/exportAssetTree.mjs').href);
const tree = new Map(git(['ls-tree', '-r', '-z', '--full-tree', base]).toString('utf8').split('\0').filter(Boolean).map(row => {
  const tab = row.indexOf('\t');
  const [mode, type, sha] = row.slice(0, tab).split(' ');
  return [row.slice(tab + 1), { mode, type, sha }];
}));
const projected = projectExportAssetTree(tree);
const exists = url => projected.has('public' + url);
const registry = JSON.parse(readBase('src/game/generatedStageAssets.json'));
const paths = Object.values(registry.byProfile).flatMap(modes => Object.values(modes).flatMap(fields => Object.values(fields).filter(Boolean)));
const stages = readBase('public/sprites/generated/openai-sprite-prompts.jsonl').split('\n').filter(Boolean).map(JSON.parse).filter(row => row.kind === 'stage');
console.log({ profiles: Object.keys(registry.byProfile).length, registered: paths.length, registeredMissing: paths.filter(path => !exists(path)).length, planned: stages.length, present: stages.filter(row => exists(row.output)).length, absent: stages.filter(row => !exists(row.output)).length });
// profiles:76, registered:532, registeredMissing:0, planned:1192, present:304, absent:888
```

Les assertions de création du rapport vérifient les 76/304/228/532 du registre, les 1 192/304/888 du plan, l’unicité des 888 URL, la conservation de chaque ID/profil/mode source et l’égalité exacte entre les 304 sorties présentes et les 304 images principales enregistrées.

## Suite recommandée à partir de cette base

1. Requalifier chaque profil absent par rapport au catalogue et à l’incarnation réellement visés avant de produire le décor.
2. Confirmer les références de scène et le contrat de chaque mode ; ne pas convertir automatiquement les 888 lignes en tâches de stages jouables.
3. Produire et contrôler les images principales puis leurs compagnons de rendu, en enregistrant une provenance et une revue visuelle distinctes.
4. Revoir également les 532 assets présents ; la présence seule ne clôt pas le travail de fidélité.
5. Comptabiliser séparément les nouveaux décors de Sulaco/Prey et les autres changements du lot courant dans le bilan de livraison.
