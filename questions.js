// Chaque bloc complète un sujet. La première proposition est la réponse expliquée.
const complements=[
`Simplifie 18/24.|3/4|2/3|9/14|Divise le numérateur et le dénominateur par 6.
Quelle est la plus grande fraction ?|5/6|3/4|2/3|Sur 12, les numérateurs sont 10, 9 et 8.
Calcule 2/5 × 3/4.|3/10|5/9|6/9|On obtient 6/20, soit 3/10.
Il reste 3 parts d’une tarte découpée en 8 parts égales. Quelle fraction a été mangée ?|5/8|3/8|8/5|Il manque 8 − 3 = 5 parts sur 8.
Quel nombre décimal représente 7/20 ?|0,35|0,7|3,5|7/20 = 35/100.
Complète 4/7 = …/35.|20|28|16|Le dénominateur est multiplié par 5. Multiplie aussi 4 par 5.`,
`Quel état possède une forme et un volume propres ?|Solide|Liquide|Gazeux|Un solide garde sa forme sans récipient.
Quel état occupe tout l’espace disponible ?|Gazeux|Solide|Liquide|Un gaz se répartit dans le volume disponible.
Comment nomme-t-on le passage d’un gaz à un liquide ?|Liquéfaction|Fusion|Solidification|La vapeur devient liquide.
À la pression atmosphérique normale, à quelle température la glace pure fond-elle ?|0 °C|50 °C|100 °C|La température de fusion de la glace vaut alors 0 °C.
Quelle quantité représente 250 mL ?|0,25 L|2,5 L|0,025 L|Il faut diviser les millilitres par 1 000.
Pourquoi des gouttes apparaissent-elles sur un verre froid ?|La vapeur d’eau de l’air se liquéfie|Le verre fond|L’eau traverse le verre|L’air refroidi au contact du verre peut déposer de l’eau liquide.`,
`Pendant l’inspiration, le volume de la cage thoracique…|Augmente|Diminue|Devient nul|Les mouvements respiratoires agrandissent la cage thoracique.
Quel conduit se divise en deux bronches principales ?|Trachée|Œsophage|Aorte|La trachée conduit l’air vers les bronches.
Quel organe du poisson assure les échanges respiratoires dans l’eau ?|Branchies|Nageoires|Écailles|Les branchies captent le dioxygène dissous.
Chez les insectes, quels conduits acheminent l’air aux organes ?|Trachées|Veines|Nerfs|Les trachées se ramifient en conduits plus fins.
Quand les plantes respirent-elles ?|Jour et nuit|Seulement le jour|Seulement la nuit|La respiration cellulaire peut se poursuivre sans lumière.
On compte 8 respirations en 30 secondes. À rythme constant, combien par minute ?|16|8|24|Une minute contient deux périodes de 30 secondes.`,
`Résous 7x − 3 = 4x + 9.|4|2|−4|3x = 12, donc x = 4.
Résous x/3 + 2 = 7.|15|9|5|x/3 vaut 5. Multiplie par 3.
Résous −2x + 4 = 10.|−3|3|−7|−2x = 6. Divise par −2.
Trois cahiers identiques et un stylo à 4 DH coûtent 25 DH. Prix d’un cahier ?|7 DH|9 DH|21 DH|Les cahiers coûtent ensemble 21 DH.
Combien de solutions possède 2x + 1 = 2x + 3 ?|Aucune|Une seule|Une infinité|Soustraire 2x donnerait 1 = 3.
Quelle égalité est vraie pour x = 3 ?|5x − 1 = 14|4x = 14|x + 5 = 9|5 × 3 − 1 donne 14.`,
`Quel symbole désigne le fer ?|Fe|F|Fr|Le symbole du fer vient de ferrum.
Combien d’atomes d’oxygène contient C₆H₁₂O₆ ?|6|12|24|Lis l’indice qui suit O.
Quelle formule représente le dihydrogène ?|H₂|H₂O|He|Deux atomes d’hydrogène forment une molécule de dihydrogène.
Combien d’éléments différents trouve-t-on dans CH₄ ?|2|4|5|On y voit deux symboles, C et H.
Quelle molécule est constituée d’un seul type d’atome ?|N₂|CO|HCl|N₂ ne contient que des atomes d’azote.
Combien d’atomes au total dans trois molécules de CO₂ ?|9|6|3|Chaque molécule contient trois atomes.`,
`Que désigne l’épicentre ?|Le point en surface à la verticale du foyer|Le centre de la Terre|Une chambre magmatique|Il se situe au-dessus du foyer.
Comment appelle-t-on la plongée d’une plaque sous une autre ?|Subduction|Érosion|Évaporation|La subduction est liée à la convergence des plaques.
Les Andes sont associées à quel phénomène ?|Subduction|Ouverture d’une dorsale|Immobilité des plaques|La plaque de Nazca plonge sous la plaque sud-américaine.
Où se concentrent la plupart des séismes ?|Aux limites des plaques|Au centre de tous les continents|Uniquement aux pôles|Les mouvements relatifs y accumulent des contraintes.
Que devient le magma qui atteint la surface ?|Lave|Argile|Sable|Le magma émis à la surface est appelé lave.
Un déplacement constant de 3 cm par an représente combien en 100 ans ?|3 m|30 m|0,3 m|300 cm correspondent à 3 m.`,
`Un rectangle mesure 9 cm sur 12 cm. Quelle est sa diagonale ?|15 cm|21 cm|18 cm|√(81 + 144) = 15.
Une échelle de 10 m est posée à 6 m du pied d’un mur vertical sur un sol horizontal. Hauteur atteinte ?|8 m|4 m|16 m|√(100 − 36) = 8.
ABC est rectangle en B. Quel côté est l’hypoténuse ?|AC|AB|BC|AC est opposé à l’angle droit.
Un triangle de côtés 4, 5 et 6 cm est-il rectangle ?|Non|Oui, en face du côté de 6 cm|Oui, en face du côté de 5 cm|16 + 25 est différent de 36.
Deux côtés perpendiculaires mesurent 8 et 15 cm. Quelle est l’hypoténuse ?|17 cm|23 cm|19 cm|64 + 225 = 289 = 17².
La diagonale d’un carré mesure 6√2 cm. Quel est son côté ?|6 cm|3 cm|12 cm|La diagonale vaut le côté multiplié par √2.`,
`Quelle unité mesure la résistance électrique ?|Ohm|Volt|Ampère|Le symbole de l’ohm est Ω.
À tension constante, si la résistance double, l’intensité…|Est divisée par deux|Double|Reste constante|I = U/R.
Comment branche-t-on un ampèremètre pour mesurer le courant d’une branche ?|En série dans la branche|En dérivation|Hors du circuit|Le courant mesuré traverse l’appareil.
Que représentent 25 mA ?|0,025 A|0,25 A|2,5 A|Divise par 1 000.
Un conducteur de 2 kΩ est parcouru par 5 mA. Quelle tension mesure-t-on ?|10 V|0,01 V|400 V|2 000 × 0,005 = 10.
Quelle forme a la courbe U en fonction de I pour un conducteur ohmique idéal ?|Droite passant par l’origine|Cercle|Parabole|La tension est proportionnelle à l’intensité.`,
`Quel organe produit la bile ?|Foie|Estomac|Côlon|La bile est produite par le foie.
Quel est le rôle de la mastication ?|Fragmenter les aliments|Absorber le glucose|Produire la bile|Elle facilite l’action des enzymes en augmentant la surface de contact.
La digestion complète des protéines fournit principalement…|Acides aminés|Glucose|Amidon|Les protéines sont des chaînes d’acides aminés.
Quel organe conduit les aliments du pharynx à l’estomac ?|Œsophage|Trachée|Bronche|L’œsophage appartient au tube digestif.
Quel est le rôle principal de la bile dans la digestion ?|Émulsionner les graisses|Transformer les protéines en glucose|Digérer l’amidon|Les petites gouttes de graisse facilitent l’action des lipases.
Qu’est-ce que l’absorption intestinale ?|Le passage des nutriments vers le sang ou la lymphe|La mastication|La déglutition|Les nutriments traversent la paroi intestinale.`,
`Factorise x² − 16.|(x − 4)(x + 4)|(x − 4)²|(x + 8)(x − 2)|Utilise la différence de deux carrés.
Résous 2x − 7 > 5.|x > 6|x < 6|x > −1|Ajoute 7 puis divise par 2.
Simplifie √72.|6√2|8√2|9√2|72 = 36 × 2.
Un sac contient 3 boules rouges et 5 bleues. Probabilité de tirer une rouge au hasard ?|3/8|3/5|5/8|Il y a trois cas favorables sur huit.
Quelle droite passe par (0, 2) et (1, 5) ?|y = 3x + 2|y = 2x + 3|y = 5x|L’ordonnée à l’origine est 2 et la pente vaut 3.
Quelle est la médiane de 2, 4, 6, 8 et 20 ?|6|8|4|La troisième valeur de cette série ordonnée est 6.
Un article à 200 DH bénéficie de 15 % de réduction. Prix final ?|170 DH|185 DH|150 DH|La réduction est de 30 DH.
Un triangle est agrandi à l’échelle 3. Par combien son aire est-elle multipliée ?|9|3|6|L’aire est multipliée par le carré du rapport.`,
`Quelle vitesse vaut 54 km/h en m/s ?|15 m/s|18 m/s|20 m/s|Divise 54 par 3,6.
Deux forces de 8 N et 3 N, sur la même droite et de sens opposés, ont une résultante de…|5 N|11 N|24 N|Soustrais les intensités.
Quel appareil mesure un poids ?|Dynamomètre|Chronomètre|Voltmètre|Le poids est une force.
Une voiture roule à 80 km/h pendant 45 minutes. Distance parcourue ?|60 km|45 km|100 km|45 minutes valent 0,75 heure.
Quelle grandeur reste identique pour un objet transporté de la Terre à la Lune ?|Masse|Poids|Intensité de la pesanteur|La masse de l’objet ne dépend pas du lieu.
Quelle énergie représente 1 kWh en Wh ?|1 000 Wh|100 Wh|10 Wh|Le préfixe kilo signifie mille.
Une résistance de 20 Ω est parcourue par 0,2 A. Quelle tension ?|4 V|100 V|40 V|U = 20 × 0,2.
Comment nomme-t-on un mouvement en ligne droite à vitesse constante ?|Rectiligne uniforme|Circulaire uniforme|Rectiligne accéléré|La trajectoire est droite et la vitesse ne change pas.`,
`Quel organe propulse le sang dans les vaisseaux ?|Cœur|Foie|Poumon|Le muscle cardiaque agit comme une pompe.
Quels vaisseaux conduisent le sang du cœur vers les organes ?|Artères|Veines|Vaisseaux lymphatiques|Une artère transporte le sang en s’éloignant du cœur.
Quel est le centre nerveux de nombreux réflexes de retrait ?|Moelle épinière|Muscle|Tendon|Le message sensitif est traité dans un circuit médullaire.
Quel est le rôle des tendons ?|Relier les muscles aux os|Relier deux os entre eux|Transmettre la lumière|Le tendon transmet la traction du muscle à l’os.
Quelles cellules participent à la défense immunitaire ?|Globules blancs|Globules rouges|Cellules musculaires|Les leucocytes interviennent dans la défense de l’organisme.
Quelle structure de l’œil reçoit la lumière et produit un message nerveux ?|Rétine|Pupille|Cristallin|La rétine contient les photorécepteurs.
Quel gaz le sang apporte-t-il aux muscles pour la respiration cellulaire ?|Dioxygène|Diazote|Hélium|Le dioxygène permet aux cellules de libérer de l’énergie à partir des nutriments.
Quel élément participe à la coagulation du sang ?|Plaquettes|Alvéoles|Neurones|Les plaquettes contribuent à former un bouchon au niveau de la lésion.`,
`Dans « Le vent souffle mais la mer reste calme », que marque « mais » ?|L’opposition|La cause|Le temps|Les deux idées sont opposées.
Quel est le synonyme de « courageux » ?|Brave|Craintif|Distrait|Brave désigne une personne qui fait preuve de courage.
Complète « Il faut que tu … à l’heure. »|sois|es|seras|Il faut que est suivi du subjonctif.
Quelle phrase est à la voix passive ?|Le livre est lu par Sara.|Sara lit le livre.|Sara a lu le livre.|Le sujet subit l’action exprimée par le verbe.
Quel pronom remplace « à ses amis » dans « Il écrit à ses amis » ?|leur|les|lui|Le pronom complément indirect est au pluriel.
Complète « Les fleurs que j’ai … sont rouges. »|cueillies|cueilli|cueillis|Le complément direct placé avant le verbe renvoie à fleurs.
Quel mot introduit une conséquence ?|Donc|Puisque|Malgré|Donc annonce le résultat d’un raisonnement.
« Cette salle est un four. » Quelle figure de style reconnaît-on ?|Métaphore|Comparaison avec outil|Énumération|La salle est assimilée directement à un four.`,
`ما نوع الجملة «العلم نور»؟|اسمية|فعلية|شرطية|تبدأ باسم وتتكون من مبتدأ وخبر.
ما جمع كلمة «كتاب»؟|كتب|كاتب|مكتبة|كتب جمع تكسير لكلمة كتاب.
ما ضد كلمة «الكرم»؟|البخل|الجود|العطاء|البخل نقيض الكرم.
ما اسم المفعول من الفعل «فتح»؟|مفتوح|فاتح|مفتاح|يصاغ اسم المفعول من الفعل الثلاثي على وزن مفعول.
ما الأداة التي تفيد التمني؟|ليت|لعل|لكنّ|تستعمل ليت للتعبير عن التمني.
ما نوع الأسلوب في «لا تهمل واجبك»؟|نهي|استفهام|نداء|دخلت لا الناهية على الفعل المضارع.
ما إعراب «مسرعًا» في «عاد الطفل مسرعًا»؟|حال منصوب|فاعل مرفوع|مضاف إليه|تصف الكلمة هيئة الطفل عند العودة.
ما نوع الصورة في «العلم كالنور»؟|تشبيه|طباق|جناس|شُبّه العلم بالنور باستعمال الكاف.`,
`En quelle année commence la Première Guerre mondiale ?|1914|1918|1939|Le conflit commence en 1914 et s’achève en 1918.
Quelle organisation internationale est fondée en 1945 ?|ONU|Union européenne|Société des Nations|La Charte des Nations unies entre en vigueur en 1945.
En quelle année la Marche verte a-t-elle eu lieu ?|1975|1956|1999|Elle a eu lieu en novembre 1975.
Quel océan borde le Maroc à l’ouest ?|Atlantique|Indien|Pacifique|La façade occidentale du pays donne sur l’Atlantique.
Quel est le rôle de la légende d’une carte ?|Expliquer les symboles|Indiquer uniquement le nord|Donner la date du voyage|Elle précise le sens des couleurs et figurés.
Sur une carte au 1/100 000, que représente 1 cm ?|1 km|10 km|100 m|100 000 cm correspondent à 1 000 m.
Quelle activité relève du secteur primaire ?|Agriculture|Transport|Assurance|L’agriculture exploite directement les ressources naturelles.
Comment appelle-t-on le départ de populations rurales vers les villes ?|Exode rural|Accroissement naturel|Émigration internationale|Ce déplacement se fait des campagnes vers les centres urbains.`,
`ما المقصود بالصدق؟|قول الحقيقة|إخفاء الحق|نقل الإشاعات|الصدق هو مطابقة القول للواقع.
ما السلوك الذي يجسد التعاون؟|مساعدة زميل على فهم درس|السخرية من زميل|إتلاف الكتب|المساعدة على التعلم مثال للتعاون على الخير.
ما معنى الوفاء بالعهد؟|الالتزام بالوعد|نقض الاتفاق|تجاهل المسؤولية|الوفاء هو تنفيذ ما التزم به الإنسان.
أي عمل يدل على المحافظة على البيئة؟|ترشيد استعمال الماء|تبذير الماء|رمي النفايات في الطريق|ترشيد الاستهلاك يحفظ الموارد.
ما معنى العدل؟|إعطاء كل ذي حق حقه|المحاباة|الظلم|العدل يقتضي الإنصاف وحفظ الحقوق.
أي موقف يدل على الحلم؟|ضبط النفس عند الغضب|التسرع في الانتقام|الإساءة للآخرين|الحلم هو التحكم في النفس عند الاستفزاز.
ماذا يفعل المسلم عند سماع خبر غير موثوق؟|يتثبت من صحته|ينشره فورًا|يزيد فيه|التثبت يمنع نشر الأخبار الكاذبة.
أي عمل يعد من بر الوالدين؟|التحدث إليهما باحترام|رفع الصوت عليهما|إهمال حاجاتهما|حسن الكلام من صور الإحسان إلى الوالدين.`
].map(block=>block.split('\n').map(line=>line.split('|')))
