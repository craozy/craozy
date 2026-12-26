// La maqueta del escritorio con smooty: las islas abren su panel.
{
$('.pal').innerHTML=['--ac','--c2','--h1','--h2','--h3'].map(c=>`<i style="background:var(${c})"></i>`).join('');
const con={wifi:true,bt:false,luz:false,nm:false,vol:62,bri:80};
const P={
 mus:()=>`<h3>${t('Música')}</h3><div class="disco"><img id="tapa" src="${RAIZ}${fondo||'quebrada'}.jpg" alt=""><div><b>${t('Canción de ejemplo')}</b><br>${t('Artista de ejemplo')}</div></div><div class="onda" aria-hidden="true">${Array.from({length:22},(_,i)=>`<i style="animation-delay:-${(i*37%100)/50}s;animation-duration:${.7+(i*13%7)/10}s"></i>`).join('')}</div>`,
 dash:()=>`<div class="big">${hora()}</div><p style="font-weight:800;margin-top:6px">${dia({weekday:'long',day:'numeric',month:'long'})}</p>`,
 ctl:()=>`<div class="fila">${[['wifi','Wi-Fi'],['bt','Bluetooth'],['luz','Luz cálida'],['nm','No molestar']].map(([k,n])=>`<button data-c="${k}" aria-pressed="${con[k]}">${t(n)}</button>`).join('')}</div><label for="vol">${t('Volumen')}</label><input id="vol" type="range" value="${con.vol}"><label for="bri">${t('Brillo')}</label><input id="bri" type="range" value="${con.bri}">`};
let abierto='ctl';
const mostrar=()=>{
  $('#panel').innerHTML=abierto?`<div class="panel" data-p="${abierto}">${P[abierto]()}</div>`:'';
  $$('.pc .b button').forEach(b=>b.setAttribute('aria-expanded',b.dataset.p===abierto))};
$$('.pc .b button').forEach(b=>b.onclick=()=>{abierto=abierto===b.dataset.p?'':b.dataset.p;mostrar()});
$('#panel').onclick=e=>{const b=e.target.closest('[data-c]');if(b){con[b.dataset.c]=!con[b.dataset.c];b.setAttribute('aria-pressed',con[b.dataset.c])}};
$('#panel').oninput=e=>{con[e.target.id]=e.target.value};
alTraducir.push(mostrar);
alCambiarFondo.push(k=>{$('#pc').style.backgroundImage=`url(${RAIZ}${k}.jpg)`;$('#nf').textContent=t(F[k]);const tapa=$('#tapa');if(tapa)tapa.src=`${RAIZ}${k}.jpg`});
}
