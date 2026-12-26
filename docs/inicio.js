alTraducir.push(()=>{
  $('#lst').innerHTML=[['Rust','El núcleo de smooty','https://github.com/craozy/smooty/tree/HEAD/core'],['QML','La interfaz de smooty, sobre Quickshell','https://github.com/craozy/smooty/tree/HEAD/shell'],['Go','gumm, con Bubble Tea para las pantallas','https://github.com/craozy/gumm'],['Hyprland','Uno de los cuatro compositores donde anda smooty','https://hypr.land'],['CachyOS','El sistema que instala gumm','https://cachyos.org']].map(([n,d,u])=>`<li><a href="${u}"><b>${n}</b><span>${t(d)}</span></a></li>`).join('');
});
iniciar();
