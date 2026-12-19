const paperTypes=['Contrôles','Examens de classe','Régional · 3AC','Résultats']
const schoolSubjects=[...matRev,'Français','Arabe','Histoire-géographie et citoyenneté','Éducation islamique','Sciences intégrées']
const questionRows=s=>s.trim().split('\n').map(x=>x.split('|'))
const extraPapers=questionRows(`
Quelle fraction équivaut à 3/5 ?|9/15|6/15|3/10|Multiplie les deux termes de la fraction par 3.
Que valent les 3/4 de 28 ?|21|7|24|28 ÷ 4 = 7 et 7 × 3 = 21.
Quelle propriété caractérise un liquide ?|Volume propre|Forme propre|Volume toujours nul|Il garde son volume et prend la forme du récipient.
Que devient la masse d’un glaçon qui fond dans un récipient fermé ?|Elle reste constante|Elle augmente|Elle diminue|Le changement d’état conserve la masse.
Quel organe se contracte pour faciliter l’inspiration ?|Diaphragme|Estomac|Foie|En se contractant, le diaphragme descend et augmente le volume thoracique.
Par rapport à l’air inspiré, l’air expiré contient…|Plus de CO₂|Plus de dioxygène|Aucun gaz|Le sang libère du CO₂ dans les alvéoles.
Résous 5x = −20.|−4|4|−15|Divise les deux membres par 5.
Quel entier vérifie 4(x + 1) = 24 ?|5|6|7|x + 1 vaut 6, donc x vaut 5.
Quel est le symbole du carbone ?|C|Ca|Co|Ca désigne le calcium et Co le cobalt.
Combien d’atomes contient O₂ ?|2|1|3|L’indice 2 indique deux atomes d’oxygène.
Où débute la rupture qui provoque un séisme ?|Au foyer|À l’épicentre|Dans les nuages|L’épicentre est la projection du foyer à la surface.
Quel outil enregistre les ondes sismiques ?|Sismographe|Baromètre|Thermomètre|Le sismographe enregistre les mouvements du sol.
Un triangle de côtés 6, 8 et 10 cm est-il rectangle ?|Oui|Non|Impossible à savoir|6² + 8² = 100 = 10². Applique la réciproque du théorème de Pythagore.
Un carré a un côté de 5 cm. Quelle est sa diagonale ?|5√2 cm|10 cm|25 cm|La diagonale vaut √(25 + 25) = 5√2.
Un conducteur ohmique est soumis à 9 V et parcouru par 300 mA. Sa résistance vaut…|30 Ω|3 Ω|0,03 Ω|300 mA = 0,3 A. R = 9 ÷ 0,3.
Quel appareil mesure une tension ?|Voltmètre|Ampèremètre|Balance|Le voltmètre se branche en dérivation aux bornes du dipôle.
Quelle enzyme de la salive agit sur l’amidon ?|Amylase|Lipase|Pepsine|L’amylase salivaire commence la digestion de l’amidon.
Quel nutriment simple passe dans le sang après digestion de l’amidon ?|Glucose|Amidon entier|Protéine|La digestion transforme l’amidon en sucres simples dont le glucose.
`)
const regionalRows=questionRows(`
Résous le système x + y = 9 et x − y = 3.|x = 6 et y = 3|x = 3 et y = 6|x = 5 et y = 4|En additionnant les équations, on obtient 2x = 12, puis y = 3.
Pour f(x) = 3x − 2, quel est l’antécédent de 10 ?|4|28|3|Résous 3x − 2 = 10, soit 3x = 12.
Quelle est la moyenne des notes 8, 12, 16 et 20 ?|14|12|16|La somme est 56. Divise-la par quatre.
A(1, 2) et B(5, 8). Quelles sont les coordonnées du milieu de [AB] ?|(3, 5)|(4, 6)|(6, 10)|Calcule séparément la moyenne des abscisses et celle des ordonnées.
Un appareil fonctionne sous 220 V avec un courant de 2 A en régime continu. Quelle puissance reçoit-il ?|440 W|110 W|222 W|P = U × I = 220 × 2.
Une lampe de 20 W fonctionne 3 heures. Quelle énergie consomme-t-elle ?|60 Wh|60 W|6,67 Wh|L’énergie en Wh vaut la puissance en watts multipliée par la durée en heures.
Un objet de 2 kg se trouve dans un lieu où g = 10 N/kg. Quel est son poids ?|20 N|5 N|2 N|P = m × g = 2 × 10.
Un mobile parcourt 600 m en 30 s. Sa vitesse moyenne est de…|20 m/s|18 m/s|200 m/s|Divise 600 mètres par 30 secondes.
Quelle cellule transporte la majeure partie du dioxygène dans le sang ?|Globule rouge|Globule blanc|Plaquette|Le dioxygène se fixe à l’hémoglobine des globules rouges.
Quel organe filtre le sang et produit l’urine ?|Rein|Cœur|Estomac|Les reins éliminent notamment l’urée dans l’urine.
Quelle structure transmet les messages nerveux entre les centres nerveux et les muscles ?|Nerf moteur|Tendon|Ligament|Le nerf moteur conduit le message vers le muscle.
Quelle est une barrière naturelle contre les microbes ?|Peau intacte|Globule rouge|Os|La peau limite l’entrée des agents infectieux.
« Lina ferme la fenêtre car il pleut. » Quelle relation exprime « car » ?|La cause|Le but|La concession|La pluie explique pourquoi Lina ferme la fenêtre.
« Les élèves … leurs cahiers hier. » Choisis le passé composé.|ont ouvert|ouvriront|ouvrent|Le passé composé associe ici avoir au présent et le participe passé.
« Il lit pour apprendre. » Quel est le but ?|Apprendre|Lire|Il|Le groupe introduit par « pour » indique le but.
Complète « Si je pouvais, je … davantage. »|lirais|lirai|lis|Après si suivi de l’imparfait, la principale exprime ici une hypothèse au conditionnel présent.
ما نوع النص الذي يعرض أحداثًا وشخصيات في زمان ومكان؟|سردي|إرشادي|تفسيري|يقوم السرد على تتابع الأحداث ودور الشخصيات فيها.
ما إعراب كلمة «التلميذ» في جملة «قرأ التلميذ الكتاب»؟|فاعل مرفوع|مفعول به منصوب|اسم مجرور|التلميذ هو من قام بفعل القراءة.
ما اسم الفاعل من الفعل «كتب»؟|كاتب|مكتوب|كتاب|يُصاغ اسم الفاعل من الفعل الثلاثي على وزن فاعل.
ما العلاقة بين كلمتي «النجاح» و«الفشل»؟|تضاد|ترادف|تطابق|تدل الكلمتان على معنيين متقابلين.
En quelle année le Maroc a-t-il retrouvé son indépendance ?|1956|1912|1975|L’année 1956 marque la fin du protectorat au Maroc.
À quelle date débute la Seconde Guerre mondiale en Europe ?|1939|1914|1945|L’invasion de la Pologne en septembre 1939 marque le début de la guerre en Europe.
Comment calcule-t-on la densité de population ?|Population divisée par superficie|Superficie divisée par population|Population multipliée par superficie|La densité s’exprime généralement en habitants par km².
Quelle action illustre la participation citoyenne au collège ?|Élire les délégués|Empêcher un débat|Ignorer les avis|Le vote permet aux élèves de choisir leurs représentants.
ما معنى الأمانة؟|حفظ الحقوق وأداؤها|إخفاء الحقيقة|إضاعة الودائع|من الأمانة رد الودائع إلى أصحابها.
ما المقصود بالشورى؟|تبادل الرأي قبل اتخاذ القرار|فرض الرأي|رفض الحوار|تقوم الشورى على الاستماع والمشاركة في الرأي.
أي سلوك يدل على صلة الرحم؟|زيارة الأقارب|مقاطعة الأسرة|إيذاء الجيران|تتحقق صلة الرحم بالإحسان إلى الأقارب وتفقد أحوالهم.
ما معنى الإيثار؟|تقديم الغير على النفس|احتقار الآخرين|الأنانية|الإيثار هو تفضيل مصلحة الغير على المصلحة الشخصية.
`)
const paperBank=[]
for(let i=0;i<9;i++){
let f=fiches[i],qs=[f.slice(3,8),f.slice(8,13),...extraPapers.slice(2*i,2*i+2),...complements[i]]
paperBank.push({kind:0,level:Math.floor(i/3),sub:i%3,title:f[0],qs,minutes:20})
}
for(let l=0;l<3;l++)paperBank.push({kind:1,level:l,sub:7,title:'Bilan de sciences · '+(l+1)+'AC',qs:paperBank.slice(l*3,l*3+3).flatMap((p,j)=>p.qs.slice(0,j===l?6:7)),minutes:45})
for(let i=0;i<7;i++)paperBank.push({kind:2,level:2,sub:i,title:'Régional blanc · '+schoolSubjects[i],qs:[...regionalRows.slice(4*i,4*i+4),...complements[9+i]],minutes:30})
smenu.splice(2,0,'epreuves|Contrôles et examens|FileText')
tmenu.splice(tmenu.findIndex(x=>x.startsWith('evaluations|')),1,'epreuves|Contrôles et examens|FileText')
data.papers??={assigned:[],results:[]}
const papers=data.papers
let paperTab=0,paperLevel=Math.min(data.group,2),paperSub=0,paperResult=-1
const paperOld=screenContent
const allPapers=()=>paperBank.concat(papers.assigned)
const paperGrade=r=>Number((20*r.answers.filter(v=>v===1).length/r.qs.length).toFixed(2)).toLocaleString('fr-FR')
const paperInfo=p=>[niveaux[p.level],schoolSubjects[p.sub],p.qs.length+' questions',p.minutes+' min'].join(' · ')
function paperChange(n){paperTab=n;paperSub=0;paperResult=-1;render()}
function paperPage(){
if(!prof&&papers.active)return paperSession()
let top='<div class="rev papers">'+tabset(paperTypes,paperTab,i=>'paperChange('+i+')')
if(paperTab===3)return top+paperResults()+'</div>'
let level=paperTab===2?2:paperLevel
let pool=allPapers().map((p,i)=>({...p,i})).filter(p=>p.kind===paperTab&&p.level===level&&(prof||p.group==null||p.group===data.group))
let visible=pool.filter(p=>!paperSub||p.sub===paperSub-1).reverse()
return top+'<section class="revTop">'+(paperTab===2?'<b>3ᵉ année collège</b>':selectRev('Niveau',niveaux.slice(0,3),level,'paperLevel=+this.value;paperSub=0;render()'))+'<label>Matière<select onchange="paperSub=+this.value;render()"><option value="0">Toutes les matières</option>'+[...new Set(pool.map(p=>p.sub))].map(k=>'<option value="'+(k+1)+'" '+(paperSub===k+1?'selected':'')+'>'+schoolSubjects[k]+'</option>').join('')+'</select></label>'+(prof?revBtn('＋ Créer un sujet','paperForm()',true):'<strong>Note sur 20 · Corrigé inclus</strong>')+'</section><p class="revNote">'+(paperTab===2?'Mini-sujets d’entraînement au régional, sans valeur officielle. ':'Sujets d’entraînement. ')+(prof?'Les attributions et résultats restent sur ce navigateur.':'Les questions ont le même poids. Le temps continue si tu quittes la page.')+'</p><div class="revGrid">'+(visible.map(p=>{
let assigned=p.group!=null
return '<article style="'+pal(p.i%4)+'"><div class="revSubject">'+icon(assigned?'Users':'ClipboardList')+esc(assigned?(prof?data.classes[p.group]:'Mon enseignant'):schoolSubjects[p.sub])+'</div><h3 dir="auto">'+esc(p.title)+'</h3><p>'+paperInfo(p)+'</p><div class="paperActions">'+(prof?revBtn('Aperçu','paperPreview('+p.i+')')+(assigned?'':revBtn('Attribuer','paperForm('+p.i+')',true)):revBtn('Commencer','paperStart('+p.i+')',true))+'</div></article>'
}).join('')||'<section>Aucun sujet pour cette matière. '+revBtn('Afficher tout','paperSub=0;render()')+'</section>')+'</div></div>'
}
function paperPreview(i){
let p=allPapers()[i]
modal(p.title,'<p>'+paperInfo(p)+'</p>'+p.qs.map(([q,a,b,c,d],n)=>'<div class="revReview"><section dir="auto"><b>'+(n+1)+'. '+esc(q)+'</b><p>'+[a,b,c].map(esc).join(' · ')+'</p><details><summary>Corrigé</summary>'+esc(a)+' — '+esc(d)+'</details></section></div>').join(''))
}
function paperFields(q=['','','','','']){
return '<fieldset class="paperFields"><legend>Question</legend>'+['Énoncé','Bonne réponse','Autre choix 1','Autre choix 2','Explication du corrigé'].map((label,i)=>'<label>'+label+'<input dir="auto" required maxlength="450" value="'+esc(q[i])+'"></label>').join('')+revBtn('Retirer',"if(this.form.querySelectorAll('fieldset').length>1)this.closest('fieldset').remove()")+'</fieldset>'
}
function paperForm(i){
if(!prof)return
let p=paperBank[i]||{title:'',level:paperTab===2?2:paperLevel,sub:Math.max(0,paperSub-1),minutes:20,qs:[undefined]}
modal('Attribuer un sujet','<form class="rev paperForm" onsubmit="event.preventDefault();paperPublish(this)"><b>'+paperTypes[paperTab]+'</b><label>Titre<input name="caption" required dir="auto" maxlength="90" value="'+esc(p.title)+'"></label>'+selectRev('Classe',data.classes,p.level,'')+selectRev('Matière',schoolSubjects,p.sub,'')+'<label>Durée en minutes<input type="number" name="minutes" required min="1" max="180" value="'+p.minutes+'"></label><div id="paperItems">'+p.qs.map(q=>paperFields(q)).join('')+'</div>'+revBtn('＋ Ajouter une question',"$('paperItems').insertAdjacentHTML('beforeend',paperFields());$('paperItems').lastElementChild.querySelector('input').focus()")+'<p id="paperError" role="alert"></p><button class="primary">Attribuer à la classe</button></form>')
}
function paperPublish(form){
if(!prof)return
let [group,sub]=Array.from(form.querySelectorAll('select'),el=>+el.value),level=group<3?group:paperLevel
let qs=Array.from(form.querySelectorAll('fieldset'),el=>Array.from(el.querySelectorAll('input'),x=>x.value.trim()))
let title=form.elements.caption.value.trim()
if(paperTab===2&&group<2)return $('paperError').textContent='Choisis une classe de 3ᵉ année pour le régional.'
if(!title||!qs.length||qs.some(q=>q.some(t=>!t)||new Set(q.slice(1,4).map(norm)).size!==3))return $('paperError').textContent='Complète chaque champ avec trois choix différents.'
papers.assigned.push({kind:paperTab,level:paperTab===2?2:level,group,sub,qs,title,minutes:+form.elements.minutes.value})
save();$('pop').close();paperLevel=level;paperSub=0;render()
}
function paperStart(i){
let p=allPapers()[i];if(prof||!p||papers.active||p.group!=null&&p.group!==data.group)return
papers.active={...p,answers:p.qs.map(()=>0),order:p.qs.map(()=>shuffled([1,2,3])),pos:0,end:Date.now()+p.minutes*60000,studentGroup:data.group}
save();render()
}
function paperClock(){
let r=papers.active;if(!r||prof||page!=='epreuves')return
let sec=Math.ceil((r.end-Date.now())/1000)
if(sec<=0)return paperFinish()
if($('paperTime'))$('paperTime').textContent=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')
}
function paperChoose(k){let r=papers.active;if(!r||Date.now()>=r.end)return paperClock();r.answers[r.pos]=k;save();render()}
function paperSession(){
let r=papers.active,n=r.pos,q=r.qs[n],count=r.answers.filter(Boolean).length
tm=setInterval(paperClock,500);setTimeout(paperClock,0)
return revHead(esc(r.title),paperInfo(r),'Clock')+'<div class="rev papers"><section class="exam"><div class="revLine"><strong>Question '+(n+1)+' / '+r.qs.length+'</strong><b id="paperTime">Temps restant</b></div><progress value="'+count+'" max="'+r.qs.length+'"></progress><h2 dir="auto">'+esc(q[0])+'</h2>'+r.order[n].map(k=>button('<bdi dir="auto">'+esc(q[k])+'</bdi>','paperChoose('+k+')','option '+(r.answers[n]===k?'selected':''))).join('')+'<div class="revLine">'+(n?revBtn('← Précédent','papers.active.pos--;save();render()'):'')+(n<r.qs.length-1?revBtn('Suivant →','papers.active.pos++;save();render()',true):revBtn('Rendre ma copie',"if(confirm('Rendre ta copie ? Il reste '+(papers.active.answers.filter(a=>!a).length)+' question(s) sans réponse.'))paperFinish()",true))+'</div><small>'+count+' réponse(s) enregistrée(s)</small> '+revBtn('Abandonner',"if(confirm('Quitter sans note ?')){delete papers.active;save();render()}")+'</section></div>'
}
function paperFinish(){
let r=papers.active;if(!r||prof)return
clearInterval(tm);r.date=new Date().toLocaleString('fr-FR');delete r.order
papers.results.unshift(r);papers.results.length=Math.min(60,papers.results.length);delete papers.active
save();paperTab=3;paperResult=0;if(location.hash!=='#epreuves/2')location.hash='epreuves/2';render()
}
function paperResults(){
let r=papers.results[paperResult]
if(r)return '<section class="revReview">'+revBtn('← Résultats','paperChange(3)')+'<h2 dir="auto">'+esc(r.title)+' · '+paperGrade(r)+' / 20</h2>'+r.qs.map((q,n)=>'<section><b dir="auto">'+(r.answers[n]===1?'✅ ':'🔎 ')+(n+1)+'. '+esc(q[0])+'</b><p>Réponse · <bdi>'+esc(q[r.answers[n]]&&r.answers[n]?q[r.answers[n]]:'Sans réponse')+'</bdi></p><strong>Correction · <bdi>'+esc(q[1])+'</bdi></strong><p dir="auto">'+esc(q[4])+'</p></section>').join('')+'</section>'
return '<section><h2>'+(prof?'Copies de l’élève de démonstration':'Mes notes')+'</h2>'+(papers.results.map((p,i)=>'<div class="revLine"><div><b dir="auto">'+esc(p.title)+'</b><br><small>'+paperTypes[p.kind]+' · '+esc(data.classes[p.studentGroup]||niveaux[p.level])+' · '+p.date+'</small></div><strong>'+paperGrade(p)+' / 20</strong>'+revBtn('Voir la copie','paperResult='+i+';render()')+'</div>').join('')||'<p>Aucune copie rendue pour le moment.</p>')+'</section>'
}
const agendaTypes=['Contrôle','Examen de classe','Régional blanc']
const sampleDates=['2027-01-11','2027-01-13','2027-01-15','2027-01-19']
papers.agenda??=Array.from({length:3},(_,group)=>sampleDates.map((date,i)=>({
 group,date,hour:['09:00','10:30','14:00','09:00'][i],minutes:i===3?90:60,
 room:'Salle '+(group+1),kind:i===3?1:0,sub:i===3?7:i,paper:i===3?9+group:3*group+i,
 title:i===3?'Bilan de sciences':fiches[3*group+i][0],demo:true
}))).flat().concat([{group:2,date:'2027-05-18',hour:'08:30',minutes:90,room:'Salle 3',kind:2,sub:0,paper:12,title:'Préparation au régional',demo:true}])
let agendaGroup=-1,agendaFilter=0,agendaMonth='',showSamples=true
const agendaDate=d=>new Date(d+'T12:00:00').toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'})
function agendaOptions(label,name,values,selected,change=''){
return '<label>'+label+'<select name="'+name+'" onchange="'+change+'">'+values.map((v,i)=>'<option value="'+i+'" '+(selected===i?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select></label>'
}
function agendaView(){
let group=prof?(agendaGroup<0?data.group:agendaGroup):data.group
let dates=papers.agenda.map((v,id)=>({...v,id})).filter(e=>e.group===group&&(showSamples||!e.demo)&&(!agendaFilter||e.kind===agendaFilter-1)&&e.date.startsWith(agendaMonth)).sort((a,b)=>(a.date+a.hour).localeCompare(b.date+b.hour))
let today=new Date().toLocaleDateString('sv-SE',{timeZone:'Africa/Casablanca'})
let items=dates.map(e=>{
let p=allPapers()[e.paper],available=p&&(p.group==null||p.group===group)
return '<section class="dateCard" style="'+pal(e.kind)+'"><div class="dateBlock">'+icon('Clock')+'<div><b>'+agendaDate(e.date)+'</b><br>'+e.hour+' · '+e.minutes+' min</div></div><div class="eventInfo"><small>'+agendaTypes[e.kind]+(e.demo?' · Date fictive':'')+(e.date<today?' · Passé':'')+'</small><h3>'+schoolSubjects[e.sub]+'</h3><div>'+esc(e.title)+(e.room?' · '+esc(e.room):'')+'</div></div><div class="eventButtons">'+(available?revBtn(prof?'Aperçu du sujet':'S’entraîner',prof?'paperPreview('+e.paper+')':'paperStart('+e.paper+')',true):'')+(prof?revBtn('Modifier','eventEditor('+e.id+')')+revBtn('Retirer','removeEvent('+e.id+')'):'')+'</div></section>'
}).join('')
return '<div class="rev schedule"><section class="revTop">'+(prof?agendaOptions('Classe','group',data.classes,group,'agendaGroup=+this.value;render()'):'<h2>'+esc(data.classes[group])+'</h2>')+agendaOptions('Épreuve','filter',['Toutes les épreuves',...agendaTypes],agendaFilter,'agendaFilter=+this.value;render()')+'<label>Mois<input type="month" value="'+agendaMonth+'" onchange="agendaMonth=this.value;render()"></label>'+(agendaMonth?revBtn('Tous les mois',"agendaMonth='';render()"):'')+(prof?revBtn('＋ Planifier','eventEditor()',true):'')+'</section><div class="revNote"><b>Planning de l’école</b><p>Les dates fictives servent d’exemple. Seules les dates saisies par l’enseignant correspondent à son planning sur ce navigateur.</p>'+revBtn(showSamples?'Masquer les exemples':'Voir les dates fictives','showSamples=!showSamples;render()')+'</div>'+(items||'<section>Aucune épreuve pour cette sélection.</section>')+'</div>'
}
function relatedOptions(group,kind,sub,chosen){
return '<option value="-1">Sans sujet associé</option>'+allPapers().map((p,i)=>p.kind===kind&&p.sub===sub&&(p.group==null?p.level===group:p.group===group)?'<option value="'+i+'" '+(i===chosen?'selected':'')+'>'+esc(p.title)+'</option>':'').join('')
}
function updateRelated(form){
const a=form.elements
a.paper.innerHTML=relatedOptions(+a.group.value,+a.kind.value,+a.sub.value,-1)
}
function eventEditor(id=-1){
if(!prof)return
let e=papers.agenda[id]||{group:agendaGroup<0?data.group:agendaGroup,kind:0,sub:0,paper:-1,hour:'09:00',date:'',title:'',minutes:60,room:''}
modal(id<0?'Planifier une épreuve':'Modifier une épreuve','<form class="rev eventForm" onsubmit="event.preventDefault();saveEvent(this,'+id+')">'+agendaOptions('Classe','group',data.classes,e.group,'updateRelated(this.form)')+agendaOptions('Type','kind',agendaTypes,e.kind,'updateRelated(this.form)')+agendaOptions('Matière','sub',schoolSubjects,e.sub,'updateRelated(this.form)')+'<label>Titre<input name="caption" required maxlength="85" placeholder="Ex. Contrôle n° 2" value="'+esc(e.title)+'"></label><label>Date<input type="date" name="day" required value="'+e.date+'"></label><label>Heure<input type="time" name="hour" required value="'+e.hour+'"></label><label>Durée en minutes<input name="minutes" type="number" min="1" max="360" required value="'+e.minutes+'"></label><label>Salle<input name="room" maxlength="40" value="'+esc(e.room)+'"></label><label class="whole">Sujet d’entraînement facultatif<select name="paper">'+relatedOptions(e.group,e.kind,e.sub,e.paper)+'</select></label>'+(e.demo?'<small class="whole">Enregistrer remplacera la date fictive par une date de classe.</small>':'')+'<div class="whole" id="agendaError" role="alert"></div><button class="primary whole">Enregistrer au planning</button></form>')
}
function saveEvent(form,id){
if(!prof)return
let a=form.elements,e={group:+a.group.value,kind:+a.kind.value,sub:+a.sub.value,title:a.caption.value.trim(),date:a.day.value,hour:a.hour.value,minutes:+a.minutes.value,room:a.room.value.trim(),paper:+a.paper.value,demo:false}
if(!e.title)return $('agendaError').textContent='Précise le titre de l’épreuve.'
if(e.kind===2&&e.group<2)return $('agendaError').textContent='Le régional blanc concerne la 3ᵉ année.'
const start=x=>+x.hour.slice(0,2)*60 + +x.hour.slice(3,5)
if(papers.agenda.some((x,j)=>j!==id&&!x.demo&&x.group===e.group&&x.date===e.date&&start(x)<start(e)+e.minutes&&start(e)<start(x)+x.minutes))return $('agendaError').textContent='Cette classe a déjà une épreuve sur ce créneau.'
if(id<0)papers.agenda.push(e);else papers.agenda[id]=e
agendaGroup=e.group;agendaMonth='';agendaFilter=0;save();$('pop').close();render()
}
function removeEvent(id){if(prof&&confirm('Retirer cette date du planning ? Le sujet restera disponible.')){papers.agenda.splice(id,1);save();render()}}
function thirdExamples(){
return '<div class="rev papers"><p class="revNote">3ᵉ année collège · Sujets d’entraînement avec correction et note sur 20. Ces exemples ne sont pas des annales officielles.</p><div class="revGrid">'+[11,12,13,14,15,16,17,18,6,7,8].map(i=>{
let p=paperBank[i]
return '<article style="'+pal(p.sub%4)+'"><div class="revSubject">'+icon('FileText')+schoolSubjects[p.sub]+'</div><h3>'+agendaTypes[p.kind]+'</h3><p>'+p.qs.length+' questions · '+p.minutes+' min</p>'+revBtn(prof?'Voir le sujet':'Commencer',prof?'paperPreview('+i+')':'paperStart('+i+')',true)+'</article>'
}).join('')+'</div></div>'
}
function agendaNav(){
let tabs=[['epreuves','Planning'],['epreuves/1','Exemples 3AC'],['epreuves/2','Sujets et notes'],['revision','Révisions']]
if(prof)tabs.push(['evaluations','Créer un quiz'])
return '<nav class="agendaNav" aria-label="Contrôles et examens">'+tabs.map(([path,t])=>link(path,t,'','btn '+(location.hash==='#'+path?'primary':''))).join('')+'</nav>'
}
screenContent=function(){
if(page==='epreuves'){
 if(!prof&&papers.active)return paperSession()
 return revHead('Contrôles et examens','Planning de l’école et sujets d’entraînement','ClipboardList')+agendaNav()+(idx===1?thirdExamples():idx===2?paperPage():agendaView())
}
let html=paperOld()
if(page==='revision'||page==='evaluations')return agendaNav()+html
if(page==='resultats')html+='<div class="rev"><section>'+link('epreuves/2','Sujets et notes','FileText','btn primary')+'</section></div>'
return html
}
render()
