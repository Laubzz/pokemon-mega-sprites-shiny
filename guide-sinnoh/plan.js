// Plans des zones avec repères, et photo de l'emplacement de chaque objet.
export default ({$,esc,o_,v_,box,vu,fait,court,nomO,PL,ID})=>{
const TYPE={don:'À recevoir',vis:'Visible au sol',cache:'Caché',baie:'Baies'},COUL={don:'#a3154c',vis:'#b8420f',cache:'#5d3aa8',baie:'#1f6f3a'};
let plan=0,zone=null,grand=0,reps=[];
// regroupe les objets d'un même endroit sous un seul numéro
const reperes=z=>{const d=PL[z.id];if(!d)return[];const r=[];z.it.filter(i=>vu(i.v)&&d.m[i.k]).forEach(i=>{const[p,x,y]=d.m[i.k];const g=r.find(g=>g.p==p&&Math.hypot(g.x-x,g.y-y)<18);g?g.l.push(i):r.push({p,x,y,l:[i]})});
 r.sort((a,b)=>a.p-b.p||Math.round(a.y/60)-Math.round(b.y/60)||a.x-b.x);r.forEach((g,n)=>g.n=n+1);return r};
const photo=(z,i,cl='')=>{const d=PL[z.id],f=d?.f[i.k];if(f==null)return'';const c=f%4,r=f/4|0;return`<span class="ph ${cl}" role="img" aria-label="Emplacement de ${esc(nomO(i))}" style="background-image:url(photos/${z.id}.webp);background-size:${d.c*100}% ${d.r*100}%;background-position:${d.c>1?c/(d.c-1)*100:0}% ${d.r>1?r/(d.r-1)*100:0}%"></span>`};
const vue=()=>{const d=PL[zone.id],[f,w,h]=d.p[plan];return`<div class="plz ${grand?'gr':''}" tabindex="0" role="group" aria-label="Plan de ${esc(court(zone.t))}"><div class="pli" style="aspect-ratio:${w}/${h};--w:${w}px;--r:${w/h}"><img src="${f}" width="${w}" height="${h}" alt="">${reps.filter(g=>g.p==plan).map(g=>`<button class="rep ${g.l.every(i=>fait(i.k))?'ok':''}" data-pl="rep" data-n="${g.n}" style="left:${g.x/w*100}%;top:${g.y/h*100}%;background:${COUL[g.l[0].c]}" aria-label="${g.n} : ${esc(g.l.map(nomO).join(', '))}">${g.n}</button>`).join('')}</div></div>`};
const section=z=>{const d=PL[z.id];zone=z;plan=0;grand=0;reps=reperes(z);if(!d?.p.length)return'';const n=reps.reduce((s,g)=>s+g.l.length,0),t=z.it.filter(i=>vu(i.v)).length;
 return`<p>${n?`${n} objet${n>1?'s':''} sur ${t} ${n>1?'sont placés':'est placé'} sur le plan. Touchez un numéro pour voir l’endroit exact.`:t?'Aucun objet n’a pu être placé sur ce plan. Les photos sont dans la liste des objets.':'Rien à ramasser ici.'}</p>
 <div class="tools">${d.p.length>1?d.p.map((p,i)=>{const k=reps.filter(g=>g.p==i).length;return`<button class="chip" data-pl="etage" data-i="${i}" aria-pressed="${!i}">${esc(p[3])}${k?` <small>${k}</small>`:''}</button>`}).join(''):''}<button class="chip" data-pl="zoom" aria-pressed="false">Agrandir le plan</button></div>
 <div id="plv">${vue()}</div>${n?`<div class="key">${Object.entries(TYPE).filter(([k])=>reps.some(g=>g.l[0].c==k)).map(([k,v])=>`<span><i style="background:${COUL[k]}"></i>${v}</span>`).join('')}</div>`:''}
 <p class="meta">Le plan vient des versions DS, dont Diamant Étincelant et Perle Scintillante reprennent la disposition. Les photos viennent bien des remakes.</p>`};
const numero=i=>{const g=reps.find(g=>g.l.includes(i));return g?`<button class="num" data-pl="voir" data-n="${g.n}" style="background:${COUL[g.l[0].c]}" aria-label="Voir le repère ${g.n} sur le plan">${g.n}</button>`:''};
const vignette=(z,i)=>{const p=photo(z,i);return p?`<button class="vi" data-pl="photo" data-k="" data-z="${z.id}" data-o="${esc(i.k)}" aria-label="Agrandir la photo de l’emplacement de ${esc(nomO(i))}">${p}</button>`.replace(' data-k=""',''):''};
const dlg=document.createElement('dialog');dlg.className='fob';document.body.append(dlg);
const ouvrir=(l,g,zone)=>{dlg.setAttribute('aria-label',l.map(nomO).join(', '));
 dlg.innerHTML=`<div class="fot"><b>${g?`Repère ${g.n}`:'Emplacement'}</b><button class="chip" data-pl="fermer">Fermer</button></div>${l.map((i,n)=>{const p=n&&PL[zone.id]?.f[i.k]==PL[zone.id]?.f[l[n-1].k]?'':photo(zone,i,'xl');return`${p}<div class="it">${box(i.k,nomO(i)+' trouvé')}${o_(i.i)}<div class="d"><b>${esc(nomO(i))}${i.q?` × ${i.q}`:''}</b> ${v_(i.v)}<span>${esc(TYPE[i.c])}. ${i.s?`${esc(i.s)}. `:''}${esc(i.w)}</span></div></div>`}).join('')}`;
 dlg.showModal();dlg.scrollTop=0};
const redessiner=()=>{const e=$('#plv');if(e)e.innerHTML=vue();document.querySelectorAll('[data-pl=etage]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.i==plan));$('[data-pl=zoom]')?.setAttribute('aria-pressed',!!grand)};
document.addEventListener('click',e=>{if(e.target==dlg)dlg.close();const b=e.target.closest('[data-pl]');if(!b)return;const a=b.dataset.pl,g=reps.find(g=>g.n==b.dataset.n);
 if(a=='fermer')dlg.close();
 if(a=='rep')ouvrir(g.l,g,zone);
 if(a=='photo'){const z=ID[b.dataset.z],i=z.it.find(i=>i.k==b.dataset.o);ouvrir([i],z==zone&&$('.plz')&&reps.find(g=>g.l.includes(i)),z)}
 if(a=='etage'){plan=+b.dataset.i;redessiner()}
 if(a=='zoom'){grand=+!grand;redessiner();const z=$('.plz');if(grand&&z){z.scrollLeft=(z.scrollWidth-z.clientWidth)/2}}
 if(a=='voir'){plan=g.p;redessiner();const r=$(`.rep[data-n="${g.n}"]`);r.classList.add('ici');const z=$('.plz');z.scrollIntoView({block:'start'});z.scrollTo(r.offsetLeft-z.clientWidth/2,r.offsetTop-z.clientHeight/2);r.focus({preventScroll:true})}});
document.addEventListener('change',()=>setTimeout(()=>document.querySelectorAll('.rep').forEach(r=>r.classList.toggle('ok',!!reps.find(g=>g.n==r.dataset.n)?.l.every(i=>fait(i.k))))));
addEventListener('hashchange',()=>dlg.close());
return{section,numero,vignette,photo}};
