/* Armá tu instalación: cada parte tiene sus opciones y cuál viene marcada */
const G=[['Disco',['Automático','Junto a Windows','Manual'],1],['Formato',['btrfs','ext4','xfs','f2fs'],0],['Arranque',['Limine','systemd-boot','GRUB','rEFInd'],0],['Kernel',['linux-cachyos','lts','eevdf','rt-bore','hardened'],0],['Video',['Automático','NVIDIA','AMD / Intel','Máquina virtual'],0],['Entorno',['Hyprland','Niri','MangoWC','Sway'],0],['Shell',['Ninguna','DankMaterialShell','Caelestia','Serpantinum','Smooty'],4]];
const QUE={'Limine':'Rápido y simple.','systemd-boot':'Mínimo, solo para UEFI.','GRUB':'El más compatible.','rEFInd':'Menú gráfico, detecta otros sistemas solo.','Hyprland':'Animaciones y mucha personalización.','Niri':'Ventanas en columnas que se deslizan.','MangoWC':'Liviano, basado en dwl.','Sway':'Usa la configuración de i3, muy estable.','btrfs':'Permite volver atrás y comprime los datos.','ext4':'El clásico: simple y muy estable.','xfs':'Rápido con archivos grandes.','f2fs':'Pensado para SSD y memorias flash.'};
let sel=G.map(g=>g[2]);
try{const s=JSON.parse(leer('pedido2'));if(Array.isArray(s)&&s.length===G.length&&s.every((v,i)=>G[i][1][v]))sel=s}catch{}
const val=i=>G[i][1][sel[i]];
const vetado=(i,o)=>o==='Caelestia'&&!['Hyprland','MangoWC'].includes(val(5))?t('Caelestia solo anda con Hyprland y MangoWC'):o==='systemd-boot'&&val(0)==='Junto a Windows'?t('systemd-boot no agrega Windows al menú'):'';
const pintar=()=>{
  G.forEach((g,i)=>{if(vetado(i,val(i)))sel[i]=g[2]});
  $$('[data-g]').forEach(b=>{const i=+b.dataset.g,v=vetado(i,G[i][1][+b.dataset.o]);b.disabled=!!v;b.title=v;b.setAttribute('aria-pressed',sel[i]===+b.dataset.o)});
  $$('[data-q]').forEach(p=>{const i=+p.dataset.q,v=G[i][1].map(o=>vetado(i,o)).find(Boolean);p.textContent=[QUE[val(i)]&&t(QUE[val(i)]),v&&v+'.'].filter(Boolean).join(' ')});
  $('#res').innerHTML=G.map((g,i)=>`<dt>${t(g[0])}</dt><dd>${i===3&&sel[i]?'linux-cachyos-'+val(i):t(val(i))}</dd>`).join('');
  $('#av').textContent=t(['Se borra un disco entero para instalar CachyOS.','Se usa solo el espacio libre. Las particiones de Windows no se tocan.','Vos decidís qué pasa con cada partición. Las de Windows están protegidas.'][sel[0]]);
};
$('#grupos').onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;sel[b.dataset.g]=+b.dataset.o;pintar();guardar('pedido2',JSON.stringify(sel))};
alTraducir.push(()=>{
  $('#grupos').innerHTML=G.map(([n,o],i)=>`<fieldset><legend>${t(n)}</legend><div class="ops">${o.map((x,j)=>`<button type="button" data-g="${i}" data-o="${j}">${t(x)}</button>`).join('')}</div><p data-q="${i}"></p></fieldset>`).join('');
  pintar();
});

/* Las pantallas: se deslizan con el dedo, los botones o las flechas */
const tira=$('#tira'),mover=d=>tira.scrollBy({left:d*(tira.firstElementChild.offsetWidth+20),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
const topes=()=>{$('#ant').disabled=tira.scrollLeft<4;$('#sig').disabled=tira.scrollLeft+tira.clientWidth>tira.scrollWidth-4};
$('#ant').onclick=()=>mover(-1);$('#sig').onclick=()=>mover(1);
tira.onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();mover(d)}};
tira.addEventListener('scroll',topes,{passive:true});addEventListener('resize',topes);topes();
iniciar();
