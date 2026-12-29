alTraducir.push(()=>{
  $('#lst').innerHTML=[['QML','Las interfaces de mosaiku y kitty-studio','https://github.com/craozy/mosaiku'],['Shell','hermit, de punta a punta','https://github.com/craozy/hermit'],['Blood','El programa de kitty-studio','https://github.com/craozy/kitty-studio'],['Android','También desarrollo para Android'],['Hyprland','El compositor de mosaiku','https://hypr.land'],['CachyOS','Uno de los sistemas que instala hermit','https://cachyos.org']].map(([n,d,u])=>{const e=u?'a':'div';return `<li><${e}${u?` href="${u}"`:''}><b>${n}</b><span>${t(d)}</span></${e}></li>`}).join('');
  $('#ventana').src=`kitty-studio/ventana${idioma==='es'?'':'-en'}.webp`;
});
iniciar();
