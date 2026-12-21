const safeSet=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};const safeGet=k=>{try{return localStorage.getItem(k)}catch{return null}};
let en=document.documentElement.lang==='en',n=0;const features=[['01','Ventas','Sales','Organiza operaciones, descuentos y pagos.','Organize transactions, discounts and payments.'],['02','Inventarios','Inventory','Consulta productos, precios y existencias.','Track products, prices and stock.'],['03','Clientes','Customers','Centraliza los contactos de tu empresa.','Centralize your business contacts.'],['04','Cuentas por cobrar','Receivables','Organiza créditos, abonos y saldos.','Organize credit, payments and balances.'],['05','Reportes','Reports','Consulta indicadores para tomar decisiones.','Review indicators to make decisions.'],['06','Usuarios y permisos','Users and permissions','Organiza el acceso de tu equipo.','Organize your team access.'],["07", "Cotizaciones", "Quotes", "Prepara propuestas comerciales.", "Prepare business proposals."],["08", "Agenda", "Calendar", "Organiza citas y actividades.", "Organize appointments and tasks."],["09", "Caja y abonos", "Cash and payments", "Controla cobros y saldos.", "Track collections and balances."],["10", "Acceso SAT", "SAT access", "Acceso externo al portal tributario.", "External access to the tax portal."],["11", "Importación", "Import", "Consulta opciones de carga de contactos y productos.", "Ask about customer and product import options."]];const faq=[['¿Cuánto cuesta?','How much does it cost?','Q350 mensuales por empresa.','Q350 monthly per company.'],['¿Cuántos usuarios puedo tener?','How many users can I have?','Usuarios ilimitados dentro de la misma empresa.','Unlimited users within the same company.'],['¿Cómo se activa?','How is it activated?','Solicita la contratación y confirma el pago con el equipo técnico.','Request a subscription and confirm payment with the technical team.'],['¿Funciona en mi celular?','Does it work on my phone?','Puedes acceder desde el navegador; las opciones de instalación dependen del dispositivo.','Access from your browser; installation options depend on your device.']];function render(){document.documentElement.lang=en?'en':'es-GT';document.querySelectorAll('[data-es]').forEach(e=>e.textContent=e.dataset[en?'en':'es']);document.querySelector('#lang').textContent=en?'ES':'EN';document.querySelector('#features').innerHTML=features.map(f=>`<article class="feature"><b>${f[0]}</b><h3>${f[en?2:1]}</h3><p>${f[en?4:3]}</p></article>`).join('');document.querySelector('#faq').innerHTML=faq.map(f=>`<details><summary>${f[en?1:0]}</summary><p>${f[en?3:2]}</p></details>`).join('')}render();document.querySelector('#lang').onclick=()=>{en=!en;render();safeSet('mng-language',en?'en':'es')};document.querySelector('#theme').onclick=()=>{document.body.classList.toggle('light');safeSet('mng-theme',document.body.classList.contains('light')?'light':'dark')};document.querySelector('#simulate').onclick=()=>{n++;document.querySelector('#sales').textContent='Q'+(12450+150*n).toLocaleString('en-US');document.querySelector('#profit').textContent='Q'+(4120+50*n).toLocaleString('en-US');document.querySelector('#stock').textContent=Math.max(0,248-n)};
const order = document.querySelector('#order');
const email = order.elements.email;
const result = document.querySelector('#result');
const message = document.querySelector('#message');
const sendWA = document.querySelector('#send-wa');
const orderStatus = document.querySelector('#status');

function clearRequest() {
  if (result.hidden) return;
  result.hidden = true;
  message.value = '';
  sendWA.removeAttribute('href');
  orderStatus.textContent = '';
}
order.addEventListener('input', clearRequest);
order.addEventListener('change', clearRequest);
order.addEventListener('reset', clearRequest);

function setEmailError() {
  const missing = email.validity.valueMissing;
  email.setCustomValidity(missing
    ? (en ? 'Enter your email address.' : 'Escribe tu correo electrónico.')
    : (en ? 'Enter a valid email address, such as name@example.com.' : 'Escribe un correo electrónico válido, por ejemplo nombre@ejemplo.com.'));
}
email.addEventListener('invalid', setEmailError);
email.addEventListener('input', () => email.setCustomValidity(''));
email.addEventListener('change', () => email.setCustomValidity(''));
order.addEventListener('reset', () => email.setCustomValidity(''));

order.onsubmit = event => {
  event.preventDefault();
  const f = new FormData(order);
  message.value = `Solicito contratar Mi Negocio GT por Q350 mensuales.
Empresa: ${f.get('company')}
Responsable: ${f.get('person')}
Teléfono: ${f.get('phone')}
Correo electrónico: ${f.get('email').trim()}
Forma de pago: ${f.get('payment') === 'card' ? 'Tarjeta' : 'Transferencia bancaria'}`;
  sendWA.href = 'https://wa.me/50254609989?text=' + encodeURIComponent(message.value);
  result.hidden = false;
  orderStatus.textContent = en ? 'Request prepared, not sent.' : 'Solicitud preparada, aún no enviada.';
};
document.querySelector('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(document.querySelector('#message').value);document.querySelector('#status').textContent=en?'Copied. Send to your sales contact.':'Copiado. Envíalo a tu contacto comercial.'}catch{document.querySelector('#message').select()}};

if(safeGet('mng-theme')==='light')document.body.classList.add('light');if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('arrived');obs.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('main section').forEach(e=>obs.observe(e));}
const get=id=>document.getElementById(id);function calc(){const v=id=>Math.max(0,Number(get(id).value)||0),total=Math.max(0,Math.floor(v('qty'))*v('unit')-v('discount')),paid=v('paid');for(const [id,x] of [['total',total],['balance',Math.max(0,total-paid)],['change',Math.max(0,paid-total)]])get(id).textContent='Q'+x.toFixed(2)};document.querySelectorAll('.calc input').forEach(e=>e.addEventListener('input',calc));calc();get('download').onclick=()=>{const url=URL.createObjectURL(new Blob([get('message').value],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='solicitud-mi-negocio-gt.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};