// Exercices originaux. Chaque ligne associe une fiche à deux exercices et leurs corrections.
const niveaux=['1re année collège','2e année collège','3e année collège','Tronc commun','1re année bac','2e année bac']
const matRev=['Mathématiques','Physique-Chimie','SVT']
const fiches=`Fractions|Pour additionner deux fractions, écris-les avec le même dénominateur, puis additionne les numérateurs.||1/3 + 1/6|1/2|2/9|1/9|2/6 + 1/6 = 3/6 = 1/2.|3/4 − 1/2|1/4|2/2|1/2|1/2 vaut 2/4, donc il reste 1/4.
États de la matière|La fusion transforme un solide en liquide. La solidification est le passage inverse. La vaporisation produit un gaz.||Un glaçon fond. Quel changement observe-t-on ?|Fusion|Solidification|Vaporisation|La glace solide devient de l’eau liquide.|Comment appelle-t-on le passage du liquide au gaz ?|Vaporisation|Fusion|Liquéfaction|Le liquide devient vapeur, par exemple quand une flaque sèche.
Respiration|Les poumons échangent des gaz avec le sang au niveau des alvéoles. Le dioxygène passe dans le sang et le dioxyde de carbone en sort.||Quel gaz passe de l’air alvéolaire au sang ?|O₂|CO₂|H₂|Le sang capte le dioxygène inspiré.|Où se font les échanges avec le sang ?|Alvéoles|Trachée|Nez|Les alvéoles sont entourées de capillaires sanguins.
Équations|Une égalité reste vraie quand on effectue la même opération sur les deux membres. Pour isoler x, annule d’abord les termes ajoutés.||3x + 2 = 14. Que vaut x ?|4|5|6|3x = 12, donc x = 4.|2x − 5 = 9. Que vaut x ?|7|2|14|Ajoute 5 aux deux membres puis divise 14 par 2.
Atomes et molécules|Dans une formule chimique, un indice indique le nombre d’atomes de l’élément précédent. Sans indice, on en compte un.||Combien d’atomes dans une molécule de CO₂ ?|3|2|1|Un carbone et deux oxygènes donnent trois atomes.|Combien d’atomes d’hydrogène dans deux molécules d’eau ?|4|2|6|Chaque molécule H₂O en contient deux, soit 2 × 2.
Tectonique des plaques|Les plaques lithosphériques se déplacent. Elles s’écartent aux dorsales et se rapprochent dans les zones de convergence.||Quel mouvement observe-t-on à une dorsale ?|Écartement|Rapprochement|Immobilité|Une nouvelle lithosphère océanique se forme entre les plaques.|Comment nomme-t-on un rapprochement de plaques ?|Convergence|Divergence|Érosion|Deux plaques qui se rapprochent sont en convergence.
Théorème de Pythagore|Dans un triangle rectangle, le carré de l’hypoténuse est égal à la somme des carrés des deux autres côtés.||Les côtés de l’angle droit mesurent 3 et 4 cm. Quelle est l’hypoténuse ?|5 cm|7 cm|25 cm|3² + 4² = 25 et √25 = 5.|L’hypoténuse mesure 13 cm et un côté 5 cm. Quel est l’autre côté ?|12 cm|8 cm|18 cm|√(169 − 25) = √144 = 12.
Loi d’Ohm|Pour un conducteur ohmique, U = R × I. Utilise les volts, les ohms et les ampères. Pour calculer l’intensité, divise la tension par la résistance.||U = 12 V et R = 6 Ω. Quelle est l’intensité ?|2 A|72 A|0,5 A|I = 12 ÷ 6 = 2 A.|I = 0,5 A et R = 8 Ω. Quelle est la tension ?|4 V|16 V|8,5 V|U = 8 × 0,5 = 4 V.
Digestion et absorption|La digestion transforme les aliments en nutriments. Les villosités augmentent la surface d’absorption de l’intestin grêle.||Où la majorité des nutriments est-elle absorbée ?|Intestin grêle|Œsophage|Bouche|La paroi de l’intestin grêle permet le passage des nutriments vers le milieu intérieur.|Que font les villosités ?|Augmentent la surface|Bloquent le glucose|Produisent les dents|Leurs replis multiplient la surface disponible pour les échanges.
Fonction affine|Pour f(x) = ax + b, le coefficient directeur est a et l’ordonnée à l’origine est b. Une fonction affine est décroissante si a est négatif.||Si f(x) = −2x + 5, combien vaut f(3) ?|−1|11|1|−2 × 3 + 5 = −1.|Quelle fonction est décroissante ?|−3x + 1|3x − 1|2x|Le coefficient directeur de la première expression est négatif.
Vitesse moyenne|La vitesse moyenne vaut la distance parcourue divisée par la durée du trajet. Pour passer de km/h à m/s, divise par 3,6.||Un trajet de 150 km dure 2 h 30. Quelle est la vitesse moyenne ?|60 km/h|75 km/h|65 km/h|2 h 30 = 2,5 h, donc 150 ÷ 2,5 = 60.|À combien correspondent 72 km/h ?|20 m/s|25 m/s|259,2 m/s|72 ÷ 3,6 = 20 m/s.
Écosystèmes|Un écosystème comprend un milieu et les êtres vivants qui interagissent avec lui. Les producteurs primaires fabriquent leur matière organique à partir de matière minérale.||Quel organisme est producteur primaire ?|Herbe|Lapin|Renard|L’herbe utilise la lumière pour produire de la matière organique.|Quel facteur est non vivant ?|Température|Bactérie|Arbre|La température est un paramètre physique du milieu.
Suites arithmétiques|Pour une suite de raison r, on passe au terme suivant en ajoutant r. Avec un premier terme u₀, on a uₙ = u₀ + nr.||u₀ = 5 et r = 3. Que vaut u₄ ?|17|20|12|5 + 4 × 3 = 17.|u₂ = 9 et u₅ = 21. Quelle est la raison ?|4|6|12|Trois intervalles séparent les termes, donc r = (21 − 9) ÷ 3.
Énergie cinétique|Pour un corps en translation, E = ½mv². Si la vitesse double à masse constante, l’énergie est multipliée par quatre.||m = 2 kg et v = 3 m/s. Quelle énergie cinétique ?|9 J|6 J|18 J|½ × 2 × 3² = 9 J.|À masse constante, si v triple, par combien est multipliée l’énergie ?|9|3|6|Le carré de 3 vaut 9.
Photosynthèse|Les plantes chlorophylliennes utilisent l’énergie lumineuse pour fabriquer de la matière organique à partir de CO₂ et d’eau. Elles libèrent du dioxygène.||Quel organite réalise la photosynthèse ?|Chloroplaste|Noyau|Ribosome|Les chloroplastes contiennent la chlorophylle qui capte la lumière.|Quelle est la source de carbone ?|CO₂|O₂|Eau|Le carbone des sucres formés provient du dioxyde de carbone.
Dérivées|La dérivée de xⁿ est nxⁿ⁻¹ pour n entier positif. Une constante a pour dérivée zéro. La dérivée en un point donne la pente de la tangente.||Quelle est la dérivée de x³ + 4x − 2 ?|3x² + 4|3x² − 2|x² + 4|On dérive terme à terme. La constante disparaît.|Quelle est la pente de la tangente à y = x² en x = 3 ?|6|9|3|La dérivée est 2x, qui vaut 6 en 3.
Circuit RC|La constante de temps d’un circuit RC vaut τ = RC. Lors de la charge depuis zéro, la tension atteint environ 63 % de sa valeur finale après une constante de temps.||R = 1 000 Ω et C = 100 µF. Que vaut τ ?|0,1 s|100 s|1 s|100 µF = 0,0001 F. Le produit vaut 0,1 s.|Si R double et C reste fixe, que devient τ ?|Elle double|Elle diminue de moitié|Elle reste constante|τ est proportionnelle à R.
Information génétique|L’ADN comporte deux brins complémentaires. A s’apparie avec T, et C avec G. Un gène correspond à une portion d’ADN.||Quelle base s’apparie avec la guanine dans l’ADN ?|Cytosine|Thymine|Adénine|G et C forment une paire complémentaire.|Quel est le brin complémentaire de 5′-ATGC-3′ ?|3′-TACG-5′|3′-ATGC-5′|3′-GCTA-5′|Les deux brins ont des sens opposés. On remplace A par T, T par A, G par C et C par G.`.split('\n').map(x=>x.split('|'))

