# Revue visuelle du lot 01

Quinze propositions ont été examinées le 29 décembre 2026 à partir des références locales du projet. Elles comprennent quatre illustrations, trois poses de personnage, quatre modules de décor et quatre objets. Les onze fichiers isolés conservent une transparence réelle et leur silhouette utile reste entièrement contenue dans le PNG.

Cette revue observe la cohérence avec les références du dépôt. La fidélité absolue 1:1 reste à valider face aux sources canoniques. Aucune image de ce lot ne remplace automatiquement un fichier du jeu. Les trois personnages sont des poses uniques et leurs animations restent à produire.

Les captures suivantes montrent des compositions HTML de contrôle. Elles ne représentent pas une partie jouable.

- [Naruto sur trois fonds](review-captures/naruto.png)
- [Halo sur trois fonds](review-captures/halo.png)
- [Resident Evil sur trois fonds](review-captures/resident-evil.png)
- [Nexus sur trois fonds](review-captures/nexus.png)
- [Aperçus aux tailles de contrôle](review-captures/scales.png)

Les personnages ont été observés dans des cases de 192 × 192 pixels, les objets dans des cases de 96 × 96 pixels et les modules dans des cases de 172 × 172 pixels. Le seuil des mesures de silhouette est un alpha strictement supérieur à 12. Les éléments isolés font actuellement 1 254 × 1 254 pixels et les illustrations 1 536 × 1 024 pixels.

Le nouveau sprite Halo reste absent après deux refus du service de génération. Son ancienne version demeure disponible dans la comparaison.

| Fichier | Observation principale | Point à reprendre |
| --- | --- | --- |
| naruto-illustration | La falaise porte quatre visages, la tour rouge centrale, les toits orange et les rues au sol dégagé restent lisibles. | La composition et les distances entre repères sont nouvelles. Le tracé canonique de Konoha ne peut pas être validé à partir de cette image. |
| naruto-sprite | La tenue orange avec épaules bleues, le col clair, le bandeau, les cheveux et les sandales suivent la référence locale de la première partie. Le corps et les deux pieds sont entiers. | Une seule pose est fournie. Les animations, le pivot de moteur et la stabilité entre images restent à produire et à vérifier. |
| naruto-decor | La façade ouverte, les cinq tabourets, le rideau et les matériaux se lisent à petite échelle. | L’architecture détaillée est une reconstruction du stand. Les dimensions, la toiture, la signalétique et la géométrie exacte d’Ichiraku restent à comparer à des vues canoniques. |
| naruto-prop | Le kunai entier possède une pointe, une poignée bandée et un anneau lisibles à 96 pixels. | La silhouette et la longueur relative de la lame doivent encore être comparées à une vue précise de l’accessoire canonique. |
| halo-illustration | Les conifères, les plates-formes, les murs angulaires, le ciel et le sol continu construisent une vallée clairement traversable visuellement. | L’anneau et les ouvrages forment une nouvelle composition. Aucun relevé de terrain ni plan de niveau canonique ne prouve une correspondance géométrique 1:1. |
| halo-decor | Les facettes grises, la faible émission cyan et l’ouverture réellement transparente se lisent sur les trois fonds. | Ce module est une proposition Forerunner. Son dessin précis et son implantation ne correspondent pas à un élément canonique identifié et mesuré. |
| halo-prop | La carte physique et ses contacts restent lisibles à 96 pixels. | La référence locale montre une projection holographique sur un socle. Le candidat présente une carte physique seule. Les deux objets sont à distinguer et la forme canonique de la puce reste à vérifier. |
| resident-evil-illustration | Le jeune policier en uniforme marine et manches grises, la façade de briques, les marches et la rue humide restent lisibles. Les bottes sont entièrement cadrées. | La façade et son cadrage constituent une reconstruction. La géométrie et les ornements du commissariat de la version 1998 restent à confronter à ses vues canoniques. |
| resident-evil-sprite | La tenue marine, les manches grises, les protections, le holster et la coiffure suivent la référence locale. Les mains et les deux bottes sont cadrées. | Une seule pose est fournie. La prise du pistolet devra aussi être revue sur les futures images animées et à la taille du moteur. |
| resident-evil-decor | La façade possède une base complète, des marches, une grande baie et des fenêtres lisibles sur fond clair comme sombre. | Le dessin du pignon, de l’horloge, de la grande baie et des ailes n’est pas validé face au bâtiment canonique de 1998. Une façade complète et un module partiel ne peuvent pas être comparés comme des remplacements équivalents. |
| resident-evil-prop | Le feuillage et le pot restent identifiables à 96 pixels. Les espaces entre feuilles sont transparents. | La forme botanique détaillée, le nombre de feuilles et les proportions du pot restent une interprétation visuelle de l’objet du jeu. |
| nexus-illustration | Le casque fermé, la visière jaune, le manteau sombre et le gantelet cyan gauche suivent la référence révisée. Le sol, la rambarde et l’escalier sont continus visuellement. | Les dimensions des tours, l’armillaire et l’hologramme ont une composition nouvelle. La cohérence avec la référence locale est observable, sans validation exhaustive du canon du projet. |
| nexus-sprite | La silhouette entière, les pans de manteau, les inserts jaunes et l’unique gantelet gauche cyan sont lisibles sur blanc, sombre et damier. | Une seule pose est fournie. Les nouvelles images animées, la hauteur du personnage et le point d’appui doivent être adaptés au contrat du moteur avant intégration. |
| nexus-decor | Les bandes de laiton, l’ivoire, le globe et les espaces ouverts sont cohérents avec les matériaux des références locales. L’intérieur de l’arche laisse voir le fond. | Le module est une nouvelle construction. Sa marge supérieure utile est de 8 pixels dans le PNG actuel, ce qui demande de conserver du débord de sécurité lors d’une future mise en atlas. |
| nexus-prop | Les plaques sombres, les anneaux cyan, les inserts ambre, le pouce et les quatre doigts sont lisibles. Le support de présentation de l’ancienne image a été retiré du sujet. | L’objet est une vue d’équipement isolée. Sa connexion au bras, son orientation et son animation restent à vérifier dans le moteur. |

La puce physique Halo et son ancien projecteur holographique représentent deux sujets différents. Les architectures Ichiraku, Forerunner et RPD sont des propositions détaillées dont les mesures et la géométrie canoniques restent à vérifier. L’arche du Nexus dispose de 8 pixels utiles de marge supérieure dans son fichier actuel. Une future mise en atlas devra conserver une marge adaptée.

Les mesures, empreintes et observations individuelles sont enregistrées dans [le rapport JSON](visual-review.json).
