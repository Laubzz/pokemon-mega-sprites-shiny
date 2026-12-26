// Guide des EV : compteur par Pokémon, lieux d'entraînement (d'après Pokébip) et explications.
export default ({$,esc,plat,m_,o_,NUM,T,Z,DEX,court,KEY,EVD,EQ,PLAN})=>{
const ST=['PV','Attaque','Défense','Attaque Spéciale','Défense Spéciale','Vitesse'],AB=['PV','Att.','Déf.','Att. Spé.','Déf. Spé.','Vit.'];
const POUV=['Poids Pouvoir','Poignet Pouvoir','Ceinture Pouvoir','Lentille Pouvoir','Bandeau Pouvoir','Chaîne Pouvoir'],VIT=['PV Plus','Protéine','Fer','Calcium','Zinc','Carbone'],BAIE=['Baie Grena','Baie Alga','Baie Qualot','Baie Lonme','Baie Résin','Baie Tamato'];
// [zones, précision, Pokémon, niveaux, part des rencontres, astuce]
const LIEUX=[
[[['Route 201','Lac Vérité'],'Hautes herbes',['Keunotor'],'2-4','50 %, 60 % la nuit'],
 [['Route 205'],'Hautes herbes après la forêt',['Keunotor','Sancoki'],'10-12','55 %'],
 [['Route 212'],'Partie sud, avec Surf',['Axoloto','Maraiste'],'20-40','100 %']],
[[['Route 202'],'Hautes herbes',['Lixy'],'3-4','30 %','65 % avec un Pokémon Statik ou Paratonnerre en tête d’équipe'],
 [['Route 212'],'Partie sud, hautes herbes',['Mélokrik','Castorno'],'18-20','45 %, 55 % la nuit'],
 [['Lac Courage'],'Hautes herbes',['Castorno'],'34-36','45 %'],
 [['Bonaugure'],'Méga Canne',['Léviator','Poissoroy'],'20-55','100 %']],
[[['Entrée de Charbourg'],'Rez-de-chaussée',['Racaillou'],'4-8','80 %'],
 [['Mine de Charbourg'],'Dans toute la mine',['Racaillou','Onix'],'5-10','80 %'],
 [['Grotte du Ruinophile'],'Dans le tunnel',['Racaillou','Hippopotas'],'22-25','100 %'],
 [['Île de Fer'],'Rez-de-chaussée, sous-sol 1 et sous-sol 2 est',['Gravalanch','Racaillou','Onix'],'29-33','80 à 90 %'],
 [['Île de Fer'],'Sous-sol 2 ouest et sous-sol 3',['Gravalanch','Racaillou','Onix','Steelix'],'30-35','80 %']],
[[['Vieux Château'],'Dans tout le château',['Fantominus'],'12-16','100 %'],
 [['Route 212'],'Partie nord, hautes herbes',['Rosélia','Rozbouton'],'16-17','45 %','72,5 % avec un Pokémon Récolte en tête d’équipe'],
 [['Bonaugure','Célestia','Vestigion'],'Avec Surf',['Psykokwak','Akwakwak'],'20-40','100 %'],
 [['Aire de Détente'],'Avec Surf, après la Ligue',['Akwakwak'],'40-55','100 %']],
[[['Joliberges','Route 218'],'Avec Surf',['Tentacool','Tentacruel'],'20-40','65 %'],
 [['Rivamar','Chenal 223'],'Avec Surf',['Tentacruel','Babimanta'],'30-45','70 %']],
[[['Route 201','Lac Vérité'],'Hautes herbes',['Étourmi'],'2-4','50 %, 40 % la nuit'],
 [['Chemin Rocheux'],'À pied dans la grotte',['Nosferapti'],'4-6','78 %'],
 [['Mont Couronné'],'Avec Surf',['Nosferapti','Nosferalto'],'20-40','100 %'],
 [['Route Victoire'],'Sous-sol, avec Surf',['Nosferalto'],'35-50','100 %'],
 [['Route 225','Chenal 226'],'Hautes herbes, après la Ligue',['Rattata','Rattatac','Piafabec','Rapasdepic'],'20-53','80 %, 60 % la nuit'],
 [['Route 227','Route 228'],'Avec Surf, après la Ligue',['Ptitard','Têtarte'],'20-55','100 %']]];
const DRES={0:['Route 209','Cowgirl Danielle','cinq Keunotor de niveau 14 à 16','Keunotor',5],5:['Route 205','Pêcheur Abel','six Magicarpe de niveau 10','Magicarpe',6]};
// baies à EV : [zones avant la Ligue, zones de la Zone de Combat]
const OU=[[['Route 214','']],[['Forge Fuego','avec Surf']],[['Route 222','']],[['Route 221','avec Surf']],[['Route 211','côté Célestia']],[['Route 212','partie nord, avec Surf']]];
const OU2=[['Aire de Combat','Chenal 226'],['Route 225','Chenal 230'],['Aire de Détente','Chenal 226','Route 229'],['Aire de Combat','Route 228'],['Aire de Détente','Route 229','Chenal 230'],['Route 225','Route 228']];
// champs conseillés : [titre, texte, [[zone, texte, objet dont on montre la photo]]]
const CHAMPS=[
['Après la Ligue : Aire de Combat et Chenal 230','Le meilleur choix : <b>huit parcelles</b> pour un seul Vol, et quatre des six baies y poussent déjà (Grena, Lonme, Alga et Résin). Il ne reste qu’à apporter Qualot et Tamato. Il faut le Pokédex National pour sortir de la ville.',[['Aire de Combat','Quatre parcelles juste à gauche du Centre Pokémon.','baie-grena'],['Chenal 230','Sortez à l’est de la ville. Quatre parcelles au nord, avant l’eau : Surf est inutile.','baie-alga']]],
['Avant la Ligue : Verchamps et Route 213','<b>Huit parcelles</b> autour d’une ville où l’on arrive en Vol. Aucune baie à EV n’y pousse au départ, il faut toutes les apporter.',[['Verchamps','Quatre parcelles en face de l’Arène, derrière une maison.','baie-kika'],['Route 213','Sortez à l’est. Quatre parcelles contre les arbres, peu après l’entrée.','baie-fraive']]]];
const zl=n=>`<a href="#z-${zoneT(n).id}">${esc(n)}</a>`;
const culture=()=>`<p>Les six baies qui retirent des EV se cultivent toutes de la même façon : <b>32 heures</b> de pousse et <b>2 à 4 baies</b> par plant. Replantez-en une à chaque récolte et vous n’en manquerez plus. <a href="#baies">Suivre mes plantations et être prévenu</a></p>
 <h3>Où les trouver</h3><div class="scroll"><table class="evtab evbt"><thead><tr><th>Baie</th><th>Retire 10 EV en</th><th>Avant la Ligue</th><th>Zone de Combat</th></tr></thead><tbody>${ST.map((n,i)=>`<tr><td><span>${objL(BAIE[i])}<b>${BAIE[i]}</b></span></td><td>${n}</td><td>${OU[i].map(([z,t])=>zl(z)+(t?`<br><small>${t}</small>`:'')).join('')}</td><td>${OU2[i].map(zl).join(', ')}</td></tr>`).join('')}</tbody></table></div>
 <p>Trois autres sources : une baie au hasard chaque jour chez le Maître des Baies (${zl('Route 208')}), votre Pokémon suiveur, ou 1 PCo l’unité au ${zl('Parc des Combats')}.</p>
 <h3>Où cultiver les six à la fois</h3><p>Aucun lieu n’a six parcelles côte à côte : le maximum est de quatre. Il faut donc deux lieux voisins.</p>
 ${CHAMPS.map(([t,x,l])=>`<h3>${t}</h3><p>${x}</p><div class="evb">${l.map(([z,d,o])=>{const y=zoneT(z),i=y.it.find(i=>i.k==`${y.id}:${o}`);return`<div><h4>${zl(z)}</h4>${i?PLAN.photo(y,i):''}<p>${d}</p></div>`}).join('')}</div>`).join('')}
 <p>Besoin de plus de place ? L’${zl('Aire de Détente')} a quatre parcelles près du Centre Pokémon, avec Qualot et Résin. Côté Verchamps, la ${zl('Route 212')} en ajoute quatre juste à l’ouest de la ville.</p>
 <h3>Comment faire</h3><ul class="evt"><li>Prenez le Kwakarrosoir chez le fleuriste de ${zl('Floraville')}, et le Contrôleur de Baies de la Pokémontre chez le Maître des Baies, ${zl('Route 208')}. Il montre sur la carte les baies mûres.</li><li><b>Arrosez juste après avoir planté</b>, sinon rien ne pousse. La récolte est ensuite tirée au hasard : revenir arroser ne semble pas l’augmenter, d’après les essais de plusieurs joueurs.</li><li>Récoltez dès que c’est mûr, et gardez une baie de chaque sorte pour replanter.</li><li>Effacer 252 EV demande <b>26 baies</b>. Pour vider vite une statistique, plantez la même baie dans les huit parcelles : 16 à 32 baies par récolte.</li></ul>
 <h3>Et les fertilisants ?</h3><p><b>Ils n’existent pas dans Diamant Étincelant et Perle Scintillante.</b> Le Fertipousse, le Fertihumide, le Fertistable et le Fertiglu étaient vendus Route 208 dans Diamant, Perle et Platine. Dans les remakes, la même maison vend des baies à la place. Les conseils de fertilisants que vous pouvez lire ailleurs concernent les anciens jeux.</p>`;
const PROFILS=[['Attaquant physique rapide',[4,252,0,0,0,252]],['Attaquant spécial rapide',[4,0,0,252,0,252]],['Mur physique',[252,0,252,0,4,0]],['Mur spécial',[252,0,4,0,252,0]]];
const base=k=>[...EVD[+NUM[k].n-1]].map(Number),somme=a=>a.reduce((x,y)=>x+y,0),fmt=a=>a.map((v,s)=>v?`+${v} ${AB[s]}`:'').filter(Boolean).join(', ');
const zoneT=n=>T[n]||Z.find(z=>court(z.t)==n)||Z.find(z=>plat(court(z.t))==plat(n));
let E={l:[],a:0,s:5,t:0},doc=null,minut,avant=null,msg='';
const lireE=o=>o&&Array.isArray(o.l)&&o.l.every(f=>NUM[f.k]&&f.e?.length==6&&f.c?.length==6);
try{const x=JSON.parse(localStorage[KEY+'-ev']||'null');if(lireE(x))E=x}catch{}
const pousser=()=>{if(!doc)return;clearTimeout(minut);minut=setTimeout(()=>doc.set({s:JSON.stringify(E)}).catch(()=>{}),900)};
const sauver=()=>{E.t=Date.now();try{localStorage[KEY+'-ev']=JSON.stringify(E)}catch{}pousser()};
const F=()=>E.l[E.a],pas=()=>[2,3,10].includes(E.pas)?E.pas:1;
// gain réel d'un adversaire : objet Pouvoir (+8 dans sa statistique), puis Bracelet Macho et Pokérus (×2 chacun)
const gain=(f,b)=>{b=[...b];if(f.o>=0&&f.o<6)b[f.o]+=8;return b.map(v=>v*(f.o==6?2:1)*(f.v?2:1))};
const brut=(f,k)=>gain(f,base(k)),plus=(f,s)=>pas()==10?ST.map((_,i)=>i==s?10:0):gain(f,ST.map((_,i)=>i==s?pas():0));
const ajoute=(f,g)=>{let r=510-somme(f.e);g.forEach((v,s)=>{const n=Math.max(0,Math.min(v,252-f.e[s],r));f.e[s]+=n;r-=n})};
const ko=(f,k,s)=>{const g=brut(f,k)[s],r=f.c[s]-f.e[s];return r>0&&g?Math.ceil(r/g):0};
const memo=()=>avant=JSON.stringify(F());
// Pokémon battu en boucle : f.b = {k: nom, n: battus pendant la session, d: EV gagnés}
const boucle=f=>f?.b&&NUM[f.b.k]?f.b:null,statDe=k=>{const b=base(k);return b.indexOf(Math.max(...b))};
const blocBoucle=f=>{const b=boucle(f);if(!b)return`<div class="evbo"><h3>Pokémon battu en boucle</h3><p>Choisissez l’adversaire que vous allez enchaîner. Un seul bouton comptera ensuite chaque K.O.</p><label for="evl" class="sr">Pokémon à battre en boucle</label><input id="evl" type="search" autocomplete="off" placeholder="Nom du Pokémon"><div class="evks" id="evlr"></div></div>`;
 const s=statDe(b.k),n=ko(f,b.k,s),g=b.d.map((v,i)=>v?`+${v} en ${ST[i]}`:'').filter(Boolean).join(', ');
 return`<div class="evbo"><h3>Pokémon battu en boucle</h3><div class="evbl">${m_(NUM[b.k].i)}<span><b>${esc(b.k)}</b><small>${fmt(brut(f,b.k))} par K.O.</small></span><button class="chip go" data-ev="ko" data-n="${esc(b.k)}" data-i="b">+1 K.O.</button></div>
 <p role="status"><b>${b.n} battu${b.n>1?'s':''}</b> pendant cette session${g?` : ${g}`:''}. ${f.c[s]?n?`Encore ${n} pour l’objectif en ${ST[s]}.`:`Objectif atteint en ${ST[s]} : changez d’adversaire.`:''}</p>
 <div class="tools"><button class="chip" data-ev="session">Nouvelle session</button><button class="chip" data-ev="libre">Changer de Pokémon</button></div></div>`};
const boutonKO=(k,s)=>{const f=F(),m=NUM[k];if(!f)return`<span class="evk">${m_(m.i)}<span><b>${esc(k)}</b><small>${fmt(base(k))}</small></span></span>`;const n=ko(f,k,s);
 return`<span class="evw"><button class="evk" data-ev="ko" data-n="${esc(k)}">${m_(m.i)}<span><b>${esc(k)} battu</b><small>${fmt(brut(f,k))}</small>${n?`<small>encore ${n} pour l’objectif</small>`:''}</span></button><button class="chip" data-ev="boucle" data-n="${esc(k)}" aria-pressed="${boucle(f)?.k==k}" aria-label="Battre ${esc(k)} en boucle">En boucle</button></span>`};
const lieux=()=>{const s=E.s,d=DRES[s];return`<div class="tools" role="group" aria-label="Statistique à entraîner">${ST.map((n,i)=>`<button class="chip" data-ev="stat" data-i="${i}" aria-pressed="${i==s}">${n}</button>`).join('')}</div>
 <div class="evl">${LIEUX[s].map(([z,o,p,n,t,a])=>`<div><h3>${z.map(x=>`<a href="#z-${zoneT(x).id}">${esc(x)}</a>`).join(', ')}</h3><p>${o}. Niveaux ${n}.<br><b>${t}</b> des rencontres${a?`, ${a}`:''}.</p><div class="evks">${p.map(k=>boutonKO(k,s)).join('')}</div></div>`).join('')}
 ${d?`<div><h3><a href="#z-${zoneT(d[0]).id}">${d[0]}</a></h3><p><b>${d[1]}</b> aligne ${d[2]}, soit ${d[4]} EV de base par combat. La revanche se demande avec le Cherche VS.</p><div class="evks">${boutonKO(d[3],s)}</div></div>`:''}</div>
 ${s==2?'<p>Racaillou et Onix peuvent avoir Fermeté et survivre avec 1 PV. Prenez une attaque à coups multiples comme Balle Graine, ou un Pokémon avec Brise Moule.</p>':''}`};
const explique=f=>{if(pas()==10)return'Un accélérateur ajoute 10 EV, une baie en retire 10. L’objet tenu et le Pokérus n’y changent rien.';
 const a=[f.o>=0&&f.o<6?POUV[f.o]:f.o==6?'Bracelet Macho':'',f.v?'Pokérus':''].filter(Boolean),e=`${pas()} EV`;if(!a.length)return`Sans objet ni Pokérus, un adversaire à ${e} rapporte ${e}.`;
 const s=f.o>=0&&f.o<6?f.o:-1,g=plus(f,s<0?0:s),av=`Avec ${a.join(' et ')}, un adversaire à ${e}`;
 if(s<0)return`${av} rapporte ${g[0]} EV.`;const h=plus(f,s?0:1);return`${av} en ${ST[s]} rapporte ${g[s]} EV. Dans une autre statistique, il rapporte ${h[s?0:1]} EV, plus ${h[s]} en ${ST[s]}.`};
const compteur=()=>{const f=F(),t=f&&somme(f.e),tc=f&&somme(f.c);
 const eq=EQ.membres().filter(k=>NUM[k]&&!E.l.some(x=>x.k==k));
 return`<div class="tools">${E.l.map((x,i)=>`<button class="chip" data-ev="fiche" data-i="${i}" aria-pressed="${i==E.a}">${m_(NUM[x.k].i)}${esc(x.k)}</button>`).join('')}</div>
 <div class="evr"><label for="evq">${f?'Suivre un autre Pokémon':'Quel Pokémon entraînez-vous ?'}</label><input id="evq" type="search" autocomplete="off" placeholder="Nom du Pokémon"><div class="evks" id="evqr"></div>${eq.length?`<div class="tools">${eq.map(k=>`<button class="chip" data-ev="plus" data-n="${esc(k)}">${m_(NUM[k].i)}${esc(k)}</button>`).join('')}<span class="meta" style="align-self:center">dans votre équipe</span></div>`:''}</div>
 ${f?`<div class="evf"><div class="evo"><label>Objet tenu<select data-evc="o"><option value="-1">Aucun</option>${POUV.map((n,i)=>`<option value="${i}" ${f.o==i?'selected':''}>${n} (+8 ${AB[i]})</option>`).join('')}<option value="6" ${f.o==6?'selected':''}>Bracelet Macho (×2)</option></select></label><label>Répartition visée<select data-evc="p"><option value="">Choisir un modèle</option>${PROFILS.map(([n],i)=>`<option value="${i}">${n}</option>`).join('')}</select></label><label class="evv"><input type="checkbox" data-evc="v" ${f.v?'checked':''}> Pokérus (×2)</label></div>
 ${blocBoucle(f)}
 <p class="meta">Total : <b>${t} sur 510</b>${t>=510?', maximum atteint':''}.${tc>510?` Vos objectifs font ${tc}, soit ${tc-510} de trop.`:''}</p>
 <div class="tools" role="group" aria-label="Ce que valent les boutons plus et moins"><span class="meta" style="align-self:center">L’adversaire donne</span>${[1,2,3].map(x=>`<button class="chip" data-ev="pas" data-i="${x}" aria-pressed="${x==pas()}">${x} EV</button>`).join('')}<span class="meta" style="align-self:center">ou</span><button class="chip" data-ev="pas" data-i="10" aria-pressed="${pas()==10}">Accélérateur, baie</button></div><p class="meta" id="evg">${explique(f)}</p>
 ${ST.map((n,s)=>{const r=f.c[s]-f.e[s];return`<div class="evs"><b>${n}</b><div class="bar bd"><i style="width:${f.e[s]/2.52}%"></i>${f.c[s]?`<u style="left:${f.c[s]/2.52}%"></u>`:''}</div><div class="evn"><button class="chip" data-ev="baie" data-i="${s}" aria-label="${n}, moins ${plus(f,s)[s]}">−${plus(f,s)[s]}</button><input type="number" min="0" max="252" inputmode="numeric" data-evc="e" data-i="${s}" value="${f.e[s]}" aria-label="${n}, EV actuels"><button class="chip" data-ev="vit" data-i="${s}" aria-label="${n}, plus ${plus(f,s)[s]}">+${plus(f,s)[s]}</button><label>Objectif <input type="number" min="0" max="252" inputmode="numeric" data-evc="c" data-i="${s}" value="${f.c[s]}" aria-label="${n}, objectif"></label></div><small>${f.c[s]?r>0?`Il manque ${r} EV.`:r<0?`${-r} EV de trop.`:'Objectif atteint.':'&nbsp;'}</small></div>`}).join('')}
 <p class="meta">Vous pouvez aussi écrire le nombre directement.</p>
 <div class="evr"><label for="evb">Un autre Pokémon battu ou capturé</label><input id="evb" type="search" autocomplete="off" placeholder="Nom du Pokémon"><div class="evks" id="evbr"></div></div>
 <div class="tools"><button class="chip" data-ev="zero">Remettre ses EV à zéro</button><button class="chip" data-ev="moins">Ne plus suivre ${esc(f.k)}</button></div></div>`:'<p>Choisissez un Pokémon : le compteur garde ses EV, et chaque adversaire des lieux ci-dessous devient un bouton à toucher après le K.O.</p>'}`};
const suivi=()=>{const f=F();return f?`${m_(NUM[f.k].i)}<span><b>${esc(f.k)}</b><small role="status">${msg||`${ST[E.s]} ${f.e[E.s]}${f.c[E.s]?` sur ${f.c[E.s]}`:''}, total ${somme(f.e)} sur 510`}</small></span>${avant?'<button class="chip" data-ev="annuler">Annuler</button>':''}${boucle(f)?`<button class="chip go" data-ev="ko" data-n="${esc(f.b.k)}">${m_(NUM[f.b.k].i)}${esc(f.b.k)} battu <small>${fmt(brut(f,f.b.k))}</small></button>`:''}`:''};
const objL=(n,i)=>{for(const z of Z)for(const x of z.it)if(x.n==n)return o_(x.i);return o_(i)};
const page=()=>`<div class="hero"><div class="w"><div class="top"><h1>Guide des EV</h1><p>Où entraîner chaque statistique, avec quel objet, et un compteur qui retient où en est chacun de vos Pokémon.</p></div></div></div>
 <div class="w"><div class="toc">${[['compteur','Compteur'],['lieux','Où s’entraîner'],['bases','Les règles'],['objets','Objets Pouvoir'],['pokerus','Pokérus'],['vite','Accélérateurs et baies'],['culture','Culture des baies']].map(([a,b])=>`<button class="chip" data-go="ev-${a}">${b}</button>`).join('')}</div>
 <section id="ev-compteur"><h2>Compteur d’EV</h2><div id="evc"></div></section>
 <section id="ev-lieux"><h2>Où s’entraîner</h2><p>Choisissez une statistique. Plus la part des rencontres est haute, moins vous aurez de combats à fuir.</p><div id="evz"></div></section>
 <section id="ev-bases"><h2>Les règles</h2><ul class="evt"><li>Chaque Pokémon battu <b>ou capturé</b> donne de 1 à 3 EV, selon son espèce. La Tour de Combat et la Salle Union n’en donnent pas.</li><li><b>Toute l’équipe gagne les EV</b>, même sans combattre, tant que le Pokémon n’est pas K.O. Ne gardez avec vous que ceux qui en ont besoin.</li><li>Le maximum est de <b>252 par statistique</b> et de <b>510 au total</b> : deux statistiques à fond, et 4 EV de reste pour une troisième.</li><li>Au niveau 100, 4 EV donnent 1 point, donc 63 points au plus. Au niveau 50, les 4 premiers EV donnent 1 point, puis il en faut 8 par point.</li><li>Pour vérifier en jeu : résumé du Pokémon, page des statistiques, puis <b>X</b>. Le graphique devient bleu à 510 EV, et une statistique au maximum scintille.</li></ul></section>
 <section id="ev-objets"><h2>Objets Pouvoir</h2><p>Tenu par un Pokémon, l’objet lui ajoute <b>8 EV</b> par adversaire dans une statistique, mais divise sa Vitesse par deux en combat. Il ne sert qu’à celui qui le porte. Chacun coûte 10 PCo au Service d’Échange du <a href="#z-${zoneT('Parc des Combats').id}">Parc des Combats</a>, comptoir ouest. Les PCo se gagnent à la Tour de Combat, par séries de sept victoires.</p>
 <div class="scroll"><table class="evtab"><thead><tr><th>Statistique</th><th>Objet Pouvoir</th><th>Accélérateur (+10)</th><th>Baie (−10)</th></tr></thead><tbody>${ST.map((n,i)=>`<tr><td><b>${n}</b></td><td>${POUV[i]}</td><td><span>${objL(VIT[i])}${VIT[i]}</span></td><td><span>${objL(BAIE[i])}${BAIE[i]}</span></td></tr>`).join('')}</tbody></table></div>
 <h3>Combien de combats pour 252 EV ?</h3><div class="scroll"><table class="evtab"><thead><tr><th>L’adversaire donne</th><th>Sans aide</th><th>Objet Pouvoir</th><th>Objet Pouvoir et Pokérus</th></tr></thead><tbody>${[1,2,3].map(n=>`<tr><td><b>${n} EV</b></td>${[n,n+8,2*(n+8)].map(g=>`<td>${Math.ceil(252/g)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
 <p>Avant la Tour de Combat, le <b>Bracelet Macho</b> double les EV gagnés. Un garçon le donne à <a href="#z-${zoneT('Verchamps').id}">Verchamps</a>, dans la maison au nord de la Boutique.</p></section>
 <section id="ev-pokerus"><h2>Pokérus</h2><p>Ce virus bénéfique <b>double tous les EV gagnés</b>, bonus des objets Pouvoir compris. Il est très rare dans la nature : le plus simple est de se faire échanger un Pokémon infecté.</p><ul class="evt"><li>Pendant 1 à 4 jours, il est actif et peut passer aux autres Pokémon de l’équipe après un combat. Fuir le combat suffit, et évite des EV indésirables.</li><li>Ensuite le Pokémon ne le transmet plus, mais il <b>garde le bonus</b>.</li><li>Dans une Boîte du PC, le temps s’arrête. Laissez-y un Pokémon encore contagieux pour les prochains.</li></ul></section>
 <section id="ev-vite"><h2>Accélérateurs et baies</h2><p>Un accélérateur donne <b>10 EV</b> et marche jusqu’à 252. Il coûte 9 800 ₽ au <a href="#z-${zoneT('Centre Commercial de Voilaroc').id}">Centre Commercial de Voilaroc</a>, au premier étage, ou 1 PCo au Parc des Combats. Une statistique complète demande 26 accélérateurs, soit 254 800 ₽ ou 26 PCo.</p><p>Pour corriger une erreur, chaque baie du tableau retire <b>10 EV</b> dans sa statistique et rend le Pokémon plus amical. Elles se cueillent, ou s’achètent 1 PCo au Parc des Combats.</p></section>
 <section id="ev-culture"><h2>Culture des baies à EV</h2>${culture()}</section>
 <p class="meta">Lieux et conseils d’après le <a href="https://www.pokebip.com/page/jeux-video/pokemon-diamant-etincelant-perle-scintillante/guide-ev">guide de répartition</a> et la <a href="https://www.pokebip.com/page/jeux-video/pokemon-diamant-etincelant-perle-scintillante/ev-pokemon">liste des lieux</a> de Pokébip, avec ses pages sur les <a href="https://www.pokebip.com/page/jeux-video/pokemon-diamant-etincelant-perle-scintillante/liste-baies">baies</a> et la <a href="https://www.pokebip.com/page/jeux-video/pokemon-diamant-perle/culture-baies">culture</a>, recoupés avec les tables de rencontres du guide. EV par espèce : Poképédia.</p></div><div class="evbar" id="evbar"></div>`;
const dessiner=()=>{if(!$('#evc'))return;$('#evc').innerHTML=compteur();$('#evz').innerHTML=lieux();const b=$('#evbar');b.innerHTML=suivi();b.hidden=!F()};
const apres=()=>{sauver();const a=document.activeElement,q=a?.dataset?.evc?`[data-evc="${a.dataset.evc}"]${a.dataset.i?`[data-i="${a.dataset.i}"]`:''}`:a?.dataset?.ev?`[data-ev="${a.dataset.ev}"]${a.dataset.i?`[data-i="${a.dataset.i}"]`:''}${a.dataset.n?`[data-n="${CSS.escape(a.dataset.n)}"]`:''}`:'',zone=a?.closest?.('#evc,#evz,#evbar');dessiner();if(q&&zone)$(q,$('#'+zone.id))?.focus({preventScroll:true})};
const chercher=(v,act)=>{const q=plat(v.trim());return q.length<2?'':Object.values(NUM).filter(m=>plat(m.k).includes(q)).sort((a,b)=>plat(b.k).startsWith(q)-plat(a.k).startsWith(q)).slice(0,6).map(m=>act=='ko'?boutonKO(m.k,E.s):`<button class="evk" data-ev="${act}" data-n="${esc(m.k)}">${m_(m.i)}<span><b>${esc(m.k)}</b></span></button>`).join('')||'<p>Aucun Pokémon de ce nom.</p>'};
document.addEventListener('input',e=>{if(e.target.id=='evq')$('#evqr').innerHTML=chercher(e.target.value,'plus');if(e.target.id=='evl')$('#evlr').innerHTML=chercher(e.target.value,'boucle');if(e.target.id=='evb')$('#evbr').innerHTML=chercher(e.target.value,'ko')});
document.addEventListener('change',e=>{const c=e.target.dataset?.evc,f=F();if(!c||!f)return;const v=+e.target.value||0,s=+e.target.dataset.i;memo();msg='';
 if(c=='o')f.o=+e.target.value;if(c=='v')f.v=+e.target.checked;if(c=='p'&&e.target.value)f.c=[...PROFILS[v][1]];
 if(c=='c')f.c[s]=Math.max(0,Math.min(252,Math.round(v)));if(c=='e')f.e[s]=Math.max(0,Math.min(252,Math.round(v),510-somme(f.e)+f.e[s]));
 // un clic en cours sur un bouton serait perdu si on redessinait tout de suite
 if(appui){sauver();addEventListener('pointerup',()=>setTimeout(dessiner),{once:true})}else apres()});
let appui=0;addEventListener('pointerdown',()=>appui=1,true);['pointerup','pointercancel'].forEach(t=>addEventListener(t,()=>appui=0,true));
document.addEventListener('click',e=>{const b=e.target.closest('[data-ev]');if(!b)return;const a=b.dataset.ev,i=+b.dataset.i,n=b.dataset.n,f=F();
 if(a=='pas')E.pas=i;
 if(a=='stat'){E.s=i;msg=''}
 if(a=='fiche'){E.a=i;avant=null;msg=''}
 if(a=='plus'){E.l.push({k:n,e:[0,0,0,0,0,0],c:[0,0,0,0,0,0],o:-1,v:0});E.a=E.l.length-1;avant=null;msg=''}
 if(a=='moins'){if(!b.dataset.ok){b.dataset.ok=1;b.textContent='Toucher encore pour confirmer';return}E.l.splice(E.a,1);E.a=0;avant=null;msg=''}
 if(a=='annuler'&&avant){E.l[E.a]=JSON.parse(avant);avant=null;msg='Annulé.'}
 const p=f&&[...f.e];
 if(a=='boucle'){if(boucle(f)?.k!=n)f.b={k:n,n:0,d:[0,0,0,0,0,0]};E.s=statDe(n);avant=null;msg=''}
 if(a=='session'){memo();f.b.n=0;f.b.d=[0,0,0,0,0,0];msg='Nouvelle session.'}
 if(a=='libre'){delete f.b;avant=null;msg=''}
 if(a=='zero'){memo();if(f.b){f.b.n=0;f.b.d=[0,0,0,0,0,0]}f.e=[0,0,0,0,0,0];msg='EV remis à zéro.'}
 if(a=='ko'){memo();ajoute(f,brut(f,n));if(boucle(f)?.k==n){f.b.n++;f.b.d=f.b.d.map((v,s)=>v+f.e[s]-p[s])}}
 if(a=='vit'){memo();ajoute(f,plus(f,i))}
 if(a=='baie'){memo();f.e[i]=Math.max(0,f.e[i]-plus(f,i)[i])}
 if(['ko','vit','baie'].includes(a)){const d=f.e.map((v,s)=>v-p[s]),x=d.map((v,s)=>v?`${v>0?'+':'−'}${Math.abs(v)} ${AB[s]} (${f.e[s]})`:'').filter(Boolean).join(', ');msg=(x||'Rien à gagner, maximum atteint')+`. Total ${somme(f.e)} sur 510`}
 const y=b.getBoundingClientRect().top;const cl=b.closest('#evz')&&a=='ko';apres();if(cl){const nb=$(`#evz [data-n="${CSS.escape(n)}"]`);if(nb)scrollBy(0,nb.getBoundingClientRect().top-y)}});
const parZone={};LIEUX.forEach((l,s)=>l.forEach(x=>x[0].forEach(z=>(parZone[zoneT(z).id]??=[]).push([s,x[1],x[2],x[4]]))));Object.entries(DRES).forEach(([s,d])=>(parZone[zoneT(d[0]).id]??=[]).push([+s,d[1],[d[3]],'Dresseur']));
const trouver=k=>E.l.find(f=>f.k==k),creer=k=>{let f=trouver(k);if(!f)E.l.push(f={k,e:[0,0,0,0,0,0],c:[0,0,0,0,0,0],o:-1,v:0});return f};
return{page,monter:dessiner,
 lire:k=>trouver(k)?.e||[0,0,0,0,0,0],
 poser:(k,s,v)=>{const f=creer(k);f.e[s]=Math.max(0,Math.min(252,Math.round(v),510-somme(f.e)+f.e[s]));avant=null;msg='';sauver()},
 tenir:(k,o)=>{const f=o>=0?creer(k):trouver(k);if(f&&f.o!=o){f.o=o;avant=null;msg='';sauver()}},
 suivre:k=>{E.a=E.l.indexOf(creer(k));avant=null;msg='';sauver()},
 don:m=>`Donne ${fmt(base(m.k))} en EV`,
 zone:z=>{const l=parZone[z.id];return l?`<ul class="evt">${l.map(([s,o,p,t])=>`<li><b>${ST[s]}</b> : ${p.join(', ')}. ${o}${t=='Dresseur'?'':`, ${t} des rencontres`}.</li>`).join('')}</ul><p><a href="#ev">Ouvrir le guide des EV</a></p>`:''},
 synchro:d=>{d.onSnapshot(s=>{let o=null;if(s.exists)try{o=JSON.parse(s.data().s)}catch{}if(lireE(o)&&o.t>(E.t||0)){E=o;avant=null;msg='';try{localStorage[KEY+'-ev']=JSON.stringify(E)}catch{}dessiner();EQ.rafraichir()}if(!doc&&!s.metadata?.fromCache){doc=d;if(E.t>(o?.t||0))pousser()}})}}};
