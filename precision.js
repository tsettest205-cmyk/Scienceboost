
const previousShell=shell,previousHead=head,previousMetrics=metrics,previousClass=classPage,previousTeacher=professor,previousResult=resultView
const metricPix={
 eleve:[[259,272,259,68,68],[259,580,259,69,69],[259,893,260,71,65],[259,1221,259,68,68]],
 enseignant:[[208,282,226,83,65],[208,607,224,70,63],[208,877,229,68,61],[208,1221,225,59,62]],
 classes:[[228,271,202,85,57],[228,594,201,69,56],[228,878,208,65,50],[228,1225,201,66,57]],
 stats:[[205,254,208,85,61],[205,591,206,66,64],[205,892,211,73,61],[205,1242,208,64,63]],
 parcours:[null,[261,627,244,70,72],[261,935,242,72,72],[261,1232,240,74,80]],
 resultats:[null,[253,603,220,80,83],[253,914,220,80,86],[253,1225,220,82,86]]}
metrics=function(a){
if(!metricPix[page])return previousMetrics(a)
return cols(a.map(([k,t,v,d,u],i)=>{
let pix=metricPix[page][i],isResult=!i&&page==='resultats',isPath=!i&&page==='parcours',stats=page==='stats',ratio=page==='enseignant'&&i===2
return `<a class="metric refined" style="${pal(i)}" href="#${u}">${pix?'<b class="vectorMetric">'+icon(k)+'</b>':ring(isPath?(data.step||1)*25:average())}<div class="metricBody"><div>${t}</div><strong>${isPath?d:isResult?'<span class="good">↑ +6%</span>':esc(String(v).replace(' ↑',''))}${ratio?'<small class="good"> ↑ +'+(data.alt?8:6)+'%</small>':page==='eleve'&&i===2?'<small class="good"> ▲ +5%</small>':''}</strong>${isPath||page==='eleve'&&i===2?'':d?'<small>'+(isResult?'par rapport au mois dernier':d)+'</small>':''}</div></a>`}).join(''),4)}
head=function(){let s=previousHead();if(!role)return s
return s.replace(/<button onclick="location.hash=role">.*?<\/button>/,`<div class="homeAccount"><button class="bell" aria-label="Notifications" onclick="popup('notif')">${icon('Bell')}<sup>${role==='enseignant'?3:2}</sup></button><button class="account" onclick="popup('account')">${avatar()}${role==='eleve'?'Student':'Professor'} ${icon('ChevronDown')}</button><div id="account" class="popup" hidden>${link(role,'Tableau de bord') }${link('parametres','Paramètres')}${button('Se déconnecter','logout()')}</div><div hidden id="notif" class="popup">${role==='eleve'?link('parcours','Mon parcours')+link('resultats','Mes résultats'):link('classes','Mes classes')+link('stats','Statistiques')+link('messages','Messagerie')}</div></div>`)}
function profilePic(i,cls='face'){let p=[[208,270,700],[208,270,741],[208,270,781],[228,285,757]];return art(...(p[i]||p[i%3]),34,33,cls)}
shell=function(){
let s=previousShell(),modern=prof&&['stats','messages','parametres','aide'].includes(page)
if(prof&&!modern)s=s.replace(art(202,0,685,226,179,'deco'),art(259,0,740,235,124,'deco')).replace(link('aide','Aide','Headphones','side '),'')
if(modern)s=s.replace('work prof','work prof modern')
s=s.replace('id="account" class="popup">','id="account" class="popup">'+(prof?link('aide','Aide','Headphones'):''))
return s
}
function skillChart(a,labels,b=null){
let W=700,H=175,x=i=>59+605*i/(a.length-1),y=n=>H-n*1.51
let line=(v,c)=>`<polyline stroke="${c}" fill="none" stroke-width="3" points="${v.map((n,i)=>x(i)+','+y(n)).join(' ')}"/>${v.map((n,i)=>`<circle cx="${x(i)}" cy="${y(n)}" r="6" fill="${c}" stroke="white" stroke-width="1.5"/>`).join('')}`
return `<svg viewBox="0 0 700 210" class="graph curve" role="img" aria-label="${a.join(', ')} %"><defs><linearGradient id="sky" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#448fff" stop-opacity=".32"/><stop offset="1" stop-color="#448fff" stop-opacity=".04"/></linearGradient></defs>${[0,25,50,75,100].map(n=>`<path d="M49 ${y(n)}H678" stroke="#dce2f0"/><text x="41" y="${y(n)+6}" text-anchor="end" fill="#12275d" font-size="16">${n}%</text>`).join('')}${a.map((n,i)=>`<path d="M${x(i)} 23V175" stroke="#dee5ef"/><text font-size="16" text-anchor="middle" fill="#172c61" x="${x(i)}" y="203">${labels[i]}</text>`).join('')}<polygon points="59,175 ${a.map((n,i)=>x(i)+','+y(n)).join(' ')} 664,175" fill="url(#sky)"/>${line(a,'#0069f5')}${b?line(b,'#8b39e3'):a.map((n,i)=>`<text text-anchor="middle" fill="#0c256b" font-weight="bold" font-size="17" x="${x(i)}" y="${y(n)-12}">${n}%</text>`).join('')}</svg>`}
function resultsRef(){
let a=[[70,74,76,average()],[52,61,68,72,average()],[45,54,63,average()],[20,38,53,average()]][period],labels=[['Lun','Mer','Ven','Dim'],['15/11','22/11','29/11','06/12','13/12'],['Sept','Oct','Nov','Déc'],['Mars','Juin','Sept','Déc']][period]
let tabs=tabset(['7j','1 mois','3 mois','1 an'],period,i=>'period='+i+';render()')
return previousResult().replace(tabs,'').replace('Évolution de mes performances</div>','Évolution de mes performances'+tabs+'</div>').replace(graph(a),skillChart(a,labels)).replace(/<div class="tip">/,'<div class="tip resultsTip">')}
resultView=resultsRef
const oldStats=statsView
statsView=function(){return oldStats().replace(graph([50,72,85,90],true),skillChart([50,72,85,90],['Sep','Oct','Nov','Déc'],[39,60,70,70])).replace(ring(87),'<div class="donut"><div><strong>87%</strong><br>Moyenne<br>générale</div></div>').replace('<br>','<br>')}
professor=function(){
let s=previousTeacher()
if(data.alt)return s
return s.replace(/<td><a href="#eleves\/([0-2])">/g,(_,n)=>'<td><a class="nameRow" href="#eleves/'+n+'">'+profilePic(+n)).replace('🔴 3 élèves en difficulté en Physique','🔴 3 élèves en difficulté en Physique<br><small>À accompagner rapidement</small>').replace('🔵 Nouveau quiz disponible','🔵 Nouveau quiz disponible<br><small>« Les lois de Newton »</small>').replace('🏆 Votre classe a atteint 82% de réussite.','🏆 Félicitations !<br><small>Votre classe a atteint 82% de réussite.</small>').replace('width:24%','width:32%')}
const oldPath=pathView
pathView=function(){return oldPath().replace(/<b>(✅|[234])<\/b>/g,(s,n)=>'<b class="stop">'+(n==='✅'?'✓':n)+'</b>').replace('Voir les détails</a>','Voir les détails　→</a>').replace('Continuer</a>','▶　Continuer　→</a>').replace('<div class="timeline done">','<div class="timeline done">')}
let classPageNo=0
classTable=function(g=-1,q=''){
let rows=students.map((s,i)=>[s,i]).filter(([s,i])=>(g===-1||groups()[i]===g)&&norm(s).includes(norm(q)))
let max=Math.ceil(rows.length/4);classPageNo=Math.max(0,Math.min(max-1,classPageNo))
return table(['Photo','Nom et Prénom','Classe','Niveau actuel','Progression','Statut','Actions'],rows.slice(classPageNo*4,classPageNo*4+4).map(([s,i])=>[profilePic(i),esc(s),'<span class="pill">'+(groups()[i]+1)+'AC</span>','<span class="pill state'+(marks()[i]>80?1:marks()[i]>=65?2:3)+'">'+(marks()[i]>80?'Excellent':marks()[i]>=65?'Bon':'À renforcer')+'</span>','<div class="flex">'+marks()[i]+'% <progress max="100" value="'+marks()[i]+'"></progress></div>','<span class="good">● Actif</span>',link('eleves/'+i,'Voir','','btn compact')]))+tabset(Array.from({length:max},(_,i)=>i+1),classPageNo,i=>'classPageNo='+i+';filterStudents()')}
classPage=function(){
let s=previousClass().replace(ring(80),'<div class="donut classDonut"><div><strong>'+(120+data.newStudents.length)+'</strong><br>élèves</div></div>')
return s.replace(/(<div class="flex"><input id="studentSearch".*?<\/select><\/div>)/,'').replace('Liste des élèves</div>','Liste des élèves<input id="studentSearch" placeholder="Rechercher un élève…" oninput="filterStudents()"><select id="cl" aria-label="Classe" onchange="filterStudents()"><option value="-1">Filtres</option>'+opts(data.classes)+'</select></div>').replace('Ajouter un élève</button>',icon('Users')+'Ajouter un élève</button>').replace('Gérer les groupes</button>',icon('GraduationCap')+'Gérer les groupes</button>')}
let planLevel=-1
const examples=[['Les forces et le mouvement','Physique',1,12,85,3],['Réactions chimiques','Chimie',0,10,78,5],['Le génome et l’hérédité','SVT',0,8,0,6],['La géométrie dans l’espace','Mathématiques',2,14,91,8]]
function examplePlans(){return data.plans.map(p=>planLevel===-1||p.group===planLevel?link('cours/'+p.lesson,esc(p.title)+' · '+esc(data.classes[p.group]),'BookOpen','line fill'):'').join('')+examples.map(([t,m,g,n,v,j],i)=>planLevel!==-1&&planLevel!==g?'':`<a class="planLine" href="#cours/${j}">${art(241,894,[271,346,423,498][i],86,59)}<div>${t}<small>${m} • ${g+1}AC</small></div><span class="pill state${v?1:3}">${v?'Actif':'Planifié'}</span><div>${n} élèves<div class="flex"><progress max="100" value="${v}"></progress>${v}%</div></div>❯</a>`).join('')}
const plainPlan=planPage
planPage=function(){
let s=plainPlan()
let start=s.indexOf('Mes parcours</div>'),end=s.indexOf('</section>',start)
if(start>=0&&end>start)s=s.slice(0,start)+'Mes parcours<select aria-label="Filtrer par niveau" onchange="planLevel=+this.value;render()"><option value="-1">Tous les niveaux</option>'+data.classes.map((c,i)=>'<option value="'+i+'" '+(i===planLevel?'selected':'')+'>'+esc(c)+'</option>').join('')+'</select></div><div class="inside">'+examplePlans()+'</div>'+s.slice(end)
if(!stage)s=s.replace(/<form onsubmit="event.preventDefault\(\);advancePlan\(this\)">.*?<\/form>/,`<div class="goal">${art(241,270,363,115,161)}<form onsubmit="event.preventDefault();advancePlan(this)"><label>Objectif pédagogique<input name="title" required value="${esc(draft.title||'Remédier aux difficultés en Physique')}"></label><label class="spread">Niveau<select name="group">${data.classes.map((c,i)=>'<option value="'+i+'" '+(i===+(draft.group??1)?'selected':'')+'>'+esc(c)+'</option>').join('')}</select></label><div class="formatLine">Format ${['Parcours complet','Module unique','Mini-parcours'].map((t,i)=>`<label><input type="radio" name="format" value="${i}" ${i===+(draft.format||0)?'checked':''}><span>${t}</span></label>`).join('')}</div><button class="primary">➤　Créer mon parcours</button></form></div>`)
if(stage===1&&+draft.format!==1)s=s.replace('</select></label>','</select></label><label>Deuxième leçon<select name="more">'+opts(base.map(x=>x[1]))+'</select></label>'+(+draft.format===0?'<label>Troisième leçon<select name="last">'+opts(base.map(x=>x[1]))+'</select></label>':''))
return s.replace('Découverte de l’Univers<br>Niveau','Découverte de l’Univers<br>Niveau').replace(ring(76),'<div class="spread">'+ring(76)+'<div>🟢 Réussis　76%<br>🟡 En cours　14%<br>🔴 À revoir　10%</div></div>')}
const oldAssigned=assigned
assigned=function(){let i=0,plansList=data.plans.filter(p=>p.group===data.group);return oldAssigned().replace(/>Accéder<\/a>/g,x=>{let p=plansList[i++];return x+[p?.more,p?.last].filter(v=>v!=null).map(v=>link('cours/'+v,esc(base[v][1]))).join('')})}


