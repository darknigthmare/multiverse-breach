# Suite du jeu du 13 décembre 2026

La branche locale `gameplay-continuation` réunit `master` (`36aa8b278`), la branche graphique `codex/horror-cg-2026-11-20` (`e3b6307d5`) et `work` (`6490d3a57`). Les 35 demandes de fusion recensées sur GitHub étaient déjà intégrées. Le point commun après les deux fusions est `2e8cad2fd`. Les modifications de gameplay se lisent avec `git diff 2e8cad2fd..HEAD -- src scripts`.

## Essayer les changements

Dans une copie complète avec Node 22 et Git LFS, lancer `npm ci`, puis `npm run dev`. Le démarrage prépare les ressources des DLC. La copie de travail fournie possède déjà les dépendances et les fichiers de jeu.

| Mode | Parcours à essayer |
| --- | --- |
| RPG | Préparer une action en cône, en ligne ou en zone. Changer sa cible et comparer le tracé avec les personnages affectés. Une onde radiale reste centrée sur le lanceur. L’annulation conserve les ressources. |
| Campagne | Dans les combats de Yomi, du Chronophage et du Moteur de l’Histoire unique, affaiblir le boss jusqu’au seuil indiqué. Ouvrir la commande de mission avec un héros disponible à 100 ATB. Une erreur permet de recommencer. Le mode automatique résout les étapes. Les combats personnalisés gardent leurs règles. |
| Combat | Sur les 40 profils historiques concernés, essayer l’esquive entre le départ de l’effet et son contact. Les 17 profils qui ont aussi une édition actuelle conservent cette dernière en priorité. La portée et la commande se lisent dans le HUD. |
| Tactique | Dans le Coffre mémoriel Helix, le Ministère de l’Histoire correcte et la Ligne des trois reliques, aller chercher les trois objets sur leurs niveaux respectifs et revenir au dépôt. Un personnage seul peut finir la mission. |
| Kart | Appuyer au signal pour le départ, tourner en dérapant, puis relâcher au palier voulu. Le frein interrompt la charge et reste prioritaire sur l’accélération assistée. Tester un saut au-dessus d’un obstacle et vérifier le classement après l’arrivée. |
| Extinction | Suivre la direction de sortie affichée quand la marge blanche menace. Les six silhouettes aident à distinguer les ennemis. Les zones de danger tiennent compte des objectifs à protéger. |
| Cité | Retrouver Mirelle dans l’Atrium et choisir les Archives ou l’Atelier en premier. Interagir sur place à chaque étape et rapporter les preuves. Les deux parcours ont des conclusions différentes et la progression persiste. Un déplacement manuel interrompt le guidage. |
| Galerie | Chercher Mirelle ou un numéro de case, filtrer les variantes, ouvrir une image et parcourir sa série. Vérifier le zoom à taille réelle, le clavier, le tactile et les fiches verrouillées. |

## Conditions des finales

- Le Chronophage démarre avec 120 secondes au début de sa vague. Chaque groupe de quatre ancrages brisés rend 20 secondes tant qu’il reste une phase. À zéro, la mission échoue. La pause, l’attente du ciblage et les cinématiques d’invocation suspendent le décompte.
- Chaque sceau de Yomi réduit d’une cible la portée collective de la Procession des noms oubliés. Le plafond passe de trois à deux, puis à une cible.
- Dans Aevum, la première paire peut être celle de la ville ou celle du pont. Le jeu conserve les choix pendant la rencontre, y compris en cas de passage au mode automatique.

Les durées et les seuils de ces combats sont des choix d’équilibrage de cette version. Les 40 missions RPG et mêlée des vingt mondes originaux affichent leur carte illustrée autour du terrain. Le fond de l’arène utilise le panorama du monde pour éviter de doubler les combattants déjà dessinés sur la carte.

## Vérifier

Les contrôles suivants couvrent les chemins modifiés. Les scripts navigateur utilisent Python avec Playwright et Chromium. Le serveur de développement doit être actif pour les deux derniers.

```sh
npm run dlc:assets:check
npm run assets:build:audit
npm run cg:fidelity:audit
node --test scripts/stageAnimationCatalog.test.mjs
node --test --test-concurrency=1 scripts/rpg*.test.mjs scripts/auditRpg*.test.mjs
node --loader ./scripts/sourceSceneTestLoader.mjs --test scripts/originalCampaignBossSecondaries.test.mjs
node --test --test-concurrency=1 scripts/reauditFighterFlights.test.mjs scripts/signatureCodex.test.mjs
npm run test:kart
npm run test:audit-tactics
node --test scripts/tacticsRecovery.test.mjs
npm run test:ui-immersion
python3 scripts/browserRpgFinales.py --base-url http://127.0.0.1:5188
python3 scripts/browserRpgLifecycle.py --base-url http://127.0.0.1:5188
```

Le scénario des finales prépare les vagues et la jauge, puis clique sur les commandes du jeu, y compris une réponse incorrecte. Les essais tactiques en navigateur couvrent l’entrée sur les terrains et le déplacement. Les résolutions complètes des objectifs sont contrôlées dans le moteur. Les parcours Kart 2D et les vérifications ponctuelles WebGL ne couvrent pas les 531 circuits en course complète.

## Limites de l’inventaire visuel

Le [suivi des illustrations](../cg/roster-production-2026-10-18.md) et le [récapitulatif du classeur](../cg/Multiverse_Breach_Fidelite_CG.summary.json) recensent 28 680 cases, dont 8 non applicables, 1 766 réalisées et 26 906 à produire. Les 94 versions antérieures ne remplissent pas de nouvelles cases. Le lot de 130 illustrations provient de la branche graphique. Les deux fusions préservent les réserves des relectures visuelles. Le zoom à taille réelle ne certifie pas la ressemblance avec les références.
