// Suivi des plantations de baies : ce qui pousse, où, et une alerte quand c'est mûr.
export default ({$,esc,o_,T,Z,court,KEY})=>{
// [nom, heures de pousse, récolte min, max, feuille d'icônes (0 objets, 1 tenus), case]
const BAIES=[["Ceriz",12,2,4,0,11],["Maron",12,2,4,0,28],["Pêcha",12,2,4,0,40],["Fraive",12,2,4,0,16],["Willia",12,2,4,0,54],["Mepo",16,2,4,0,29],["Oran",16,2,4,0,34],["Kika",16,2,4,0,21],["Prine",48,2,4,0,39],["Sitrus",32,2,4,0,49],["Figuy",20,2,4,0,15],["Wiki",20,2,4,0,53],["Mago",20,2,4,0,26],["Gowav",20,2,4,0,18],["Papaya",20,2,4,0,36],["Framby",8,2,9,0,17],["Remu",8,2,9,0,43],["Nanab",8,2,9,0,32],["Repoi",8,2,9,0,44],["Nanana",8,2,9,0,33],["Grena",32,2,4,0,19],["Alga",32,2,4,0,10],["Qualot",32,2,4,0,41],["Lonme",32,2,4,0,25],["Résin",32,2,4,0,45],["Tamato",32,2,4,0,51],["Siam",24,2,9,0,48],["Mangou",24,2,9,0,27],["Rabuta",24,2,9,0,42],["Tronci",24,2,9,0,52],["Kiwan",60,2,14,0,22],["Palma",60,2,14,0,35],["Stekpa",60,2,14,0,50],["Durin",60,2,14,0,13],["Myrte",60,2,14,0,31],["Chocco",72,2,4,1,107],["Pocpoc",72,2,4,1,108],["Parma",72,2,4,1,110],["Ratam",72,2,4,1,109],["Nanone",72,2,4,1,111],["Pomroz",72,2,4,1,112],["Kébia",72,2,4,1,113],["Jouca",72,2,4,1,114],["Cobaba",72,2,4,1,115],["Yapap",72,2,4,1,116],["Panga",72,2,4,1,117],["Charti",72,2,4,1,118],["Sédra",72,2,4,1,119],["Fraigo",72,2,4,1,120],["Lampou",72,2,4,1,121],["Babiri",72,2,4,1,122],["Zalis",72,2,4,1,106],["Lichii",96,2,4,0,23],["Lingan",96,2,4,0,24],["Sailak",96,2,4,0,46],["Pitaye",96,2,4,0,37],["Abriko",96,2,4,0,9],["Lansat",96,2,4,1,99],["Frista",96,2,4,1,100],["Enigma",96,2,4,0,14],["Micle",96,2,4,0,30],["Chérim",96,2,4,0,12],["Jaboca",96,2,4,0,20],["Pommo",96,2,4,0,38],["Selro",48,2,9,0,47]];
// parcelles par lieu (118 en tout)
const CHAMPS={'Floraville':2,'Route 205':8,'Forge Fuego':4,'Forêt de Vestigion':4,'Route 206':4,'Route 207':4,'Route 208':4,'Route 209':4,'Bonville':4,'Route 210':8,'Route 211':4,'Route 212':8,'Verchamps':4,'Route 213':4,'Route 214':4,'Route 215':4,'Route 218':4,'Route 221':4,'Route 222':4,'Route 224':4,'Aire de Combat':4,'Route 225':4,'Chenal 226':4,'Route 228':4,'Route 229':4,'Aire de Détente':4,'Chenal 230':4};
const SIX=[['Aire de Combat','Chenal 230'],['Verchamps','Route 213']],EVB=['Grena','Lonme','Qualot','Tamato','Alga','Résin'];
const B={};BAIES.forEach(b=>B[b[0]]=b);
const ic=n=>{const[,,,,f,i]=B[n];return f?`<i class="o" style="background-image:url(tenus.webp);background-position:${-(i%20)*40}px ${-(i/20|0)*40}px"></i>`:o_(i)};
const lieu=n=>{const z=T[n]||Z.find(z=>court(z.t)==n);return`<a href="#z-${z.id}">${esc(n)}</a>`};
let E={l:[],t:0},doc=null,minut,avant=null,msg='',choix={b:'Grena',z:'Aire de Combat'};
const bon=o=>o&&Array.isArray(o.l)&&o.l.every(p=>B[p.b]&&CHAMPS[p.z]&&p.n>0&&p.p>0);
try{const x=JSON.parse(localStorage[KEY+'-ba']||'null');if(bon(x))E=x}catch{}
const pousser=()=>{if(!doc)return;clearTimeout(minut);minut=setTimeout(()=>doc.set({s:JSON.stringify(E)}).catch(()=>{}),900)};
const local=()=>{try{localStorage[KEY+'-ba']=JSON.stringify(E)}catch{}};
const sauver=()=>{E.t=Date.now();local();pousser()};
const mur=p=>p.p+B[p.b][1]*36e5,pret=p=>mur(p)<=Date.now();
const libres=z=>CHAMPS[z]-E.l.filter(p=>p.z==z).reduce((s,p)=>s+p.n,0);
const S=(n,s='s')=>n>1?s:'';
const duree=ms=>{const m=Math.max(1,Math.ceil(ms/6e4)),h=m/60|0;return h>=48?`${h/24|0} jours ${h%24?`${h%24} h`:''}`.trim():h?`${h} h ${String(m%60).padStart(2,'0')}`:`${m} min`};
const jour=t=>{const d=new Date(t),j=x=>new Date(x).setHours(0,0,0,0),n=Math.round((j(t)-j(Date.now()))/864e5);return`${{'-1':'hier',0:'aujourd’hui',1:'demain'}[n]??d.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})} à ${d.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})}`};
const saisie=t=>{const d=new Date(t-new Date(t).getTimezoneOffset()*6e4);return d.toISOString().slice(0,16)};
// les plants mûrs au même moment forment un groupe
const groupes=()=>{const G=[];[...E.l].sort((a,b)=>mur(a)-mur(b)).forEach(p=>{const m=mur(p),g=G.find(g=>pret(p)?g.pret:!g.pret&&Math.abs(g.m-m)<6e4);g?g.l.push(p):G.push({m,pret:pret(p),l:[p]})});return G};
const agenda=g=>{const f=t=>new Date(t).toISOString().replace(/[-:]|\.\d+/g,''),l=g.l.map(p=>`Baie ${p.b} (${p.n}) : ${p.z}`);return'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent('Baies à récolter : '+[...new Set(g.l.map(p=>p.z))].join(', '))+`&dates=${f(g.m)}/${f(g.m+18e5)}&details=`+encodeURIComponent(l.join('\n'))};
const ligne=p=>{const[,h,a,b]=B[p.b],r=pret(p),pc=Math.min(100,(Date.now()-p.p)/(h*36e3));return`<li><span class="bai">${ic(p.b)}</span><div><b>Baie ${esc(p.b)}${p.n>1?` × ${p.n}`:''}</b> <span class="meta">${lieu(p.z)}, ${a*p.n} à ${b*p.n} baies attendues</span><div class="bar bd" role="img" aria-label="${Math.floor(pc)} % de la pousse"><i style="width:${pc}%"></i></div><small>Plantée ${jour(p.p)}</small></div><div class="bab">${r?`<button class="chip go" data-ba="recolte" data-i="${p.i}">Récoltée</button><button class="chip" data-ba="replante" data-i="${p.i}" aria-label="Récoltée et replantée">Replantée</button>`:`<button class="chip" data-ba="retire" data-i="${p.i}" aria-label="Retirer la baie ${esc(p.b)} de ${esc(p.z)}">Retirer</button>`}</div></li>`};
const liste=()=>{const G=groupes();return`${msg?`<p class="bam" role="status">${msg}${avant?' <button class="chip" data-ba="annuler">Annuler</button>':''}</p>`:''}${G.length?G.map(g=>`<section class="bag ${g.pret?'mur':''}"><div class="bah"><h3>${g.pret?'Prêtes à récolter':`Prêtes dans ${duree(g.m-Date.now())}`}</h3>${g.pret?(g.l.length>1?'<button class="chip" data-ba="toutreplante">Tout replanté</button><button class="chip" data-ba="toutrecolte">Tout récolté</button>':''):`<span class="meta">${jour(g.m)}</span><a class="chip" href="${esc(agenda(g))}" target="_blank" rel="noopener">Rappel dans Google Agenda</a>`}</div><ul>${g.l.map(ligne).join('')}</ul></section>`).join(''):'<p>Aucune plantation suivie pour l’instant. Plantez et arrosez dans le jeu, puis notez-le ici.</p>'}`};
const nombre=()=>{const l=libres(choix.z);return l>0?`<label>Parcelles<select id="ban">${Array.from({length:l},(_,i)=>`<option>${i+1}</option>`).join('')}</select></label>`:''};
const infos=()=>{const[,h,a,b]=B[choix.b],l=libres(choix.z);return`${h} heures de pousse, ${a} à ${b} baies par plant. ${l>0?`${l} parcelle${S(l)} libre${S(l)} sur ${CHAMPS[choix.z]}.`:`Les ${CHAMPS[choix.z]} parcelles de ce lieu sont déjà prises dans votre suivi.`}`};
const formulaire=()=>`<div class="baf"><label>Baie<select id="bab" data-bac="b">${[['À EV',b=>EVB.includes(b[0])],['Toutes les autres',b=>!EVB.includes(b[0])]].map(([t,f])=>`<optgroup label="${t}">${BAIES.filter(f).sort((x,y)=>x[0].localeCompare(y[0],'fr')).map(b=>`<option value="${b[0]}" ${b[0]==choix.b?'selected':''}>${b[0]} (${b[1]} h)</option>`).join('')}</optgroup>`).join('')}</select></label>
 <label>Lieu<select id="baz" data-bac="z">${Object.keys(CHAMPS).map(z=>`<option ${z==choix.z?'selected':''}>${z}</option>`).join('')}</select></label>${nombre()}
 <label class="bad8">Plantée le<input id="bap" type="datetime-local" value="${choix.p||saisie(Date.now())}" max="${saisie(Date.now())}" data-bac="p"></label>
 <button class="chip go" data-ba="plante" ${libres(choix.z)>0?'':'disabled'}>Ajouter au suivi</button></div><p class="meta">${infos()}</p>`;
const six=()=>`<div class="tools">${SIX.map((s,i)=>{const ok=libres(s[0])>=4&&libres(s[1])>=2;return`<button class="chip" data-ba="six" data-i="${i}" ${ok?'':'disabled'}>${s.join(' et ')}</button>`}).join('')}</div>`;
const page=()=>`<div class="w"><h1 style="margin-top:28px">Mes plantations</h1><p>Notez ce que vous plantez : le guide vous prévient dès que c’est mûr, quel que soit l’onglet ouvert. Guide fermé, il ne peut pas vous alerter : ajoutez alors le rappel à Google Agenda.</p>
 <div id="bal"></div><h2>Ajouter une plantation</h2><div id="bafo"></div>
 <h3>Planter les six baies à EV d’un coup</h3><p>Une parcelle de chaque, plantées maintenant : quatre dans le premier lieu, deux dans le second. <a href="#ev-culture">Voir le guide de culture</a></p><div id="basi"></div>
 <p class="meta">La pousse suit l’horloge de la console et continue quand le jeu est éteint. Arrosez juste après avoir planté, sinon rien ne pousse. Durées d’après Pokébip.</p></div>`;
const dessiner=()=>{if(!$('#bal'))return;const f=document.activeElement?.id;$('#bal').innerHTML=liste();$('#bafo').innerHTML=formulaire();$('#basi').innerHTML=six();if(f&&$('#bafo').querySelector('#'+CSS.escape(f)))document.getElementById(f).focus()};
// ---- alerte, sur tous les onglets
const bande=document.createElement('div');bande.id='baa';bande.setAttribute('role','alert');bande.hidden=true;$('header').after(bande);
let der='';
const veiller=()=>{const en=$('header');bande.style.top=(getComputedStyle(en).position=='sticky'?en.offsetHeight:0)+'px';const R=E.l.filter(pret),n=R.length,a=$('nav a[href="#baies"]'),N=R.filter(p=>!p.v);
 a.innerHTML=`Baies${n?` <span class="bad" aria-label="${n} à récolter">${n}</span>`:''}`;
 const cle=location.hash=='#baies'?'':N.map(p=>p.i).join();if(cle!=der){der=cle;bande.hidden=!cle;const l=[...new Set(N.map(p=>`Baie ${p.b} (${p.z})`))];bande.innerHTML=cle?`<span><b>${N.length>1?'Des baies sont mûres':'Une baie est mûre'}</b> ${esc(l.slice(0,3).join(', '))}${l.length>3?` et ${l.length-3} autre${S(l.length-3)}`:''}</span><a class="chip" href="#baies">Voir</a><button class="chip" data-ba="vu">Plus tard</button>`:''}
 if($('#bal')){if(N.length){N.forEach(p=>p.v=1);sauver()}const act=document.activeElement?.closest?.('#bal');if(!act)$('#bal').innerHTML=liste()}};
setInterval(veiller,2e4);document.addEventListener('visibilitychange',()=>document.hidden||veiller());addEventListener('hashchange',()=>setTimeout(veiller));
const id=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6),memo=()=>avant=JSON.stringify(E.l),fini=()=>{sauver();dessiner();veiller()};
document.addEventListener('change',e=>{const c=e.target.dataset?.bac;if(!c)return;choix[c]=e.target.value;if(c!='p')dessiner()});
document.addEventListener('click',e=>{const b=e.target.closest('button[data-ba]');if(!b)return;const a=b.dataset.ba,i=b.dataset.i,p=E.l.find(p=>p.i==i),t=Date.now();
 if(a=='vu'){E.l.filter(pret).forEach(p=>p.v=1);sauver();return veiller()}
 if(a=='annuler'){E.l=JSON.parse(avant);avant=null;msg='Annulé.';return fini()}
 memo();
 if(a=='plante'){const s=new Date($('#bap').value).getTime(),n=+$('#ban').value;if(!(s>0)||s>t+6e4){avant=null;msg='La date de plantation doit être passée.';return dessiner()}
  E.l.push({i:id(),b:choix.b,z:choix.z,n,p:Math.abs(t-s)<6e4?t:s,v:0});msg=`Baie ${esc(choix.b)} ajoutée au suivi.`;delete choix.p}
 if(a=='six'){const[x,y]=SIX[i];EVB.forEach((k,j)=>E.l.push({i:id(),b:k,z:j<4?x:y,n:1,p:t,v:0}));msg='Les six baies à EV sont ajoutées au suivi.'}
 const re=p=>Object.assign(p,{p:t,v:0});
 if(a=='recolte'||a=='retire'){E.l=E.l.filter(q=>q!=p);msg=`Baie ${esc(p.b)} ${a=='retire'?'retirée du suivi':'récoltée'}.`}
 if(a=='replante'){re(p);msg=`Baie ${esc(p.b)} replantée. Pensez à arroser.`}
 if(a=='toutrecolte'){E.l=E.l.filter(q=>!pret(q));msg='Tout est récolté.'}
 if(a=='toutreplante'){E.l.filter(pret).forEach(re);msg='Tout est replanté. Pensez à arroser.'}
 fini()});
addEventListener('storage',e=>{if(e.key==KEY+'-ba'&&e.newValue)try{recevoir(JSON.parse(e.newValue))}catch{}});
const recevoir=o=>{if(bon(o)&&o.t>(E.t||0)){E=o;avant=null;msg='';local();dessiner();veiller()}};
veiller();
return{page,monter:()=>{msg='';avant=null;delete choix.p;dessiner();veiller()},synchro:d=>{d.onSnapshot(s=>{let o=null;if(s.exists)try{o=JSON.parse(s.data().s)}catch{}recevoir(o);if(!doc&&!s.metadata?.fromCache){doc=d;if(E.t>(o?.t||0))pousser()}})}}};
