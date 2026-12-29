# Lot des rasters ennemis manquants — vague05

Arbre source contrôlé : `957d0a0f5e17242402f9ac411883cca0b89adc80`.

| Contrôle | Résultat et portée |
| --- | --- |
| Acteurs actifs audités | 4 937, dont1 912 héros,525 univers |
| Héros avec raster résolu absent | 0 ;19 héros en quarantaine, gérés séparément |
| Acteurs ennemis/boss/worldBoss avec chemin résolu absent | 1 469 (779/491/199) |
| Même basename PNG ailleurs dans le dépôt | 25 des1 469 ; correspondance de nom seulement |
| Cibles de ce lot | 24 identités de rencontre, version source explicitée |
| Tentatives effectuées | 24/24 —100% du lot prévu |
| Sorties PNG obtenues | 12/24 —50% ;12 refus conservés sans nouvelle tentative |
| Alpha réelle | 12/12 PNG ;aucun contour alpha≥128 ne touche le bord |
| Marge demandée8% | 0/12 ;imports à préparer après revue |
| Identités visuellement rejetées | 2 (Defective/P-body et Ash/Kane) |
| Fidélité canonique approuvée | 0/24 |
| Réparations intégrées dans le jeu | 0/1 469 —0% ;ce lot est une production de comparaison |

Un raster résolu manquant signifie que le chemin actuellement demandé par le code n’existe pas dans l’arbre Git complet. Cela ne signifie pas qu’aucun portrait ou qu’aucune image de la même identité existe sous un autre nom. L’export complet, les chemins, les probes, les blobs Git et le triage des alternatives sont conservés dans `missing-global-audit.json`. Le manifeste d’availability est copié et son blob correspond exactement au commit source ;aucun chemin résolu manquant n’y est déclaré présent.

Les12 PNG sont les octets originaux de l’outil image. Les prompts exécutés, leurs SHA256, les chemins d’entrée et les SHA256 des images d’entrée sont conservés. Une planche de contrôle à210px et72px est un dérivé de revue ;elle ne remplace ni les sources ni un test en jeu. Les13 documents de contrat/source copiés sont vérifiés contre les blobs Git. Sept entrées avaient des images de référence ;les17 autres reposent sur le contrat textuel de version et restent sans comparaison indépendante au modèle.

Deux erreurs de lecture des références ont été découvertes après production. La capture Valve montre ATLAS et P-body, pas des Frankenturrets. Le rendu Defective imite P-body et est rejeté. Les photos Alien avaient une attribution historique corrigée dans le dépôt :la tenue crème est celle de Kane, tandis qu’Ash se trouve en arrière-plan avec un haut bleu-gris. Le candidat Ash est rejeté. Les annotations de revue et l’autorité des références sont corrigées ;les prompts et fichiers envoyés restent inchangés. Aucun de ces sujets refusés/rejetés n’a été relancé.

Pour la suite, préparer d’abord des vues de modèle exactes et isolées pour les dix candidats non rejetés, puis comparer silhouettes, couleurs, matériaux et accessoires au modèle d’époque. Ensuite seulement préparer marges/points d’appui et états animés avec une validation dans les moteurs. Les25 chemins ayant un même basename ailleurs justifient un audit de raccordement par identité exacte, sans régénération automatique ni transfert de personnage entre univers.
