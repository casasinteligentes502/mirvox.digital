'use strict';
const $=id=>document.getElementById(id);
const install=$('install'), installed=$('installed'), help=$('help'), steps=$('steps'), status=$('status'), device=$('device'), manualHelp=$('manual-help');
let promptEvent=null, previousFocus=null;
const ua=navigator.userAgent||'';
const ios=/iPad|iPhone|iPod/i.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const android=/Android/i.test(ua);
const inApp=/WhatsApp|FBAN|FBAV|Instagram|FB_IAB|Messenger|; wv\)/i.test(ua);
const standalone=()=>window.matchMedia('(display-mode: standalone)').matches||window.matchMedia('(display-mode: window-controls-overlay)').matches||navigator.standalone===true;
const guides={
 ios:{note:'En iPhone y iPad, la instalación se confirma desde el navegador, no directamente desde este botón.',steps:[
 'En tu navegador, abre el menú de página o toca Compartir (cuadro con flecha hacia arriba). Si no encuentras la opción, copia el enlace de esta pantalla y ábrelo en Safari.',
 'En la hoja de compartir, toca Ver más si aparece. Busca Agregar a Inicio o Añadir a pantalla de inicio.',
 'Si no aparece, desplázate al final y revisa Editar acciones. Si tu navegador no ofrece esa función, usa Safari.',
 'Deja activado Abrir como app web, si existe esa opción. Presiona Agregar.',
 'Regresa a la pantalla de inicio y abre el ícono de Mi Negocio GT.']},
 android:{note:'Chrome y otros navegadores compatibles pueden ofrecer una ventana de instalación. El nombre de la opción depende del navegador y del teléfono.',steps:[
 'Abre el enlace en tu navegador habitual, fuera de WhatsApp u otra aplicación.',
 'Toca el menú del navegador (normalmente los tres puntos).',
 'Busca Instalar aplicación o Agregar a pantalla de inicio. Si se ofrecen las dos, elige instalar la aplicación.',
 'Confirma y abre el nuevo ícono. Si no aparece la opción, prueba Chrome o continúa usando el sitio web.']},
 samsung:{note:'En Samsung Internet, la opción puede variar por versión.',steps:[
 'Abre el enlace en Samsung Internet.',
 'Abre el menú y busca Agregar página a o Añadir a pantalla de inicio, o el icono de instalación si aparece.',
 'Elige instalar o agregar a Inicio y confirma. Si no aparece, prueba Chrome.']},
 firefoxAndroid:{note:'Firefox para Android también ofrece opciones de instalación o acceso directo.',steps:[
 'Abre el enlace en Firefox.',
 'Toca el menú de tres puntos y busca Instalar o Agregar a pantalla de inicio.',
 'Confirma y abre el ícono. Según el equipo, puede ser un acceso directo que abre el navegador.']},
 chromium:{note:'En Chrome, Brave y Opera la confirmación de instalación depende del navegador.',steps:[
 'Busca el ícono de instalación en el extremo de la barra de direcciones.',
 'O abre el menú del navegador y busca Instalar aplicación, Instalar página como aplicación o una opción similar (en Chrome puede estar en Enviar, guardar y compartir).',
 'Confirma la instalación si se ofrece. Si no aparece, puedes abrir el enlace desde un marcador o probar Chrome o Edge.']},
 edge:{note:'Microsoft Edge permite instalar sitios como aplicaciones en computadoras.',steps:[
 'Busca el ícono de instalación en la barra de direcciones.',
 'O abre el menú de tres puntos, busca Más herramientas o Aplicaciones y selecciona Instalar este sitio como aplicación.',
 'Confirma y abre la aplicación desde su ícono o el menú Inicio.']},
 safariMac:{note:'En versiones compatibles de macOS y Safari puedes agregar la app al Dock.',steps:[
 'Abre la página en Safari.',
 'Selecciona Compartir y Añadir al Dock (también puede estar en el menú Archivo).',
 'Confirma y abre Mi Negocio GT desde el Dock. Si tu versión no lo permite, usa un marcador o prueba Chrome o Edge.']},
 firefoxDesktop:{note:'No todas las versiones de Firefox u otros navegadores permiten instalar una app web independiente.',steps:[
 'Revisa el menú o la barra de direcciones para ver si tu versión ofrece instalar o agregar el sitio.',
 'Si no lo permite, guarda la página como marcador para acceder rápidamente.',
 'Si prefieres una ventana de aplicación independiente, abre el mismo enlace en Chrome o Microsoft Edge; en Mac puedes usar Safari compatible.']},
 inApp:{note:'Los navegadores integrados de redes sociales pueden limitar la instalación.',steps:[
 'Busca el menú de la aplicación y elige Abrir en navegador si se ofrece.',
 'También puedes tocar Copiar enlace y pegarlo en tu navegador habitual.',
 'En iPhone o iPad, Safari es una alternativa confiable. En Android, Chrome es una alternativa.',
 'Ya en el navegador, toca el botón de instalación o sigue su guía.']}
};
function detect(){
 if(inApp)return 'inApp';
 if(ios)return 'ios';
 if(android){if(/SamsungBrowser/i.test(ua))return 'samsung';if(/Firefox/i.test(ua))return 'firefoxAndroid';return 'android';}
 if(/Edg\//i.test(ua))return 'edge';
 if(/Macintosh/i.test(ua)&&/Safari/i.test(ua)&&!/Chrome|Chromium|CriOS|FxiOS|Firefox|OPR/i.test(ua))return 'safariMac';
 if(/Firefox/i.test(ua)||!/Chrome|Chromium|OPR/i.test(ua))return 'firefoxDesktop';
 return 'chromium';
}
function update(){
 const openAsApp=standalone();
 install.hidden=openAsApp;installed.hidden=!openAsApp;manualHelp.hidden=openAsApp;
 if(openAsApp){closeGuide();status.textContent='';$('intro').textContent='La prueba se abrió desde un acceso instalado.';return;}
 $('intro').textContent='Agrega Mi Negocio GT a tu pantalla de inicio para abrirlo como una aplicación.';
 install.textContent=promptEvent?'Instalar aplicación':ios?'Cómo instalar en iPhone o iPad':'Ver opciones de instalación';
 if(!promptEvent)status.textContent=ios?'Se confirma desde el menú Compartir de tu navegador.':'Si no hay instalación automática, te mostramos los pasos.';
}
function renderGuide(){
 const g=guides[device.value]||guides.firefoxDesktop;
 $('guide-note').textContent=g.note;
 steps.replaceChildren(...g.steps.map(line=>{const li=document.createElement('li');li.textContent=line;return li;}));
}
function openGuide(){
 if(standalone())return;
 previousFocus=document.activeElement;
 device.value=detect();renderGuide();
 $('copy-status').textContent='';$('copy-fallback').hidden=true;
 help.hidden=false;
 if(typeof help.showModal==='function'){if(!help.open)help.showModal();}
 else help.setAttribute('open','');
 device.focus();
}
function closeGuide(){
 if(help.open){if(typeof help.close==='function')help.close();else help.removeAttribute('open');}
 help.hidden=true;
}
help.addEventListener('close',()=>{help.hidden=true;if(previousFocus&&!previousFocus.hidden)previousFocus.focus();});
device.addEventListener('change',renderGuide);
$('close-help').addEventListener('click',closeGuide);
$('done-help').addEventListener('click',closeGuide);
manualHelp.addEventListener('click',openGuide);
$('copy-link').addEventListener('click',async()=>{
 const url=new URL('./',location.href).href;
 try{if(!navigator.clipboard||!navigator.clipboard.writeText)throw new Error('clipboard');await navigator.clipboard.writeText(url);$('copy-status').textContent='Enlace copiado. Pégalo en tu navegador.';$('copy-fallback').hidden=true;}
 catch{$('copy-fallback').hidden=false;const input=$('public-url');input.value=url;input.focus();input.select();$('copy-status').textContent='Copia el enlace que aparece abajo.';}
});
if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{if(!standalone())status.textContent='No se pudo preparar la instalación automática. Puedes consultar las instrucciones o seguir usando la web.';});
window.addEventListener('beforeinstallprompt',ev=>{ev.preventDefault();promptEvent=ev;update();if(!standalone())status.textContent='Tu navegador permite confirmar la instalación con el botón.';});
install.addEventListener('click',async()=>{
 if(standalone()){update();return;}
 if(promptEvent){
  const pending=promptEvent;promptEvent=null;install.disabled=true;
  try{await pending.prompt();const choice=await pending.userChoice;update();
   if(choice.outcome==='accepted'){status.textContent='Instalación aceptada. Busca el ícono de Mi Negocio GT.';}
   else{status.textContent='Instalación cancelada. Puedes intentarlo desde el navegador.';openGuide();}
  }catch{update();openGuide();}
  finally{install.disabled=false;}
 }else openGuide();
});
window.addEventListener('appinstalled',()=>{promptEvent=null;update();if(!standalone())status.textContent='Instalación confirmada. Abre Mi Negocio GT desde su ícono.';});
const display=window.matchMedia('(display-mode: standalone)');
if(display.addEventListener)display.addEventListener('change',update);else if(display.addListener)display.addListener(update);
update();
