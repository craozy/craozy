/* Temas fijos de smooty: nombre, tono y croma (los mismos de su config.js) */
const T=[['Del fondo'],['Grafito',270,.006],['Ceibo',22,.15],['Río',235,.12],['Yerba',138,.12],['Jacarandá',302,.14]];
let tema=0;
const color=(l,c,[,h,k])=>`oklch(${l} ${(k*c).toFixed(3)} ${h})`;
$('.temas').insertAdjacentHTML('beforeend',T.map((x,i)=>`<button data-tema="${i}">${i?`<i style="background:${color(.8,.75,x)}"></i>`:'<i style="background:var(--ac)"></i>'}<span></span></button>`).join(''));
const ponerTema=i=>{
  tema=i;const s=$('#pc').style,x=T[i];
  const v={'--ac':[.8,.75],'--onac':[.28,.6],'--isla':[.18,.2],'--isla2':[.32,.35],'--tx':[.93,.15],'--c2':[.7,.9],'--h1':[.58,.9],'--h2':[.45,.8],'--h3':[.33,.6]};
  for(const k in v)i?s.setProperty(k,color(...v[k],x)):s.removeProperty(k);
  $$('[data-tema]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.tema===i));
};
$$('[data-tema]').forEach(b=>b.onclick=()=>ponerTema(+b.dataset.tema));

/* Listas */
const TRAE=[['La barra','En islas, continua o como un notch. Cada módulo tiene varios estilos y se ordenan arrastrando.'],['Los paneles','Nacen de su isla: tablero, música, centro de control, notificaciones, clima y apagado.'],['El lanzador','Abre apps, hace cuentas e instala paquetes de los repos y de AUR.'],['Los fondos','Los tuyos, los de Wallhaven o animados. Pueden rotar solos y ser distintos en cada escritorio.'],['Las herramientas','Portapapeles con historial, capturas, grabación de pantalla, emojis y Alt + Tab con vista previa.'],['Los ajustes','17 secciones con buscador. También escribe la configuración de tu compositor.'],['Los temas','Lleva sus colores a kitty, GTK, Qt, Neovim, Zen y el prompt de la terminal.'],['La entrada','Pantalla de bloqueo y de inicio de sesión con el mismo estilo.'],['Los idiomas','Español, inglés y portugués, y cambia en el momento.']];
const CHAT=[['Bajá el brillo al 40','Hecho: brillo al 40 %'],['Prendé la luz cálida','Hecho: luz cálida prendida'],['Fondos con montañas','Abre la búsqueda de fondos de la web']];
const ATAJOS=[['Lanzador y calculadora','Super','Espacio'],['Abrir la terminal','Super','Enter'],['Centro de control','Super','D'],['Notificaciones','Super','N'],['Portapapeles con historial','Super','V'],['Selector de emojis','Super','.'],['Capturar un área','Super','Mayús','S'],['Grabar la pantalla','Super','Impr'],['Elegir el fondo','Super','Mayús','W'],['Asistente de IA','Super','A'],['Dictado','Super','H'],['Modo juego','Super','G'],['Cambiar de ventana','Alt','Tab'],['Cerrar la ventana','Super','Q'],['Pantalla completa','Super','F'],['Bloquear','Super','L'],['Apagar','Super','Esc'],['Ajustes','Super',','],['Ver todos los atajos','Super','/']];
const llano=x=>x.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const atajos=()=>{
  const q=llano($('#busca').value.trim()),l=ATAJOS.filter(([n,...k])=>llano(t(n)+' '+k.map(t).join(' ')).includes(q));
  $('#tec').innerHTML=l.map(([n,...k])=>`<li>${t(n)}<span>${teclas(k)}</span></li>`).join('');$('#nada').hidden=!!l.length;
};
$('#busca').oninput=atajos;
alTraducir.push(()=>{
  $$('[data-tema]').forEach(b=>b.lastChild.textContent=t(T[b.dataset.tema][0]));
  $('#lt').innerHTML=TRAE.map(([n,d])=>`<li><h3>${t(n)}</h3><p>${t(d)}</p></li>`).join('');
  $('#chat').innerHTML=CHAT.map(([p,r])=>`<li class="yo">${t(p)}</li><li>${t(r)}</li>`).join('');
  atajos();
});
ponerTema(0);
iniciar();
