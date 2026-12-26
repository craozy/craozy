// Lo que comparten todas las páginas: idioma, fondos, hora, botones de copiar y la barra.
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],root=document.documentElement;
const RAIZ=document.body.dataset.raiz;
const leer=k=>{try{return localStorage.getItem(k)}catch{return null}},guardar=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};

/* Idioma: el español es la clave; ver idiomas.js */
const LS=Object.keys(IDIOMAS);
let idioma=[leer('idioma'),...(navigator.languages||[]).map(l=>l.slice(0,2)),'en'].find(l=>LS.includes(l));
const t=x=>idioma==='es'?x:TEXTOS[x]?.[LS.indexOf(idioma)-1]??x;
const fijos=$$('[data-t]').map(e=>[e,e.innerHTML.replace(/\s+/g,' ').trim()]);
const atrs=$$('[data-ta]').flatMap(e=>['alt','aria-label','placeholder'].filter(a=>e.hasAttribute(a)).map(a=>[e,a,e.getAttribute(a)]));
const alTraducir=[]; // funciones de cada página que vuelven a escribir sus listas

/* Fondos */
const F={quebrada:'Quebrada',cordillera:'Cordillera',noche:'Noche',salar:'Salar'};
const alCambiarFondo=[];
$$('.fondos').forEach(d=>d.insertAdjacentHTML('beforeend',Object.keys(F).map(k=>`<button data-f="${k}" style="background-image:url(${RAIZ}${k}.jpg)"></button>`).join('')));
let fondo='';
const ponerFondo=k=>{
  if(!F[k])k='quebrada';fondo=k;root.dataset.fondo=k;
  $$('[data-logo]').forEach(i=>{const l=i.dataset.logo.split(' ')[k==='quebrada'?0:1];if(i.getAttribute('src')!==l)i.src=l});
  $$('[data-f]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===k));
  alCambiarFondo.forEach(f=>f(k));
};
$$('[data-f]').forEach(b=>b.onclick=()=>{ponerFondo(b.dataset.f);guardar('fondo',b.dataset.f)});

/* Hora */
const hora=()=>new Date().toLocaleTimeString(IDIOMAS[idioma][1],{hour:'2-digit',minute:'2-digit',hour12:false});
const dia=o=>new Date().toLocaleDateString(IDIOMAS[idioma][1],o);
const tic=()=>{$('#hora').textContent=dia({weekday:'short',day:'numeric',month:'short'})+'  '+hora();$$('.hh,.big').forEach(e=>e.textContent=hora())};

/* Copiar */
$$('[data-copy]').forEach(b=>b.onclick=async()=>{const c=b.previousElementSibling;try{await navigator.clipboard.writeText(c.textContent);b.textContent=t('Copiado')}catch{getSelection().selectAllChildren(c);b.textContent='Ctrl + C'}setTimeout(()=>b.textContent=t('Copiar'),1800)});

/* Sección activa en la barra */
const secs=$$('main>section');
const donde=()=>{let a=secs[0];for(const s of secs)if(s.getBoundingClientRect().top<innerHeight*.4)a=s;$$('.esp a').forEach(l=>l.hash==='#'+a.id?l.setAttribute('aria-current','true'):l.removeAttribute('aria-current'))};
addEventListener('scroll',donde,{passive:true});

/* Cambiar de idioma: vuelve a escribir todos los textos */
$('#idioma').innerHTML=LS.map(l=>`<option value="${l}" lang="${l}">${IDIOMAS[l][0]}</option>`).join('');
const ponerIdioma=l=>{
  idioma=l;root.lang=IDIOMAS[l][1];$('#idioma').value=l;$('.idi span').textContent=l.toUpperCase();
  fijos.forEach(([e,x])=>e.innerHTML=t(x));atrs.forEach(([e,a,x])=>e.setAttribute(a,t(x)));
  $$('[data-f]').forEach(b=>{b.title=t(F[b.dataset.f]);b.setAttribute('aria-label',b.title)});
  alTraducir.forEach(f=>f());ponerFondo(fondo||leer('fondo')||'quebrada');tic();
};
$('#idioma').onchange=e=>{ponerIdioma(e.target.value);guardar('idioma',idioma)};

// Cada página la llama al final, cuando ya sumó lo suyo a alTraducir.
const iniciar=()=>{ponerIdioma(idioma);donde();setInterval(tic,5000)};
const teclas=k=>k.map(x=>`<kbd>${t(x)}</kbd>`).join('');
