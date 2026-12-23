// Constructeur d'équipe : 6 Pokémon, leurs attaques, et la couverture de types en attaque et en défense.
export default ({$,esc,plat,slug,m_,v_,vu,fait,NUM,Z,court,KEY})=>{
const COUL=['#6b6b5e','#b8420f','#2563b8','#2f7a2c','#8a6a00','#1f7480','#a3262b','#84358f','#8a5a22','#5b62ad','#c22a63','#65720f','#7a6832','#5d4a8a','#4b3fc4','#4a3c36','#566479','#b03d86'];
let D=null,pret=null,E={p:[null,null,null,null,null,null],t:0},cible=0,cap=0,doc=null,minut,PK={},CT={};
try{const x=JSON.parse(localStorage[KEY+'-eq']||'null');if(x?.p?.length==6)E=x}catch{}
const charger=()=>pret??=Promise.all(['equipe.json','tenus.json'].map(f=>fetch(f).then(r=>{if(!r.ok)throw 0;return r.json()}))).then(([d,o])=>{D=d;OT=o;o.forEach((x,i)=>OI[x[0]]=i);d.pk.forEach(p=>PK[p[0]+'|'+p[2]]=p);Z.forEach(z=>z.it.forEach(i=>{if(i.a&&/^CT/.test(i.n))CT[i.n.slice(2)]??=z}))}).catch(e=>{pret=null;throw e});
const sauver=()=>{E.t=Date.now();try{localStorage[KEY+'-eq']=JSON.stringify(E)}catch{}pousser()};
const pousser=()=>{if(!doc)return;clearTimeout(minut);minut=setTimeout(()=>doc.set({s:JSON.stringify(E)}).catch(()=>{}),900)};
// natures : [nom, statistique montée, statistique baissée], dans l'ordre PV, Att., Déf., Att. Spé., Déf. Spé., Vit.
const STAT=['PV','Attaque','Défense','Attaque Spéciale','Défense Spéciale','Vitesse'],AB=['PV','Att.','Déf.','Att. Spé.','Déf. Spé.','Vit.'];
const NAT=[['Solo',1,2],['Rigide',1,3],['Mauvais',1,4],['Brave',1,5],['Assuré',2,1],['Malin',2,3],['Lâche',2,4],['Relax',2,5],['Modeste',3,1],['Doux',3,2],['Foufou',3,4],['Discret',3,5],['Calme',4,1],['Gentil',4,2],['Prudent',4,3],['Malpoli',4,5],['Timide',5,1],['Pressé',5,2],['Jovial',5,3],['Naïf',5,4],['Hardi'],['Docile'],['Pudique'],['Bizarre'],['Sérieux']];
let EV=null,OT=[],OI={};
const nat=e=>NAT.find(n=>n[0]==e.nat)||[],niv=e=>e.n||50,iv=(e,s)=>e.iv?.[s]??31;
const stat=(p,e,s)=>{const b=p[7][s],ev=EV.lire(p[1])[s],L=niv(e),v=Math.floor((2*b+iv(e,s)+(ev>>2))*L/100);if(!s)return b==1?1:v+L+10;const[,u,d]=nat(e);return Math.floor((v+5)*(s==u?110:s==d?90:100)/100)};
const effet=(e,s)=>{const[,u,d]=nat(e);return s==u?'<span class="nu">+10 %</span>':s==d?'<span class="nd">−10 %</span>':''};
const optN=e=>`<option value="">Choisir la nature</option>${[1,2,3,4,5].map(u=>`<optgroup label="Monte : ${STAT[u]}">${NAT.filter(n=>n[1]==u).map(n=>`<option ${n[0]==e.nat?'selected':''} value="${n[0]}">${n[0]} (+${AB[u]} −${AB[n[2]]})</option>`).join('')}</optgroup>`).join('')}<optgroup label="Sans effet">${NAT.filter(n=>!n[1]).map(n=>`<option ${n[0]==e.nat?'selected':''}>${n[0]}</option>`).join('')}</optgroup>`;
// objets tenus : [nom, groupe, effet, lieu, {s: statistique et multiplicateur, p: Pokémon concernés, e: objet du compteur d'EV}]
const pourLui=(o,p)=>!o[4]?.p||o[4].p.includes(p[1]);
const optO=(e,p)=>{const G=new Map;OT.filter(o=>pourLui(o,p)).forEach(o=>G.has(o[1])?G.get(o[1]).push(o):G.set(o[1],[o]));const l=[...G];if(l.length&&l.at(-1)[0].startsWith('Réservés'))l.unshift(l.pop());
 return`<option value="">Aucun objet</option>${l.map(([g,a])=>`<optgroup label="${g}">${a.map(o=>`<option value="${esc(o[0])}" ${o[0]==e.o?'selected':''}>${esc(o[0])}${o[4]?.t?` (${o[4].t})`:/^Baie/.test(o[0])&&g=='Baies anti-type'?` (${o[2].match(/attaque (\S+?)(?: super|\.)/)[1]})`:''}</option>`).join('')}</optgroup>`).join('')}`};
const lieuO=t=>{let r=esc(t);const v=[];ZN.forEach(([n,id])=>{const q=esc(n);if(r.includes(q))r=r.split(q).join(`\u0001${v.push(`<a href="#z-${id}">${q}</a>`)-1}\u0002`)});return r.replace(/\u0001(\d+)\u0002/g,(_,i)=>v[i])};
const ZN=Z.map(z=>[court(z.t),z.id]).sort((a,b)=>b[0].length-a[0].length);
const infoO=(e,p)=>{const o=OT[OI[e.o]];if(!o)return'';const s=o[4]?.s||[],c=[];for(let i=0;i<s.length;i+=2)c.push(`${STAT[s[i]]} ${Math.floor(stat(p,e,s[i])*s[i+1])}`);
 return`${esc(o[2])}${c.length?` <b>En combat : ${c.join(', ')}.</b>`:''}${o[3]?`<br>Où le trouver : ${lieuO(o[3])}.`:''}`};
const icO=e=>{const i=OI[e.o];return i==null?'':`<i class="o" style="background-image:url(tenus.webp);background-position:${-(i%20)*40}px ${-(i/20|0)*40}px"></i>`};
const objet=(i,e,p)=>`<div class="eqa eqob"><span id="eo${i}">${icO(e)}</span><label>Objet <select id="eb${i}" data-eq="objet" data-i="${i}">${optO(e,p)}</select></label></div><small class="eqoi" id="eoi${i}">${infoO(e,p)}</small>`;
const tot=p=>EV.lire(p[1]).reduce((a,b)=>a+b,0);
const fiche=(i,e,p)=>{const ev=EV.lire(p[1]),n=esc(nom(p));return`${objet(i,e,p)}<label class="eqa">Nature <select id="en${i}" data-eq="nature" data-i="${i}">${optN(e)}</select></label>
 <table class="eqv"><caption class="sr">Statistiques de ${n}</caption><thead><tr><th>Statistique</th><th>IV</th><th>EV</th><th><label>Niv. <input id="el${i}" type="number" min="1" max="100" inputmode="numeric" data-eq="niveau" data-i="${i}" value="${niv(e)}" aria-label="Niveau de ${n}"></label></th></tr></thead><tbody>${STAT.map((t,s)=>`<tr><th scope="row">${t} <span id="ef${i}-${s}">${effet(e,s)}</span></th><td><input id="ei${i}-${s}" type="number" min="0" max="31" inputmode="numeric" data-eq="iv" data-i="${i}" data-s="${s}" value="${iv(e,s)}" aria-label="IV en ${t} de ${n}"></td><td><input id="ev${i}-${s}" type="number" min="0" max="252" inputmode="numeric" data-eq="ev" data-i="${i}" data-s="${s}" value="${ev[s]}" aria-label="EV en ${t} de ${n}"></td><td id="es${i}-${s}">${stat(p,e,s)}</td></tr>`).join('')}</tbody></table>
 <div class="eqa"><span class="meta" id="et${i}">${tot(p)} EV sur 510</span><button class="chip" data-eq="ev" data-i="${i}">Compteur d’EV</button></div>`};
// met à jour les nombres sans redessiner, pour ne pas perdre la saisie en cours
const majStats=()=>equipe().forEach(({i,e,p})=>{const ev=EV.lire(p[1]);STAT.forEach((_,s)=>{$(`#es${i}-${s}`).textContent=stat(p,e,s);$(`#ef${i}-${s}`).innerHTML=effet(e,s);$(`#ev${i}-${s}`).value=ev[s];$(`#ei${i}-${s}`).value=iv(e,s)});$(`#et${i}`).textContent=`${tot(p)} EV sur 510`;$(`#el${i}`).value=niv(e);$(`#eo${i}`).innerHTML=icO(e);$(`#eoi${i}`).innerHTML=infoO(e,p)});
const nom=p=>p[1]+(p[2]?` ${p[2]}`:''),badge=t=>`<span class="ty" style="background:${COUL[t]}">${D.t[t]}</span>`;
const x_=m=>({0:'0',.25:'¼',.5:'½',1:'1',2:'2',4:'4'})[m]??String(m).replace('.',',');
const mvN=n=>n?D.mv.findIndex(m=>m[0]==n):-1;
const degats=m=>m[4]<2&&!(m[6]&1);
// multiplicateur d'une attaque contre une combinaison de types (Lyophilisation bat l'Eau)
const eff=(m,ts)=>ts.reduce((s,t)=>s*(m[6]&4&&t==2?2:D.c[m[1]][t]),1);
const defense=(p,a,t)=>{let x=p[3].reduce((s,d)=>s*D.c[t][d],1);const e=D.ab[a]?.[1];if(e=='F')return x>1?x*.75:x;if(e=='W')return x>1?x:0;return e&&t in e?x*e[t]:x};
const equipe=()=>E.p.map((e,i)=>e&&PK[e.k]?{i,e,p:PK[e.k],a:PK[e.k][4][e.a]??PK[e.k][4][0],m:e.m.map(mvN).filter(j=>j>=0).map(j=>D.mv[j])}:null).filter(Boolean);
const source=(m,o)=>o=='M'?`CT${m[5]}`:o[0]=='L'?`niv. ${o.slice(1).replace('*',' avant évolution')}`:o=='E'?'œuf':o=='T'?'maître des capacités':'forme ou événement';
const cibles=()=>D.pk.filter(p=>!p[2]);

// Choisit quatre attaques : une forte du type du Pokémon, puis celles qui élargissent le plus la couverture de l'équipe.
const auto=(p,autres)=>{const c={},st=Math.max(...p[5]);
 p[6].forEach(([j,o])=>{const m=D.mv[j];if(!degats(m)||m[6]&2||o=='E'||o=='S'&&!p[2])return;const f=(m[2]||60)*(m[3]||100)/100*p[5][m[4]]/st*(p[3].includes(m[1])?1.5:1);if(!c[m[1]]||f>c[m[1]].f)c[m[1]]={m,f}});
 const pris=[],reste=new Set(cibles().filter(q=>!autres.some(m=>degats(m)&&eff(m,q[3])>1)));
 while(pris.length<4){let b=null;for(const t in c){const{m,f}=c[t];if(pris.includes(m))continue;let g=0;reste.forEach(q=>{if(eff(m,q[3])>1)g++});const s=pris.length?g*.6+f*.7:f+(p[3].includes(+t)?200:0);if(!b||s>b.s)b={m,s}}
  if(!b)break;pris.push(b.m);reste.forEach(q=>{if(eff(b.m,q[3])>1)reste.delete(q)})}
 const r=pris.map(m=>m[0]);while(r.length<4)r.push('');return r};

const carte=(i)=>{const e=E.p[i],p=e&&PK[e.k];if(!p)return`<div class="eqc vide"><button class="chip" data-eq="ajout" data-i="${i}">Ajouter un Pokémon</button></div>`;
 const l=p[6].map(([j,o])=>[D.mv[j],o]).sort((a,b)=>a[0][0].localeCompare(b[0][0],'fr'));
 const G=[['Par niveau',x=>x[1][0]=='L'],['Par CT',x=>x[1]=='M'],['Autres',x=>'ETS'.includes(x[1])]];
 const opt=(n)=>`<option value="">Aucune attaque</option>${G.map(([t,f])=>{const a=l.filter(f);return a.length?`<optgroup label="${t}">${a.map(([m,o])=>`<option value="${esc(m[0])}" ${m[0]==n?'selected':''}>${esc(m[0])} (${D.t[m[1]]}${m[4]==2?', statut':m[2]?`, ${m[2]}`:''})</option>`).join('')}</optgroup>`:''}).join('')}`;
 return`<div class="eqc"><div class="eqh"><a href="#p-${slug(p[1])}">${m_(NUM[p[1]].i)}<b>${esc(nom(p))}</b></a><button class="chip" data-eq="retirer" data-i="${i}" aria-label="Retirer ${esc(nom(p))}">Retirer</button></div><div>${p[3].map(badge).join(' ')}</div>
 ${p[4].length>1?`<label class="eqa">Talent <select id="ea${i}" data-eq="talent" data-i="${i}">${p[4].map((a,j)=>`<option value="${j}" ${j==(e.a||0)?'selected':''}>${esc(D.ab[a][0])}</option>`).join('')}</select></label>`:`<div class="eqa">Talent ${esc(D.ab[p[4][0]][0])}</div>`}
 ${fiche(i,e,p)}
 ${[0,1,2,3].map(j=>{const n=e.m[j],r=l.find(x=>x[0][0]==n),z=r&&r[1]=='M'&&CT[r[0][5]];return`<div class="eqm" style="border-color:${r?COUL[r[0][1]]:'var(--line)'}"><select id="em${i}-${j}" data-eq="attaque" data-i="${i}" data-j="${j}" aria-label="Attaque ${j+1} de ${esc(nom(p))}">${opt(n)}</select>${r?`<small>${badge(r[0][1])} ${['physique','spéciale','statut'][r[0][4]]}, ${source(...r)}${z?`, <a href="#z-${z.id}">${esc(court(z.t))}</a>`:''}</small>`:''}</div>`}).join('')}
 <button class="chip" data-eq="auto" data-i="${i}">Proposer des attaques</button></div>`};

const analyse=()=>{const T=equipe();if(!T.length)return'<p>Ajoutez un premier Pokémon pour voir votre couverture.</p>';
 const N=[...D.t.keys()],att=T.flatMap(x=>x.m.filter(degats).map(m=>({x,m})));
 const off=N.map(t=>{const b=Math.max(-1,...att.map(a=>eff(a.m,[t])));return{t,b,q:att.filter(a=>eff(a.m,[t])==b)}}),se=off.filter(o=>o.b>=2);
 const qui=o=>{const v=new Map;o.q.forEach(({x,m})=>v.set(x,[...(v.get(x)||[]),m[0]]));return[...v].map(([x,l])=>`<span title="${esc(nom(x.p)+' : '+l.join(', '))}">${m_(NUM[x.p[1]].i)}<small>${esc([...new Set(l)].join(', '))}</small></span>`).join('')};
 const C=cibles(),best=C.map(q=>[q,Math.max(-1,...att.map(a=>eff(a.m,q[3])))]),ok=best.filter(b=>b[1]>1).length,dur=best.filter(b=>b[1]<1).map(b=>b[0]);
 const def=N.map(t=>{const l=T.map(x=>defense(x.p,x.a,t));return{t,l,w:l.filter(v=>v>1).length,r:l.filter(v=>v<1).length}}),mal=def.filter(d=>d.w>d.r&&(d.w>1||!d.r)).sort((a,b)=>(b.w-b.r)-(a.w-a.r));
 const trous=off.filter(o=>o.b<2);
 const appr=t=>T.flatMap(x=>{const l=x.p[6].map(([j,o])=>[D.mv[j],o]).filter(([m,o])=>degats(m)&&!(m[6]&2)&&eff(m,[t])>1&&o!='E').sort((a,b)=>(b[0][2]||60)-(a[0][2]||60))[0];if(!l)return[];const z=l[1]=='M'&&CT[l[0][5]];return[`<b>${esc(nom(x.p))}</b> peut apprendre ${esc(l[0][0])} (${source(...l)}${z?`, <a href="#z-${z.id}">${esc(court(z.t))}</a>`:''})`]}).slice(0,3);
 const renfort=t=>{const l=D.pk.filter(p=>!p[2]&&fait('p:'+NUM[p[1]].n)&&!T.some(x=>x.p[1]==p[1])&&defense(p,p[4][0],t)<1).sort((a,b)=>b[5][0]+b[5][1]-a[5][0]-a[5][1]).slice(0,4);return l.length?` Parmi vos captures : ${l.map(p=>`<a href="#p-${slug(p[1])}">${esc(p[1])}</a>`).join(', ')}.`:''};
 return`<div class="eqs"><div><b>${se.length} sur 18</b> types touchés en super efficace</div><div><b>${ok} sur 493</b> Pokémon touchés en super efficace</div><div><b>${mal.length}</b> ${mal.length>1?'faiblesses mal couvertes':'faiblesse mal couverte'}</div></div>
 <h2>En attaque</h2><p>Le meilleur multiplicateur de votre équipe contre chaque type, et qui l’inflige.</p>${att.length?'':'<p>Aucune attaque offensive choisie pour l’instant.</p>'}
 <div class="eqo">${off.map(o=>`<div class="${o.b>=2?'bon':o.b==1?'':'mauv'}"><div>${badge(o.t)}<b>${o.b<0?'–':'×'+x_(o.b)}</b></div>${o.b>=2?qui(o):`<small>${o.b<0?'Aucune attaque':o.b==1?'Dégâts normaux':'Peu efficace'}</small>`}</div>`).join('')}</div>
 <h2>En défense</h2><p>Les dégâts que chaque Pokémon reçoit selon le type de l’attaque, talent compris.</p>
 <div class="scroll"><table class="eqd"><thead><tr><th>Attaque</th>${T.map(x=>`<th title="${esc(nom(x.p))}">${m_(NUM[x.p[1]].i)}<span class="sr">${esc(nom(x.p))}</span></th>`).join('')}<th>Faibles</th><th>Résistent</th></tr></thead><tbody>${def.map(d=>`<tr><td>${badge(d.t)}</td>${d.l.map(v=>`<td class="${v>=4?'f4':v>1?'f2':v==0?'r0':v<1?'r2':'n1'}">×${x_(v)}</td>`).join('')}<td><b>${d.w||'–'}</b></td><td><b>${d.r||'–'}</b></td></tr>`).join('')}</tbody></table></div>
 <h2>À améliorer</h2>${trous.length||mal.length?'':'<p>Rien à signaler : tous les types sont touchés en super efficace et aucune faiblesse ne domine.</p>'}
 ${trous.length?`<h3>Types à mieux toucher</h3><ul class="eql">${trous.map(o=>{const a=appr(o.t);return`<li>${badge(o.t)}<div>${a.length?a.join('<br>'):`Personne ne peut l’apprendre dans l’équipe. Il faut une attaque ${N.filter(t=>D.c[t][o.t]>1).map(t=>D.t[t]).join(', ')}.`}</div></li>`}).join('')}</ul>`:''}
 ${mal.length?`<h3>Faiblesses mal couvertes</h3><ul class="eql">${mal.map(d=>`<li>${badge(d.t)}<div>${d.w} Pokémon ${d.w>1?'faibles':'faible'}, ${d.r||'aucun'} qui résiste${d.r>1?'nt':''}. Ces types résistent : ${N.filter(t=>D.c[d.t][t]<1).map(t=>D.t[t]).join(', ')}.${renfort(d.t)}</div></li>`).join('')}</ul>`:''}
 ${att.length&&dur.length?`<h3>Pokémon qui résistent à toutes vos attaques (${dur.length})</h3><div class="chips">${dur.slice(0,24).map(p=>`<a class="chip" href="#p-${slug(p[1])}">${m_(NUM[p[1]].i)}${esc(p[1])}</a>`).join('')}${dur.length>24?`<span class="meta">et ${dur.length-24} autres</span>`:''}</div>`:''}`};

const dessiner=()=>{const r=$('#eq');if(!r||!D)return;const f=document.activeElement?.id,y=scrollY;
 r.innerHTML=`<div class="eqg">${[0,1,2,3,4,5].map(carte).join('')}</div>${E.p.some(Boolean)?'<div class="tools"><button class="chip" data-eq="vider">Vider l’équipe</button></div>':''}<div id="eqan">${analyse()}</div>`;
 scrollTo(0,y);if(f&&r.contains(document.getElementById(f)))document.getElementById(f).focus()};
const liste=()=>{const q=plat($('#eqq').value.trim()),a=D.pk.filter(p=>{const m=NUM[p[1]];return(!q||plat(nom(p)).includes(q)||p[3].some(t=>plat(D.t[t]).startsWith(q)))&&(!cap||fait('p:'+m.n))&&(!m.v||vu(m.v))});
 $('#eqr').innerHTML=a.map(p=>`<button data-eq="choix" data-pk="${esc(p[0]+'|'+p[2])}">${m_(NUM[p[1]].i)}<span><b>${esc(nom(p))}</b>${p[3].map(badge).join(' ')}</span></button>`).join('')||`<p>${cap?'Aucune capture ne correspond. Cochez vos Pokémon dans le Pokédex ou les zones.':'Aucun Pokémon ne correspond. Essayez un autre nom ou un type.'}</p>`};
const dlg=document.createElement('dialog');dlg.className='eqp';dlg.setAttribute('aria-label','Choisir un Pokémon');
dlg.innerHTML='<div class="tools"><input id="eqq" type="search" placeholder="Nom ou type" aria-label="Chercher par nom ou par type"><button class="chip" data-eq="cap" aria-pressed="false">Mes captures</button><button class="chip" data-eq="fermer">Fermer</button></div><div id="eqr"></div>';document.body.append(dlg);
const placer=(i,k)=>{const p=PK[k];E.p[i]={k,a:0,m:auto(p,equipe().filter(x=>x.i!=i).flatMap(x=>x.m))};sauver()};
$('#eqq').addEventListener('input',liste);
let vid=0;
document.addEventListener('click',async e=>{const b=e.target.closest('button[data-eq]');if(e.target==dlg)dlg.close();if(!b)return;const a=b.dataset.eq,i=+b.dataset.i;
 if(a=='ajout'){cible=i;$('#eqq').value='';liste();dlg.showModal();$('#eqr').scrollTop=0}
 if(a=='fermer')dlg.close();
 if(a=='cap'){cap=+!cap;b.setAttribute('aria-pressed',!!cap);liste()}
 if(a=='choix'){placer(cible,b.dataset.pk);dlg.close();dessiner()}
 if(a=='retirer'){E.p[i]=null;sauver();dessiner()}
 if(a=='ev'){EV.suivre(PK[E.p[i].k][1]);location.hash='ev'}
 if(a=='auto'){placerAttaques(i);dessiner()}
 if(a=='vider'){if(!vid){b.textContent='Toucher encore pour vider';vid=setTimeout(()=>{vid=0;b.textContent='Vider l’équipe'},4000)}else{clearTimeout(vid);vid=0;E.p=E.p.map(()=>null);sauver();dessiner()}}
 if(a=='rejoindre'){try{await charger()}catch{b.textContent='Chargement impossible, réessayez';return}const j=E.p.indexOf(null);if(j<0){b.textContent='Équipe complète';return}placer(j,b.dataset.pk);location.hash='equipe'}});
const placerAttaques=i=>{const x=E.p[i];x.m=auto(PK[x.k],equipe().filter(y=>y.i!=i).flatMap(y=>y.m));sauver()};
document.addEventListener('change',e=>{const s=e.target.closest('select[data-eq],input[data-i][data-eq]');if(!s)return;const x=E.p[+s.dataset.i],q=s.dataset.eq;
 if(q=='ev'){EV.poser(PK[x.k][1],+s.dataset.s,+s.value||0);return majStats()}
 if(q=='objet'){x.o=s.value;const p=OT[OI[x.o]]?.[4]?.e;EV.tenir(PK[x.k][1],p??-1);sauver();return majStats()}
 if(q=='iv'){const v=s.value.trim();(x.iv??=[31,31,31,31,31,31])[+s.dataset.s]=v==''?31:Math.max(0,Math.min(31,Math.round(+v)||0));sauver();return majStats()}
 if(q=='niveau'||q=='nature'){if(q=='nature')x.nat=s.value;else x.n=Math.max(1,Math.min(100,Math.round(+s.value)||50));sauver();return majStats()}
 if(s.dataset.eq=='talent')x.a=+s.value;else x.m[+s.dataset.j]=s.value;sauver();dessiner()});
const recevoir=x=>{if(x?.p?.length==6&&x.t>E.t){E=x;try{localStorage[KEY+'-eq']=JSON.stringify(E)}catch{}dessiner();return 1}};
addEventListener('storage',e=>{if(e.key==KEY+'-eq'&&e.newValue)try{recevoir(JSON.parse(e.newValue))}catch{}});
return{lier:x=>EV=x,rafraichir:()=>{if($('.eqv'))majStats()},
 page:()=>`<div class="w"><h1 style="margin-top:28px">Mon équipe</h1><p>Composez votre équipe de six. Les attaques sont proposées pour élargir la couverture, et vous pouvez les changer. Les EV sont ceux de votre <a href="#ev">compteur</a>. Les IV vont de 0 à 31 et valent 31 tant que vous ne les changez pas.</p><details class="pl"><summary>Trouver les IV d’un Pokémon</summary><p>Après la Ligue, avec le Pokédex de Sinnoh complet, parlez au scientifique tout à droite dans la Tour de Combat. Il débloque le juge des IV, visible depuis les Boîtes. Le jeu donne un mot, pas le chiffre exact :</p><div class="scroll"><table class="evtab"><thead><tr><th>Mot du juge</th><th>IV</th></tr></thead><tbody>${[['Exceptionnel','31'],['Fantastique','30'],['Très bon','26 à 29'],['Bon','16 à 25'],['Passable','1 à 15'],['Pas top','0']].map(([m,v])=>`<tr><td><b>${m}</b></td><td>${v}</td></tr>`).join('')}</tbody></table></div><p>« Au max » signifie que l’Entraînement Ultime a été fait : la statistique compte alors comme 31.</p></details><div id="eq"><p>Chargement des attaques…</p></div></div>`,
 monter:()=>charger().then(dessiner).catch(()=>{const r=$('#eq');if(r)r.innerHTML='<p>Les attaques n’ont pas pu se charger. Rechargez la page.</p>'}),
 bouton:m=>`<button class="chip" data-eq="rejoindre" data-pk="${m.n}|">Ajouter à mon équipe</button>`,
 membres:()=>[...new Set(E.p.filter(Boolean).map(x=>Object.values(NUM).find(m=>m.n==x.k.split('|')[0])?.k))].filter(Boolean),
 synchro:d=>{d.onSnapshot(s=>{let o=null;if(s.exists)try{o=JSON.parse(s.data().s)}catch{}recevoir(o);if(!doc&&!s.metadata?.fromCache){doc=d;if(E.t>(o?.t||0))pousser()}})}
}};
