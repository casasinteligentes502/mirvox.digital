'use strict';
const $=id=>document.getElementById(id);
const install=$('install'), installed=$('installed'), help=$('help'), steps=$('steps'), status=$('status');
let promptEvent=null;
const ios=/iPad|iPhone|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const android=/Android/i.test(navigator.userAgent);
const inApp=/WhatsApp|FBAN|FBAV|Instagram/i.test(navigator.userAgent);
const standalone=()=>window.matchMedia('(display-mode: standalone)').matches||window.matchMedia('(display-mode: window-controls-overlay)').matches||navigator.standalone===true;
function update(){
 const openAsApp=standalone(); install.hidden=openAsApp;installed.hidden=!openAsApp;
 if(openAsApp){help.hidden=true;status.textContent='';$('intro').textContent='La prueba se abrió desde un acceso instalado.'}
}
function manual(){
 const list=ios?['Abre este mismo enlace directamente en Safari. Si estás en WhatsApp o Brave, copia el enlace y pégalo en Safari.','Toca Compartir (el cuadro con flecha hacia arriba).','Elige Agregar a Inicio o Añadir a pantalla de inicio. Si no aparece, revisa Editar acciones.','Activa Abrir como app web si aparece y toca Agregar.','Vuelve a tu pantalla de inicio y abre el ícono de Mi Negocio GT.']:android?['Abre este enlace directamente en Chrome. Si estás en WhatsApp, usa el menú para abrirlo en el navegador o copia el enlace.','Pulsa el botón Instalar aplicación o abre el menú de Chrome.','Selecciona Instalar aplicación o Agregar a pantalla de inicio y confirma.']:['Abre este enlace en Chrome, Edge o Brave.','Busca la opción de instalar el sitio en la barra de dirección o el menú del navegador.','Confirma la instalación y el acceso directo, si se ofrece.'];
 steps.replaceChildren(...list.map(line=>{const li=document.createElement('li');li.textContent=line;return li}));
 help.hidden=false;
 status.textContent=ios?'En iPhone y iPad, confirma la instalación siguiendo estos pasos.':'El navegador controla la confirmación de instalación.';
}
if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{status.textContent='No se pudo preparar la instalación. Abre la página con HTTPS en un navegador compatible.'});
window.addEventListener('beforeinstallprompt',ev=>{ev.preventDefault();promptEvent=ev;if(!standalone()){status.textContent='Puedes confirmar la instalación con el botón.'}});
install.addEventListener('click',async()=>{
 if(standalone()){update();return}
 if(promptEvent){
  const prompt=promptEvent;promptEvent=null;
  try{await prompt.prompt();const choice=await prompt.userChoice;
   status.textContent=choice.outcome==='accepted'?'Instalación aceptada. Busca el ícono de Mi Negocio GT.':'Instalación cancelada. Puedes volver a intentarlo desde el navegador.';
   if(choice.outcome!=='accepted')manual();
  }catch{manual()}
 }else manual();
});
window.addEventListener('appinstalled',()=>{promptEvent=null;status.textContent='Instalación confirmada por el navegador. Abre Mi Negocio GT desde su ícono.'});
window.matchMedia('(display-mode: standalone)').addEventListener?.('change',update);
if(!standalone()&&(ios||inApp))manual();
update();
