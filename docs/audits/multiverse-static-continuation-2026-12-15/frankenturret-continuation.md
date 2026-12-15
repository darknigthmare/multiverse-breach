# Frankenturret statique et correction de l’audit Naru

Cette continuation suit le correctif de conservation des livraisons statiques,
publié dans la PR #36 au commit `c805d59d0024c134620d1193f6b946717e02897b`
après l’autorisation explicite de l’utilisateur du 15 décembre 2026.

## Une nouvelle pose réellement intégrée

**Frankenturret Cube**, ennemi existant de Portal, dispose maintenant d’un PNG
RGBA de **1254 × 1254**, soit **832 328 octets**. Le modèle a été généré à partir
d’une [capture du modèle de Portal 2](https://theportalwiki.com/wiki/File:Portal2_MonsterTurret_b.png).
Le fichier source est hébergé par Portal Wiki et attribué au jeu de Valve ;
il n’est pas présenté comme un téléchargement depuis un serveur officiel Valve.

L’image générée est copiée octet pour octet dans le dossier du DLC :
`DLC/Portal/assets/sprites/generated/bosses/portal/frankenturret-cube.png`.
Le jeu la publie à `/sprites/generated/bosses/portal/frankenturret-cube.png`.
Son SHA-256 est
`3bb56b7d39cad638be4fbf182ef47814276ca8ea17364d9bfcb95336de6c593a`.

Le [reçu de génération](../../assets/FRANKENTURRET_STATIC_2026-12-15.json)
conserve le prompt exact, son empreinte, l’identifiant du service d’images,
la référence réellement vue, les mesures d’alpha, le cadrage et la revue.
Les captures et films de référence ne sont pas redistribués dans le dépôt.

## Ce que voit le joueur

- L’ennemi affiche sa silhouette entière, avec son cube, ses deux façades de
  tourelles et ses deux yeux rouges. Ses statistiques et son identité restent
  celles de l’entrée existante.
- Le layout **1 × 1** évite de découper cette pose en seize fragments. Les huit
  états de combat consomment la même image ; les animations restent à produire.
- La pose produite est orientée vers la gauche, comme la capture de référence,
  alors que le prompt demandait la droite. La déclaration `sourceFacing: left`
  permet au renderer de la tourner correctement vers sa cible. Les sprites
  sans cette déclaration conservent leur comportement antérieur.
- Le cadrage inférieur de **110 pixels** conserve l’ensemble de la silhouette
  significative et les **24 pixels** attendus sous les pieds par le renderer.
  Seuls douze pixels de frange à alpha 1 se trouvent hors du rectangle affiché.

La conservation des livraisons statiques vérifie et reprend aussi cette
orientation. Une différence entre le reçu, le manifeste et le layout est
rejetée, au même titre qu’un changement de dimensions ou de cadrage.

## Revue visuelle et affichage réel

La comparaison indépendante retrouve les éléments structurants du modèle :
cube biseauté et disque latéral sombre, coques blanches décalées, yeux rouges
radiaux, mécanismes et deux pieds visibles. Aucun défaut identitaire bloquant
n’a été relevé. Les coques paraissent légèrement plus épaisses ou étirées ;
certains biseaux, câbles et marquages intérieurs sont interprétés.

La [capture native](frankenturret-native.png) utilise la véritable routine
`drawGeneratedSpriteSheet`, les helpers actuels et le PNG décodé par Canvas2D.
Elle présente **68, 96, 128 et 240 pixels**, dans les deux orientations, sur le
fond Portal déjà présent dans le jeu. Les huit rendus conservent la silhouette
entière et les pieds à un pixel près de la ligne du sol. À 68 pixels, les yeux
restent repérables ; les détails des mécanismes deviennent naturellement moins
lisibles. Les [mesures](frankenturret-native.json) précisent le périmètre.

Il s’agit d’un contrôle natif de présentation statique. Le fond est ajusté aux
lignes de comparaison ; ce n’est ni un parcours navigateur, ni un combat
complet, ni une mesure de performance. **`canonicalFidelityApproved` reste
faux** et le statut artistique reste `close-to-reference`, sans certification
absolue de fidélité 1:1.

## Catalogue et DLC

Une seule entrée du manifeste de sprites est mise à jour ; les **8 114 autres
entrées** restent identiques. La disponibilité des ennemis enregistrés passe
de 608 à 609. L’index de disponibilité est dérivé du manifeste complet,
indépendamment des fichiers absents du checkout local. Les inventaires DLC et
les règles de publication incluent le nouveau PNG canonique ; la copie publique
est reconstruite par la préparation d’assets habituelle.

Le ledger historique d’animations et la file de propositions d’animation ne
sont pas réécrits. La livraison réelle reste une pose, distincte de la demande
future d’un atlas 4 × 4.

## Référence Naru corrigée dans le contrôle de production

Le précédent build complet échouait dans l’audit des dossiers de brèche :
l’arc **Naru / Prey 9673** citait encore l’ancien sprite. Le rapport qualité
reprend désormais le fichier courant et ses mesures, et le dossier reprend
la tenue, la hache à corde et les verrous d’incarnation du héros actuel.

Les **3 198 autres dossiers** restent identiques. La première phase de
`rift:audit` valide désormais les **3 199 entrées**. La seconde phase dépend
des vignettes non matérialisées dans le checkout partiel ; la commande globale
n’est donc pas annoncée réussie localement. Le [suivi détaillé](ci-followup.md)
contient la trace du build précédent, le périmètre et les résultats.

## Vérification du lot

**48 tests ciblés réussis**, aucun échec ni test ignoré : PNG Frankenturret,
C-Rex, conservation des reçus, orientation gauche/droite, identité des ennemis,
alias, chargement des catalogues et verrous de source des dossiers de brèche.
Le [journal](followup-tests.txt) et la [validation structurée](followup-validation.json)
conservent les commandes et les limites.

Le lint ciblé, l’index de disponibilité, les inventaires DLC et
`git diff --check` réussissent. Les tests locaux utilisent Node 24.24.0 ; le
moteur de production déclaré reste Node 22.x. Aucun nouveau build complet
ni parcours navigateur n’est revendiqué par ce rapport.

## Autres absences et limites de génération

L’[audit initial](followup-candidates-before.json), effectué sur l’arbre Git
complet avant cette livraison, confirme cinq candidats absents. Frankenturret
est le seul livré par ce lot. La tourelle de sécurité d’Aperture a été tentée
une fois depuis un trailer officiel de Valve, puis refusée à la sortie par le
service d’images : aucun PNG n’a été retourné ni activé.

Les sources primaires du Geth Trooper et de la Phantom de Mass Effect ont été
identifiées, mais leurs images n’ont pas pu être inspectées localement. Ces
deux personnages et Saren restent à produire. Les [références et leurs limites](followup-reference-evidence.json)
et les [deux tentatives réelles](followup-generation-attempts.json) distinguent
la préparation, le refus et la livraison réussie.

Les refus Star Wars et les sept images anciennement annoncées mais non
récupérées restent documentés dans le [bilan initial](README.md). Ce lot ne
clôt pas l’inventaire général des personnages, costumes ou stages manquants.
