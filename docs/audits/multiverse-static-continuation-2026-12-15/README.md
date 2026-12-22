# Reprise des poses statiques — 15 décembre 2026

**Suite publiée après autorisation :** [Frankenturret statique, rendu natif et
correctif de l’audit Naru](frankenturret-continuation.md). Cette suite ajoute
un PNG. Le bilan ci-dessous conserve le résultat de la passe initiale, sans
nouvelle image, publiée séparément au commit `c805d59`.

## État réel de cette continuation

La reprise part de la PR #36, commit `5f82dc9a2dd1f40c98cff2c0133f5d38b2383efd`.
Les livraisons précédentes Sulaco, Narcissus, Blast Pit, Prey, Naru, Freeman,
Ripley et Sarii restent celles décrites dans
[le dossier du 14 décembre](../multiverse-character-stage-fidelity-2026-12-14/README.md).

**Cette passe ne livre aucun nouveau PNG.** Les six générations indépendantes
tentées ont été refusées par le service d'images à l'étape de sortie. Aucun
octet d'image n'a été retourné. Le code d'activation préparé pour les quatre
premières silhouettes a été retiré avant publication.

La modification fonctionnelle porte sur la conservation des poses statiques
documentées lors de la reconstruction du catalogue de sprites. Elle protège
une livraison déjà présente et prépare les intégrations statiques suivantes.

## Six sujets documentés, six sorties refusées

| Sujet | Incarnation visée | État |
| --- | --- | --- |
| Stormtrooper | Costume classique d'A New Hope, E-11 | Sortie refusée, aucune image activée |
| Droïde sonde impérial | Viper de Hoth, The Empire Strikes Back | Sortie refusée, aucune image activée |
| Tusken Raider | Masque et gaderffii d'A New Hope | Sortie refusée, aucune image activée |
| Droideka | Modèle déployé de The Phantom Menace | Sortie refusée, aucune image activée |
| Comte Dooku | Apparence filmée d'Attack of the Clones | Sortie refusée, aucune image activée |
| Empereur Palpatine | Apparence de Return of the Jedi | Sortie refusée, aucune image activée |

[Les tentatives](generation-attempts.json) conservent les prompts exacts, leurs
empreintes, les fichiers de référence réellement utilisés et les identifiants
de requête. Le service a renvoyé `moderation_blocked`, étape `output`, catégorie
`other`, sans motif plus précis. Chaque sujet a été tenté une seule fois ; aucun
service ou modèle alternatif n'a été utilisé pour contourner ces refus.

[Les preuves visuelles](reference-evidence.json) contiennent les URL officielles
StarWars.com/Lucasfilm, les empreintes des références, les détails visibles et
leurs limites. Les photographies et extraits source ne sont pas redistribués.
Les captures supplémentaires du Tusken extraites du clip officiel ont été
trouvées après sa tentative : elles ne sont pas présentées comme des références
utilisées pour cette génération. Le corps inférieur de Dooku et la pose debout
de Palpatine restaient des adaptations à vérifier, pas des éléments attestés
par les gros plans et les images assises.

## Défaut corrigé dans la reconstruction du catalogue

`buildSpritePromptPack.mjs` construit des demandes d'animation 4 × 4 pour les
ennemis. Il reconstruisait ensuite leur manifeste de livraison à partir de ces
demandes, sans reprendre les reçus de poses statiques. Cette opération pouvait
remplacer les dimensions, le nombre de poses, le cadrage et la provenance d'une
image statique déjà contrôlée par les valeurs génériques du futur atlas.

Le cas réel est **Crustaceous Rex** : un PNG RGBA de **1254 × 1254**, une pose,
un cadrage inférieur de **69 pixels** et une empreinte
`5d758f8884a14065eb835e300dda13085baf68a296458d4326d0486917a9d2bc`.
Son [reçu existant](../../assets/CRUSTACEOUS_REX_STATIC_2026-10-29.json) documente
la génération et la revue visuelle. C'est l'unique entrée actuellement marquée
`recorded-static-imagegen` dans le manifeste de départ.

La conservation vérifie l'identité, le chemin de sortie, le reçu, les octets du
PNG et le layout runtime. Les incohérences arrêtent la reconstruction avant
l'écriture des catalogues. Les métadonnées restent celles d'une seule pose,
avec les animations en attente et la fidélité absolue non approuvée. La demande
d'animation future du JSONL demeure distincte de la livraison réelle.

## Récupération du lot antérieurement annoncé

L'historique de conversation mentionnait sept poses statiques après le commit
`5f82dc9`, dont Shock Trooper, Vortigaunt, Ash, Ingénieur de Prometheus et
Collector. Aucune branche, aucun commit ni fichier récupérable correspondant
à ce lot n'a été identifié pendant cette reprise. Les deux autres noms et les
SHA des éventuels blobs sans commit restent inconnus.

Ces sept images ne sont donc pas comptabilisées comme livrées ou intégrées.
Le présent rapport conserve ce point ouvert pour ne pas effacer l'historique
ni faire passer une annonce antérieure pour une publication vérifiée.

Le correctif Naru est déjà présent au commit de départ : l'empreinte du plan
CG suivi, `1de2bacb449cd3ff1d336b7f56ca1da8415e188afd86b1d38dfa7b7c546f39bf`,
correspond au reçu du 14 décembre. Ce plan de 37 713 264 octets n'a pas été
reconstruit pour cette continuation.

## Validation

**33 tests ciblés réussis**, aucun échec ni test ignoré. Ils couvrent la nouvelle
conservation de livraison, le PNG réel de C-Rex et son rendu, les contrats
d’identité, les alias et le chargement du graphe complet des catalogues.

Le véritable générateur a également été exécuté avec une copie publique de
C-Rex temporairement altérée. Il a quitté avec le code 1 et le diagnostic
`image hash mismatch`. Les empreintes des quatre catalogues contrôlés sont
restées identiques ; le PNG a été restauré octet pour octet. Oxlint ciblé et
`git diff --check` réussissent. Les résultats exacts sont dans
[validation.json](validation.json) et [le journal des tests](targeted-tests.txt).

La nouvelle suite est raccordée à `test:character-png`, déjà appelée par
`prebuild`. La revue indépendante ne relève plus de blocage. Les essais locaux
utilisent Node 24.24.0 ; le moteur de production déclaré reste Node 22.x.

Le correctif vise les livraisons explicitement documentées en
`recorded-static-imagegen`. Pour les autres entrées, la reconstruction complète
continue de calculer la disponibilité à partir des médias matérialisés : elle
ne doit donc pas être lancée dans un checkout partiel.

Le checkout local ne contient qu'une sélection de médias. Aucun build complet,
nouveau stage, nouveau costume, nouvelle animation ou fidélité globale 1:1
n'est revendiqué par cette passe.

## Autorisation de publication

Le contrôle automatique d’approbation a refusé la commande de vérification
`git push --dry-run`, considérant l’autorisation insuffisante pour transmettre
les métadonnées ou objets locaux à la branche GitHub. Aucune autre voie de
publication n’a été tentée avant accord. La PR #36 a été relue après ce refus :
elle était toujours en brouillon au commit `5f82dc9`.

Le 15 décembre 2026, l’utilisateur a explicitement autorisé l’envoi de ce
correctif dans la PR #36 et demandé de poursuivre. Cette autorisation couvre
la publication sur sa branche de travail ; la PR reste en brouillon pour la
revue des limites documentées. Le résultat de l’envoi et les contrôles distants
sont suivis dans la description de la PR.
