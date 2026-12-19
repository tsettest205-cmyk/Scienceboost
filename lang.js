// Les indices restent ceux du diagnostic français, y compris en écriture droite-gauche.
const choixAr=[
['CO₂','H₂O','O₂','H₂'],['نيوتن','جول','واط','فولت'],['6','5','7','8'],
['الريبوسوم','النواة','الغشاء الخلوي','السيتوبلازم'],['O₂','H₂','CO₂','He'],['10','20','25','40'],
['V','Ω','A','W'],['90°','360°','180°','270°'],['0','1','1/4','1/2'],['الزهرة','عطارد','المريخ','الأرض']]
questions[2][7]='إذا كانت <bdi dir="ltr">f(x) = 2x + 1</bdi>، فما قيمة <bdi dir="ltr">f(3)</bdi>؟'
questions[3][7]='أي عُضيّة تحتوي على معظم الحمض النووي في الخلية الحيوانية؟'
questions[5][7]='كم تساوي <bdi dir="ltr">25 %</bdi> من 80؟'
words[2]='Noyau|نواة|Centre de l’atome ou, dans une cellule animale, compartiment contenant la majeure partie de l’ADN.'
words[5]='Neutron|نيوترون|Particule sans charge électrique présente dans la plupart des noyaux atomiques.'
words[49]='Rayon|نصف القطر|Distance du centre à un point du cercle.'
const termes=words.concat([
'Photosynthèse|تركيب ضوئي|Production de matière organique par les végétaux verts grâce à la lumière.',
'Inertie|قصور ذاتي|Tendance à conserver le repos ou le mouvement rectiligne uniforme.',
'Gravité|جاذبية|Attraction entre les corps qui ont une masse.',
'Accélération|تسارع|Variation de la vitesse par unité de temps.',
'Mouvement|حركة|Changement de position au cours du temps dans un référentiel.',
'Planète|كوكب|Corps céleste en orbite autour d’une étoile.',
'Gaz|غاز|État de la matière qui occupe tout le volume disponible.',
'Formule chimique|صيغة كيميائية|Écriture indiquant les éléments et leurs proportions dans une substance.',
'Organite|عُضَيّة|Structure spécialisée à l’intérieur d’une cellule.',
'Pourcentage|نسبة مئوية|Proportion exprimée sur cent.',
'Distance|مسافة|Longueur entre deux points ou longueur du trajet parcouru.',
'Cube|مكعب|Solide à six faces carrées identiques.',
'Newton|نيوتن|Unité de force nommée en l’honneur d’Isaac Newton.',
'Volt|فولت|Unité de tension électrique.','Joule|جول|Unité d’énergie.','Watt|واط|Unité de puissance.'
]).map(x=>x.split('|'))
const dico=new Map()
termes.forEach(([mot],i)=>{dico.set(norm(mot),i);dico.set(norm(mot)+'s',i)})
dico.set('noyaux',2)
function gloss(s){
return esc(s).replace(/formule chimique|[\p{L}]+/giu,m=>{
const i=dico.get(norm(m))
return i===undefined?m:'<button type="button" class="gloss" aria-haspopup="dialog" onclick="definition('+i+')">'+m+'</button>'
})}
function definition(i){let [f,a,d]=termes[i];modal(f,'<div class="arText" lang="ar" dir="rtl">'+a+'</div><p>'+d+'</p>')}
function questionFr(i,q){return i===5?'Combien vaut 25 % de 80 ? <small>('+gloss('Pourcentage')+')</small>':i===2?'Pour la '+gloss('fonction')+' '+q[0].slice(3):gloss(q[0])}
function choixDx(q,i,j,v){
let label=arabic?'<bdi lang="ar" dir="auto">'+choixAr[i][j]+'</bdi>':v
let key=dico.get(norm(v))
return '<div class="dxChoice">'+button(label,'dx.a[dx.pos]='+j+';refreshDx()','option '+(dx.a[i]===j?'selected '+(j===q[5]?'correct':''):''))+(!arabic&&key!==undefined?'<button class="meaning" aria-label="Définition de '+v+'" onclick="definition('+key+')">'+icon('Languages')+'</button>':'')+'</div>'
}
const arBot=[
'يُقاس التوتر الكهربائي U بالفولت (V)، وشدة التيار I بالأمبير (A)، والمقاومة R بالأوم (Ω). بالنسبة إلى موصل أومي، <bdi dir="ltr">U = R × I</bdi>. مع بطارية توترها 6 فولت ومقاومة قيمتها 12 أوم، نحصل على <bdi dir="ltr">I = 6 ÷ 12 = 0.5 A</bdi>. إذا تضاعفت المقاومة مع ثبات التوتر، انخفضت شدة التيار إلى النصف.',
'تستعمل النباتات الخضراء الماء وثاني أكسيد الكربون (CO₂) في وجود الضوء لإنتاج مادة عضوية مثل الغلوكوز، وتطرح ثنائي الأكسجين (O₂). يلتقط اليخضور الضوء داخل البلاستيدات الخضراء في الخلايا النباتية. تمتص الجذور الماء وتأخذ الأوراق ثاني أكسيد الكربون.',
'السرعة المتوسطة تساوي المسافة المقطوعة مقسومة على مدة الرحلة، أي <bdi dir="ltr">v = d ÷ t</bdi>. يقطع درّاج 24 كيلومترًا في ساعتين، فتكون سرعته المتوسطة 12 كم/س. للتحويل من كم/س إلى م/ث نقسم على 3.6، وهكذا فإن 36 كم/س تساوي 10 م/ث.',
'يصف القانون الأول مبدأ القصور الذاتي. عندما تتوازن القوى يبقى الجسم ساكنًا أو يتابع حركته في خط مستقيم بسرعة ثابتة. يربط القانون الثاني محصلة القوى بالكتلة والتسارع وفق العلاقة <bdi dir="ltr">F = m × a</bdi>. يصف القانون الثالث القوتين المتساويتين في الشدة والمتعاكستين في الاتجاه اللتين يؤثر بهما كل جسم في الآخر.',
'تتكوّن الذرة من نواة وإلكترونات. يمكن أن ترتبط عدة ذرات لتكوّن جزيئة. تحتوي جزيئة الماء H₂O على ذرتي هيدروجين وذرة أكسجين.',
'خلال التفاعل الكيميائي يُعاد ترتيب الذرات. تُستهلك المتفاعلات وتتكوّن النواتج. يبقى عدد ذرات كل عنصر ثابتًا.',
'يحمل الحمض النووي (ADN) المعلومات الوراثية. المورثة جزء من الحمض النووي. تحتوي الصبغيات على الحمض النووي.',
'تدور الأرض حول الشمس في سنة تقريبًا. يشمل التنوع البيولوجي تنوع الكائنات الحية والأنظمة البيئية والمورثات.',
'للمكعب ستة أوجه مربعة واثنا عشر حرفًا وثمانية رؤوس. حجمه يساوي طول حرفه مرفوعًا إلى القوة الثالثة.',
'الشمس نجم تدور حوله ثمانية كواكب. عطارد والزهرة والأرض والمريخ هي الكواكب الصخرية الداخلية الأربعة.',
'الجاذبية قوة تجاذب بين الكتل. على سطح الأرض يساوي وزن الجسم <bdi dir="ltr">m × g</bdi>.',
'تؤثر قوة مقدارها 12 نيوتن في جسم كتلته 4 كيلوغرامات. احسب تسارعه. باستعمال <bdi dir="ltr">a = F / m</bdi> نحصل على 3 م/ث².',
'يمكنني شرح مفاهيم دروس هذه النسخة التجريبية. جرّب كتابة «Newton» أو «vitesse» أو «ADN».',
'ينص قانون نيوتن الأول، المسمّى أيضًا مبدأ القصور الذاتي، على أن الجسم يبقى ساكنًا أو في حركة مستقيمية منتظمة ما دامت القوى الخارجية المؤثرة فيه متوازنة.'
]
function traduction(a){
let i=base.findIndex(c=>c[2]===a)
if(i<0)i=!a?13:a.startsWith('La gravité')?10:a.startsWith('Une force')?11:12
return '<div class="translateBlock"><button type="button" class="translate" aria-expanded="false" onclick="toggleArabic(this)">'+icon('Languages')+'<span>Traduire en arabe</span></button><div class="arText" lang="ar" dir="rtl" hidden>'+arBot[i]+'</div></div>'
}
function toggleArabic(b){const t=b.nextElementSibling;t.hidden=!t.hidden;b.setAttribute('aria-expanded',String(!t.hidden));b.querySelector('span').textContent=t.hidden?'Traduire en arabe':'Masquer la traduction'}
lexicon=function(){return '<div class="clearBanner" style="--bh:8vw">'+icon('Languages')+'<div><h1>Lexique français-arabe</h1><p>56 mots de sciences et leurs définitions</p></div><em lang="ar" dir="rtl">معجم العلوم</em>'+icon('Atom')+'</div><div class="lexTools"><input id="term" type="search" dir="auto" aria-label="Rechercher un mot" placeholder="Français ou arabe · ابحث عن كلمة" oninput="matchWords()"><select aria-label="Matière" id="subject" onchange="matchWords()"><option value="-1">Toutes les matières</option>'+opts(subjects)+'</select><select id="order" aria-label="Trier par" onchange="matchWords()"><option value="fr">De A à Z</option><option value="subject">Par matière</option></select></div><div id="words" aria-live="polite">'+wordList('',-1)+'</div>'}
wordList=function(term,subject){
let clean=s=>norm(s.trim()).replace(/^ال/,'').replace(/ـ/g,'')
let rows=words.map((w,i)=>[...w.split('|'),Math.floor(i/20)]).filter(([f,a,d,m])=>(subject<0||subject===m)&&[f,a].some(t=>clean(t).includes(clean(term))))
let grouped=$('order')?.value==='subject'
rows.sort((a,b)=>(grouped?a[3]-b[3]:0)||a[0].localeCompare(b[0],'fr'))
return '<p>'+(!rows.length?'Aucun mot trouvé. Essayez un autre terme ou une autre matière.':rows.length+(rows.length===1?' mot':' mots'))+'</p><div class="lexGrid">'+rows.map(([f,a,d,m])=>'<article><small>'+subjects[m]+'</small><h3>'+f+'</h3><div lang="ar" dir="rtl">'+a+'</div><p>'+d+'</p></article>').join('')+'</div>'
}
