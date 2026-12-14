# Finir les objectifs de la Trace · 14 décembre 2026

## Couverture vérifiée

Les fractions mesurent la fonction indiquée sur le catalogue visible avec toutes les extensions actives. Les résultats d’un profil personnel dépendent de ses déblocages. Chaque ligne a son propre dénominateur.

| Fonction | Point de départ | Couverture vérifiée |
| --- | ---: | ---: |
| Raccourcis du panneau « À terminer » vers la bonne destination | Nouveau panneau | **8/8 · 100 %** |
| Circuits dont l’objectif est réalisable en simulation avec les deux aides et le kart de base | Trajectoire turbo seule, 506/531 · 95,29 % | **531/531 · 100 %** |
| Relais ciblables depuis l’Atrium | 2/1 058 · 0,19 % | **1 058/1 058 · 100 %** |
| Quartiers avec ouverture et chrono retrouvés après rechargement du profil de contrôle | Test étendu | **529/529 · 100 %** |
| Sens de passage proposés sur le plan d’Extinction | 0/8 | **8/8 · 100 %** |
| Familles de commandes en Combat, clavier, tactile et manette standard | 2/3 · 66,67 % | **3/3 · 100 %** |
| Commandes de manette vérifiées sur les deux places locales | 0/28 | **28/28 · 100 %** |
| Sélection précédente et suivante en RPG, cinq formes manuelles par camp | 0/10 | **10/10 · 100 %** |
| Dossiers de booster présentant les droits de tenue manquants | 0/530 | **530/530 · 100 %** |
| Droits pris en compte par les dossiers et le tirage Multivers | Contrôle du catalogue | **20 157/20 157 · 100 %** |

## Depuis le Journal

Le classement compare les fractions avant arrondi. Une activité terminée quitte la liste. Le taux de victoire en Combat reste une statistique. Un historique Libre inconnu, une ancienne victoire sans variante identifiée ou un circuit simplement parcouru ne donnent aucune validation supplémentaire. Les tests font varier le dernier objectif parmi les 531 circuits, les quatre variantes et les quatre formats.

Le raccourci de campagne respecte l’ordre des douze missions. Si la prochaine est indisponible, il ne saute pas à la suivante. Une fois la douzième terminée, **Choisir une conclusion** ouvre les quatre choix. Le mode Libre prépare le format voulu dans les limites de la configuration en cours. Les départs, achats et choix narratifs restent explicites.

Dans le Portail, les probabilités des cartes tiennent compte des raretés effectivement présentes. Les tenues ont une réserve distincte. Les dossiers présentent les droits manquants et les offres alternatives. Sur les 20 157 droits, 20 021 ont une offre ciblée et 136 sont propres au Multivers, accessible après six étapes. Sur le profil de contrôle, le dossier **Gardiens du Nom** passe de **7/8 · 87,5 %** à **8/8 · 100 %** après une ouverture. Ce cas suppose que le dossier n’a plus qu’un droit à fournir. Aucun nouveau dessin ni sprite de tenue n’est inclus dans cette livraison.

## En jeu

- **Kart** — Choisir **Reconnaître le circuit** dans le garage. Les chevrons mauves sur la piste, la carte et les indications de direction aident à suivre la trajectoire en 2D et 3D. Le simulateur essaie le turbo, le centre puis le bouclier. À 60 mises à jour par seconde avec trois adversaires, le centre couvre 23 circuits de plus, soit 529/531 ou 99,62 %. Les deux autres demandent une trajectoire bouclier. La référence suppose les deux aides, un départ au signal et l’utilisation immédiate des objets. Le temps et le rang restent indicatifs. La reconnaissance ne distribue aucune récompense et la ligne est désactivée en contre-la-montre.
- **Cité-Mosaïque** — Dans **Relais et raccourcis**, chercher un quartier, choisir une borne A ou B et suivre le trajet. Allumer les deux bornes ouvre la porte. Pour enregistrer un chrono, partir d’une borne, franchir le passage et atteindre l’autre. Les filtres distinguent les portes fermées, les premiers chronos et les records. Le guidage laisse les interactions au joueur.
- **Extinction** — Dans chacune des quatre variantes, comparer la marche directe et les passages dans les deux sens. La distance inclut la sortie jusqu’à l’objectif. Surveiller le radar et le danger à l’arrivée. Le franchissement et les tremplins restent manuels.
- **Combat local** — Les places 1 et 2 conservent leurs manettes. Le stick gauche ou la croix servent au déplacement. A saute, X et Y donnent les coups léger et lourd, B lance la technique, LT garde, RT déclenche la rupture. LB et RB changent de partenaire, L3 appelle le renfort, R3 active le terrain et Start ouvre la pause. Relâcher les touches au retour de pause ou après un relais.
- **RPG** — En visée, utiliser les flèches gauche et droite ou les commandes tactiles. Les numéros suivent les unités ciblables du camp concerné. Entrée confirme et Retour arrière annule. Les zones, lignes et cônes indiquent le nombre de cibles touchées avant la dépense d’ATB. Une cible mise K.O. ne provoque aucune dépense automatique.

## Contrôles et limites

| Série | Résultat |
| --- | ---: |
| `npm run test:ui-immersion` | 701/701 |
| `npm run test:custom` | 49/49 |
| `npm run test:kart` | 170/170 |
| `npm run test:boosters` | 49/49 |
| Intégration de la campagne, des conversations et des archives | 26/26 |
| Contrôle ciblé du Journal, de la campagne et des offres de tenues | 48/48 |

Les suites se recoupent. Les scripts Chromium utilisent des sauvegardes locales de test. `scripts/browserTraceObjectives.py` vérifie les huit parcours du Journal, dont le retour au clavier après acquisition. `scripts/browserFighterGamepads.py` simule deux manettes standard. `scripts/browserRpgAim.py`, `scripts/browserBoosterOutfits.py` et `scripts/browserExtinctionPassages.py` couvrent les interactions propres à ces écrans.

L’option `--finish-race` de `scripts/browserTraceObjectives.py` ajoute une course dans l’application complète. Le profil de départ a 530 objectifs sur 531. Mirelle termine les trois tours de la Glissade des Fragments avec les deux aides, dans la limite de 92 secondes. Après rechargement, le test exige **531/531** dans le Journal et la campagne en première position des priorités. Les 530 autres résultats sont préparés dans la sauvegarde de contrôle.

Les essais ont utilisé une compilation Vite locale avec les ressources publiques servies depuis le dépôt. La simulation des commandes et des circuits ne mesure ni les performances sur chaque appareil ni la difficulté pour un joueur. Les manettes physiques, le déploiement complet et la finition artistique globale restent hors de ces mesures.
