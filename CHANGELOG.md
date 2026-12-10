# Journal des modifications

Toutes les modifications notables de Ma Cave sont consignées ici, la plus
récente en premier. Le projet suit le [versionnage sémantique](https://semver.org/lang/fr/).
Ce journal est repris dans le [README](README.md#journal-des-modifications) pour
la version courante.

Chaque version commence par un résumé rédigé, suivi du détail par commit généré
automatiquement par release-please à la publication. Les messages de commit des
tout premiers lots sont en anglais ; les suivants sont en français.

## [2.55.0](https://github.com/djkix/ma-cave/compare/v2.54.0...v2.55.0) (2026-12-10)

### Résumé

**Autoriser une adresse Google d'avance.** Dans *Administration › Comptes*,
l'administrateur saisit l'adresse qu'on lui a donnée : le compte est créé
actif, avec sa cave, et la première connexion Google de cette adresse y entre
directement, sans validation. Une inscription déjà en attente pour l'adresse
est validée. Aucune migration.

### Détail par commit

### Fonctionnalités

* autoriser une adresse Google d'avance depuis l'administration ([5e68d47](https://github.com/djkix/ma-cave/commit/5e68d4700580fcec9d919941a10109481869ed98))

## [2.54.0](https://github.com/djkix/ma-cave/compare/v2.53.1...v2.54.0) (2026-11-28)

### Résumé

**Quatre nouveautés.** Dans « À confirmer », « Ajouter le verso » lit la
contre-étiquette : les champs vides ou peu sûrs sont complétés, sans toucher à
ce que vous avez corrigé, et le code-barres est décodé sur le téléphone puis
retenu sur le vin. **Thème sombre** : il suit le téléphone, ou se choisit dans
Moi. **Localiser** un vin depuis sa fiche montre le plan de la cave, ses cases
clignotent. **Climat de la cave** : température et humidité lues dans Home
Assistant (un capteur, cave principale) s'affichent sur l'accueil, en rouge hors
de la plage idéale. Variables `HA_URL`, `HA_TOKEN`, `HA_TEMPERATURE_ENTITY`,
`HA_HUMIDITY_ENTITY` (et `CAVE_*_MIN/MAX`, facultatives) à ajouter au `.env`.
Aucune migration.

### Détail par commit

### Fonctionnalités

* climat de la cave lu dans Home Assistant, sur l'accueil ([d292ce1](https://github.com/djkix/ma-cave/commit/d292ce1f24494c910d6710f95361e5f282026f25))
* contre-étiquette dans « À confirmer », code-barres lu sur le téléphone ([1efabce](https://github.com/djkix/ma-cave/commit/1efabce715977f03835004c36d105f6f862780ab))
* **web:** localiser un vin sur le plan, ses cases clignotent ([4d9d3af](https://github.com/djkix/ma-cave/commit/4d9d3afa8274ef17a9386009057e46596448b418))
* **web:** thème sombre, automatique ou choisi dans Moi ([65d5325](https://github.com/djkix/ma-cave/commit/65d5325d40411bbddd12df102141c5835f35ae9a))


### Corrections

* le verso ne remplace plus une correction faite à la main ([48f7544](https://github.com/djkix/ma-cave/commit/48f754469fa1a48164bb5df1fd581b4a59fc0d59))

## [2.53.1](https://github.com/djkix/ma-cave/compare/v2.53.0...v2.53.1) (2026-11-27)

### Résumé

**Nettoyage après la refonte.** Dans la liste, « Tous » ne reste plus allumé
sous « Sans apogée » et l'efface ; changer de vin ne relance plus une recherche
d'image demandée sur le précédent ; la valeur au prix d'achat occupe toute sa
carte dans les statistiques ; l'onglet Accords ne lit plus les emplacements de
toute la cave. Code et styles morts retirés. Aucune migration.

### Détail par commit

### Corrections

* nettoyage après la refonte ergonomique ([3cbd056](https://github.com/djkix/ma-cave/commit/3cbd056247a8f769172616b3e1eb335cc379057d))

## [2.53.0](https://github.com/djkix/ma-cave/compare/v2.52.0...v2.53.0) (2026-11-27)

### Résumé

**Fiche vin repliée et statistiques par thème.** La fiche montre l'étiquette en
grand (un bandeau de la couleur du vin sans photo), deux tuiles — bouteilles et
emplacement, fin d'apogée —, la note et les accords conseillés ; le domaine, les
caractéristiques et l'apogée, les accords vécus, la cote et les mouvements sont
repliés dessous. Le menu « ⋯ » réunit *Modifier le vin* et *Chercher une image*.
Les statistiques s'ouvrent sur trois tuiles (bouteilles, références, bues dans
l'année), puis la rubrique *Stock* (anneau des couleurs, colonnes des millésimes,
régions) et des rubriques repliables ; les lignes à zéro sont masquées. Aucune
migration.

### Détail par commit

### Fonctionnalités

* **web:** fiche vin en étiquette, tuiles et sections repliées ([9032b35](https://github.com/djkix/ma-cave/commit/9032b35eb1ce3224c8ff2f4b1dfb5fb0d5c05fee))
* **web:** section repliable partagée ([acd92ae](https://github.com/djkix/ma-cave/commit/acd92aed66e0c0368b7d1ec191339364d7a126f2))
* **web:** statistiques en tuiles et rubriques repliables ([dd05db3](https://github.com/djkix/ma-cave/commit/dd05db3f720b5626504ce1b01e84fea7f7ab57da))


### Corrections

* **web:** domaine ouvrable avec son état réel, chiffres visibles dans les graphiques ([ae74f8c](https://github.com/djkix/ma-cave/commit/ae74f8c543fb5fd7a42bfcd23c1c557cb0c06c5f))

## [2.52.0](https://github.com/djkix/ma-cave/compare/v2.51.0...v2.52.0) (2026-11-27)

### Résumé

**Accueil en chiffres et liste compacte.** L'accueil montre trois tuiles
(*bouteilles*, *références*, *à boire vite* vers `/a-boire`), une carte de France
réduite (légende à côté, plus de « 0 » sur les régions vides) et *Voir mes N
bouteilles* ; les derniers mouvements sont dans l'onglet Mouvements. La liste de
la cave passe à une ligne par vin avec son **emplacement** (« C15 »,
« 2 endroits », « — ») ; une seule recherche, qui propose *Vins pour « plat »*
quand elle reconnaît un plat de la base ; pastilles Tous · Rouge · Blanc · Rosé ·
Pétillant · À boire et tri sous le champ, le reste dans *Filtres* ; plus de
bouton flottant. Côté api, `GET /api/cave` renvoie les endroits de chaque vin.
Aucune migration.

### Détail par commit

### Fonctionnalités

* **api:** endroits de chaque vin dans la liste de la cave ([45b1e60](https://github.com/djkix/ma-cave/commit/45b1e60a77842790621f3048797f8f9918aaa50d))
* **web:** accueil en tuiles chiffrées et carte réduite ([ec55b13](https://github.com/djkix/ma-cave/commit/ec55b136b8c75a70b428b1a4b2750c5612feef5d))
* **web:** libellé court de l'emplacement d'un vin ([0862302](https://github.com/djkix/ma-cave/commit/0862302df51e3293faafcfc7759259d9b6fdb594))
* **web:** liste de la cave compacte, recherche unique vin ou plat ([b72946c](https://github.com/djkix/ma-cave/commit/b72946c3ac0b269d5d51f1c4218727ae3de0651a))


### Corrections

* **web:** tuiles sans faux zéro au chargement, lignes de la cave lisibles au lecteur d'écran ([13992c3](https://github.com/djkix/ma-cave/commit/13992c36711b12bf1b82b19788abf27723f541f0))

## [2.51.0](https://github.com/djkix/ma-cave/compare/v2.50.1...v2.51.0) (2026-11-27)

### Résumé

**Onglet Mouvements.** La barre du bas passe à cinq onglets (*Cave*,
*Mouvements*, *Accords*, *Stats*, *Réglages*) : *Mouvements* remplace *Entrée*
et *Sortie* et réunit *Rentrer*, *Sortir*, *N vins à confirmer* et les 10
derniers mouvements, avec une pastille du nombre de vins à confirmer. Un
ajustement s'appelle désormais *Annulation* ou *Inventaire* ; plus de
sur-titre « Ma Cave » au-dessus des titres. Aucune migration.

### Détail par commit

### Fonctionnalités

* **web:** écran Mouvements (rentrer, sortir, à confirmer, derniers mouvements) ([d2c2b28](https://github.com/djkix/ma-cave/commit/d2c2b284c92dc5916267776c4e3c76b7f3d630f1))
* **web:** onglet Mouvements à la place d'Entrée et Sortie, avec la pastille des vins à confirmer ([6d2277e](https://github.com/djkix/ma-cave/commit/6d2277eb2d16ff117d377423e839beafb91190d7))


### Corrections

* **web:** « Annulation » et « Inventaire » au lieu d'« Ajustement », sans sur-titre Ma Cave ([2dd84cc](https://github.com/djkix/ma-cave/commit/2dd84cc1c4efd3a166f33bb7fbc6afbadc3b2000))
* **web:** rester sur l'onglet Mouvements après un changement de cave ([8f45357](https://github.com/djkix/ma-cave/commit/8f453579191b54f297d63ed197ce0d2eac475de0))

## [2.50.1](https://github.com/djkix/ma-cave/compare/v2.50.0...v2.50.1) (2026-11-11)

### Résumé

**Correctifs d'un audit de sécurité.** Connexion Google avec paramètre `state`
vérifié ; notifications push limitées aux services des navigateurs ; recherche
d'image limitée aux ports web ; clés d'idempotence rejouées vérifiées par
opération, entrée sous verrou du vin ; budget Gemini qui compte les
caractéristiques et le journal des appels ; photo écartée puis renvoyée de
nouveau proposée ; file hors ligne envoyée vers la cave de la prise ; limites
de débit sur les routes coûteuses ; réponses de l'api jamais mises en cache,
en-têtes COOP et CORP ; sauvegarde : base et `.env` en 600 sur le NAS.
Aucune migration.

### Détail par commit

### Corrections

* correctifs de l'audit de sécurité ([aa35df3](https://github.com/djkix/ma-cave/commit/aa35df32dac0f7f08812bcfd258ceb31de65b435))
* **sauvegarde:** .env aussi en 600, et la CI lit la sauvegarde avec sudo ([ace49be](https://github.com/djkix/ma-cave/commit/ace49bee977c1a102b69d231d076d205d81e36d6))

## [2.50.0](https://github.com/djkix/ma-cave/compare/v2.49.0...v2.50.0) (2026-11-11)

### Résumé

**Sortie par code-barres.** L'écran *Sortir une bouteille* propose le scan :
un seul vin en stock portant le code ouvre sa fiche (*Sortir une bouteille*,
endroit, *Annuler*), plusieurs millésimes se choisissent, aucun renvoie à la
photo. Aucune migration.

### Détail par commit

### Fonctionnalités

* **web:** sortie par code-barres, le scan ouvre la fiche du vin en stock ([2fe447e](https://github.com/djkix/ma-cave/commit/2fe447e80259d9f6c2d21c5e4ed8910fed46aed6))

## [2.49.0](https://github.com/djkix/ma-cave/compare/v2.48.1...v2.49.0) (2026-11-11)

### Résumé

**Entrée par code-barres.** *Scanner le code-barres* sur « Rentrer du vin » :
un code déjà retenu propose ses vins (millésimes récents d'abord) et ajoute les
bouteilles sans photo ni analyse ; un code inconnu part avec la photo suivante
et est retenu sur le vin à sa validation. Lecteur natif quand il existe, ZXing
en WebAssembly sur iPhone, servi par l'application (CSP : `'wasm-unsafe-eval'`).
Migration automatique (`20261111120000_code_barres`) : colonnes `ean` sur les
vins et les photos.

### Détail par commit

### Fonctionnalités

* entrée par code-barres ([2587601](https://github.com/djkix/ma-cave/commit/25876012f0cb621318d0563b40cfa2f29205df23))

## [2.48.1](https://github.com/djkix/ma-cave/compare/v2.48.0...v2.48.1) (2026-11-05)

### Résumé

**Accords** : le plat venu d'une fiche vin (`?plat=`) est lu puis retiré de
l'adresse ; il ne réimpose plus ce plat après un autre choix, un retour ou un
rechargement. Aucune migration.

### Détail par commit

### Corrections

* **web:** le plat venu de la fiche ne reste plus dans l'adresse des Accords ([a8b78bd](https://github.com/djkix/ma-cave/commit/a8b78bd540bbe712e1dbe1fd50c2020af3b73857))

## [2.48.0](https://github.com/djkix/ma-cave/compare/v2.47.2...v2.48.0) (2026-11-05)

### Résumé

**L'onglet Cave ouvre l'accueil**, comme le logo : il reste allumé sur
l'accueil et sur la liste ; un bouton « Voir mes N bouteilles » en haut de
l'accueil ouvre la liste. **Bandeau de mise à jour** en bordeaux plein, bien
visible. Aucune migration.

### Détail par commit

### Fonctionnalités

* **web:** l'onglet Cave ouvre l'accueil, « Voir mes N bouteilles » mène à la liste ([403c89f](https://github.com/djkix/ma-cave/commit/403c89f4e8459341005ee2041d33b7cd35586178))


### Corrections

* **web:** bandeau de mise à jour en bordeaux, bien visible ([70233ec](https://github.com/djkix/ma-cave/commit/70233ec000e875ae0c26e0ad259d152c3cb522cd))

## [2.47.2](https://github.com/djkix/ma-cave/compare/v2.47.1...v2.47.2) (2026-11-04)

### Résumé

**Étiquettes lisibles plus rejetées.** Un seul champ mal formé dans la réponse
de Gemini (millésime écrit en texte, confiance absente…) faisait passer toute
l'étiquette en « Lecture impossible », définitivement dans un envoi de
plusieurs photos. Ce champ vaut désormais « non lu », les nombres écrits en
texte sont lus, une photo rejetée dans un envoi est relue seule, et la raison
du rejet est écrite dans les logs. **Correction du stock** : le bloc du stock
de la fiche ouvre « Corriger le stock » (il ouvrait la modification du vin) ;
le crayon de l'en-tête modifie le vin. Aucune migration.

### Détail par commit



### Corrections

* **api:** une étiquette lisible n'est plus rejetée pour un champ mal formé ([2bd015c](https://github.com/djkix/ma-cave/commit/2bd015ca8139d92c334eee12f0e1dee07ced3f64))
* **web:** « Corriger le stock » dans le bloc du stock ([7964611](https://github.com/djkix/ma-cave/commit/7964611c0914ec2c668fc8611f4d1eb6451cc995))

## [2.47.1](https://github.com/djkix/ma-cave/compare/v2.47.0...v2.47.1) (2026-11-04)

### Résumé

**Menu du bas sur les écrans d'entrée et de sortie.** « Rentrer du vin »,
« Nouvelle entrée », « Sortir une bouteille » et « À confirmer » n'affichaient
pas la barre de navigation : on peut désormais passer d'un onglet à l'autre
depuis ces écrans. Aucune migration.

### Détail par commit



### Corrections

* **web:** menu du bas sur les écrans d'entrée et de sortie ([fdc94cc](https://github.com/djkix/ma-cave/commit/fdc94cc84c794042a2e953da23a99e13637168e2))

## [2.47.0](https://github.com/djkix/ma-cave/compare/v2.46.0...v2.47.0) (2026-11-04)

### Résumé

**Accords vécus.** Après la sortie d'une bouteille, ou depuis la fiche, on note
le plat servi et l'avis : bon accord ou accord raté. Le classement des accords
en tient compte (ce vin remonte ou descend pour ce plat, les vins de même
appellation et couleur remontent un peu après un bon accord). **« J'ai un
vin »** propose désormais tout de suite les plats de la base qui vont au vin,
par rubrique, et chaque plat ouvre « J'ai un plat ». La base d'accords reconnaît
rhubarbe, figues, prunes et une vingtaine d'autres desserts (248 entrées). Le
bandeau de mise à jour passe sous l'en-tête et ne masque plus « Sortir une
bouteille ». Migration additive : nouvelle table `accord_vecu`, aucune donnée
existante modifiée.

### Détail par commit



### Fonctionnalités

* accords vécus, et plats cliquables dans « J'ai un vin » ([bd28f08](https://github.com/djkix/ma-cave/commit/bd28f088411b86afcc11ce545a8b237a55152766))


### Corrections

* **web:** bandeau de mise à jour sous l'en-tête, sans masquer la sortie ([569e1c3](https://github.com/djkix/ma-cave/commit/569e1c36c9c5ec10432673b141857f5c712dea2b))
* **web:** rhubarbe, figues, prunes et autres desserts reconnus ([311aa9f](https://github.com/djkix/ma-cave/commit/311aa9f82d64461c52d694f1f94625f966be4d4e))

## [2.46.0](https://github.com/djkix/ma-cave/compare/v2.45.1...v2.46.0) (2026-11-04)

### Résumé

**Accords immédiats depuis une base locale.** Une base de 243 entrées
(42 entrées, 120 plats, 45 fromages, 36 desserts) décrit chaque ingrédient
dominant : couleurs, tanin, arômes, appellations classiques, vin doux. Un plat
tapé ou dicté est reconnu par son ingrédient principal (« poulet aux morilles »
→ poulet) et les vins de la cave sont classés aussitôt, sans appel à l'IA ;
« Demander à l'IA » reste disponible en complément. Les propositions d'accords
sont plus aérées. Aucune migration.

### Détail par commit



### Fonctionnalités

* **web:** accords immédiats depuis la base locale ([70e0cd6](https://github.com/djkix/ma-cave/commit/70e0cd6b61ff0801028238e0b22ac8796ffa87ab))
* **web:** base d'accords de 240 entrées (entrées, plats, fromages, desserts) ([db15787](https://github.com/djkix/ma-cave/commit/db15787629dc5aad15d82206af3caf7fd6537db6))


### Corrections

* **web:** propositions d'Accords plus aérées ([5046eb5](https://github.com/djkix/ma-cave/commit/5046eb50dcf5b17a8be9939b64e100cfa2f649a6))

## [2.45.1](https://github.com/djkix/ma-cave/compare/v2.45.0...v2.45.1) (2026-11-04)

### Résumé

**Dictée du plat de nouveau possible.** L'en-tête `Permissions-Policy` du
serveur web fermait le micro : la dictée de « Accords » était refusée d'office,
sans demande du navigateur. Le micro est désormais autorisé pour le site
lui-même. Aucune migration.

### Détail par commit



### Corrections

* **web:** micro autorisé pour la dictée du plat ([4fd65b3](https://github.com/djkix/ma-cave/commit/4fd65b3f0428c33ca425110bd3e2e3dc064442b1))

## [2.45.0](https://github.com/djkix/ma-cave/compare/v2.44.1...v2.45.0) (2026-11-04)

### Résumé

**Accueil épuré, statistiques et accords enrichis.** L'accueil perd les cartes
Rentrer / Sortir et les liens Réglages / Administration, déjà dans la barre du
bas. **Statistiques** : tanin des rouges et arômes les plus présents. Sur la
fiche, chaque **accord conseillé ouvre « Accords »** sur ce plat ; l'apogée
n'est plus répétée au-dessus de la frise et la confiance devient une pastille.
**« J'ai un vin »** gagne les filtres couleur, région et millésime. Champ
Millésime et libellés de tanin harmonisés dans les filtres. Aucune migration.

### Détail par commit



### Fonctionnalités

* statistiques tanin et arômes, accords de la fiche cliquables, millésime et tanin harmonisés dans les filtres ([e556f42](https://github.com/djkix/ma-cave/commit/e556f42065061f5c83276b710ca867a9f7ac5a7f))
* **web:** filtres dans « J'ai un vin », apogée de la fiche allégée ([4137c8c](https://github.com/djkix/ma-cave/commit/4137c8cbe32c292246f28d2b15860782b4f863c4))


### Corrections

* **web:** accueil sans cartes Rentrer/Sortir ni liens Réglages et Administration, déjà dans la barre du bas ([30fe5fc](https://github.com/djkix/ma-cave/commit/30fe5fcbf6b244fb8bc5e9c86769b804c977b437))

## [2.44.1](https://github.com/djkix/ma-cave/compare/v2.44.0...v2.44.1) (2026-11-04)

### Résumé

**Manifeste de la PWA servi avec son type MIME** (`application/manifest+json`
au lieu de `application/octet-stream`), pour une installation et une ouverture
en plein écran fiables, notamment sur iPhone. Aucune migration.

### Détail par commit



### Corrections

* **web:** manifeste de la PWA servi avec son type MIME ([22d452f](https://github.com/djkix/ma-cave/commit/22d452f60de88dc8f6f3c9ab2a3241f6cbaf693d))
* **web:** type MIME du manifeste dans le bloc existant (location en double) ([e14b821](https://github.com/djkix/ma-cave/commit/e14b8216e00b5a3caf31d8be259183eb9a444aa4))

## [2.44.0](https://github.com/djkix/ma-cave/compare/v2.43.0...v2.44.0) (2026-11-04)

### Résumé

**Sortie depuis la fiche, filtres repliables, rafales suivies.** Le
propriétaire **sort une bouteille depuis la fiche** (choix de l'emplacement si
besoin, « Annuler » juste après) ; la fiche indique la **dernière bouteille
ouverte**. Les zones gagnent une **température** facultative, affichée sur la
fiche. Sur « À confirmer », chaque fiche montre **couleur, format et apogée
estimée** ; chaque rafale affiche son **avancement** (« 6/8 photos traitées »).
L'écran Cave range ses filtres dans un panneau **Filtres actifs (N)** avec
puces retirables et « Tout effacer ». Migrations `20261104100000_zone_temperature`
et `20261104110000_photo_lot` : nouvelles colonnes vides, aucune remise en file.

### Détail par commit



### Fonctionnalités

* **cave:** panneau repliable « Filtres actifs » avec puces récapitulatives ([a59fed3](https://github.com/djkix/ma-cave/commit/a59fed342a7ef9b3cff0986ffce9e30649dedc48))
* **fiche:** sortir une bouteille depuis la fiche, dernière bouteille ouverte, température des zones ([3db1d5e](https://github.com/djkix/ma-cave/commit/3db1d5ec9823bb58fa2a7c41e2eef399f81a9261))
* **saisie:** couleur, format et apogée estimée sur « À confirmer », avancement des rafales ([d32963f](https://github.com/djkix/ma-cave/commit/d32963f7d012b9348ef2c0291adee608b3d42341))

## [2.43.0](https://github.com/djkix/ma-cave/compare/v2.42.1...v2.43.0) (2026-11-03)

### Résumé

**Tri de la cave et cépages par vin.** La liste se trie par nom, apogée (fin
de fenêtre la plus proche d'abord), millésime, quantité, note ou ajout récent,
choix mémorisé sur l'appareil. Chaque vin reçoit ses **cépages** (assemblage de
la cuvée), déterminés par l'IA avec les autres caractéristiques et corrigeables
depuis la fiche ; en attendant, la fiche affiche ceux du domaine. La migration
(`20261103180000_cepages`) remet tous les vins en file de caractérisation,
corrections manuelles conservées.

### Détail par commit



### Fonctionnalités

* tri de la cave et cépages propres à chaque vin ([fd828be](https://github.com/djkix/ma-cave/commit/fd828bec1c89b13119f1fe10de7d5d0962a829c5))

## [2.42.1](https://github.com/djkix/ma-cave/compare/v2.42.0...v2.42.1) (2026-11-03)

### Résumé

**Image web de nouveau publiée.** La construction de l'image web de la 2.42.0
échouait (configuration de test important un module Node absent de l'image) :
déployer la 2.42.1, qui contient toute la nouvelle charte. Aucune migration.

### Détail par commit



### Corrections

* **web:** image web construite sans les types Node dans la configuration de test ([b99d117](https://github.com/djkix/ma-cave/commit/b99d1175c91f41600ad560cf627160a72f8fdc24))

## [2.42.0](https://github.com/djkix/ma-cave/compare/v2.41.0...v2.42.0) (2026-11-03)

### Résumé

**Nouvelle charte « Ma Cave Design Language ».** Fond ivoire, anthracite pour
les titres et les boutons, sauge et lichen pour les accents, une seule police
(Plus Jakarta Sans) et des angles plus nets ; carte de France en dégradé sauge.
**Accueil** : cartes Rentrer / Sortir, bandeau sombre des vins à confirmer,
pastilles de régions et « N terroirs actifs ». **Cave** : bouton photo dans la
recherche, filtres en rangées défilantes, puce d'apogée, note et quantité par
vin, bouton « Ajouter un vin ». **Fiche vin** : un bloc par carte et frise
d'apogée du millésime à la fin de la fenêtre. **À confirmer** : onglets,
« Valider ce vin » et barre « Tout valider ». Aucune fonctionnalité retirée,
aucune migration.

### Détail par commit



### Fonctionnalités

* **web:** nouvelle charte « Ma Cave Design Language » et refonte de l'accueil, de la cave, de la fiche vin et de « À confirmer » ([f728df3](https://github.com/djkix/ma-cave/commit/f728df3551d8ecc912dbbc6b7eff19ba7345351c))

## [2.41.0](https://github.com/djkix/ma-cave/compare/v2.40.0...v2.41.0) (2026-11-03)

### Résumé

**Saisie fiable et vins corrigeables.** Nombre de bouteilles choisi dès la
prise de photo (repris à la confirmation, même hors ligne ou si l'analyse
échoue). Suggestions d'appellations du référentiel pendant la frappe ; une
appellation inconnue est signalée sans bloquer la saisie. **Modifier un vin**
depuis sa fiche (domaine, cuvée, appellation, millésime, couleur, format), avec
**fusion** quand il en double un autre, sans perte de bouteilles ni
d'historique. **L'IA devine la région et la garde** quand le référentiel ne
sait pas : région publiée = correction manuelle > référentiel > IA, apogée
« estimée par l'IA » (non millésimés : depuis la première entrée), région
corrigeable par un sélecteur unique. **Cave** : un seul champ Millésime et des
pastilles de région (dont « Hors de France »). **Stats** : millésimes année
par année, ligne « Hors de France ». La migration remet en file d'analyse les
vins sans apogée ou sans région, corrections manuelles conservées.

### Détail par commit



### Fonctionnalités

* **api:** la caractérisation devine aussi la région et la garde des vins ([c0f7937](https://github.com/djkix/ma-cave/commit/c0f79376ee49a5552e9d1bf1285f763bd94cfebf))
* **api:** modifier un vin, avec fusion quand il en double un autre ([54b12b9](https://github.com/djkix/ma-cave/commit/54b12b9461dd8d737d9bdaeb6b8ca9594a3d4bf0))
* **api:** quantité de bouteilles transmise avec la photo ([946da64](https://github.com/djkix/ma-cave/commit/946da64718c3b08930cd3fc9de3247aca9ce5343))
* **api:** région publiée (manuelle, référentiel, IA) et apogée estimée par l'IA ([76e7987](https://github.com/djkix/ma-cave/commit/76e79871bddea609bac274dc9f85f4c4444111b8))
* suggestions d'appellations du référentiel et appellation inconnue signalée ([059b135](https://github.com/djkix/ma-cave/commit/059b1359a281f59283e54f186620542e81307faa))
* **web:** filtre région, filtre millésime sur une année, stats par année et hors de France ([11bb083](https://github.com/djkix/ma-cave/commit/11bb0830587bd18888b2951e3dfdee6b08d7e21f))
* **web:** modifier un vin depuis sa fiche, fusion des doublons, région corrigeable ([5085e43](https://github.com/djkix/ma-cave/commit/5085e43ef2a0e7259307e056e1491226dc36d284))
* **web:** nombre de bouteilles choisi dès la prise de photo ([ea70276](https://github.com/djkix/ma-cave/commit/ea70276c4a75052739bf45c0ec602b3e85362265))
* **web:** suggestions d'appellations à la confirmation d'un vin ([547c421](https://github.com/djkix/ma-cave/commit/547c4219fbcdf7e5059a29a951426b46674eb8b4))


### Corrections

* **api:** caractéristiques relancées au changement de millésime ou de couleur, quantité de photo sans maximum, suggestions sur les noms à trait d'union ([f88bba1](https://github.com/djkix/ma-cave/commit/f88bba15560881b5bd1bbd22be438f4387345b6a))
* **api:** région et pays cohérents, un seul libellé « Hors de France » ([64e1e23](https://github.com/djkix/ma-cave/commit/64e1e234a4f53d92f141c27987ae67b699338a31))
* **web:** la quantité choisie à la photo survit à une analyse en échec ([e39c906](https://github.com/djkix/ma-cave/commit/e39c906092033726eba8c042d6b9aa5cf7db33ef))
* **web:** millésime ou format mal tapé bloque la modification d'un vin ([336b7c0](https://github.com/djkix/ma-cave/commit/336b7c0d6b9db1e12530504eca8cb8f483dec0b1))
* **web:** région de la fiche selon le pays publié, stats rafraîchies après modification d'un vin ([0ad336c](https://github.com/djkix/ma-cave/commit/0ad336c0a9e4552b746250ecece8e3cf00f52ffc))

## [2.40.0](https://github.com/djkix/ma-cave/compare/v2.39.0...v2.40.0) (2026-11-02)

### Résumé

**Accords plus lisibles** : plus de score en %. Chaque vin montre l'accord
avec le plat en trois niveaux (●●● Excellent, ●●○ Bon, ●○○ Correct) et sa
raison, puis le moment du vin (frise d'apogée commune, trait « aujourd'hui »,
libellé en couleur). Les vins sont rangés en groupes : *À ouvrir ce soir*, *À
surveiller : apogée dépassée*, *Bel accord, mais à garder* ; une vue
d'ensemble repliable croise accord et moment. L'IA juge désormais l'accord
seul, sans l'apogée. Aucune migration.

### Détail par commit



### Fonctionnalités

* **web:** accords en groupes (ce soir, à surveiller, à garder), accord en trois niveaux, frise d'apogée et vue d'ensemble accord × moment ([7dfba61](https://github.com/djkix/ma-cave/commit/7dfba61eabdb88d0a44f8bfade6db3371d4ae714))

## [2.39.0](https://github.com/djkix/ma-cave/compare/v2.38.0...v2.39.0) (2026-11-02)

### Résumé

**Fiche vin sans bloc de sortie** : la sortie se fait par l'onglet Sortie ; le
crayon à côté du stock ouvre la correction du stock (inventaire, casse,
oubli). **Recherche d'accords visible** : barre animée, secondes écoulées et,
au-delà de 20 s, explication quand l'IA est lente. Aucune migration.

### Détail par commit



### Fonctionnalités

* **web:** fiche vin sans bloc de sortie, correction du stock depuis le crayon de l'en-tête ([e64b1cc](https://github.com/djkix/ma-cave/commit/e64b1cc5cc33ede600aad6b827cc5a4bd86f0493))
* **web:** recherche d'accords visible (barre, secondes écoulées, explication si l'IA est lente) ([bf30062](https://github.com/djkix/ma-cave/commit/bf30062eca4ddcf5310b66ee3f018aae431816dd))

## [2.38.0](https://github.com/djkix/ma-cave/compare/v2.37.1...v2.38.0) (2026-11-02)

### Résumé

**Accueil allégé** : les boutons « Rentrer du vin » et « Sortir une
bouteille » disparaissent de l'accueil, puisqu'Entrée et Sortie sont dans la
barre du bas ; la carte de France vient en tête. Aucune migration.

### Détail par commit



### Fonctionnalités

* **web:** accueil sans les boutons Rentrer et Sortir, déjà dans la barre du bas ([41261d1](https://github.com/djkix/ma-cave/commit/41261d162c9bf69af7728bd188c29d1baf5d4bb6))

## [2.37.1](https://github.com/djkix/ma-cave/compare/v2.37.0...v2.37.1) (2026-11-02)

### Résumé

**Journal des appels Gemini** : les appels « Caractéristiques » (tanin,
arômes, pays) y sont de nouveau inscrits ; la 2.37.0 les refusait à
l'écriture, sans effet sur les calculs eux-mêmes. Migration additive (la
contrainte des usages accepte `CARACTERISATION`), appliquée seule au démarrage.

### Détail par commit



### Corrections

* **api:** usage CARACTERISATION accepté par le journal des appels Gemini ([fe7edb6](https://github.com/djkix/ma-cave/commit/fe7edb6644a4c6dc61354cbdda83cc1cc9f749c4))

## [2.37.0](https://github.com/djkix/ma-cave/compare/v2.36.0...v2.37.0) (2026-11-02)

### Résumé

**Carte de France sur l'accueil** : les régions viticoles colorées selon le
nombre de bouteilles en stock, une case « Hors de France » ; toucher une
région ouvre ses domaines et la cave filtrée sur cette région. **Page
Domaine** : histoire, terroir, cépages, style et nez, remplis par Gemini et
corrigeables champ par champ par l'administrateur (une correction n'est
jamais écrasée, sauf « Régénérer »). **Tanin, arômes et pays** de chaque vin,
estimés par Gemini en tâche de fond et corrigeables sur la fiche. **Filtres de
la cave** : arômes, millésime, tanin, région, dans un nouvel ordre. **Accords
« J'ai un vin »** : les plats déjà générés pour une bouteille, sans nouvel
appel. Migration additive ; au démarrage, le worker met en file les vins et
les domaines existants, traités par lots de 10 selon les quotas.

### Détail par commit



### Fonctionnalités

* **api:** caractéristiques d'un vin par Gemini (tanin, arômes, pays) ([43bdfd5](https://github.com/djkix/ma-cave/commit/43bdfd5bedc65b44e7e9a666a4615fa1633bbbf6))
* **api:** caractéristiques des vins générées par lots, rattrapage des vins existants ([295baa8](https://github.com/djkix/ma-cave/commit/295baa87fc3d7d4049cc03d31a0c961b267fcad1))
* **api:** descriptif de domaine en cinq champs ([beb877d](https://github.com/djkix/ma-cave/commit/beb877d77891ef76ccb0283afbc5205574436d12))
* **api:** page Domaine et correction champ par champ ([7d43453](https://github.com/djkix/ma-cave/commit/7d434533cf6d60332b50ff77dab10f4511adaac5))
* **api:** tables des caractéristiques de vin et champs du domaine ([3063241](https://github.com/djkix/ma-cave/commit/3063241ab9bccf65a13e91a9fbe3754b76e33ce7))
* **api:** tanin, arômes et pays lisibles, corrigeables et filtrables ([1a5711e](https://github.com/djkix/ma-cave/commit/1a5711edac122bf2a0079885abc59578b7459585))
* **web:** accords à partir d'un vin de la cave ([a0b0d2c](https://github.com/djkix/ma-cave/commit/a0b0d2c829b86d6e31f18eaff0b8a2322d524830))
* **web:** carte de France de la cave sur l'accueil ([c573c79](https://github.com/djkix/ma-cave/commit/c573c793309428bb1468bb1bca2ac8e69a5e3f9e))
* **web:** page Domaine ([616b17a](https://github.com/djkix/ma-cave/commit/616b17a893bac483574890a165b7db413d716760))
* **web:** tanin et arômes sur la fiche, nouveaux filtres de la cave ([5f6f721](https://github.com/djkix/ma-cave/commit/5f6f721a48300412c987921530ca4595be542551))


### Corrections

* une fiche domaine en échec n'est plus remise en file par un affichage, Corriger les caractéristiques sans ligne, millésime entier ([37e4190](https://github.com/djkix/ma-cave/commit/37e4190d978bd664d8c8b64e26309196609ccc6c))

## [2.36.0](https://github.com/djkix/ma-cave/compare/v2.35.1...v2.36.0) (2026-11-01)

### Résumé

**Nouvelles inscriptions signalées à l'administrateur.** Dans l'application :
une pastille sur l'onglet Réglages et un bandeau « N inscriptions à valider »
sur l'accueil, vers *Administration › Comptes*. Sur le téléphone : une
notification push « Nouvelle inscription » à activer sur chaque appareil
(*Administration › Comptes › Notifications* ; iPhone : application installée,
iOS 16.4+). Les clés VAPID sont générées seules au premier démarrage
(variables `VAPID_*` facultatives) ; l'envoi ne bloque jamais l'inscription.
Migration additive (table `push_subscription`), appliquée seule au démarrage.

### Détail par commit



### Fonctionnalités

* **api:** notification push des administrateurs à chaque nouvelle inscription ([59d7b30](https://github.com/djkix/ma-cave/commit/59d7b30cb76cb324e9f647e1daf4325eb3801824))
* **web:** notifications push des nouvelles inscriptions sur l'appareil ([ad0dfd7](https://github.com/djkix/ma-cave/commit/ad0dfd7449e4dda81d386f1190cb49d3a6807cd5))
* **web:** pastille et bandeau des inscriptions à valider pour l'administrateur ([e2bffb4](https://github.com/djkix/ma-cave/commit/e2bffb40d2ee0f9c8c27e155924a808d0d6bee86))


### Corrections

* **api:** verrou des dépendances en phase avec npm 10 (Node 22 de la CI et des images) ([2541a99](https://github.com/djkix/ma-cave/commit/2541a993dc122dcf346fa4c1563fed215969799e))

## [2.35.1](https://github.com/djkix/ma-cave/compare/v2.35.0...v2.35.1) (2026-10-23)

### Résumé

**Gemini lent ou saturé : bascule immédiate.** Chaque essai a son délai
(45 s pour la lecture d'étiquette, les accords d'un plat et la recherche
d'image, réglable par `GEMINI_ATTEMPT_TIMEOUT_MS` ; 2 min pour les lots
d'accords, de descriptifs et l'analyse de plan), et la requête lente est
interrompue. Un modèle trop lent, saturé (503) ou limité à la minute (429)
est mis de côté 15 minutes et l'appel repart aussitôt sur le modèle suivant,
sans pause commune ; l'Administration affiche « lent ou saturé, repris à
HH:MM ». Le `stop_grace_period` du worker passe à 270 s dans le compose.
Aucune migration.

### Détail par commit



### Fonctionnalités

* **web:** badge « lent ou saturé » dans la section Modèle Gemini ([0b6e886](https://github.com/djkix/ma-cave/commit/0b6e8862202699a6c9eac6d0e3bc689a49c68357))


### Corrections

* **api:** bascule Gemini sur lenteur ou saturation, délai par essai ([b973a80](https://github.com/djkix/ma-cave/commit/b973a8021c239e11ef8d09db43b29c65796fec0d))


### Divers

* publier la 2.35.1 ([520badd](https://github.com/djkix/ma-cave/commit/520badd2d09afc04a9119ad4928c62eccee3e7f8))

## [2.35.0](https://github.com/djkix/ma-cave/compare/v2.34.0...v2.35.0) (2026-10-23)

### Résumé

**Sauvegarde vers le NAS.** Le service `sauvegarde` remplace `db-backup` :
chaque nuit dès 3 h (heure de Paris), la base (`pg_dump -Fc`), les photos
(liens physiques vers la veille) et la configuration de la stack (compose et
`.env`, en clair) partent dans un dossier daté du NAS, en NFS ; sept jours
gardés, une tentative ratée ne supprime rien. *Administration › Sauvegarde*
montre la dernière réussite, alerte au bout de 36 h sans succès et propose
« Sauvegarder maintenant ». L'api gagne une sonde de santé. **Avant la mise à
jour**, ajouter `NAS_OPTIONS` et `NAS_CHEMIN` au `.env` (la stack refuse de
démarrer sans), retirer les variables `BACKUP_*`, puis `up -d
--remove-orphans` : voir « Passage à la 2.35.0 » dans `docs/guide-detaille.md`.
Migration additive (tables `backup_run` et `backup_request`).

### Détail par commit



### Fonctionnalités

* **api:** tentatives et demandes de sauvegarde, vues de l'Administration ([f7cf5f1](https://github.com/djkix/ma-cave/commit/f7cf5f194a5b51dd916d1f819ff3e0f0e99c28b8))
* **sauvegarde:** sauvegarde quotidienne vers le NAS, à la place de db-backup ([257d16c](https://github.com/djkix/ma-cave/commit/257d16c124ce83d1c88ebba7240d3f736425e35f))
* **web:** onglet Sauvegarde de l'Administration, « Sauvegarder maintenant » ([0e5f6b1](https://github.com/djkix/ma-cave/commit/0e5f6b191233fb6cfe196f4ad12fc7ff5b76b494))

## [2.34.0](https://github.com/djkix/ma-cave/compare/v2.33.1...v2.34.0) (2026-10-23)

### Résumé

**Annulations lisibles.** Une annulation affiche ce qu'elle annule et quand
(« Annulation de la sortie du 23 oct. 2026, 14:02 »), sur la fiche vin, dans
le Journal et sur l'accueil, anciennes annulations comprises.

**Journal Gemini purgé.** Le worker efface chaque jour les appels de plus de
`GEMINI_JOURNAL_RETENTION_DAYS` jours (365 par défaut, 92 au minimum).

**Publication.** release-please ne tourne plus qu'une fois à la fois : le
commit de résumé ne fait plus échouer l'automatisme. Aucune migration.

### Détail par commit



### Fonctionnalités

* **api:** journal des appels Gemini purgé chaque jour au-delà d'un an ([bec136d](https://github.com/djkix/ma-cave/commit/bec136d5eea18d9e560192611947f2c24cd28591))


### Corrections

* annulation lisible dans les mouvements, sans identifiant technique ([d1fe215](https://github.com/djkix/ma-cave/commit/d1fe2155ab2d2c94ec193067e517bcd00053291e))

## [2.33.1](https://github.com/djkix/ma-cave/compare/v2.33.0...v2.33.1) (2026-10-23)

### Résumé

**Dictée sur téléphone seulement.** Dans *Accords*, le micro n'est proposé que
sur un écran tactile (téléphone, tablette) ; sur ordinateur, le champ texte
s'affiche d'office. Aucune migration.

### Détail par commit



### Corrections

* **web:** dictée du plat proposée sur téléphone seulement, champ texte d'office sur ordinateur ([7e0f225](https://github.com/djkix/ma-cave/commit/7e0f225d69f16329f53fa183b445b0070d468f59))

## [2.33.0](https://github.com/djkix/ma-cave/compare/v2.32.0...v2.33.0) (2026-10-23)

### Résumé

**Accords vins.** Nouvel onglet *Accords* (à la place de *Journal*, qui
devient une carte des Réglages, propriétaire seulement) : on dicte au micro ou
on écrit le plat préparé, et l'application propose jusqu'à 5 vins de la cave,
à boire d'abord, avec un score d'accord, une raison, l'apogée et
l'emplacement. Toucher un vin ouvre sa fiche ; le retour ramène à la même
liste sans nouvel appel. Un appel Gemini par plat (usage « Accords (plat) »
dans le journal), soumis aux quotas, à la bascule de modèle et au budget ;
ouvert aussi aux membres invités.

**Corrections.** Les mouvements de la fiche vin affichent le type, puis le
jour et l'heure, puis la description ; l'erreur `unaccent` disparaît des
journaux de postgres. Deux petites migrations, appliquées seules au
démarrage, sans toucher aux données (voir « Passage à la 2.33.0 » dans
`docs/guide-detaille.md`).

### Détail par commit



### Fonctionnalités

* **api:** accords vins, des vins de la cave proposés pour un plat ([baac969](https://github.com/djkix/ma-cave/commit/baac96925ce119e3000c458f25ee46d67255faa3))
* **web:** onglet Accords, le plat à la voix ou par écrit, des vins de la cave proposés ([70c4186](https://github.com/djkix/ma-cave/commit/70c418694ac6b59f50e87135d17126f4dfd23b6f))


### Corrections

* **api:** unaccent nommé avec son schéma, plus d'erreur pendant l'analyse automatique de postgres ([6f345be](https://github.com/djkix/ma-cave/commit/6f345be9951745aa2ce1429f9d2aeb70192bdcce))
* **web:** mouvements de la fiche vin : type, jour et heure, puis la description ([5658162](https://github.com/djkix/ma-cave/commit/565816209692af319b4e2868d6acae457bfbd535))

## [2.32.0](https://github.com/djkix/ma-cave/compare/v2.31.0...v2.32.0) (2026-10-23)

### Résumé

**Interface plus agréable.** Toutes les listes déroulantes ont un chevron
dessiné et le même habillage ; sur la page Cave, Couleur, Emplacement, Vins
épuisés, À boire en priorité et Sans apogée deviennent des pastilles, dorées
quand le filtre est actif. Le logo de la barre du haut ramène à l'accueil.

**Fiche vin.** La cote liste iDealwine, Wine-Searcher et Vivino sur une
ligne ; « Corriger le stock » s'ouvre dans le bloc de sortie avec − et + pour
ajouter ou enlever des bouteilles ; seuls les trois derniers mouvements sont
affichés, les autres sous « Plus d'historique » ; un clic hors de la fenêtre
d'emplacement la ferme. Aucune migration.

### Détail par commit



### Fonctionnalités

* **web:** listes déroulantes avec chevron, filtres de la cave en pastilles ([1082537](https://github.com/djkix/ma-cave/commit/1082537c1ae3c49e15c9e66f77c1824cea6e6d92))
* **web:** logo vers l'accueil, cote sur une ligne, stock dans le bloc de sortie, historique replié ([ab64a18](https://github.com/djkix/ma-cave/commit/ab64a18b0297ab4b1c3324c279ae1c6398fca725))

## [2.31.0](https://github.com/djkix/ma-cave/compare/v2.30.0...v2.31.0) (2026-10-22)

### Résumé

**Emplacement au doigt.** À l'entrée, dans « À confirmer », pour « Vers »
quand on déplace une bouteille et quand on corrige le stock à la hausse, le
sélecteur « Où est la bouteille ? » montre la photo du plan (un onglet par
plan à casiers) : on touche la case, elle s'allume, et une ligne confirme la
zone, la case et les bouteilles déjà rangées. « Saisir à la main » rouvre les
anciens champs, d'office pour une zone sans plan ou une case non repérée.
Données inchangées, aucune migration.

### Détail par commit



### Fonctionnalités

* **web:** choisir l'emplacement en touchant la case sur la photo du plan ([11d3874](https://github.com/djkix/ma-cave/commit/11d3874b2f7f518596f05309ab5b512c9e7da74e))

## [2.30.0](https://github.com/djkix/ma-cave/compare/v2.29.0...v2.30.0) (2026-10-22)

### Résumé

**Correctifs de sécurité.** sharp 0.35.5 et plafond de 40 Mpx par image ;
NestJS 11 et multer 2.5 ; en-têtes de sécurité HTTP (CSP, cadres, nosniff,
Referrer, Permissions) ; api et worker sous le compte `node` (le volume des
photos est repris seul au premier démarrage) ; deux proxys de confiance
(`TRUST_PROXY_HOPS=2`) ; invitation qui ne révèle plus si un compte existe ;
actions GitHub épinglées. **Le port web n'est plus publié que sur
`127.0.0.1`** : si Nginx Proxy Manager vise l'adresse réseau de la VM, ajouter
`WEB_BIND=<IP de la VM>` au `.env` **avant** la mise à jour (voir « Passage à
la 2.30.0 » dans `docs/guide-detaille.md`).

**Modèle Gemini automatique.** Plus de sélecteur : l'application prend le
modèle Flash ou Flash-Lite stable le plus récent dont le quota du jour n'est
pas atteint, puis le suivant. *Administration › Modèle Gemini (automatique)*
montre le modèle en cours et, pour chaque modèle, ses requêtes du jour et ses
limites réglables ; la consommation reste tracée par modèle. Les variantes
spécialisées (tts, image…), qui refusent une image, ne sont plus jamais
employées. Aucune migration.

### Détail par commit



### Fonctionnalités

* **api:** modèle Gemini choisi seul, modèle en cours et limites par modèle ([7369bd5](https://github.com/djkix/ma-cave/commit/7369bd509bf02bd92b31b6330e4d01348edbf8da))
* **web:** carte « Modèle Gemini (automatique) » sans sélecteur ([208e9c2](https://github.com/djkix/ma-cave/commit/208e9c26ad532259c8675406dfb2ba79f165cb4c))


### Corrections

* **api:** seuls les modèles Gemini Flash et Flash-Lite stables, jamais les variantes tts ou image ([f90cdab](https://github.com/djkix/ma-cave/commit/f90cdab569de101a88763a49264d676eca591043))
* **securite:** api et worker sous le compte node, plus en root ([842845c](https://github.com/djkix/ma-cave/commit/842845c60726684fa75d242121fd9ca2ad99edf7))
* **securite:** deux proxys de confiance (TRUST_PROXY_HOPS) et X-Forwarded-Proto filtré ([293a08f](https://github.com/djkix/ma-cave/commit/293a08fe5e5775a1efa8390677ca376bca12c04a))
* **securite:** en-têtes de sécurité HTTP (CSP, cadres, nosniff, Referrer, Permissions) ([8e42cac](https://github.com/djkix/ma-cave/commit/8e42cac8a53254c61638e02ed8b02206ecd4ad7b))
* **securite:** invitation sans révéler le compte invité ni le valider ([ecbb3e5](https://github.com/djkix/ma-cave/commit/ecbb3e5e28222037090dcd0b5006fcedcae975dd))
* **securite:** NestJS 11 et multer 2.5 (déni de service à l'envoi de fichiers) ([82f0f14](https://github.com/djkix/ma-cave/commit/82f0f14421fd7dc65b2ab219f4ce0dc9a71d447d))
* **securite:** plafond de 40 Mpx pour les images envoyées (sharp) ([d74bc4f](https://github.com/djkix/ma-cave/commit/d74bc4fcf0394e97e07a3119e30094b13b1b1fcd))
* **securite:** port web publié sur 127.0.0.1 par défaut (WEB_BIND) ([eb64f88](https://github.com/djkix/ma-cave/commit/eb64f88d6b18f59260270b4b36cc9dbb137dac39))
* **securite:** sharp 0.35.5 (libvips, libheif, librsvg corrigés) ([13b6e01](https://github.com/djkix/ma-cave/commit/13b6e0159aeef800e8eafa5b1159b8e510ba2ddf))


### Divers

* publier la 2.30.0 ([5f6317f](https://github.com/djkix/ma-cave/commit/5f6317fd13905022b0b33a998beabc033a59a36b))

## [2.29.0](https://github.com/djkix/ma-cave/compare/v2.28.0...v2.29.0) (2026-10-22)

### Résumé

**Quotas Gemini par modèle et bascule automatique.** Comme chez Google, chaque
modèle a son propre compteur et ses propres limites (requêtes par minute,
jetons par minute, requêtes par jour). Quand le quota du jour du modèle
choisi est atteint — refus de l'application ou de Google —, l'appel passe
aussitôt au modèle suivant : les autres Flash et Flash-Lite stables, du plus
récent au plus ancien, jamais Pro. On n'attend minuit (heure du Pacifique,
9 h à Paris) que si tous les modèles sont épuisés. *Administration › Modèle*
montre les limites du modèle choisi et, pour chaque modèle, ses requêtes du
jour et « épuisé jusqu'à 09:00 ». Aucune migration ; une analyse déjà
reportée au lendemain se relance avec *Relancer l'analyse*.

### Détail par commit



### Fonctionnalités

* **api:** quotas Gemini par modèle et bascule automatique au quota du jour ([bbd98ee](https://github.com/djkix/ma-cave/commit/bbd98ee6e16299de8ee90eacf35d9bdafff2e687))
* **web:** limites du modèle choisi et liste de bascule dans l'Administration ([babcb61](https://github.com/djkix/ma-cave/commit/babcb610053e771ef8cfbc33cfc20b1018c543c2))

## [2.28.0](https://github.com/djkix/ma-cave/compare/v2.27.0...v2.28.0) (2026-10-22)

### Résumé

**Cote sur plusieurs sites.** Le bloc « Cote » de la fiche vin propose des
liens vers **iDealwine**, **Wine-Searcher** et **Vivino** ; la source de la
cote saisie est déduite du lien et affichée. La valeur de cession (cote ÷ 1,16)
ne vaut plus que pour les cotes iDealwine ou sans lien, y compris dans les
statistiques.

**Ajuster les cases sur le plan.** Depuis « Modifier la zone », toucher une
case puis sa nouvelle place, ou poser une case que l'analyse n'a pas repérée ;
« Voir tout le plan » sort du cadre du casier, et une confirmation évite de
perdre ses changements en fermant. Aucune migration.

### Détail par commit



### Fonctionnalités

* **api:** cote sur iDealwine, Wine-Searcher ou Vivino ([26ba5b6](https://github.com/djkix/ma-cave/commit/26ba5b65585d1833f5f444bb843bef638de9bbeb))
* **api:** PATCH zone accepte cellBoxes (positions des cases sur le plan) ([ae69ab9](https://github.com/djkix/ma-cave/commit/ae69ab91b5774c31710c8685382f702a23d97f0a))
* **web:** ajuster les cases sur le plan depuis « Modifier la zone » ([0a42de8](https://github.com/djkix/ma-cave/commit/0a42de85c733f0e20cdd210661b3082474875f8e))
* **web:** bloc « Cote » avec liens iDealwine, Wine-Searcher et Vivino ([295ea0f](https://github.com/djkix/ma-cave/commit/295ea0f2588fafcad1a290cfd67ecc676951ce73))


### Corrections

* source de la cote en base, valeur de cession des seules cotes d'enchères ([aa0739a](https://github.com/djkix/ma-cave/commit/aa0739a2c6898c9c814f55839cf3124c3125c05b))
* **web:** ajuster les cases — voir tout le plan, confirmation avant fermeture ([546c6f4](https://github.com/djkix/ma-cave/commit/546c6f407016d973add1fc0c2816336f37479b77))

## [2.27.0](https://github.com/djkix/ma-cave/compare/v2.26.0...v2.27.0) (2026-10-22)

### Résumé

**Cases numérotées par casier.** Chaque zone à grille a une **lettre** (A à Z,
modifiable dans « Lettre des cases ») et ses cases sont numérotées rangée par
rangée : C1, C2… C48, au lieu de « rangée + colonne » (B3). Les cases d'une
zone acceptée **restent sur le plan**, et la fiche vin montre une **vignette
du plan recadrée sur la case** de la bouteille. Renommer des cases met à jour
le plan et la vignette tout de suite.

**Migration additive** (`cases_visuelles`), appliquée au démarrage. Après la
mise à jour, les zones à grille existantes n'ont ni lettre ni position :
noter leurs bouteilles, supprimer ces zones, relancer l'analyse du plan et
accepter de nouveau les propositions. Voir « Passage à la 2.27.0 » dans
`docs/guide-detaille.md`.

### Détail par commit



### Fonctionnalités

* **api:** lettre des cases et codes numérotés par casier (migration cases_visuelles) ([93fd09d](https://github.com/djkix/ma-cave/commit/93fd09d4b3dcb6bb5418a8b6d5612ce7d11037d6))
* **api:** positions des cases gardées à l'acceptation, lettre modifiable et emplacements renommés ([cdcb469](https://github.com/djkix/ma-cave/commit/cdcb4690216a786fa4f4aa0c27db8af5a6c2d40f))
* **web:** cases numérotées par casier et champ « Lettre des cases » ([853a18f](https://github.com/djkix/ma-cave/commit/853a18f5e26d6b3677671cae9a94537756a82de2))
* **web:** les cases d'une zone restent sur le plan après acceptation ([934c95f](https://github.com/djkix/ma-cave/commit/934c95f5576e341d471ce855a2a8c0aa500b1356))
* **web:** vignette du plan recadrée sur la case de la bouteille dans la fiche vin ([564e178](https://github.com/djkix/ma-cave/commit/564e17811519973307e5f5334f0c0e9525907bd0))


### Corrections

* **web:** message sous « Lettre des cases » quand la lettre est invalide ([64b990e](https://github.com/djkix/ma-cave/commit/64b990e7699443bc0cdc776606b6401aea7b6387))
* **web:** plans relus après renommage des cases ; avertissement « sans emplacement » au passage à la 2.27.0 ([70b1263](https://github.com/djkix/ma-cave/commit/70b126313d53cf8ea1a1e8599624a50fc3c0fd24))

## [2.26.0](https://github.com/djkix/ma-cave/compare/v2.25.0...v2.26.0) (2026-10-22)

### Résumé

**Plus d'icône du compte en haut à droite** : l'onglet *Réglages* du bas y mène déjà.
Elle reste pour un compte sans cave, qui n'a pas de barre du bas. Le README décrit aussi
le **passage à la stack `ma-cave` depuis Dockhand**, sans terminal, en reprenant les
volumes de `cave-a-vin` tels quels. Aucune migration.


### Fonctionnalités

* **web:** plus d'icône du compte en haut à droite, l'onglet Réglages y mène (gardée pour un compte sans cave) ([5082ea2](https://github.com/djkix/ma-cave/commit/5082ea255680ff7d616f0b60542f7ca3ec97f877))

## [2.25.0](https://github.com/djkix/ma-cave/compare/v2.24.0...v2.25.0) (2026-10-22)

### Résumé

**Onglet Réglages.** La barre du bas gagne un sixième onglet, *Réglages* (l'ancien
« Mon compte » : Moi, Ma cave, Application, À propos), allumé sur tous ses écrans. Dans
les Réglages, la version de l'application (« v2.25.0 ») s'affiche en haut à droite à la
place de l'icône du compte. **Heure de reprise juste après minuit** : une attente de
quota qui finit un autre jour dit « reprise jeudi à 09:00 » plutôt que « demain », qui
devenait faux une fois le message enregistré sur la photo. Aucune migration.


### Fonctionnalités

* **web:** onglet Réglages dans la barre du bas, version en haut à droite des Réglages ([b271eae](https://github.com/djkix/ma-cave/commit/b271eaee9393b4fd1f0af1c044c77c8a778cde80))


### Corrections

* **api:** heure de reprise avec le jour nommé (« jeudi à 09:00 ») plutôt que « demain », faux une fois minuit passé ([f68f02c](https://github.com/djkix/ma-cave/commit/f68f02cdda2c925d2c509bd34cf7992b20d78d73))

## [2.24.0](https://github.com/djkix/ma-cave/compare/v2.23.0...v2.24.0) (2026-10-22)

### Résumé

**Renommer une case.** Chaque case d'une zone peut porter un nom (« Champagnes » pour
B3) ; partout où l'emplacement apparaît, il s'affiche « Champagnes (B3) », et taper le nom
dans le champ Case le ramène à son code. On nomme les cases dès la feuille *Proposition*
(plan recadré sur le casier, liste des cases avec un champ par nom), dans *Modifier la
zone* (« Noms des cases ») ou depuis la grille de rangement (« Renommer les cases »).
Petite migration qui ajoute seulement une colonne ; voir « Passage à la 2.24.0 » dans le
README.


### Fonctionnalités

* **api:** noms des cases d'une zone, libellé « Nom (code) » et saisie par le nom ([97e0473](https://github.com/djkix/ma-cave/commit/97e04731175b543552718607890f253f62f15161))
* **web:** nommer les cases (Proposition, Modifier la zone, grille de rangement) ([7126d9d](https://github.com/djkix/ma-cave/commit/7126d9d0376d68a4155210bc10366f8df542e8e5))


### Corrections

* noms des cases dans la Proposition par la liste, plan recadré ; grille agrandie sans nom ambigu ([a17c9de](https://github.com/djkix/ma-cave/commit/a17c9de19f4e1e7a85729611714c4066113a25f9))

## [2.23.0](https://github.com/djkix/ma-cave/compare/v2.22.0...v2.23.0) (2026-10-22)

### Résumé

**Grille de cases juste, même sur une photo prise de biais.** Sur un mur photographié en
perspective, une même tablette descend d'un bout à l'autre : l'ancien calcul y voyait
plusieurs rangées et proposait par exemple « 260 cases » pour un mur de 48. Les rangées
et les colonnes se comptent maintenant par voisinage des cases (une case et sa voisine de
droite, une case et celle du dessous), robuste à la perspective, aux cases oubliées et
aux cadres imprécis ; dans le doute, une case reste sans nom plutôt que mal nommée.
L'étiquette d'une proposition affiche le nombre de cases réellement repérées
(« Casier A · 48 cases »), et la feuille *Proposition* le détaille (« 48 cases repérées sur
la photo · grille proposée : 4 rangées × 12 colonnes »). Quand une proposition est
ouverte, chaque case repérée est dessinée sur la photo avec un point et son nom (A1 en haut
à gauche), le nom même qui sera proposé pour ranger une bouteille. Aucune migration ;
relancer l'analyse d'un plan pour en profiter.

### Détail par commit



### Fonctionnalités

* **web:** cases repérées nommées sur le plan quand une proposition est ouverte ([b2c6ab1](https://github.com/djkix/ma-cave/commit/b2c6ab134045706a92b53ca77794a450253e373d))


### Corrections

* **api:** grille des propositions comptée par voisinage, robuste à la perspective ([feb1f4d](https://github.com/djkix/ma-cave/commit/feb1f4d5cd3e0e650de8e4017102f06539ccd7c2))
* **api:** noms des cases repérées robustes aux cases oubliées et au bruit ([963e5e2](https://github.com/djkix/ma-cave/commit/963e5e2ac744e73394fd1fa31c66cf53ee630471))

## [2.22.0](https://github.com/djkix/ma-cave/compare/v2.21.0...v2.22.0) (2026-10-21)

### Résumé

**Limites de débit Gemini.** Avant chaque appel, l'application vérifie les
limites du compte Gemini, partagées entre l'api et le worker : requêtes et
jetons par minute (sur les 60 dernières secondes, comme Google) et requêtes
par jour (remises à zéro à minuit, heure du Pacifique). Une limite atteinte
devient une attente : rien n'est envoyé à Google, les tâches reprennent seules
à l'heure dite. Un refus de quota de Google (429) respecte le délai qu'il
indique. Les messages donnent l'heure de reprise (« Quota Gemini du jour
atteint (20 requêtes) : reprise demain à 09:00. ») sur les photos en attente,
le bandeau d'analyse du plan, la recherche d'image et l'Administration. Dans
Administration › Coûts de l'IA, les trois limites se règlent (5, 250 000 et 20
par défaut) et l'utilisation en cours s'affiche. Aucune migration.

### Détail par commit



### Fonctionnalités

* **api:** limites de débit appliquées à tous les appels Gemini ([a549250](https://github.com/djkix/ma-cave/commit/a549250bb3d0395438ea3845f5cc855bc16d27cd))
* **api:** limiteur de débit Gemini partagé (Redis), minuit du Pacifique ([02dfcd9](https://github.com/djkix/ma-cave/commit/02dfcd98fd7fdb40f0e17c66a4b7393c97b94592))
* **web:** réglage des limites de débit Gemini et textes d'attente ([81f85b9](https://github.com/djkix/ma-cave/commit/81f85b91442d2bb4b0f195d08888fffb54eb0325))


### Corrections

* **api:** heure de reprise des quotas arrondie à la minute supérieure ([313c4eb](https://github.com/djkix/ma-cave/commit/313c4ebf981057aadfe663c2be3ca388b4b4e148))
* **api:** limites sur 60 s glissantes, réservation juste avant l'envoi, Redis en panne toléré ([6637207](https://github.com/djkix/ma-cave/commit/663720744c28a56c26b050cca58cf71f5a519300))

## [2.21.0](https://github.com/djkix/ma-cave/compare/v2.20.0...v2.21.0) (2026-10-21)

### Résumé

**gemini-3.8-flash par défaut.** Valeur de départ de `GEMINI_MODEL` quand ni
le `.env` ni l'Administration ne choisissent de modèle. Un modèle choisi dans
Administration › Coûts de l'IA reste prioritaire. Aucune migration.

### Détail par commit



### Fonctionnalités

* **api:** gemini-3.8-flash comme modèle par défaut ([7470da0](https://github.com/djkix/ma-cave/commit/7470da0f2af88bc4b5dd4e5d530369225ed36a91))

## [2.20.0](https://github.com/djkix/ma-cave/compare/v2.19.0...v2.20.0) (2026-10-21)

### Résumé

**Analyse du plan réparée.** Depuis la 2.18.0, Google refusait l'analyse d'un
plan (400 « Request contains an invalid argument ») : le format de réponse
imposé, avec des cases imbriquées dans des meubles, n'était pas accepté.
L'analyse demande maintenant une réponse en JSON sans format imposé, la forme
étant décrite dans la consigne, et le serveur continue de trier les cases. Un
refus de Google (400, 403, 404) s'affiche à part : « L'IA a refusé la demande »,
au lieu de « L'IA n'a pas répondu après plusieurs essais ».

**Nouvelle version disponible.** L'application ne se recharge plus d'elle-même
au milieu d'une saisie : un bandeau *Nouvelle version disponible* propose de
recharger quand une mise à jour est installée sur le serveur. Aucune migration.

### Détail par commit



### Fonctionnalités

* **web:** bandeau « Nouvelle version disponible » au lieu du rechargement forcé ([#41](https://github.com/djkix/ma-cave/issues/41)) ([bd414c4](https://github.com/djkix/ma-cave/commit/bd414c4403d0a7b9451911ec0c37a4944dbeba39))


### Corrections

* **plans:** analyse du plan sans responseSchema, refus de Gemini affiché à part ([c6dabbd](https://github.com/djkix/ma-cave/commit/c6dabbdc637369eae59a354b0820853dbc631638))

## [2.19.0](https://github.com/djkix/ma-cave/compare/v2.18.1...v2.19.0) (2026-10-21)

### Résumé

**Modèle de l'IA choisi dans l'Administration.** Dans Administration ›
Coûts de l'IA, la carte *Modèle de l'IA* propose les modèles Gemini Flash et
Lite disponibles chez Google avec la clé du serveur ; le choix vaut pour tous
les usages (lecture des étiquettes, accords, descriptifs, recherche d'image,
analyse des plans) et s'applique dans les 30 s, sans redémarrage.
`GEMINI_MODEL` du `.env` n'est plus que la valeur de départ ;
`GEMINI_PLAN_MODEL` est retirée (ignorée si elle reste dans le `.env`). Le
détail de la consommation Gemini montre le modèle de chaque appel. Migration
automatique, ajout seulement : lire « Passage à la 2.19.0 » dans le README.

### Détail par commit



### Fonctionnalités

* **api:** modèle Gemini choisi dans l'Administration ([661dfcd](https://github.com/djkix/ma-cave/commit/661dfcd89891cf188b0814d2505e88c261f1af20))
* **web:** choix du modèle de l'IA dans Administration › Coûts de l'IA ([4696bfc](https://github.com/djkix/ma-cave/commit/4696bfc708088cfcfa953f05e299264c3552381b))


### Corrections

* **api:** liste Google en échec gardée 60 s, nom de modèle contrôlé ([cb7601f](https://github.com/djkix/ma-cave/commit/cb7601ff33e7bb5e9fa67d7538a42514fa5313c9))

## [2.18.1](https://github.com/djkix/ma-cave/compare/v2.18.0...v2.18.1) (2026-10-21)

### Résumé

**Modèles Gemini Flash ou Lite seulement.** `GEMINI_MODEL` et
`GEMINI_PLAN_MODEL` n'acceptent plus qu'un modèle Flash ou Lite : l'api refuse
de démarrer avec un modèle Pro, avec un message clair. Le tarif Pro ajouté en
2.18.0 est retiré : l'analyse des plans est comptée au tarif Flash comme les
autres appels. Aucune migration.

### Détail par commit



### Corrections

* **api:** modèles Gemini Flash ou Lite seulement, tarif Pro retiré ([0535e75](https://github.com/djkix/ma-cave/commit/0535e75fcc31bcb9c573da33b8a9ec0d37b3c01e))

## [2.18.0](https://github.com/djkix/ma-cave/compare/v2.17.1...v2.18.0) (2026-10-21)

### Résumé

**Détection des cases plus précise.** Gemini repère maintenant chaque case
une à une et indique à quel meuble elle appartient ; le serveur reconstruit
chaque meuble (cadre, rangées et colonnes comptées sur les tablettes et les
montants). La consigne demande de ne jamais fusionner deux meubles accolés,
de compter les cases même cachées en partie par un objet, et d'ignorer les
meubles coupés au bord de la photo. *Relancer l'analyse* est aussi dans le
menu ⋯ du plan, même après une analyse réussie. Nouvelle variable
`GEMINI_PLAN_MODEL` pour choisir un modèle plus précis pour cette seule
analyse (un modèle Pro est compté à son tarif). Aucune migration.

### Détail par commit



### Fonctionnalités

* **api:** détection des cases, regroupées par meuble ([db175b4](https://github.com/djkix/ma-cave/commit/db175b4ab01bd0d0c5b582ff652b9a80d1ea199f))
* **web:** « Relancer l’analyse » dans le menu ⋯ du plan ([ad3457b](https://github.com/djkix/ma-cave/commit/ad3457bdc560b6083ec14da0d4dddeca5e8963f7))


### Corrections

* **api:** rangées comptées sur les tablettes, tarif Pro, consigne précisée ([022662e](https://github.com/djkix/ma-cave/commit/022662eb44ee4df821b15a32ca7475788deeddaa))

## [2.17.1](https://github.com/djkix/ma-cave/compare/v2.17.0...v2.17.1) (2026-10-21)

### Résumé

**Photo du plan sur ordinateur.** Le champ « Photo du plan » restait
désactivé tant que le nom était vide, sans le dire : sur ordinateur on ne
pouvait pas choisir la photo. Nom et photo se donnent maintenant dans l'ordre
qu'on veut, puis *Créer le plan*. Le champ fichier du navigateur (gris, texte
mal centré) devient un bouton *Choisir une photo* qui affiche le nom du
fichier, aussi pour les photos des zones. Aucune migration.

### Détail par commit



### Corrections

* **web:** photo du plan choisie sur ordinateur, bouton de photo propre ([17d35e0](https://github.com/djkix/ma-cave/commit/17d35e0ca444ba28e289aecf9f3614ac6f10e7c1))

## [2.17.0](https://github.com/djkix/ma-cave/compare/v2.16.0...v2.17.0) (2026-10-21)

### Résumé

**L'analyse du plan se voit et s'explique.** Dans « Ma cave › Réglages », un
bandeau au-dessus du plan remplace la ligne grise : icône animée et état réel
(« Envoyée à l'IA il y a 20 s · résultat attendu d'ici une minute », pause de
Gemini avec l'heure du nouvel essai, budget atteint avec la date du nouvel
essai, tentative N sur M). En cas d'échec, la raison en clair et un bouton
*Relancer l'analyse* ; à la fin, « 3 zones proposées » ou « Aucune zone
détectée ». Les plans d'avant la 2.16 gagnent *Proposer des zones*. L'onglet
d'un plan en cours d'analyse porte un point animé, et la carte *Ma cave* du hub
l'indique. Nouvelle route de relance ; migration automatique, ajout seulement
(lire « Passage à la 2.17.0 » dans le README).

### Détail par commit



### Fonctionnalités

* **api:** état détaillé et relance de l'analyse du plan ([1a4dfc9](https://github.com/djkix/ma-cave/commit/1a4dfc93265dca2eadfdbbfcad0efd5940a31722))
* **web:** bandeau d'analyse du plan, relance et « Proposer des zones » ([a1d66b9](https://github.com/djkix/ma-cave/commit/a1d66b9fa0952b8e441a2878e380e3512d1c4536))


### Corrections

* **api:** cause de report effacée à chaque tentative, état borné, coupure réseau classée GEMINI ([d5c7e5f](https://github.com/djkix/ma-cave/commit/d5c7e5f41901c513137d7fb646f67054620ceeaa))
* **api:** date de la demande d'analyse comme `since` de analysisInfo ([3ab4145](https://github.com/djkix/ma-cave/commit/3ab4145df025353d1161634bf944c580c8befa10))
* **web:** durée de l'analyse jamais figée, calée sur la demande, muette pour les lecteurs d'écran ([ba30f31](https://github.com/djkix/ma-cave/commit/ba30f316048e74ff9e52ffe46f63c404ee07595c))

## [2.16.0](https://github.com/djkix/ma-cave/compare/v2.15.0...v2.16.0) (2026-10-21)

### Résumé

**Propositions de zones à partir de la photo du plan.** À chaque plan créé ou
photo remplacée, Gemini analyse l'image en arrière-plan et propose les blocs de
rangement : « Casier A · 12 cases », « Étagère B »… en pointillés sur le plan.
Un toucher ouvre la proposition (nom et grille modifiables) ; *Accepter* crée la
zone, son repère et sa grille. Une zone peut aussi recevoir une grille à la main
(*Modifier la zone*). Pour ranger une bouteille dans une zone à grille, les cases
s'affichent sous « Casier », avec le nombre de bouteilles déjà rangées. Nouvel
usage « Analyse du plan » dans les coûts de l'IA, compté dans le budget de la
cave ; une analyse impossible n'empêche jamais de placer les zones à la main.

**Supprimer une zone qui contient des bouteilles.** La suppression n'est plus
refusée : les bouteilles restent en stock « sans emplacement » (casier et
position gardés, déplacements visibles dans le journal), puis la zone est
archivée.

**Migration** automatique, ajout seulement : lire « Passage à la 2.16.0 » dans
le README (sauvegarde, retour arrière).

### Détail par commit



### Fonctionnalités

* **api:** analyse du plan par Gemini en arrière-plan ([ed9544e](https://github.com/djkix/ma-cave/commit/ed9544efbb02a3891d7f43d3b8a9c1556313053d))
* **api:** propositions de zones sur un plan, grille des zones ([9039eba](https://github.com/djkix/ma-cave/commit/9039eba80b7eae2424d935fbcaf65bd561a51625))
* supprimer une zone qui contient des bouteilles ([14583fe](https://github.com/djkix/ma-cave/commit/14583fe704e4f3129362e367645c959fe9015b09))
* **web:** propositions de zones sur le plan et grille des zones ([b7dd0e1](https://github.com/djkix/ma-cave/commit/b7dd0e1ad43f3d185e7ea041c60deacd0cf283d2))
* **web:** ranger une bouteille en touchant une case ([fa8f48a](https://github.com/djkix/ma-cave/commit/fa8f48ac716b12011706ee174e8fa0ce676bae94))


### Corrections

* analyse d'un plan sans image, retour arrière de la 2.16.0 ([d758a7f](https://github.com/djkix/ma-cave/commit/d758a7f36b4a26e6f358318f93ca3ff4347ab78e))
* **api:** analyse du plan, reprise au démarrage et cadres box_2d de Gemini ([e412de6](https://github.com/djkix/ma-cave/commit/e412de6dc05d93f06f93ee3eb499093483799514))
* **api:** cases occupées en majuscules, noms comparés en NFC ([b0085c2](https://github.com/djkix/ma-cave/commit/b0085c213b0f37bcfbd1b1a5aef9f369c3fdae1c))
* suppression d'une zone, verrous des vins avant celui de la zone ([1df7841](https://github.com/djkix/ma-cave/commit/1df7841c9d69d84d82682595c5c7f06b9cf9ede2))
* **web:** couleur de l’analyse du plan et libellé des cases ([aca7d27](https://github.com/djkix/ma-cave/commit/aca7d27b751ae9d9b27d5f8fc5f8df164fd53a6d))

## [2.15.0](https://github.com/djkix/ma-cave/compare/v2.14.0...v2.15.0) (2026-10-20)

### Résumé

**Mon compte, les réglages et l'administration réorganisés.** L'icône de
compte ouvre un hub à quatre cartes avec un résumé : *Moi* (caves, installation
sur le téléphone, déconnexion), *Ma cave* (nom, plans, zones, membres, et
désormais la sauvegarde Excel), *Application* (administration en trois onglets :
Comptes, Coûts de l'IA, Données du vin) et *À propos* (version, règles de
confidentialité). Les modifications s'ouvrent dans une feuille du bas, les
actions d'un plan ou d'un compte dans un menu « ⋯ » (Bloquer et Retirer les
droits demandent une confirmation). Les coûts de l'IA montrent des chiffres
clés, des barres par jour et une jauge du budget. L'écran d'inscription en
attente gagne « Actualiser ». « Lecture seule » est le seul libellé d'une cave
partagée. Aucune migration.

### Détail par commit



### Fonctionnalités

* **web:** Administration en trois onglets, actions des comptes dans un menu ([24ab2ed](https://github.com/djkix/ma-cave/commit/24ab2edca156630b7bcc6af24b5886226a76693c))
* **web:** coûts de l'IA, chiffres clés, barres par jour et jauge du budget ([9c35c26](https://github.com/djkix/ma-cave/commit/9c35c26ad996fc78536be395f6735ff4c857795e))
* **web:** feuille du bas, menu ⋯ et ligne de personne communs ([720d61b](https://github.com/djkix/ma-cave/commit/720d61b91c7e00b506c477cb982ceca660cbab04))
* **web:** hub Mon compte, écrans Moi et À propos ([8872a92](https://github.com/djkix/ma-cave/commit/8872a9296016fcab1713011a9d90970f0db70ce9))
* **web:** Ma cave, sauvegarde, menu du plan et éditions en feuille du bas ([4d983d5](https://github.com/djkix/ma-cave/commit/4d983d5ba90753098ae94bc3027883c803c339b0))


### Corrections

* **web:** coûts de l'IA, barres comparables, résumé tactile et jauge bornée ([d01fa0c](https://github.com/djkix/ma-cave/commit/d01fa0c93987a39f200c4b91c199b7ae783d1b4c))
* **web:** fond de la feuille, focus du menu ⋯, défilement bloqué ([3d1b80c](https://github.com/djkix/ma-cave/commit/3d1b80c21c8fca3c98d2901d0382597df7dedfcb))
* **web:** la feuille reste ouverte sous StrictMode, appui du menu ⋯ toujours relâché ([6a485c9](https://github.com/djkix/ma-cave/commit/6a485c9efd71171010a8649a927ce4021e76e0b2))
* **web:** le menu ⋯ se ferme à Tab sans perdre les clics ([7e2db8c](https://github.com/djkix/ma-cave/commit/7e2db8c9f0e9547b8ae2c24fff00017268677e48))
* **web:** libellés du README, retour de Ma cave, navigation de l'Administration ([05543b7](https://github.com/djkix/ma-cave/commit/05543b7d32ca25fca81cd52bcc9d73fe5ba69c30))

## [2.14.0](https://github.com/djkix/ma-cave/compare/v2.13.0...v2.14.0) (2026-10-20)

### Résumé

**Plusieurs plans par cave.** Dans « Ma cave › Réglages », la carte *Plans de
la cave* présente des onglets « Plan principal · Cellier · + Ajouter un plan »
(20 plans au plus). Chaque plan se renomme, change de photo ou se supprime ;
supprimer un plan garde ses zones et leurs bouteilles, seuls les repères
disparaissent. Les zones se créent comme avant en touchant le plan de l'onglet,
avec des repères numérotés plan par plan. La fiche du vin et « À boire »
montrent le plan de la zone avec son nom en légende.

**Migration.** Le plan existant devient « Plan principal » avec ses repères ;
les repères orphelins d'un plan retiré auparavant sont effacés. Lire « Passage
à la 2.14.0 » dans le README avant la mise à jour : sauvegarde, requête de
contrôle, et retour arrière par restauration (une image 2.13 ne tourne plus sur
une base migrée).

### Détail par commit



### Fonctionnalités

* **api:** plusieurs plans par cave, repère rattaché à un plan ([96b45a9](https://github.com/djkix/ma-cave/commit/96b45a9a55efb9a2f3d2b482fbede5727d4f2c71))
* **web:** plusieurs plans par cave, en onglets ([7ba6eab](https://github.com/djkix/ma-cave/commit/7ba6eab8635458f9e864edf8497b4048a4fe9c5e))

## [2.13.0](https://github.com/djkix/ma-cave/compare/v2.12.0...v2.13.0) (2026-10-18)

### Résumé

**Une zone se crée depuis le plan.** Dans « Ma cave › Réglages », toucher le
plan (ou Entrée au clavier) pose un « + » ; on tape le nom de l'endroit puis
*Enregistrer* : la zone est créée avec son repère en un seul geste. Les zones
existantes encore sans repère restent proposées en raccourci. Avec un plan, la
carte *Zones* ne propose plus d'ajout et sert à compléter les zones
(indication, photo, ordre, archive) ; sans plan, rien ne change. Aucune
migration.

### Détail par commit



### Fonctionnalités

* **web:** une zone se crée en touchant le plan puis en la nommant ([995bf68](https://github.com/djkix/ma-cave/commit/995bf68c98186053efa06fa4519441fa1c2edae9))

## [2.12.0](https://github.com/djkix/ma-cave/compare/v2.11.0...v2.12.0) (2026-10-18)

### Résumé

**Plan au clavier.** Dans « Ma cave › Réglages », le plan s'atteint avec Tab :
Entrée pose un « + » au centre, les flèches le déplacent (2 %, Maj 10 %), puis
on choisit la zone. « Déplacer » met le « + » à la place du repère ; Entrée
enregistre, Échap annule. Le toucher reste inchangé.

**Écran de connexion épuré.** Seul « Se connecter avec Google » reste. Le
compte de secours s'ouvre par `/login?secours`, la version est dans « Mon
compte », le lien Confidentialité dans l'Administration (la page reste
publique pour Google). Aucune migration.

### Détail par commit



### Fonctionnalités

* **web:** placer et déplacer les repères du plan au clavier ([813322e](https://github.com/djkix/ma-cave/commit/813322e89cadbdff73e06cd905ef43c914409d13))


### Corrections

* **web:** écran de connexion épuré, Google seulement ([0c01735](https://github.com/djkix/ma-cave/commit/0c017351e1930a413328785451078943fed4c148))

## [2.11.0](https://github.com/djkix/ma-cave/compare/v2.10.0...v2.11.0) (2026-10-17)

### Résumé

**L'application s'appelle désormais Ma Cave.** Le nom change partout : titre,
écran de connexion, application installée, export Excel. La page de réglages
du propriétaire devient « Ma cave › Réglages ». Le dépôt devient
`djkix/ma-cave` et les images `ghcr.io/djkix/ma-cave-api` et `-web` ; les
anciennes images `cave-a-vin-*` ne sont plus mises à jour. Sur le serveur, la
stack passe de `/opt/stacks/cave-a-vin` à `/opt/stacks/ma-cave` : suivre la
section « Passage à Ma Cave » du README (sauvegarde, copie du `.env` et des
volumes, démarrage). Une page publique `/confidentialite`, liée depuis l'écran
de connexion, décrit les données conservées ; elle permet de publier l'écran de
consentement Google. L'écran de connexion montre le nouveau logo et, en cas
d'échec, un message clair au lieu d'un code d'erreur. Aucune migration de base.

### Détail par commit



### Fonctionnalités

* l'application s'appelle désormais Ma Cave ([5517543](https://github.com/djkix/ma-cave/commit/55175434ba48f61d5710d522b3bdc29693e1f160))


### Corrections

* **web:** message de connexion clair et nouveau logo partout ([81fddd8](https://github.com/djkix/ma-cave/commit/81fddd8c6651e22aa17bdabd7c0bace9e7d40cfa))

## [2.10.0](https://github.com/djkix/ma-cave/compare/v2.9.1...v2.10.0) (2026-10-15)

### Résumé

**Fiche vin réordonnée.** Le descriptif du domaine puis les accords mets-vins
suivent directement la photo du vin ; l'apogée, la note, la cote, les
emplacements, la sortie et les mouvements viennent ensuite. Une icône
d'emplacement, en bas à droite du bloc de la photo, ouvre une fenêtre avec la
photo de chaque emplacement, son indication et le plan de la cave (repère de
la zone mis en évidence). Aucune migration.

### Détail par commit



### Fonctionnalités

* **web:** fiche vin, domaine et accords sous la photo, icône d'emplacement ([e37bffb](https://github.com/djkix/ma-cave/commit/e37bffbf119ee017ee0ae992365d36ce3cb5c5ab))

## [2.9.1](https://github.com/djkix/ma-cave/compare/v2.9.0...v2.9.1) (2026-10-15)

### Résumé

Dans « Ma cave › Réglages », le plan et la photo d'une zone ne forcent plus l'appareil
photo : le téléphone propose de prendre une photo ou d'en choisir une dans la
galerie. L'entrée et la sortie de bouteilles gardent l'appareil photo direct,
plus rapide en rafale. Aucune migration.

### Détail par commit



### Corrections

* **web:** plan et photo de zone, appareil photo ou galerie au choix ([cdb719c](https://github.com/djkix/ma-cave/commit/cdb719c4e27f5026fd2217785292dbd013ca7a84))

## [2.9.0](https://github.com/djkix/ma-cave/compare/v2.8.0...v2.9.0) (2026-10-15)

### Résumé

**Nouvelle icône.** Une niche voûtée en pierre claire où se tiennent trois
bouteilles debout, alignées : Bordeaux, Champagne (capsule dorée), Bourgogne.
Elle remplace le verre de vin sur fond bordeaux, en favicon, en icône Android
(y compris la variante découpée en rond) et en icône iPhone. Une application
déjà installée garde l'ancienne icône : la supprimer de l'écran d'accueil puis
la réinstaller (Mon compte › Installer l'application). Aucune migration.

### Détail par commit



### Fonctionnalités

* **web:** nouvelle icône, une niche de cave et trois bouteilles ([2ae5b8d](https://github.com/djkix/ma-cave/commit/2ae5b8d57d13ec0de9e435a5add637fbe7e4d4ac))

## [2.8.0](https://github.com/djkix/ma-cave/compare/v2.7.0...v2.8.0) (2026-10-13)

### Résumé

**Plan de la cave.** Dans « Ma cave › Réglages », le propriétaire ajoute un plan : une
photo de la pièce ou d'un schéma dessiné à la main (réduite à 2400 px par le
téléphone avant l'envoi). Il touche le plan à l'endroit d'une zone pour y poser
un repère numéroté, puis choisit la zone ; un repère se déplace ou se retire.
Le plan apparaît en touchant un emplacement sur la fiche d'un vin (repère de sa
zone mis en évidence), en petit dans chaque groupe d'« À boire prochainement »
(touché, il s'agrandit), et en entier dans « Ma cave › Réglages ». Les membres en lecture
seule le voient depuis la fiche et « À boire », sans pouvoir le modifier.
Retirer le plan garde les repères, pour un plan de remplacement équivalent.

**Mise à jour** : une migration (`20261017000000_plan_cave`, ajout de colonnes
seulement) ; faire la sauvegarde habituelle avant. Les plans sont rangés sous
`plans/` dans le volume des photos. Aucune nouvelle variable d'environnement.

### Détail par commit



### Fonctionnalités

* **plan:** plan de la cave et repères des zones ([4f4de56](https://github.com/djkix/ma-cave/commit/4f4de56590b8fbecd1a38b439f6a823171f05fd4))
* **web:** plan de la cave dans Ma cave › Réglages, la fiche et À boire ([ec833f1](https://github.com/djkix/ma-cave/commit/ec833f1c38054b5699a5438610269be9fb3cb612))


### Corrections

* **plan:** relecture du plan après les zones, repère « + », envoi réduit ([c38b29d](https://github.com/djkix/ma-cave/commit/c38b29d6c83c3ae35eb8e2241684dd18afb93651))

## [2.7.0](https://github.com/djkix/ma-cave/compare/v2.6.0...v2.7.0) (2026-10-12)

### Résumé

**Accords et descriptifs par lots.** Les accords mets-vins et les descriptifs de
domaine sont désormais demandés à Gemini **par lots de dix au plus**, un type de
lot pour chacun, comme les photos d'entrée : un lot part dès qu'il est plein, ou
quand la plus ancienne demande attend depuis 2 minutes. « Régénérer » rejoint le
lot suivant (la fiche affiche « en préparation » en attendant). Une rafale de
douze bouteilles de douze domaines passe ainsi d'environ vingt-quatre appels à
quatre. Les reprises sont plus patientes : une panne réseau, un Gemini saturé,
un quota épuisé ou une clé à corriger ne coûtent aucune tentative et ne font
abandonner qu'après 7 jours ; une réponse inexploitable compte une tentative
(cinq au plus) et la demande repart alors seule. Des vins identiques dans un
même lot ne font qu'une ligne. Le coût d'un lot est réparti exactement entre ses
vins (il était arrondi au centime supérieur pour chacun, y compris pour les
photos d'entrée). Le worker a 150 s pour finir un lot en cours quand le
conteneur s'arrête.

**Mise à jour** : une migration (`20261016000000_lots_accords`, ajout de
colonnes) ; les accords et descriptifs en échec sont relancés une fois. Les
travaux d'accords déjà en file dans Redis sont simplement versés dans les lots,
sans appel à Gemini. Aucune nouvelle variable d'environnement.

### Détail par commit



### Fonctionnalités

* **db:** file des accords et descriptifs dans leurs tables ([cd32241](https://github.com/djkix/ma-cave/commit/cd32241df50ee6e2aaeae3a09d944739c1bd795f))
* **gemini:** accords et descriptifs par lots de dix ([75b3a3f](https://github.com/djkix/ma-cave/commit/75b3a3f9257af1774a3dc61ae5de478775a824d6))


### Corrections

* **gemini:** pannes sans tentative, demande difficile seule, coût exact ([3bbedfa](https://github.com/djkix/ma-cave/commit/3bbedfa23a4ab1691dd1d7e86936e6e938808259))

## [2.6.0](https://github.com/djkix/ma-cave/compare/v2.5.0...v2.6.0) (2026-10-08)

### Résumé

**Zones de la cave.** Une nouvelle page « Ma cave › Réglages » (propriétaire, depuis
l'accueil et « Mon compte ») réunit le nom de la cave, ses **zones** et ses
membres (l'ancienne page Membres y est intégrée). Une zone a un nom, une
indication facultative (« à gauche en entrant, au fond derrière l'escalier »),
une photo facultative pour la reconnaître et un ordre d'affichage. À la saisie
d'un emplacement, la zone se choisit désormais dans cette liste (plus « Sans
zone »), avec son indication et sa vignette sous la liste ; casier et position
restent libres. Une zone renommée l'est partout ; une zone qui contient encore
des bouteilles ne peut pas être supprimée, et une zone qui a servi est archivée
(elle reste dans l'historique). Sur la fiche d'un vin, toucher un emplacement
montre l'indication et la photo de sa zone, comme en tête de chaque groupe
d'« À boire prochainement ». Les membres en lecture seule les voient sans
pouvoir les modifier.

**Recherche iDealwine corrigée** (prévue en 2.5.1, incluse ici) : les mots sont
séparés par des espaces ; avec des « _ », leur moteur affichait le terme avec
des tirets, qui ne donnait plus rien quand on relançait la recherche. Pas de
guillemets : essais faits, leur moteur n'en tient pas compte.

**Mise à jour** (voir « Passage à la 2.6.0 » dans le README) : une migration
(`20261015000000_zones`) convertit automatiquement les zones déjà saisies en
zones de la liste, sans rien perdre ; **sauvegarder la base avant**. Le retour
à la 2.5.x n'est pas possible sans restaurer cette sauvegarde. Aucune nouvelle
variable d'environnement.

### Détail par commit



### Fonctionnalités

* **web:** page Ma cave › Réglages et choix de la zone ([796da2d](https://github.com/djkix/ma-cave/commit/796da2de67a316dc919b1b168de617d3cec3a59f))
* **zones:** zones de la cave, indication et photo ([56a7aaa](https://github.com/djkix/ma-cave/commit/56a7aaa64897359e1929c7ca005725ccc85f5690))


### Corrections

* **cote:** recherche iDealwine avec des espaces ([c9c55ce](https://github.com/djkix/ma-cave/commit/c9c55ce61c8a9268d2c32c4292a6eb39da575473))
* **web:** choix de la zone en attente, état après suppression, photo accessible ([f1dde4c](https://github.com/djkix/ma-cave/commit/f1dde4cb5b57bc3b19f2d265c590b36131bbb86a))
* **zones:** bouteilles jamais rangées dans une zone archivée, photo atomique ([c6597ac](https://github.com/djkix/ma-cave/commit/c6597acd527795456b84b4194e7bf2b26733d55f))

## [2.5.0](https://github.com/djkix/ma-cave/compare/v2.4.2...v2.5.0) (2026-10-08)

### Résumé

**Consommation Gemini et pause commune.** Chaque requête envoyée à Gemini est
désormais notée (usage, issue, motif d'un refus, coût, durée), et
l'Administration affiche une section « Consommation Gemini » : par jour et par
usage (lecture à l'entrée, à la sortie, accords, descriptifs, recherche
d'image), les appels réussis, refusés pour saturation (503) ou quota (429), en
erreur, et le coût estimé, sur 7 ou 30 jours. **Fini les reprises en rafale** :
au premier refus de Google, toute l'application met Gemini en pause (5 min si
le modèle est saturé, 1 h si le quota est épuisé) au lieu de réessayer chaque
tâche de son côté ; pendant la pause, aucune requête ne part. Les photos
d'entrée attendent puis repartent ensemble, jusqu'à 8 par appel, sans jamais
passer en échec ; accords et descriptifs sont reportés à la fin de la pause ;
une sortie par photo ou une recherche d'image demandée pendant la pause répond
aussitôt « Gemini en pause jusqu'à HH:MM (motif) » (la sortie propose alors la
recherche dans la cave). Rappel : un refus de Google compte dans ses
statistiques de requêtes mais n'est pas facturé. Une migration
(`20261014000000_gemini_call`, ajout d'une table) ; aucune nouvelle variable
d'environnement.

### Détail par commit



### Fonctionnalités

* **gemini:** journal des appels et pause commune après un refus ([cbbb44e](https://github.com/djkix/ma-cave/commit/cbbb44e69d3e7b7c86b7f35acb2258d17f06a613))
* **web:** consommation Gemini dans l'Administration ([1e3e0ec](https://github.com/djkix/ma-cave/commit/1e3e0ec5daac41669a606457777f48f89c629c3f))


### Corrections

* **gemini:** motif de pause affiché à la sortie, coûts et reprises affinés ([7582df5](https://github.com/djkix/ma-cave/commit/7582df5cc3b3da7a1f724a10094b43ae5ab6d305))

## [2.4.2](https://github.com/djkix/ma-cave/compare/v2.4.1...v2.4.2) (2026-10-08)

### Résumé

Quota Gemini épuisé signalé en clair. Quand Google refuse la recherche du site
officiel faute de quota (erreur 429, typiquement une clé Gemini sans
facturation activée, où la recherche Google intégrée n'est pas disponible),
l'écran affiche « Recherche d'image impossible : quota Gemini épuisé » au lieu
de « indisponible pour le moment ». Plus largement, l'écran affiche désormais
tel quel le motif d'un 503 de l'api (« Part mensuelle de cette cave atteinte »
était lui aussi masqué) ; un 503 sans motif, venu d'un proxy, reste
« indisponible pour le moment ». Aucune migration, aucune nouvelle variable
d'environnement.

### Détail par commit



### Corrections

* **image:** quota Gemini épuisé signalé en clair ([ce07d52](https://github.com/djkix/ma-cave/commit/ce07d5263dba23633c186c8e9ffecd0f5ada4cb0))

## [2.4.1](https://github.com/djkix/ma-cave/compare/v2.4.0...v2.4.1) (2026-10-08)

### Résumé

Diagnostic de la recherche d'image. Chaque recherche est désormais notée dans
les journaux de l'api : son arrivée, puis le nombre d'images trouvées et la
durée, ou la raison du refus — un refus pour budget, jusque-là muet, compris.
À l'écran, une coupure par le proxy devant l'application (502 ou 504) est
précisée : « Recherche d'image indisponible pour le moment (le serveur n'a pas
répondu) ». Pour suivre une recherche : `docker compose logs api --since 5m |
grep "Recherche d'image"`. Aucune migration, aucune nouvelle variable
d'environnement.

### Détail par commit



### Corrections

* **image:** chaque recherche d'image journalisée, coupure du proxy signalée ([4c68588](https://github.com/djkix/ma-cave/commit/4c6858881dc1c035966ce746fbae6375df790f9a))

## [2.4.0](https://github.com/djkix/ma-cave/compare/v2.3.0...v2.4.0) (2026-10-08)

### Résumé

**À boire prochainement.** Sur l'accueil, une carte montre les trois vins les
plus urgents à boire avec leur emplacement, et « Tout voir » ouvre une page qui
les regroupe par emplacement (« Sans emplacement » en dernier ; dans chaque
groupe, la fin d'apogée la plus proche d'abord, puis la meilleure note), pour
savoir où descendre les chercher. Même critère que « À boire en priorité »
(apogée qui se termine au plus tard l'an prochain) ; visible aussi d'un membre
en lecture seule. La liste « à boire en priorité » de l'api porte désormais
les emplacements de chaque vin. Aucune migration, aucune nouvelle variable
d'environnement.

### Détail par commit



### Fonctionnalités

* **cave:** à boire prochainement, par emplacement ([df5cc3f](https://github.com/djkix/ma-cave/commit/df5cc3f782bfcae344e06793920d6f259d9729fc))


### Corrections

* **web:** lignes « À boire prochainement » au style de l'application ([75ea241](https://github.com/djkix/ma-cave/commit/75ea241a3d58a75d701004ebbd557eeb32e62b07))

## [2.3.0](https://github.com/djkix/ma-cave/compare/v2.2.1...v2.3.0) (2026-10-08)

### Résumé

**Mon compte.** Une icône en haut à droite de chaque écran ouvre « Mon
compte », ouvert à tout compte connecté : installer l'application sur le
téléphone (bouton « Installer l'application » quand le navigateur le propose,
sur Android ; indication *Safari → Partager → Sur l'écran d'accueil* sur
iPhone), mes caves — la sienne et celles où l'on est invité, avec « Afficher »
pour en changer —, sauvegarde Excel de la cave affichée (propriétaire),
lien vers l'Administration (administrateur), numéro de version et « Se
déconnecter ». La version quitte l'en-tête des écrans (elle reste sur l'écran
de connexion) et le bouton de déconnexion quitte l'accueil. Aucune migration,
aucune nouvelle variable d'environnement.

### Détail par commit



### Fonctionnalités

* **web:** page « Mon compte » ([8e43314](https://github.com/djkix/ma-cave/commit/8e4331404ad1d32e811dc70942654a4356755c98))

## [2.2.1](https://github.com/djkix/ma-cave/compare/v2.2.0...v2.2.1) (2026-10-08)

### Résumé

Deux corrections après la mise en production de la 2.2.0. « Voir la cote sur
iDealwine » menait à une page inexistante (404) : le lien ouvre désormais la
vraie recherche d'iDealwine sur « producteur cuvée », sans le millésime pour
montrer tous les millésimes du vin. Un bouton « Se déconnecter » est ajouté à
l'accueil (il n'existait que sur l'écran d'attente). Le README explique aussi
quoi faire si la cave est en lecture seule après la 2.0.0 : renseigner
`ADMIN_EMAILS`, relancer l'api et se reconnecter avec Google. Aucune
migration, aucune nouvelle variable d'environnement.

### Détail par commit



### Corrections

* **cote:** lien de recherche iDealwine au bon format ([bd4ea25](https://github.com/djkix/ma-cave/commit/bd4ea258d16574fa1c0c9d4621049052456d54a4))
* **web:** bouton « Se déconnecter » sur l'accueil ([588a8ae](https://github.com/djkix/ma-cave/commit/588a8aec77b98bb8eb825ac1632079adc1f23ce8))

## [2.2.0](https://github.com/djkix/ma-cave/compare/v2.1.1...v2.2.0) (2026-10-08)

### Résumé

**Emplacements et cote iDealwine.** Chaque bouteille peut être rangée : zone,
casier et position libres, proposés à la saisie ; à l'entrée, l'emplacement est
pré-rempli avec le dernier utilisé ; à la sortie et à l'inventaire en baisse,
« D'où sort-elle ? » propose l'endroit le plus probable ; la fiche montre le
stock par emplacement avec « Ranger / déplacer », la cave se filtre par
emplacement, le journal note les déplacements « Déplacé » (jamais comptés comme
sorties) et l'export a une colonne Emplacements. Le stock par emplacement est
recalculé à partir des mouvements, une annulation rend la bouteille à son
emplacement. **Cote iDealwine saisie à la main** : les conditions générales
d'iDealwine interdisent d'en copier les prix sans autorisation, l'application
ne les contacte donc jamais ; « Voir la cote sur iDealwine » ouvre leur
recherche, on reporte la cote, le nombre de transactions, la date et, au
besoin, le lien. La fiche affiche l'âge de la cote, les avertissements « Peu de
transactions » et « Cote de plus d'un an » et la valeur de cession estimée
(cote hors frais acheteur d'environ 16 %) ; les statistiques ajoutent « Valeur
à la cote » et l'export ses colonnes. Un membre en lecture seule voit les
emplacements mais aucune cote.

**Mise à jour** (voir « Passage à la 2.2.0 » dans le README) : une migration
(les bouteilles existantes sont « Sans emplacement ») ; **sauvegarder la base
avant**. Le retour à la 2.1.x n'est possible que tant qu'aucun déplacement n'a
été enregistré, sinon il faut restaurer la sauvegarde. Aucune nouvelle
variable d'environnement.

### Détail par commit



### Fonctionnalités

* **cote:** cote iDealwine saisie à la main ([4d804a0](https://github.com/djkix/ma-cave/commit/4d804a003b5f1e7aed8d7f296457c4eec77ea7dc))
* **emplacements:** emplacements côté api ([c629c9e](https://github.com/djkix/ma-cave/commit/c629c9e67923a531ad14c79e544f76156cb7e199))
* **emplacements:** schéma des emplacements et des cotes ([5507e06](https://github.com/djkix/ma-cave/commit/5507e064027dcd74c6a90c491623e77385330a8f))
* **web:** cote iDealwine saisie à la main ([1777f4f](https://github.com/djkix/ma-cave/commit/1777f4f100c0da9a59f7da9a8ad30054e7395be3))
* **web:** emplacements ([4db5699](https://github.com/djkix/ma-cave/commit/4db5699de17db305ad274a8c86edf515c67d6ab9))


### Corrections

* **cote:** lien enregistré gardé, ligatures dans la recherche ([cfe7472](https://github.com/djkix/ma-cave/commit/cfe74728aaf5eeed40b2efc9c27657251a947917))
* **cote:** valeur de cession hors frais, lien enregistré fourni par l'api ([2e8a5c8](https://github.com/djkix/ma-cave/commit/2e8a5c820edf65483bfdca91ba21605654012fba))
* **emplacements:** annulation après déplacement, clé JSON, entrée en une transaction ([b5a595c](https://github.com/djkix/ma-cave/commit/b5a595c8be0c8d3854d90d1310ebe5c7a0126040))
* **emplacements:** message d'annulation juste après un déplacement ou une sortie ([055cbd0](https://github.com/djkix/ma-cave/commit/055cbd00c504bf6372ea13f7c58797c6b2bafd3f))
* **emplacements:** ordre d'annulation d'un déplacement, clé déjà utilisée, tests de concurrence ([ac25a80](https://github.com/djkix/ma-cave/commit/ac25a80f0199a3277848cb391f3e640ef4a03c76))
* **emplacements:** pré-remplissage mémorisé côté serveur, sortie attendue sur la fiche ([294e674](https://github.com/djkix/ma-cave/commit/294e6742e2d2bde3d6596f15fed10cfc50661e42))
* **web:** cote hors frais, lien enregistré de l'api, accessibilité du formulaire ([d2eeed3](https://github.com/djkix/ma-cave/commit/d2eeed379c6668a2a04d574d9c19e94fff968b61))
* **web:** entrée et sortie jamais bloquées plus de 2 s, fiche relue après un 409 ([7497640](https://github.com/djkix/ma-cave/commit/7497640533457af61c102609d4a226360a069be1))

## [2.1.1](https://github.com/djkix/ma-cave/compare/v2.1.0...v2.1.1) (2026-10-07)

### Résumé

Petites corrections. Un appel à Gemini abandonné au délai de 30 s d'une
recherche d'image est désormais compté (2 ct, estimation d'une recherche) au
lieu de rien, pour que le plafond ne sous-estime jamais la dépense. Une image
du web choisie comme vignette, proposée pour une entrée ou une sortie, est
refusée avec un message clair : « Cette image vient du web : prenez une photo
de la bouteille ». Aucune migration, aucune nouvelle variable
d'environnement.

### Détail par commit



### Corrections

* **image:** compter l'appel Gemini abandonné au délai, message clair pour une image du web ([a6c57d4](https://github.com/djkix/ma-cave/commit/a6c57d4afcccd7265df0a6fd2a96fd45a3d0b21f))

## [2.1.0](https://github.com/djkix/ma-cave/compare/v2.0.1...v2.1.0) (2026-10-07)

### Résumé

Deux ajustements de la 2.0.0. Le **compte de secours** a de nouveau les droits
du propriétaire sur la cave de l'administrateur principal (entrées, sorties,
journal, prix), quelle que soit sa ligne de membre : pendant une panne de
Google, on peut continuer à tenir la cave. Il n'a aucun droit de plus sur les
autres caves. Les **caves invitées**, ensemble, ne dépensent au plus que 60 %
du plafond Gemini mensuel (réglable dans Administration › Budget, en plus de
la part de 20 % par cave) : quel que soit leur nombre, elles laissent au moins
le reste à la cave principale. Une analyse reportée pour ce motif n'est jamais
perdue. Aucune migration, aucune nouvelle variable d'environnement.

### Détail par commit



### Fonctionnalités

* **budget:** part maximale pour l'ensemble des caves invitées ([60c44d1](https://github.com/djkix/ma-cave/commit/60c44d1a0531949d99d8c222806ed38f98798523))
* **caves:** le compte de secours écrit dans la cave principale ([4276f1e](https://github.com/djkix/ma-cave/commit/4276f1eca8748de82415b6d0be3e0b8174758b52))

## [2.0.1](https://github.com/djkix/ma-cave/compare/v2.0.0...v2.0.1) (2026-10-07)

### Résumé

Préparation aux prochains modèles Gemini : Google annonce que les réglages
`temperature`, `top_p` et `top_k` y seront refusés (ils sont déjà sans effet
depuis Gemini 3.6 Flash). Les appels de lecture d'étiquette, de sortie,
d'accords mets-vins et de descriptif du domaine n'envoient plus de température
et utilisent les réglages par défaut du modèle. Aucune migration, aucune
nouvelle variable d'environnement.

### Détail par commit



### Corrections

* **gemini:** ne plus envoyer de température, refusée par les prochains modèles ([fc2bdb5](https://github.com/djkix/ma-cave/commit/fc2bdb5efba6c5336fb6c1fe0ad06b240859f1db))

## [2.0.0](https://github.com/djkix/ma-cave/compare/v1.9.0...v2.0.0) (2026-10-07)

### Résumé

**Une cave par compte.** Chaque compte a désormais sa propre cave. Une adresse
Google inconnue qui se connecte reste **en attente** jusqu'à ce qu'un
administrateur valide son inscription (Administration › Inscriptions), ce qui
lui crée sa cave. Le propriétaire d'une cave peut **inviter des membres en
lecture seule** (page Membres) : ils voient la cave, les fiches et les
statistiques, mais jamais les prix d'achat, ni le journal, ni l'export, et ne
peuvent rien modifier. Un **sélecteur de cave** apparaît dans l'en-tête quand
on en a plusieurs. Les descriptifs de domaine, les règles d'apogée et le
référentiel restent communs et ne sont modifiables que par un administrateur.
Chaque cave est limitée à une **part du budget Gemini mensuel** (20 % par
défaut, réglable dans Administration › Budget), sauf celle de l'administrateur
principal ; une photo mise en attente faute de budget n'est jamais abandonnée.

**Mise à jour majeure, à préparer** (voir « Passage à la 2.0.0 » dans le
README) : vérifier que votre compte Google est administrateur actif en base,
puis **sauvegarder la base avant la mise à jour** — la migration
(`20261012000000_multi_caves`) rattache toutes les données existantes à
« Cave de {nom} », propriété du premier administrateur, et fait des autres
comptes actifs, compte de secours compris, des membres en lecture seule. Aucune
nouvelle variable d'environnement.

### Détail par commit



### ⚠ BREAKING CHANGES

* **caves:** chaque compte a désormais sa propre cave ; sauvegarder la base avant la mise à jour.

### Fonctionnalités

* **caves:** garde d'accès et cave, mouvements, statistiques et export par cave ([6c2f8e0](https://github.com/djkix/ma-cave/commit/6c2f8e02468c28e17fdcaefa39127f6a0a923fbf))
* **caves:** inscriptions validées par l'administrateur et cave courante ([033a0b3](https://github.com/djkix/ma-cave/commit/033a0b35160f8ff07374b6bd82aa57e159c5442b))
* **caves:** membres en lecture seule, part de budget par cave, lots mono-cave ([1e21d8e](https://github.com/djkix/ma-cave/commit/1e21d8e3ac70205a0668ec27646c09608a7a48a1))
* **caves:** photos, recherche d'image, accords et descriptifs par cave ([353080d](https://github.com/djkix/ma-cave/commit/353080d37f1c6e425850e2bba81ef76030bef0bb))
* **caves:** une cave par compte, schéma et migration ([9292813](https://github.com/djkix/ma-cave/commit/9292813f0707a56c0629220d6a1a47106a4f8921))
* **web:** sélecteur de cave, lecture seule, membres, inscriptions et budget ([ba89809](https://github.com/djkix/ma-cave/commit/ba8980959c5eb319b5abf85cd5c9688eeddfc611))


### Corrections

* **analyse:** un report pour budget attend toujours 15 minutes ([f3873e9](https://github.com/djkix/ma-cave/commit/f3873e97569cf2fd043c6cb8ac9dc0c6b36ea8e3))
* **analyse:** un report pour budget ne consomme plus de tentative ([ba36b48](https://github.com/djkix/ma-cave/commit/ba36b48613178e59b7514424399f6cc0b850ad08))
* **auth:** refuser une adresse Google non vérifiée ([afbd47b](https://github.com/djkix/ma-cave/commit/afbd47ba939f1701697ef6aefd276619bfad6d07))
* **auth:** un compte ADMIN_EMAILS en attente est activé à la connexion ([d4025b8](https://github.com/djkix/ma-cave/commit/d4025b8026d87a8e0a8e7330035a1526aaac30fa))
* **caves:** statistiques sans prix dérivées de la liste, auteur des notes sans e-mail pour un membre ([43b15a9](https://github.com/djkix/ma-cave/commit/43b15a96113ca8b7c7ce42817485e7ac8313c888))
* **image:** motif propre à la recherche d'image quand la part de la cave est atteinte ([ca00d44](https://github.com/djkix/ma-cave/commit/ca00d44c830596946a3160041ec8aede5194e07d))
* **web:** changement de cave sans données de l'ancienne, file de photos rattachée au compte ([84a39dc](https://github.com/djkix/ma-cave/commit/84a39dcbedac97563bc005ab0f6068de1ca98947))
* **web:** session posée avant la navigation au changement de cave, note des photos en attente pour un membre ([b628680](https://github.com/djkix/ma-cave/commit/b6286805a99a9a2df6888d3fd204de3048eeeeb9))
* **web:** une photo en file n'est jamais effacée sur un 404 ([3c004b3](https://github.com/djkix/ma-cave/commit/3c004b3137c70a1a9a4f6daa0b8a4eb4b7de29c3))

## [1.9.0](https://github.com/djkix/ma-cave/compare/v1.8.0...v1.9.0) (2026-10-07)

### Résumé

Des vignettes plus belles. L'application a enfin son icône (un verre de vin
sur fond bordeaux) ; chaque photo est recadrée sur l'étiquette et retouchée
avec douceur pour l'affichage ; et un bouton « Chercher une image » propose
l'étiquette trouvée sur Open Food Facts ou sur le site officiel du domaine,
toujours au choix de l'utilisateur. Une migration
(`20261011000000_image_reference`) ; aucune nouvelle variable d'environnement.

### Fonctionnalités

- **Icône** : SVG, favicon, PNG 192 et 512, variante « maskable » pour Android,
  icône iOS 180 px. Un raccourci installé avant garde l'ancien carré brun : le
  supprimer puis le réinstaller.
- **Photos plus nettes** : Gemini renvoie le cadre de l'étiquette pendant la
  lecture (sans appel en plus) ; la version d'affichage est recadrée sur ce
  cadre, avec une balance des blancs et un contraste légers et une netteté
  modérée (1200 px, fabriquée une fois et gardée). La photo d'origine reste
  intacte et c'est elle que Gemini lit.
- **Chercher une image** sur la fiche vin : Open Food Facts d'abord (gratuit,
  licence CC BY-SA, seuls les produits qui nomment le domaine), sinon le site
  officiel du domaine retrouvé par Gemini avec la recherche Google (5 000
  recherches gratuites par mois, chacune comptée au moins 1 ct dans le plafond).
  Au plus 5 propositions avec leur source, délai global de 30 s, 10 recherches
  par minute ; l'image choisie devient la vignette, avec « Image : {source} » et
  « Revenir à ma photo ».
- **Sécurité** : le serveur ne télécharge que des adresses publiques en http(s),
  revérifiées à chaque redirection, avec des limites de taille, de durée et de
  pixels.

### Détail par commit

### Fonctionnalités

* **photos:** chercher une image d'étiquette sur le web ([1a5a105](https://github.com/djkix/ma-cave/commit/1a5a1059676e0495f015dff29fec1fc151114b42))
* **photos:** chercher une image depuis la fiche vin ([c599be8](https://github.com/djkix/ma-cave/commit/c599be8161d055fe6c425bc8ffdb1828ba64a4cf))
* **photos:** version d'affichage recadrée et retouchée ([214ade0](https://github.com/djkix/ma-cave/commit/214ade03f6dff550448da4318a215abccb36c5aa))
* **web:** icône de l'application, un verre de vin sur fond bordeaux ([11dadc1](https://github.com/djkix/ma-cave/commit/11dadc1b1c4eee8cab2ba573bc848ef8d6ca336d))


### Corrections

* **mouvements:** refuser une image du web comme photo d'entrée ou de sortie ([d237d9b](https://github.com/djkix/ma-cave/commit/d237d9bd11b7a31d45964bed0718c81f663d60ef))
* **photos:** compter au moins 1 ct par recherche du site officiel ([2cf110f](https://github.com/djkix/ma-cave/commit/2cf110ffc478c9dc2253f43216877825d67ff8ad))
* **photos:** délai global de 30 s pour « Chercher une image » ([868ead6](https://github.com/djkix/ma-cave/commit/868ead6607c4c09901ec7dd3db712d312edb8c35))
* **photos:** durcir la recherche d'image et le retour à ma photo ([3904faf](https://github.com/djkix/ma-cave/commit/3904fafb782406cfaab16ae1c762cd3f0afa7afc))
* **photos:** fenêtre de recherche d'image sur toute la largeur de la fiche ([9acd23f](https://github.com/djkix/ma-cave/commit/9acd23f9d0253d172adce1d0f2fe66501f8879dc))
* **photos:** recherche Open Food Facts plus fiable et plus pertinente ([ff975cd](https://github.com/djkix/ma-cave/commit/ff975cdb1dd73857a2f32b5fba5295ca8645cefe))
* **photos:** retouche des couleurs plus douce ([d059fbf](https://github.com/djkix/ma-cave/commit/d059fbfb7f8521d7b75befe349f2e777b6c8c229))

## [1.8.0](https://github.com/djkix/ma-cave/compare/v1.7.0...v1.8.0) (2026-10-06)

### Résumé

Chaque fiche vin présente désormais le domaine en quelques phrases : un texte
par producteur, partagé par tous ses vins, rédigé par Gemini en tâche de fond
ou saisi à la main. Une migration (`20261010000000_descriptif_domaine`) ;
aucune nouvelle variable d'environnement.

### Fonctionnalités

- **Bloc « Le domaine »** sur la fiche vin, au-dessus des accords : 3 à 4
  phrases (lieu, histoire, style des vins) avec la mention « Généré par
  Gemini, peut contenir des erreurs ». Un domaine que Gemini ne connaît pas de
  façon fiable est signalé « Domaine peu documenté » plutôt que décrit avec
  des faits inventés.
- **Texte saisi à la main** (2000 caractères au plus) : il prime toujours sur
  la génération ; *Revenir au texte généré* et *Régénérer* relancent Gemini.
- **Génération en tâche de fond** dans la même file que les accords et dans
  la même limite de 80 % du plafond mensuel, à la création d'un vin d'un
  nouveau domaine et au démarrage du worker pour les domaines existants ;
  elle ne bloque jamais une entrée.
- API : `PUT /api/producers/:key/description`,
  `POST /api/producers/:key/regenerate`, `producerKey` et `producerProfile`
  sur `GET /api/wines/:id`.

### Détail par commit

### Fonctionnalités

* **domaine:** descriptif du domaine généré par Gemini, côté api ([8319383](https://github.com/djkix/ma-cave/commit/83193833c9fa0b77fb736786ebc572466c833558))
* **domaine:** descriptif du domaine sur la fiche vin, côté web ([9454162](https://github.com/djkix/ma-cave/commit/94541625b667d4913afd93f0b9bd1a3b22e8c388))


### Corrections

* **domaine:** auteur supprimé, texte conservé après échec, compteur sans espaces ([09f600c](https://github.com/djkix/ma-cave/commit/09f600c8d8ea5fce45b24ba4be35eeff8dd048ec))
* **domaine:** clé du domaine sur la fiche, régénération et courses ([3ebbd40](https://github.com/djkix/ma-cave/commit/3ebbd40cc64127837c469fdc560f97836e490bbb))
* **domaine:** régénération possible sur un domaine peu documenté, et nettoyage du bloc ([580dc9f](https://github.com/djkix/ma-cave/commit/580dc9fe27986e6039b3cd5bf46c534bbca89603))

## [1.7.0](https://github.com/djkix/ma-cave/compare/v1.6.0...v1.7.0) (2026-10-05)

### Résumé

Trois évolutions. **L'entrée en rafale** : on photographie les bouteilles à la
suite sans jamais attendre, les photos partent en arrière-plan et sont lues par
lots de huit au plus par appel Gemini, puis confirmées dans la liste « À
confirmer ». **La note de dégustation** sur 20 par vin. **Les accords
mets-vins** suggérés par Gemini, avec la recherche « Accompagner un plat ».
Trois migrations, appliquées au démarrage de l'api ; aucune nouvelle variable
d'environnement.

### Fonctionnalités

- **Rafale** (« Rentrer du vin ») : photo après photo, réduite sur le
  téléphone (1600 px), rangée dans une file locale de 200 photos et envoyée en
  arrière-plan ; le mode campagne disparaît (anciennes adresses redirigées).
- **Analyse par lot** : le worker lit jusqu'à 8 photos par appel Gemini, toutes
  les 15 s (dès 8 photos ou après 45 s d'attente) ; un lot mélangé est relu
  photo par photo ; une panne ou une clé Gemini invalide reporte l'analyse avec
  un message en français, sans jamais perdre de photo (migration
  `20261009000000_entree_par_lot`).
- **« À confirmer »** : à valider (fiche pré-remplie, quantité lue sur le
  carton), en cours d'analyse, lecture impossible ; valider une fiche ou tout
  valider, mettre de côté, écarter (avec confirmation) ; badge « N vins à
  confirmer » sur l'accueil. API : `GET /api/photos/entry-inbox`,
  `POST /api/photos/:id/dismiss`.
- **Note de dégustation** sur 20 par demi-point, sur la fiche, dans la liste,
  l'export (*Note /20*) et le classement *Les mieux notés* (migration
  `20261008000000_note_degustation`).
- **Accords mets-vins** : jusqu'à 8 plats suggérés par Gemini en tâche de fond
  pour chaque vin (file `wine-pairing`, rattrapage au démarrage, *Régénérer*),
  recherche *Accompagner un plat* dans l'onglet Cave, colonne *Accords* de
  l'export ; les accords ne dépassent jamais 80 % du plafond mensuel, pour
  laisser la priorité aux photos (migration `20261008000001_accords_mets_vins`).

### Corrections

- Les barres d'apogée cliquables de la page Stats ne soulignent plus le nombre.

### Détail par commit

### Fonctionnalités

* **accords:** accords mets-vins sur la fiche et recherche « Accompagner un plat » ([f35f99d](https://github.com/djkix/ma-cave/commit/f35f99d1f7029aed8528057a13743cb1437246e1))
* **accords:** chercher dans la cave un vin pour accompagner un plat ([b2ab176](https://github.com/djkix/ma-cave/commit/b2ab1767d076ca2f41acd808a2e09032d0548507))
* **accords:** génération en tâche de fond, rattrapage au démarrage et régénération ([8c360f9](https://github.com/djkix/ma-cave/commit/8c360f9c6425348287a551fda262208e07bfcc90))
* **accords:** suggestions de plats par Gemini, comptées dans le plafond mensuel ([e2d2b00](https://github.com/djkix/ma-cave/commit/e2d2b00818ba9897046054d862c773ef75621f31))
* **cave:** note de dégustation sur 20, posée et retirée par tout compte actif ([b8ca959](https://github.com/djkix/ma-cave/commit/b8ca9597f6a7d82289a2864288ec23bc032013ee))
* **cave:** noter un vin sur 20 depuis sa fiche, note visible dans la cave et les statistiques ([489fa31](https://github.com/djkix/ma-cave/commit/489fa3139d93aba227b07d05efd499f131585612))
* **cave:** schéma de la note de dégustation et des accords mets-vins ([1c75955](https://github.com/djkix/ma-cave/commit/1c75955faf9cf86d29a98e031303b17216a20265))
* **entree:** analyse des photos d'entrée par lots de huit ([9cf48b0](https://github.com/djkix/ma-cave/commit/9cf48b0be270467eb350cbdecb59a8ace273e80d))
* **entree:** envoi des photos en arrière-plan depuis le téléphone ([abeed34](https://github.com/djkix/ma-cave/commit/abeed34b4eb56e868c3c670d58614335d27b0d70))
* **entree:** les photos d'entrée attendent l'analyse par lot ([f10cde2](https://github.com/djkix/ma-cave/commit/f10cde2333e56f620cbb7ae4cf5adc9baf6e5916))
* **entree:** liste des vins à confirmer et photos écartées ([8580178](https://github.com/djkix/ma-cave/commit/8580178ec763f889106962b5993ea0826bda29d6))
* **entree:** rafale de photos et liste des vins à confirmer ([30ce294](https://github.com/djkix/ma-cave/commit/30ce29480c87131da430666751198a39a452086d))
* **stats:** classement des mieux notés, note et accords dans l'export ([199dca3](https://github.com/djkix/ma-cave/commit/199dca3175363cdfc39c8d9b475ebb7f47b370db))
* **vision:** lecture de plusieurs étiquettes en un seul appel ([46c5583](https://github.com/djkix/ma-cave/commit/46c5583f4fab8ec8d2dd7f7e7fdd94e61c2e168e))


### Corrections

* **accords:** « Régénérer », raison de l'attente et relance possible ([496961c](https://github.com/djkix/ma-cave/commit/496961cb04f9ebffac425dc03ec73a23faaf1dcd))
* **accords:** l'entrée n'attend plus la file d'accords, régénérations simultanées tolérées, erreur de configuration distinguée ([f2a78ca](https://github.com/djkix/ma-cave/commit/f2a78ca2c095ae6e832de985474f36feb82a2ae1))
* **accords:** les accords ne consomment plus le budget des photos ([b2e5159](https://github.com/djkix/ma-cave/commit/b2e5159ea5bb9b6c55eac755765e10c14d6d8b88))
* **entree:** applique l'orientation EXIF avant de réduire la photo ([db586c8](https://github.com/djkix/ma-cave/commit/db586c839bd14b5462b50006d9d9ce26a6466c9f))
* **entree:** consigne de lot cohérente et lot d'une photo en appel simple ([ef75271](https://github.com/djkix/ma-cave/commit/ef752719cab8bc8ea92b35b9c1196a99927fec5d))
* **entree:** écarter demande confirmation, envoi actif partout ([18253fd](https://github.com/djkix/ma-cave/commit/18253fda473416b3122dd67a6e27f821d5ae384b))
* **entree:** messages en français et clé Gemini invalide reportée ([8bba2f6](https://github.com/djkix/ma-cave/commit/8bba2f685b23a2821df982c28ea7fb15b90fcfc8))
* **entree:** pending-review exclut les photos écartées ([002bf7f](https://github.com/djkix/ma-cave/commit/002bf7f04a1ed1595fe15f7dc9a34fd710a08f5a))
* **entree:** reprise des photos bloquées et lot plus robuste ([ac86780](https://github.com/djkix/ma-cave/commit/ac867803aca582718193614bcf92772006eae751))
* **stats:** ne souligne plus le nombre des barres d'apogée cliquables ([c3c6c34](https://github.com/djkix/ma-cave/commit/c3c6c348ab81869aa81c457f0f7b15377e78256a))

## [1.6.0](https://github.com/djkix/ma-cave/compare/v1.5.0...v1.6.0) (2026-10-05)

### Résumé

Le lot 4a donne une vue d'ensemble de la cave dans un 5e onglet, *Stats* :
ce qu'elle vaut au prix payé, comment elle se répartit, ce qui reste à boire,
à quel rythme elle se vide et ce qui y domine. Tout est calculé à la lecture,
sans migration ni nouvelle variable d'environnement.

### Fonctionnalités

- **Valeur au prix d'achat** : bouteilles, références et valeur du stock au
  dernier prix d'achat saisi (« sur N des M références » quand des prix
  manquent, « Aucun prix d'achat saisi » quand aucun n'est connu).
- **Répartition** par apogée (les barres *À boire vite*, *Passée* et *Sans
  estimation* ouvrent l'onglet Cave déjà filtré, via `?filtre=priorite` ou
  `?filtre=sans-apogee`), par couleur, par région (8 premières puis
  *Autres*) et par décennie de millésime.
- **Mouvements sur 12 mois** : entrées et sorties par mois à l'heure de
  Paris, annulations et inventaires exclus, rythme moyen de consommation et
  durée de cave qu'il donne.
- **Classements** : les vins les plus bus sur 12 mois, les producteurs les
  plus présents, les bouteilles les plus chères au prix d'achat.
- `GET /api/stats`, ouvert à tout compte actif.

### Corrections

- **Export Excel** : le prix d'une entrée annulée n'est plus retenu comme
  dernier prix d'achat ; l'export et les statistiques donnent la même valeur.

### Détail par commit

### Fonctionnalités

* **cave:** coche un filtre d'apogée depuis l'URL ([01dfac0](https://github.com/djkix/ma-cave/commit/01dfac0d4d15c1bf079957629493a3b55db79e2f))
* **stats:** calcul des statistiques de la cave ([5dd5a55](https://github.com/djkix/ma-cave/commit/5dd5a55185c973dd3cdf474cde2020a61d242d7a))
* **stats:** page Statistiques et onglet Stats ([63c4686](https://github.com/djkix/ma-cave/commit/63c46867c7a4747e44a66dc72639ef554c82bd52))
* **stats:** route GET /api/stats ([b5c04fa](https://github.com/djkix/ma-cave/commit/b5c04fa7a1d22805f8353073f4e524c416fd4c65))


### Corrections

* **export:** ignore le prix d'une entrée annulée, comme les statistiques ([a4c7464](https://github.com/djkix/ma-cave/commit/a4c7464a79b3194b5a6bb59f68c1c2bbb4fd045d))
* **stats:** liens des classements stylés, tests resserrés ([2de6c41](https://github.com/djkix/ma-cave/commit/2de6c415bb647854b56f0ed6fe1b925c77e6da30))

## [1.5.0](https://github.com/djkix/ma-cave/compare/v1.4.1...v1.5.0) (2026-10-05)

### Résumé

La mesure « zéro saisie » du cahier des charges : la part des champs que la
lecture de l'étiquette n'a pas su remplir juste et qu'il a fallu corriger à
la main, sur 90 jours, comparée à l'objectif de 15 %.

### Fonctionnalités

- **Fiche confirmée gardée** : chaque entrée par photo (unitaire ou en mode
  campagne) enregistre la fiche telle que confirmée, et si la lecture était
  affichée à ce moment (migration `20261007000000_zero_saisie`, colonne
  `movement.confirmed_wine`). Les entrées antérieures ne sont pas mesurées.
- **Qualité de la lecture** (Administration, administrateurs) : taux global
  de champs corrigés, nombre d'entrées, badge par rapport à l'objectif, détail
  par champ (producteur, cuvée, appellation, millésime, couleur, format).
  `GET /api/admin/reading-quality`.

### Corrections

- **Entrée par photo** : la fiche se pré-remplit depuis une photo déjà lue
  même quand le flux temps réel se coupe, au lieu de rester vide.

### Détail par commit

### Fonctionnalités

* **admin:** mesure « zéro saisie », part des champs corrigés à la main ([df8de8e](https://github.com/djkix/ma-cave/commit/df8de8ee87516d4e8fe37d130c04e603608d6794))


### Corrections

* **entree:** pré-remplit la fiche d'une photo déjà lue sans attendre le flux ([df8de8e](https://github.com/djkix/ma-cave/commit/df8de8ee87516d4e8fe37d130c04e603608d6794))

## [1.4.1](https://github.com/djkix/ma-cave/compare/v1.4.0...v1.4.1) (2026-10-05)

### Résumé

Le stock affiché ne perd plus de mouvement. La vue `stock_courant` était une
vue matérialisée rafraîchie après chaque mouvement : quand deux mouvements se
croisaient, le second rafraîchissement repartait d'un instantané antérieur à
la validation du premier, qui disparaissait du stock jusqu'au mouvement
suivant. Elle devient une vue simple, calculée à chaque lecture (migration
`20261006000000_stock_vue_simple`). Le stock se recalcule depuis le journal à
la mise à jour : rien à recompter.

### Détail par commit

### Corrections

* **stock:** le stock ne perd plus un mouvement quand deux se croisent ([bd7cb9c](https://github.com/djkix/ma-cave/commit/bd7cb9cdea6fca218785d6014c54d66462c8e116))

## [1.4.0](https://github.com/djkix/ma-cave/compare/v1.3.0...v1.4.0) (2026-10-05)

### Résumé

Le lot 3a montre les vins à boire en priorité : ceux dont l'apogée se
termine au plus tard l'an prochain, la fin la plus proche en premier. Les vins
sans estimation ne sont pas oubliés, ils ont leur propre filtre. Ni migration
ni nouvelle variable d'environnement.

### Fonctionnalités

- **Onglet Cave** : case *À boire en priorité* (apogée passée, dernière année
  ou fin l'an prochain ; tri par fin d'apogée puis producteur ; une correction
  manuelle compte) et case *Sans apogée* (vins non millésimés, d'appellation
  non reconnue ou de garde inconnue). Les deux s'excluent et se combinent avec
  la recherche, la couleur et les vins épuisés.
- **Bandeau** « N vins sans apogée estimée » sous *À boire en priorité*, avec
  *À compléter* qui bascule sur *Sans apogée* ; un échec du comptage
  s'affiche au lieu de passer pour « aucun ».
- **Export Excel** : case *Seulement les vins à boire en priorité* dans le
  Journal, même règle et même ordre ; paramètres de l'export validés avec des
  messages en français.
- **API** : `GET /api/cave?drinkSoon=true`, `GET /api/cave?noApogee=true`
  (les deux ensemble : `400`), `GET /api/export.xlsx?drinkSoon=true`.

### Détail par commit


### Fonctionnalités

* **cave:** filtre « à boire en priorité » et « sans apogée », export filtré ([76370f1](https://github.com/djkix/ma-cave/commit/76370f156418c7b2d714b784d55268416d2e069f))


### Corrections

* **cave:** valide l'export par schéma et signale l'échec du comptage ([c172dc4](https://github.com/djkix/ma-cave/commit/c172dc4282a68eaa09c0acfec24a1e65406d6733))

## [1.3.0](https://github.com/djkix/ma-cave/compare/v1.2.0...v1.3.0) (2026-10-04)

### Résumé

Le lot 2b estime l'apogée de chaque vin millésimé par des règles — garde de
l'appellation, cas des rosés, ajustements par appellation et par couleur,
qualité du millésime — recalculées à chaque lecture, jamais stockées. Une
correction manuelle par vin reste toujours prioritaire.

### Fonctionnalités

- **Estimation par règles** : fourchette `[millésime + garde min × f ;
  millésime + garde max × f]`, garde choisie par priorité (ajustement
  appellation + couleur, rosé 1-3 ans, ajustement appellation entière, garde du
  référentiel), facteur `f` selon la qualité du millésime (grand 1,2, moyen
  1,0, faible 0,85 ; un millésime non qualifié compte pour moyen).
- **Fiche vin** : bloc Apogée (fourchette, badge de confiance, statut « Trop
  jeune », « À boire », « À boire vite » ou « Apogée passée »), message et
  saisie manuelle proposée quand aucune estimation n'est possible (non
  millésimé, appellation non reconnue, garde inconnue), *Corriger* (deux
  années, toujours prioritaire sur les règles) et *Revenir à l'estimation*.
- **Onglet Cave** : mention courte par ligne (« À boire 2024-2036 », « Trop
  jeune (2027) », « À boire vite », « Apogée passée »).
- **Administration** (réservée aux administrateurs) : qualité des millésimes
  par région, gardes ajustables par appellation (toutes couleurs ou une
  couleur), retrait possible, effet immédiat sur toutes les fiches ; l'écran
  des gardes rappelle que les rosés se gardent 1 à 3 ans sauf ajustement
  « Rosé », et qu'un ajustement « Toutes couleurs » ne s'applique pas à eux.
- **Export Excel** : colonnes *Apogée min*, *Apogée max*, *Confiance* dans la
  feuille `Stock`, mise en évidence des lignes dont l'apogée est passée.
- **Migration** `20261005000000_lot2b_apogee` : tables `vintage_quality` et
  `guard_override`, avec deux index uniques partiels écrits à la main
  (`idx_guard_override_all_colors`, `idx_guard_override_color`) pour que le
  référentiel, rechargé à chaque démarrage de l'api, n'écrase jamais les
  ajustements de garde.

### Détail par commit

### Fonctionnalités

* **apogee:** administrer la qualité des millésimes et les gardes ([151848a](https://github.com/djkix/ma-cave/commit/151848a28a7b69f2733d1edf360c16a9b2a31b34))
* **apogee:** administrer la qualité des millésimes et les gardes ([5d651a1](https://github.com/djkix/ma-cave/commit/5d651a10942070e58c600ec678dd9589ad9ca052))
* **apogee:** apogée dans la liste et la fiche, correction manuelle par vin ([9ecafb8](https://github.com/djkix/ma-cave/commit/9ecafb8e6703287ef6c656000834a02a68981b8d))
* **apogee:** apogée et confiance dans l'export, apogées passées mises en évidence ([aa9e743](https://github.com/djkix/ma-cave/commit/aa9e743272368fc046e135034495a4c1fe3b37ce))
* **apogee:** estimer la fourchette d'apogée par règles ([ac1e55f](https://github.com/djkix/ma-cave/commit/ac1e55fe35f006e5cad2bcb80808d25291955945))
* **apogee:** fourchette, confiance et correction sur la fiche, mention dans la cave ([84160d3](https://github.com/djkix/ma-cave/commit/84160d3430b4af99319c76f4a82f93efdac128ff))
* **apogee:** tables des règles de garde et de qualité des millésimes ([7dbdd3f](https://github.com/djkix/ma-cave/commit/7dbdd3fd1006de0bb3d0b3dca4f1d775f7a47749))


### Corrections

* **apogee:** corrige cinq points de la revue finale du lot 2b ([f887075](https://github.com/djkix/ma-cave/commit/f88707537a7bbe5cc911ace2d4841a4c47424037))

## [1.2.0](https://github.com/djkix/ma-cave/compare/v1.1.2...v1.2.0) (2026-10-04)

### Résumé

Le lot 2a boucle le cycle du stock : on peut désormais sortir ce qu'on a
rentré, par la liste ou par photo, et corriger le stock par un inventaire
physique.

### Fonctionnalités

- **Onglet Cave** : vins en stock avec vignette (photo de l'entrée, ou un
  pictogramme de bouteille à défaut), domaine, cuvée, appellation, millésime,
  couleur, quantité ; recherche insensible aux accents et à la casse, filtre
  par couleur, option « Vins épuisés » masquée par défaut, pré-remplissage de
  la recherche via `?q=`.
- **Fiche vin** : photo de référence (première entrée), stock, 10 derniers
  mouvements.
- **Sortie par la liste** : sélecteur de quantité borné par le stock, message
  « Sorti — il en reste N » qui survit au rafraîchissement du stock (y compris
  pour la dernière bouteille), *Annuler*.
- **Inventaire physique** (« Corriger le stock ») : écart annoncé avant
  d'enregistrer (« −2 bouteilles », « Stock déjà juste »), mouvement `ADJUST`
  daté.
- **Sortie par photo** (accueil et onglet Sortie) : reconnaissance restreinte
  aux vins en stock (domaine/cuvée/appellation, millésime pesant fortement),
  confirmation directe pour un candidat clair, choix sur 1 à 4 vignettes avec
  le millésime en gros sinon, retour en arrière via « Choisir un autre
  millésime », « Ce vin n'est pas dans la cave » avec recherche pré-remplie ou
  entrée du vin, « Réessayer l'envoi » si la photo ne part pas, repli sur
  « Chercher dans la cave » en cas d'échec immédiat ou au bout de 12 s.
- **Photos de sortie jamais reportées** : deux tentatives à 3 s d'intervalle
  puis abandon, exclues de la revue groupée, du bandeau « en attente
  d'analyse » et de la remise en file au démarrage du worker.
- **Migration** `20261004000000_lot2a_sortie` : purpose entrée/sortie des
  photos, verrou du déclencheur, index une sortie par photo, rétro-remplissage
  de la photo de référence de chaque vin depuis sa première entrée.

### Corrections

- **Stock jamais négatif, même sous concurrence** : le déclencheur
  verrouillait la ligne du mouvement mais pas celle du vin — deux sorties
  simultanées de la dernière bouteille passaient toutes les deux. Il
  verrouille désormais la ligne du vin avant de vérifier le stock.
- **Photo de sortie réutilisée** : une photo dont la sortie a été annulée
  sort désormais vraiment le vin choisi ensuite (même photo, autre
  millésime) ; auparavant l'écran annonçait « Sorti » sans rien débiter. Une
  photo qui a déjà sorti un autre vin, sans annulation, est refusée en clair
  (« Cette photo a déjà servi à sortir un autre vin — annulez d'abord cette
  sortie »), et « Choisir un autre millésime » disparaît une fois la sortie
  faite.
- **« Déjà sortie »** : quand le serveur rejoue une sortie déjà écrite (double
  tap, même photo), l'écran dit « Déjà sortie — il en reste N » au lieu de
  « Sorti », et garde *Annuler*.
- **Résultat conservé après la dernière bouteille** : revenir sur
  l'application après avoir sorti la dernière bouteille d'un vin reconnu par
  photo n'efface plus le résultat ni *Annuler* au profit de « Ce vin n'est pas
  dans la cave ».
- **Format sur les vignettes** : chaque candidat affiche son format
  (« 150 cl ») sous le millésime, pour distinguer bouteille et magnum.
- **Inventaire borné** : un compte au-delà de 100 000 bouteilles est refusé
  (« Nombre de bouteilles trop élevé ») au lieu de provoquer une erreur
  serveur.
- **Photo d'entrée identique à une ancienne photo de sortie** : envoyée en
  entrée, elle redevient une photo d'entrée (si elle n'a servi à aucun
  mouvement) et apparaît dans la revue groupée au lieu de rester invisible.

### Détail par commit

### Fonctionnalités

* **cave:** fiche vin, sortie par la liste et inventaire physique ([690fff1](https://github.com/djkix/ma-cave/commit/690fff1fdb980f28f75a10b205529a03b0fa70db))
* **cave:** liste, fiche vin, inventaire et candidats de sortie ([5f78f57](https://github.com/djkix/ma-cave/commit/5f78f5712685db7c45e3d3b82bd270e8fa1c5e74))
* **cave:** onglet Cave avec recherche, filtre et vignettes ([ab8c546](https://github.com/djkix/ma-cave/commit/ab8c5465904ddba59b1b87b6a80187d3bd3f2f7b))
* **photos:** photos de sortie, file courte et tenues hors de la revue ([45f3808](https://github.com/djkix/ma-cave/commit/45f3808dff8b227cb9df65f12e677ca803aa8749))
* **sortie:** classer les vins en stock face à l'étiquette lue ([55c210a](https://github.com/djkix/ma-cave/commit/55c210aaf23ec3861f8a92204dc8ff9707786dcc))
* **sortie:** sortie de stock, inventaire physique et photo de référence ([15bb07f](https://github.com/djkix/ma-cave/commit/15bb07f90c0f8d0d5c12b0b954c5ade47fa821e6))
* **sortie:** sortie par photo avec choix sur vignettes et repli sur la cave ([19b0a53](https://github.com/djkix/ma-cave/commit/19b0a536104cc37fddf162df2efe9ddb5d0367f2))


### Corrections

* **cave:** conserver le résultat de la sortie après le rafraîchissement du stock ([c38722d](https://github.com/djkix/ma-cave/commit/c38722d92f97215597e4f01c54f4254327b627bb))
* **cave:** couleur affichée par ligne, vignette jamais cassée au chargement ([14a474c](https://github.com/djkix/ma-cave/commit/14a474c5c020351d8e430099898c8452eed8ae9f))
* **photos:** rendre à l'entrée une photo de sortie inutilisée envoyée à nouveau en entrée ([4c63708](https://github.com/djkix/ma-cave/commit/4c637082f04308c921c790bc54292e8643db8108))
* **sortie:** photo réutilisée, « Déjà sortie », résultat figé, format et inventaire borné ([10c1f2a](https://github.com/djkix/ma-cave/commit/10c1f2ac84bb44745201727c6c05ae5f8733a348))
* **sortie:** réessayer l'envoi de la photo et revenir sur le choix du millésime ([4711ecc](https://github.com/djkix/ma-cave/commit/4711ecc8f81a921b5e6576b2568b570989015f62))
* **sortie:** verrou déterministe testé, messages en français, clés protégées ([9976b59](https://github.com/djkix/ma-cave/commit/9976b591bdcb002aa309ceef6f0cd22de2350312))
* **stock:** verrouiller le vin avant de vérifier le stock, une sortie par photo ([33c05d3](https://github.com/djkix/ma-cave/commit/33c05d3fb7df19cdbf9e41e871dbc96883efade2))

## [1.1.2](https://github.com/djkix/ma-cave/compare/v1.1.1...v1.1.2) (2026-10-03)

### Résumé

Version de documentation uniquement, sans changement de code : réunion des
sections du changelog de la 1.1.1. Elle a mis en évidence une boucle — chaque
mise à jour de la documentation ouvrait une nouvelle demande de version vide.
Depuis, seuls les commits de fonctionnalité (`feat`), de correction (`fix`) et
de performance (`perf`) déclenchent une version ; la documentation,
l'intégration continue et la maintenance sont décrites dans le résumé rédigé
quand elles comptent.

### Détail par commit

### Documentation

* une seule section 1.1.1, résumé rédigé puis détail par commit ([582a2ec](https://github.com/djkix/ma-cave/commit/582a2eca5a801b9dcc6f0486b088ed8662e3bf8a))

## [1.1.1](https://github.com/djkix/ma-cave/compare/v1.1.0...v1.1.1) (2026-10-03)

### Résumé

Version corrective. La sauvegarde de la base n'avait jamais tourné en
production : la stack, créée dans Dockge à partir du seul YAML, montait un
script absent de l'hôte, et le conteneur redémarrait en boucle sans produire de
dump. La stack est désormais autonome et l'intégration continue le vérifie à
chaque commit. La publication des images est aussi fiabilisée.

### Corrections

- **La sauvegarde de la base n'avait jamais tourné en production.** Le service
  `db-backup` montait `./ops/pg_backup.sh` depuis l'hôte, alors que la stack est
  créée dans Dockge à partir du seul `docker-compose.yml`, sans cloner le dépôt.
  Docker a donc créé un dossier vide à la place du script ; `/bin/sh` n'y
  exécutait rien, sortait avec le code 0, et `restart: unless-stopped` relançait
  le conteneur en boucle — près de 6 000 redémarrages, sans un seul dump. Le
  script est désormais écrit dans le YAML lui-même, la stack n'a plus besoin
  d'aucun fichier du dépôt, et le conteneur annonce son réglage au démarrage puis
  chaque dump écrit dans ses logs.
- **Documentation de déploiement alignée sur Dockge** : création de la stack par
  collage du YAML (ou téléchargement du seul fichier), chemin
  `/opt/stacks/ma-cave`, mise à jour sans `git pull`, et commande de
  vérification de la sauvegarde.

### Intégration continue

- **Stack autonome vérifiée à chaque commit** : un job démarre `postgres` et
  `db-backup` dans un dossier qui ne contient que le `docker-compose.yml` et le
  `.env`, comme Dockge, et exige un vrai dump PostgreSQL et un conteneur toujours
  vivant sans redémarrage. Ce job échouait contre l'ancien YAML.
- **Publication des images fiabilisée** : la référence Git fait désormais partie
  du groupe de concurrence de la construction des images. Sans cela, la
  construction de l'image taguée d'une publication et celle de `latest` sur
  `main` se disputaient la même file d'attente — un seul travail peut y
  patienter, un troisième pousse celui en attente à l'annulation. C'est ce qui a
  laissé l'image `ma-cave-web:1.1.0` manquante à la publication de la 1.1.0
  (l'api, elle, était déjà publiée) ; elle a été republiée à la main.

### Détail par commit

### Corrections

* **sauvegarde:** stack autonome, sans fichier du dépôt à côté du YAML ([#4](https://github.com/djkix/ma-cave/issues/4)) ([1a18c88](https://github.com/djkix/ma-cave/commit/1a18c886d938d30c455a8f0e9d053aedbd805776))


### Documentation

* une seule section 1.1.0, résumé rédigé puis détail par commit ([994f6da](https://github.com/djkix/ma-cave/commit/994f6daea71c398efe2b69696840b02c502a7cd0))


### Intégration continue

* isoler par référence la file de construction des images ([e450cd9](https://github.com/djkix/ma-cave/commit/e450cd9ea883c777bc590aa121efe7271319e01c))

## [1.1.0](https://github.com/djkix/ma-cave/compare/v1.0.0...v1.1.0) (2026-09-21)

### Résumé

Analyse des photos différée et jamais bloquante. En production, deux premiers
scans ont échoué sur un `503 Service Unavailable` de l'API Gemini (« This model
is currently experiencing high demand ») : le worker ne retentait que trois fois
en six secondes, les trois tentatives tombaient dans la même vague de
congestion, et la photo passait en échec définitif. L'image restait stockée sur
le volume Docker mais n'apparaissait plus nulle part, la revue groupée ne
listant que les analyses terminées.

### Fonctionnalités

- **Report au lieu de l'échec** : une indisponibilité passagère (429, 500, 502,
  503, 504, coupure réseau, plafond mensuel atteint) remet la photo en attente
  avec un motif lisible, au lieu de la marquer en échec.
- **Réessais patients** : délai exponentiel de 30 s à 15 minutes, sur environ
  1 000 tentatives, là où l'ancienne politique abandonnait au bout de six
  secondes.
- **Échec immédiat des erreurs définitives** : une sortie de modèle
  inexploitable ou une clé d'API invalide coupe la file tout de suite
  (`UnrecoverableError`) et propose la saisie manuelle, sans occuper la file
  pendant des jours.
- **Reprise au démarrage du worker** : les photos en attente dont le travail a
  disparu avec Redis sont remises en file. Un redémarrage de la pile ne laisse
  plus de photo stockée sans personne pour l'analyser.
- **Compteur d'attente** : bandeau « N photos en attente d'analyse » avec le
  motif du dernier report, sur l'accueil et dans la revue groupée.
- **Écran d'entrée unitaire non bloquant** : au bout de vingt secondes, ou dès
  que le worker signale un report, l'écran annonce « Analyse reportée », explique
  que la photo est enregistrée, et propose de partir ou de saisir à la main. Une
  coupure du flux d'événements affiche désormais ce report plutôt qu'un échec de
  lecture, puisque l'analyse continue côté serveur.
- **Version affichée en permanence** : en haut à droite de chaque écran et sur
  l'écran de connexion. `VITE_APP_VERSION` était déjà injectée dans l'image web
  par l'intégration continue, mais n'était affichée nulle part. Une image
  `latest` construite depuis `main` affiche désormais la version suivie de
  l'empreinte du commit (`1.0.0+ab12cd3`), pour ne pas faire passer des
  changements non publiés pour la dernière version publiée.

### Corrections

- Les photos déjà en échec pour une raison passagère sont remises en attente par
  la migration `20260925000000_photo_deferred_retry`, puis reprises
  automatiquement au démarrage suivant du worker : les deux bouteilles perdues
  lors de l'incident sont récupérées sans action manuelle.

### Détail par commit

### Fonctionnalités

* **analyse:** reporter l'analyse au lieu d'abandonner la photo ([b776bc3](https://github.com/djkix/ma-cave/commit/b776bc38b5e062169d8c7d0fecbb3012927d438e))
* **interface:** afficher la version sur chaque écran ([81d0bd8](https://github.com/djkix/ma-cave/commit/81d0bd8632871ffab9bd0ac5358985824e0faaef))


### Documentation

* une seule section 1.0.0, résumé rédigé puis détail par commit ([77e7ccc](https://github.com/djkix/ma-cave/commit/77e7ccc1fa9fe439379537a8b2f409cfff5f32b3))

## 1.0.0 (2026-09-21)

### Résumé

Première version déployable : lot 0 (socle) et lot 1 (entrée de stock par photo)
du cahier des charges, plus l'inscription libre et l'espace d'administration.

- **Socle auto-hébergé** : pile Docker Compose (`web`, `api`, `worker`,
  `postgres`, `redis`, `db-backup`), un seul port publié derrière Nginx Proxy
  Manager, secrets en `.env`, images publiées sur GHCR par l'intégration
  continue.
- **Comptes** : connexion Google OpenID Connect limitée aux scopes `openid`,
  `email` et `profile`, identité fondée sur le `sub` Google, sessions serveur en
  Redis (cookie `HttpOnly`, `Secure`, `SameSite=Lax`), compte local de secours à
  mot de passe argon2. L'inscription est libre : tout compte Google obtient un
  accès complet immédiat.
- **Administration** (`/admin`) : liste des comptes, blocage et réactivation,
  promotion et retrait des droits. `ADMIN_EMAILS` est un plancher garanti,
  jamais un plafond — une adresse qui y figure reste administratrice et ne peut
  être ni bloquée ni rétrogradée depuis l'interface (seul le `.env` le peut),
  tandis qu'une promotion accordée depuis l'interface à un compte absent de la
  variable est durable. Un administrateur ne peut pas modifier son propre compte.
- **Entrée de stock par photo** : capture par l'appareil photo natif,
  normalisation de l'image (redressement EXIF, JPEG qualité 85, largeur maximale
  1600 px, métadonnées GPS supprimées), extraction par Gemini en JSON strict avec
  un score de confiance par champ, recalage sur un référentiel de 145 AOC
  (recherche floue `pg_trgm`), dédoublonnage des références par clé de matching
  normalisée, écran de confirmation entièrement éditable, sélecteur de quantité
  1 · 6 · 12 · 18 avec présélection du nombre de cols lu sur le carton.
- **Mode campagne** : prise de vue en rafale sans confirmation unitaire, puis
  revue groupée des fiches extraites triées par confiance croissante, validation
  en masse et signalement des fiches incomplètes.
- **File hors ligne** : photos mises en attente dans le navigateur (20 photos ou
  50 Mo), envoi au retour au premier plan, au retour du réseau et toutes les
  minutes tant que l'application est ouverte ; compteur toujours visible.
- **Journal** : 20 derniers mouvements avec annulation en un tap, qui écrit un
  mouvement inverse plutôt que de supprimer quoi que ce soit.
- **Export Excel** : classeur `.xlsx` régénéré intégralement à la demande, trois
  feuilles (`Stock`, `Mouvements`, `Référence`), filtre optionnel par couleur.
- **PWA** : installable sur l'écran d'accueil iOS et Android, jeu de tokens de
  design « Ma Cave », aucune ressource `/api/` mise en cache par le
  service worker.

### Sécurité

- Le contrôle d'accès porte sur le statut du compte (`ACTIVE` / `BLOCKED`) et
  non plus sur une liste blanche d'adresses : la table `allowed_email` n'est plus
  lue par l'authentification (elle reste en base, sans suppression).
- Un blocage coupe la session en cours dès la requête suivante, et pas seulement
  à la prochaine connexion ; côté web, l'utilisateur est renvoyé sur l'écran de
  connexion au lieu de voir un faux message « serveur injoignable ».
- L'API d'administration n'expose jamais `passwordHash` (hachage argon2 du
  compte de secours) ni `googleSub` : la projection des champs est explicite.
- Limitation de débit sur l'envoi de photos (30/min) et sur la connexion locale
  (5/min).

### Intégrité des données

- Le stock est un journal en ajout seul : aucune colonne de quantité mutable, le
  stock est la somme des mouvements exposée par une vue matérialisée.
- Le stock ne peut jamais devenir négatif (contrainte vérifiée en base).
- Idempotence de bout en bout : empreinte de contenu par photo, clé
  d'idempotence par mouvement, un seul mouvement d'entrée par photo, et
  récupération propre en cas de soumission concurrente.
- Une annulation ne peut être faite qu'une fois, et une annulation n'est pas
  elle-même annulable.
- La sortie brute du modèle de vision est conservée telle quelle, pour pouvoir
  rejouer une extraction si le prompt évolue.

### Exploitation

- Sauvegardes quotidiennes `pg_dump --clean --if-exists` compressées avec
  rotation : le nom définitif n'apparaît qu'après un dump et une compression
  réussis, donc jamais de fichier tronqué.
- Plafond mensuel de dépense pour l'API de vision, au-delà duquel l'extraction
  est refusée et la saisie manuelle prend le relais.

### Corrections apportées lors de la première mise en service

- **Moteurs Prisma incompatibles** : `node:22-alpine` fournit OpenSSL 3, mais
  Prisma installait le moteur lié à OpenSSL 1.1 ; l'api et le worker mouraient au
  démarrage sur `libssl.so.1.1: No such file or directory`. Le bon `binaryTarget`
  est désormais déclaré et le build échoue immédiatement si les moteurs ne se
  chargent pas.
- **Cookie de session jamais posé derrière le proxy** : le nginx interne
  réécrivait `X-Forwarded-Proto` en `http`, ce qui faisait refuser le cookie
  `Secure` par la session et bouclait la connexion. L'en-tête reçu de Nginx Proxy
  Manager est maintenant relayé tel quel.
- **Démarrage impossible avec un `.env` d'exemple** : les variables de compte de
  secours vides faisaient échouer la validation d'environnement.
- **Tests verts en local et rouges en intégration continue** : `ADMIN_EMAILS`
  était lu depuis l'environnement mémoïsé, la valeur du job écrasait donc celle
  des tests ; et le test du générateur de tokens était appelé par répertoire, ce
  que Node 22 ne sait pas faire.

### Détail par commit

### Fonctionnalités

* **admin:** espace d'administration des comptes ([0a9a5d5](https://github.com/djkix/ma-cave/commit/0a9a5d5c45e790fe8ee8bdce112075e71c8d1706))
* **appellations:** INAO referential seed and pg_trgm fuzzy resolution ([af6124c](https://github.com/djkix/ma-cave/commit/af6124c5737f83799e525cdf45bf3358a4a8ff70))
* **auth:** Google OIDC with e-mail whitelist, Redis sessions and argon2 break-glass login ([232a912](https://github.com/djkix/ma-cave/commit/232a91212eb9cc8c6389af0dc88969f6710484fe))
* **auth:** inscription libre, accès immédiat, blocage de compte ([cd38a07](https://github.com/djkix/ma-cave/commit/cd38a07aeb0f7cc2648ba38d07422696a8c61637))
* **db:** Prisma schema, pg_trgm, no-negative-stock trigger and stock_courant view ([096afef](https://github.com/djkix/ma-cave/commit/096afef85e25d3ea02af8bf5e2d0fb363d025217))
* **export:** on-demand Excel workbook (Stock, Mouvements, Référence) ([4526c09](https://github.com/djkix/ma-cave/commit/4526c093ea6690b126fceddac78166ee3233b5bf))
* **movements:** confirmed IN movements with idempotency, inverse-movement cancel and history ([8289f12](https://github.com/djkix/ma-cave/commit/8289f123ab5288729d957c33b0d3e107691d9ff0))
* **ops:** Docker Compose stack, Dockerfiles, backup sidecar and env template ([2f9e20b](https://github.com/djkix/ma-cave/commit/2f9e20b5b3f100dca652bc83ead40caff6bc5d40))
* **photos:** upload, sharp normalization, content-hash dedup and local storage ([abfb8cf](https://github.com/djkix/ma-cave/commit/abfb8cf698a20b6d755ff19d7c5fc7ed10016739))
* **queue:** BullMQ extraction worker with monthly vision cap and SSE result stream ([5e4b3f5](https://github.com/djkix/ma-cave/commit/5e4b3f55a6fbab00977e0133a9e66dfbe6ba5502))
* **vision:** VisionProvider contract, strict JSON schema and Gemini implementation ([9276977](https://github.com/djkix/ma-cave/commit/927697786624a0eefb53f13729126d4ae83a69ce))
* **web:** campaign mode with burst capture and grouped review ([4292311](https://github.com/djkix/ma-cave/commit/4292311aaa1795490101fa1718c59a969835a07c))
* **web:** Ma Cave design tokens, base styles and confirmation-screen components ([3a8182e](https://github.com/djkix/ma-cave/commit/3a8182ef03bfca84ec6c48ce0c6186ffc6454e11))
* **web:** IndexedDB offline photo queue with foreground flush and visible counter ([80787ca](https://github.com/djkix/ma-cave/commit/80787ca97baa4d2488ee3d457b4cd03154a7ddb8))
* **web:** installable PWA shell with login, gated home and bottom navigation ([585c7ea](https://github.com/djkix/ma-cave/commit/585c7ea91f0d8bfdc6c26ae8ae8c18cf09c04cb0))
* **web:** journal with one-tap cancel and Excel export button ([3126612](https://github.com/djkix/ma-cave/commit/31266127522960624918c81f10742acf07c85b7b))
* **web:** photo capture, live extraction wait and confirmed stock-entry screen ([259b549](https://github.com/djkix/ma-cave/commit/259b5493d406fa96a2d39fea0140bf64840d66f2))
* **wines:** normalized match key and dedup against the appellation referential ([ed308cd](https://github.com/djkix/ma-cave/commit/ed308cd2be8a7a4dc4848ff8e13c140d7db5cc3e))


### Corrections

* **admin:** ne jamais exposer passwordHash/googleSub, ADMIN_EMAILS plancher ([04d449c](https://github.com/djkix/ma-cave/commit/04d449ca718e8bf93980951915508f68582faa4b))
* **api:** boot with an empty .env, rate-limit the costly routes, one IN per photo ([4c596f3](https://github.com/djkix/ma-cave/commit/4c596f386e73904809dd40382f3e52e195b28a44))
* **auth:** link Google sub to an existing local account, propagate logout errors, log Redis errors ([7f22482](https://github.com/djkix/ma-cave/commit/7f2248208e3188c7dfc38e18f0b512fb25362a97))
* **auth:** lire ADMIN_EMAILS à l'appel, pas depuis le cache d'environnement ([e1e506b](https://github.com/djkix/ma-cave/commit/e1e506b024f73256ca8a2098c7a2e229bfaffeb5))
* **auth:** rediriger un compte bloqué en session ouverte, aligner local-login ([938d99b](https://github.com/djkix/ma-cave/commit/938d99bc8f258c7ec8d0f842d6a4271b3c067a1a))
* **ci:** least-privilege permissions for the release job ([2da50c7](https://github.com/djkix/ma-cave/commit/2da50c771cf4e5ff9f5381387e1dc4ceb5c8f138))
* **ci:** run the token-generator test by file path ([a140da1](https://github.com/djkix/ma-cave/commit/a140da11b23f1992ff67bf47941f3d985ef88f42))
* **deploy:** preserve the upstream X-Forwarded-Proto and never publish a truncated dump ([538243a](https://github.com/djkix/ma-cave/commit/538243a42cb020342e9bf1bbd741fe9a4dde4450))
* **docker:** charger les moteurs Prisma compilés pour OpenSSL 3 ([2fa5c50](https://github.com/djkix/ma-cave/commit/2fa5c5088a55d081b2c408fc3c13fe1792912f02))
* **export:** auto-filter on the Référence sheet, purchase price from IN movements only ([0892d63](https://github.com/djkix/ma-cave/commit/0892d630ba022b3994c7477a9af4b75d7f173291))
* **movements:** make replays and cancels safe under concurrency, validate the cancel body ([3048aad](https://github.com/djkix/ma-cave/commit/3048aadeb445d5bd23d498996db449a192e6dde3))
* **photos:** recover from concurrent duplicate uploads, reject unreadable images with a 400, drop HEIC ([a04488e](https://github.com/djkix/ma-cave/commit/a04488e4082833f3cdecd628a4374f7aa242d612))
* **queue:** keep the api alive on SSE errors, fail only on the last attempt, roll back photos the queue cannot accept ([fde0026](https://github.com/djkix/ma-cave/commit/fde0026a21c6865fcc4987ea650e5f9034a23ab7))
* **web:** campaign review surfaces bulk errors and incomplete rows; drop dead camera re-open; tolerate unparseable extractions ([f18f781](https://github.com/djkix/ma-cave/commit/f18f781eb1d640fdafe29fe520147b778f4040ad))
* **web:** controlled EditableField, blur-committed free quantity, spacing token in QuantityPicker ([7f23421](https://github.com/djkix/ma-cave/commit/7f23421f553c7db38fc0216b096ce8a5f84a7bb9))
* **web:** keep retryable uploads, explain a refused login, never leave a dead screen ([e48fb9a](https://github.com/djkix/ma-cave/commit/e48fb9a862eebf03787d3706c888d5ff7cce1cc3))
* **web:** never-cache /api/ in the service worker and preserve JSON Content-Type with custom headers ([b3c36bb](https://github.com/djkix/ma-cave/commit/b3c36bb52612b5b38da1866ce023792ffacef00a))
* **web:** resilient confirmation page (fetch errors, DONE prefill, no SSE leak, single submit); validate photo id on the image route ([b48414d](https://github.com/djkix/ma-cave/commit/b48414d25a202f47a6f9a5e305c9b10b491ffd9c))
* **web:** stable foreground flush triggers, skip deterministically rejected photos, test the queue hook and capture page ([6fbac09](https://github.com/djkix/ma-cave/commit/6fbac098643b267879e9066ce3bdc34e50405658))
* **wines:** resolve concurrent-create races and stop merging producers on connector words ([fd02764](https://github.com/djkix/ma-cave/commit/fd0276461e0660db7eedd0f7044872ec75ba4cf8))


### Documentation

* cahier des charges et spec de design Lot 0+1 ([fc5dad5](https://github.com/djkix/ma-cave/commit/fc5dad5febda80387da693f70c2bde8db11d49e4))
* document the lot 1 limits, the break-glass account and the restore ([4060fea](https://github.com/djkix/ma-cave/commit/4060fea7ea31405cea7403ba2b7747c36d6d42e4))
* inscription libre et espace d'administration ([8f53626](https://github.com/djkix/ma-cave/commit/8f53626d66e2a0dee9e47fccc42fe1fbd7c8e200))
* plan d'implémentation Lot 0+1 (18 tâches) ([047c009](https://github.com/djkix/ma-cave/commit/047c0096d5e837fbfbf8364249462703f9b1c090))
* README détaillé, changelog en français et domaine réel ([f3335cf](https://github.com/djkix/ma-cave/commit/f3335cfbdde1da7787fc48e867005d8872d44135))
* sémantique plancher d'ADMIN_EMAILS et correctifs de revue ([ac49d71](https://github.com/djkix/ma-cave/commit/ac49d71210f2381fe302abaf78beaed2e323e793))


### Tests

* **api:** HTTP smoke spec over the real AppModule ([24f5230](https://github.com/djkix/ma-cave/commit/24f5230939258d3f2ec4881503ea166fd1237682))


### Intégration continue

* **api:** type-check, build and run the HTTP spec against Postgres and Redis ([cd20929](https://github.com/djkix/ma-cave/commit/cd20929d3c707912d472028cf39829bd18a92a58))
* lint/test pipeline, GHCR image publishing and release-please ([1b88a93](https://github.com/djkix/ma-cave/commit/1b88a938f4699ef8e65300cc1bb1177acf9f4982))


### Divers

* ignore SDD workspace ([88c65b7](https://github.com/djkix/ma-cave/commit/88c65b7ce71658f2412bcb7a4c403309cb4c1e62))
* scaffold api (NestJS) and web (Vite PWA) skeletons with smoke tests ([bef36bf](https://github.com/djkix/ma-cave/commit/bef36bfb3e2795ea36da0789c409bb9d8ba8d28b))