smenu.splice(6,0,'orientation|Orientation|Route')
tmenu.splice(2,0,'appel|Présences|ClipboardList')

const revOld=screenContent
data.study??={level:2,history:[],fav:[],calls:{},done:[]}
data.teacherStudy??={level:2,history:[],fav:[],calls:{},done:[]}
let study=data.study
let revSubject=-1,callGroup=0,callDate=new Date().toLocaleDateString('sv-SE',{timeZone:'Africa/Casablanca'})
const revHead=(t,d,k)=>'<div class="clearBanner" style="--bh:8vw">'+icon(k)+'<div><h1>'+t+'</h1><p>'+d+'</p></div>'+icon('Atom')+'</div>'
const revBtn=(t,f,main=false)=>button(t,f,main?'primary':'')
const selectRev=(label,items,n,action)=>'<label>'+label+'<select onchange="'+action+'">'+items.map((s,i)=>'<option value="'+i+'" '+(i===n?'selected':'')+'>'+esc(s)+'</option>').join('')+'</select></label>'
const revCard=(i)=>{let [t,d]=fiches[i];return '<article style="'+pal(i%3)+'"><div class="revSubject">'+icon(['ChartColumn','FlaskConical','Leaf'][i%3])+matRev[i%3]+'</div><h3>'+t+'</h3><p>'+d+'</p>'+revBtn('Quiz du chapitre','beginTest('+i+')',true)+'</article>'}
function revisions(){
if(study.run)return testView()
let l=study.level,ids=[3*l,3*l+1,3*l+2],last=study.history.find(h=>h.l===l)
return revHead('Révisions et examens','Du collège au bac · Fiches, quiz et examens blancs','ClipboardList')+'<div class="rev"><section class="revTop">'+selectRev('Niveau',niveaux,l,'study.level=+this.value;save();render()')+selectRev('Matière',['Toutes les matières',...matRev],revSubject+1,'revSubject=+this.value-1;render()')+'<div><strong>Examen blanc · 6 questions</strong><br>3 matières · 10 min · Corrigé détaillé</div>'+revBtn('Lancer l’examen','beginTest(-1)',true)+'</section>'+(last&&last.errors.length?'<p class="revNote">À revoir après le dernier essai · '+[...new Set(last.errors.map(q=>fiches[q[0]][0]))].join(' · ')+'</p>':'')+'<div class="revGrid">'+ids.filter(i=>revSubject<0||i%3===revSubject).map(revCard).join('')+'</div><section><h2>Mes essais · '+niveaux[l]+'</h2>'+revHistory(l)+'</section><small>Exercices originaux de démonstration, sans validation officielle. Historique sur ce navigateur.</small></div>'
}
function revHistory(l){return study.history.map((h,i)=>[h,i]).filter(([h])=>l===undefined||l===h.l).slice(0,8).map(([h,i])=>'<div class="revLine"><div><b>'+h.title+'</b><br><small>'+niveaux[h.l]+' · '+h.date+'</small></div><strong>'+h.score+' / '+h.ids.length+'</strong>'+revBtn('Corrigé','reviewTest('+i+')')+'</div>').join('')||'<p>Termine un quiz ou un examen pour retrouver ici tes résultats.</p>'}
function shuffled(arr){for(let j=arr.length-1;j>0;j--){let k=Math.floor(Math.random()*(j+1));[arr[j],arr[k]]=[arr[k],arr[j]]}return arr}
function beginTest(id,repeat){
let l=study.level,keys=repeat||((id<0?[3*l,3*l+1,3*l+2]:[id]).flatMap(i=>[[i,3],[i,8]]))
study.run={l,title:repeat?'Reprise des erreurs':id<0?'Examen blanc':fiches[id][0],ids:shuffled(keys.slice()),orders:keys.map(()=>shuffled([1,2,3])),pos:0,answers:{},end:id<0&&!repeat?Date.now()+600000:0}
save();if(page!=='revision')location.hash='revision';else render()
}
function clockRev(){
let r=study.run;if(page!=="revision"||!r||!r.end)return
let left=Math.ceil((r.end-Date.now())/1000)
if(left<=0)return finishTest()
if($('revTime'))$('revTime').textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0')
}
function testView(){
let r=study.run,n=r.pos,[i,j]=r.ids[n],f=fiches[i]
if(r.end){tm=setInterval(clockRev,500);setTimeout(clockRev,0)}
return revHead(r.title,niveaux[r.l]+' · '+matRev[i%3],'ClipboardList')+'<div class="rev"><section class="exam"><div class="revLine"><b>Question '+(n+1)+' sur '+r.ids.length+'</b><strong id="revTime">'+(r.end?'Temps restant':'À ton rythme')+'</strong></div><progress max="'+r.ids.length+'" value="'+Object.keys(r.answers).length+'"></progress><h2>'+f[j]+'</h2>'+r.orders[n].map(k=>button(esc(f[j+k]),'study.run.answers['+n+']='+k+';save();render()','option '+(r.answers[n]===k?'selected':''))).join('')+'<div class="revLine">'+(n?revBtn('← Précédent','study.run.pos--;save();render()'):'')+revBtn('Abandonner',"if(confirm('Quitter cet essai sans le noter ?')){delete study.run;save();render()}")+(n+1<r.ids.length?revBtn('Suivant →','study.run.pos++;save();render()',true):revBtn('Terminer',"if(Object.keys(study.run.answers).length===study.run.ids.length||confirm('Les questions sans réponse comptent comme des erreurs. Terminer ?'))finishTest()",true))+'</div></section></div>'
}
function finishTest(){
let r=study.run;if(!r)return
clearInterval(tm);r.errors=r.ids.filter((v,i)=>r.answers[i]!==1);r.score=r.ids.length-r.errors.length;r.date=new Date().toLocaleDateString('fr-FR')
study.history.unshift(r);study.history.length=Math.min(50,study.history.length);delete study.run;save();render();reviewTest(0)
}
function reviewTest(n){let r=study.history[n]
modal('Corrigé · '+r.score+' / '+r.ids.length,'<div class="revReview">'+r.ids.map(([i,j],k)=>{let f=fiches[i],a=r.answers[k];return '<section><b>'+(a===1?'✅ ':'🔎 ')+f[j]+'</b><p>Ta réponse · '+(a?f[j+a]:'Sans réponse')+'</p><strong>'+f[j+1]+'</strong><p>'+f[j+4]+'</p><details><summary>Revoir · '+f[0]+'</summary><p>'+f[1]+'</p></details></section>'}).join('')+(r.errors.length?revBtn('Refaire les erreurs',"$('pop').close();study.level="+r.l+";beginTest(-1,study.history["+n+"].errors)",true):'Bravo, toutes tes réponses sont justes !')+'</div>')}
const collegeSteps=[
['Je découvre ce que j’aime','Choisis une activité, essaie-la puis note ce qui t’a plu.','Activités','J’ai aimé…','Qu’est-ce que tu aimerais refaire ?'],
['J’explore des métiers','Découvre ce que font ces professionnels et essaie une de leurs tâches.','Métiers','À explorer','Quel métier aimerais-tu découvrir de plus près ?'],
['Je prépare mon entrée au lycée','Compare les voies après la 3ᵉ année et prépare tes questions pour le conseiller.','Toutes les voies','Mes pistes','Quelles voies sont proposées près de chez moi ?']
]
const collegeCards=[
[
['FlaskConical','Observer la nature','SVT et mathématiques','Observe deux feuilles tombées au sol. Dessine leurs nervures et mesure leur longueur.','Qu’as-tu préféré, observer, dessiner ou comparer les mesures ?'],
['Settings','Construire un pont','Technologie et physique','Pose une feuille entre deux livres. Plie-la en accordéon et compare le nombre de crayons qu’elle supporte.','Quel changement a rendu le pont plus solide ?'],
['BookOpen','Raconter une découverte','Arabe et français','Choisis un objet de la classe. Rédige trois indices pour le faire deviner à un camarade.','Quel indice a le mieux aidé ton camarade ?'],
['ChartColumn','Organiser un tournoi','Mathématiques et sport','Quatre équipes jouent chacune une fois contre les autres. Dessine le calendrier des rencontres.','Comment vérifier que chaque équipe rencontre les trois autres ?']
],[
['Leaf','Agronome','SVT et mathématiques','Étudie les besoins des cultures et conseille les agriculteurs.','Compare les besoins en eau de deux plantes à partir de leurs fiches.'],
['Settings','Technicien en maintenance','Technologie et physique','Cherche la cause des pannes et propose des réparations.','Dessine un vélo et indique comment les pédales entraînent la roue.'],
['BookOpen','Journaliste','Langues et histoire-géographie','Vérifie les informations et explique des événements à son public.','Choisis un événement du collège et rédige cinq questions pour un entretien.'],
['ChartColumn','Développeur informatique','Mathématiques et langues','Crée et teste des applications pour répondre à un besoin.','Écris les étapes pour trier trois nombres, puis teste-les avec deux nombres égaux.'],
['GraduationCap','Professeur','Communication et matière enseignée','Prépare des activités et accompagne les élèves dans leurs apprentissages.','Explique une fraction à un camarade avec un dessin. Demande-lui un autre exemple.']
],[
['FlaskConical','Tronc commun scientifique','Mathématiques, physique-chimie et SVT','Tu aimes expliquer des phénomènes, tester des hypothèses et résoudre des problèmes.','Quels travaux pratiques réalise-t-on au lycée ?'],
['Settings','Tronc commun technologique','Mathématiques, physique et technologie','Tu aimes comprendre les machines et imaginer des solutions techniques.','Quels équipements et ateliers sont disponibles ?'],
['BookOpen','Tronc commun lettres et sciences humaines','Langues, histoire et géographie','Tu aimes écrire, défendre une idée ou comprendre les sociétés.','Quels types de textes et de documents vais-je étudier ?'],
['Languages','Tronc commun de l’enseignement originel','Langue arabe et études islamiques','Tu aimes approfondir la langue arabe et étudier des textes du patrimoine.','Quels établissements proposent cette voie ?'],
['ClipboardList','Tronc commun professionnel','Enseignements généraux et pratique professionnelle','Tu aimerais découvrir un secteur professionnel tout en poursuivant tes études au lycée.','Quelles spécialités sont ouvertes dans ma région ?'],
['Users','Formation professionnelle · Qualification','Apprentissage pratique en centre de formation','Tu souhaites apprendre un métier. À l’OFPPT, le niveau scolaire minimum habituel pour la qualification est la 3ᵉ année du collège.','Quels sont les prérequis et les modalités de sélection du centre ?']
]]
function collegePlan(){
let c=study.college??={picks:[[],[],[]],notes:['','','']}
if(c.group!==data.group){c.group=data.group;c.year=[0,1,2].includes(data.group)?data.group:2;c.filtered=false}
return c
}
function setCollegeYear(y){let c=collegePlan();c.year=y;c.filtered=false;save();render()}
function pickCollege(i){
let c=collegePlan(),p=c.picks[c.year],pos=p.indexOf(i)
if(pos<0)p.push(i);else p.splice(pos,1)
save()
const top=window.scrollY;render();window.scrollTo(0,top)
}
function orientationView(){
let c=collegePlan(),y=c.year,p=c.picks[y],[title,sub,all,fav,hint]=collegeSteps[y]
let cards=collegeCards[y].map(([glyph,t,s,d,a],i)=>{
if(c.filtered&&!p.includes(i))return ''
let on=p.includes(i)
return '<article style="'+pal(i%4)+'"><div class="revSubject">'+icon(glyph)+t+'</div><b>'+s+'</b><p>'+d+'</p><div class="revNote"><strong>'+['Après l’activité','À toi de jouer','À demander au conseiller'][y]+'</strong><br>'+a+'</div>'+(y===2&&i===5?'<a href="https://www.ofppt.ma/index.php/fr/conditions-dacces-2" target="_blank" rel="noopener">Conditions de l’OFPPT ↗</a>':'')+revBtn(on?'✓ Retirer de ma sélection':['♡ J’aime cette activité','＋ Explorer ce métier','＋ Sélectionner cette voie'][y],'pickCollege('+i+')',!on)+'</article>'
}).join('')
return revHead('Mon orientation au collège',sub,'Route')+'<div class="rev college"><section class="revTop">'+selectRev('Mon année',niveaux.slice(0,3),y,'setCollegeYear(+this.value)')+'<h2>'+title+'</h2>'+tabset([all,fav+' ('+p.length+')'],+c.filtered,i=>'collegePlan().filtered='+!!i+';save();render()')+'</section>'+
(y===2?'<p class="revNote">Ces pistes dépendent de l’offre locale. Vérifie les conditions avec ton collège. Ta sélection est personnelle et ne dépose aucun vœu officiel.</p>':'')+
'<div class="revGrid">'+(cards||'<section><p>Ta sélection est vide.</p>'+revBtn('Voir les propositions','setCollegeYear('+y+')',true)+'</section>')+'</div><section><h3>Mon carnet · '+niveaux[y]+'</h3><label>'+hint+'<textarea rows="3" oninput="collegePlan().notes['+y+']=this.value;save()" placeholder="Mes idées et mes questions…">'+esc(c.notes[y])+'</textarea></label><small>Enregistré sur cet appareil pour cette année du collège.</small>'+(study.note?'<details><summary>Mes anciennes notes</summary><p>'+esc(study.note)+'</p></details>':'')+'</section></div>'
}
const statuses=['Non renseigné','Présent','Absent','Retard','Absence justifiée']
function callList(){return students.map((s,i)=>[s,i]).filter(([s,i])=>groups()[i]===callGroup)}
function callKey(){return callDate+'_'+callGroup}
function recordCall(i,n){let c=study.calls[callKey()]??={};if(i<0)callList().forEach(([,k])=>{if(!c[k])c[k]=1});else c[i]=n;save();render()}
function attendance(){
let list=callList(),c=study.calls[callKey()]||{}
return revHead('Registre des présences','Fais l’appel par classe et retrouve chaque séance par date.','Users')+'<div class="rev"><section class="revTop">'+selectRev('Classe',data.classes,callGroup,'callGroup=+this.value;render()')+'<label>Date<input type="date" value="'+callDate+'" onchange="if(this.value)callDate=this.value;render()"></label>'+revBtn('Marquer les autres présents','recordCall(-1,1)',true)+'</section><section><h2>'+esc(data.classes[callGroup])+'</h2><div class="revNote">'+statuses.map((s,k)=>s+' · '+list.filter(([,i])=>(c[i]||0)===k).length).join('　')+'</div>'+list.map(([s,i])=>'<div class="revLine">'+link('eleves/'+i,esc(s),'GraduationCap')+selectRev('Statut',statuses,c[i]||0,'recordCall('+i+',+this.value)')+'</div>').join('')+(list.length?'':'Aucun élève inscrit. ')+link('classes','Gérer les élèves','Users')+'</section><small>Registre local de démonstration, limité aux élèves enregistrés. Aucun message envoyé aux familles.</small></div>'
}
screenContent=function(){
study=prof?data.teacherStudy:data.study
if(page==='revision')return revisions()
if(page==='orientation'&&!prof)return orientationView()
if(page==='appel'&&prof)return attendance()
let out=revOld()
if(page==='resultats'&&!study.run)out+='<div class="rev"><section><h2>Révisions et examens</h2>'+revHistory()+'</section></div>'
if(page==='eleve'||page==='enseignant'||page==='classes'||page==='ressources')out+='<div class="rev"><section class="revLine">'+link('epreuves','Contrôles et examens','ClipboardList','btn primary')+(prof?link('appel','Faire l’appel','Users','btn'):link('orientation','Mon orientation','Route','btn'))+'</section></div>'
return out
}
render()
const originalReply=reply
reply=function(txt){
const q=norm(txt)
const key=[['جاذبي','gravité'],['نيوتن','newton'],['القصور','inertie'],['القوة','force'],['القوى','force'],['سرع','vitesse'],['ذرة','atome'],['جزي','molecule'],['تفاعل','reaction'],['تيار','courant'],['قانون اوم','ohm'],['الكهرب','ohm'],['النبت','plante'],['نبات','plante'],['الضوئي','photo'],['مقاومة','ohm'],['التوتر','ohm'],['الوراث','adn'],['الارض','terre'],['البيئ','environ'],['المكعب','cube'],['الشمس','soleil'],['كوكب','planete']].find(([w])=>q.includes(w))
if(!key)return originalReply(txt)
originalReply(key[1]);dialogue[dialogue.length-1][0]=txt;render();$('ask').focus()
}
render()