let quizPg=0,subFilter=-1
quizRows=function(){
let a=courses().map((c,i)=>[c,i]).reverse().filter(([c])=>subFilter===-1||c[0]===subjects[subFilter]||subFilter===0&&['Physique','Chimie','Électricité'].includes(c[0]))
let total=Math.ceil(a.length/5);quizPg=Math.max(0,Math.min(quizPg,total-1))
return table(['Titre','Matière','Niveau','Type','Actions'],a.slice(quizPg*5,quizPg*5+5).map(([c,i])=>[icon(i%2?'ClipboardList':'FlaskConical')+' '+esc(c[1]),'<span class="pill">'+esc(c[0])+'</span>',(c[7]??i%3)+1+'AC',c[2]==='Évaluation complète'?'Évaluation':'Quiz',link('quiz/'+i,'Voir','','btn compact')+(c[8]?button('Modifier','writeExam('+(i-base.length)+')','compact'):'')]))+tabset(Array.from({length:total},(_,i)=>i+1),quizPg,i=>'quizPg='+i+';render()') }
const oldExams=exams
exams=function(){return oldExams().replace('Mes évaluations</div>','Mes évaluations<select aria-label="Matière" onchange="subFilter=+this.value;render()"><option value="-1">Toutes les matières</option>'+subjects.map((s,i)=>`<option value="${i}" ${i===subFilter?'selected':''}>${s}</option>`).join('')+'</select></div>').replace('＋ Créer un quiz','＋　Créer un quiz').replace('>Mes évaluations</button>','>'+icon('ClipboardList')+'Mes évaluations</button>').replace('>Banque de questions</button>','>'+icon('BookOpen')+'Banque de questions</button>').replace('>Résultats</button>','>'+icon('ChartColumn')+'Résultats</button>')}
const oldMessenger=messenger
messenger=function(){return oldMessenger().replace(/<div class="bubble (mine)?">/g,(s,m)=>s+(m?art(212,1143,332,50,50,'chatPic'):art(212,636,457,54,54,'chatPic'))).replace('>Envoyer</button>',' aria-label="Envoyer">➤</button>').replace('>Voir le profil</a>','>Voir le profil</a>').replace('<div class="middle">','<div class="middle">').replace('class="option" href="#eleves/','class="btn fill" href="#eleves/').replace('class="option" href="#eleves/','class="btn fill" href="#eleves/')}
const prevLib=documentsView
function docIcon(n){return art(231,273,[393,450,504,554,604][n%5],74,43,'thumb')}
documentsView=function(){let n=0,s=prevLib()
s=s.replace('>Tous</button>','>Tous</button>').replace('<th>Titre</th>','<th>Aperçu</th><th>Titre</th><th>Matière</th>').replace(/<tr><td>(.*?)<\/td><td>(\dAC)<\/td>/g,(_,name,grade)=>{let i=managePage*5+n++,actual=i-data.docs.length,sub=actual<0?'Cours':['Physique','Chimie','SVT','Physique','Mathématiques','SVT'][actual]||base[actual-libCards.length]?.[0]||'Sciences';return '<tr><td>'+docIcon(i)+'</td><td>'+name+'</td><td><span class="pill">'+sub+'</span></td><td>'+grade+'</td>'})
return s.replace(/>(Cours interactifs|Fiches de révision|Vidéos éducatives|Exercices et Quiz|Ressources interactives)<\/button>/g,(_,t)=>'>'+icon(['BookOpen','FileText','Play','ClipboardList','Atom'][['Cours interactifs','Fiches de révision','Vidéos éducatives','Exercices et Quiz','Ressources interactives'].indexOf(t)])+t+'</button>').replace(graph([20,30,50,60,70,78]),art(231,1263,742,239,93)).replace(bars(['Mathématiques','Physique-Chimie','SVT'],[28,24,26]),cols(['Mathématiques','Physique-Chimie','SVT'].map((s,i)=>'<div class="pale middle">'+icon(['ChartColumn','FlaskConical','Leaf'][i])+' '+s+'<br>'+[28,24,26][i]+' ressources</div>').join(''),3))}
const originalChat=chatbot
chatbot=function(){return originalChat().replace('<div class="bubble mine" style="width:fit-content">','<div class="bubble mine" style="width:fit-content">'+art(247,1129,255,62,61,'chatPic')).replace('☆ Vous pouvez aussi me demander','☆ Vous pouvez aussi me demander').replace('Notions expliquées en vidéo</button>',icon('BookOpen')+' Notions expliquées en vidéo</button>')}
const originalPrefs=preferences
preferences=function(){let s=originalPrefs()
if(!prof)s=s.replace('>Interactif</button>','>'+icon('Play')+'Interactif<small>(recommandé)</small></button>').replace('>Classique</button>','>'+icon('BookOpen')+'Classique</button>').replace('>Mixte</button>','>'+icon('ClipboardList')+'Mixte</button>').replace('Contraste élevé<input', 'Contraste élevé<input').replace('Lecture facile<input','Police adaptée (DYS)<input').replace('Sécurité et connexion','Sécurité et compte').replace('Conseil de ScienceBoost','Assistance')
return s}
const previousStudent=pupil
pupil=function(){return previousStudent().replace('>4</b>Certification','>🏆</b>Certification').replace('Commencer</a>','Commencer　→</a>').replace('Accéder</a>','Accéder　→</a>').replace('Explorer</a>','Explorer　→</a>')}
render()

