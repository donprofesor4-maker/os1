'use strict';
// Registro extensible: añadir una actividad aquí la incorpora al escritorio y al expediente.
const ACTIVITIES=[
{id:"pixelpaint",title:"PixelPaint",icon:"🖌️",color:"#e5e0ff",description:"Diez dibujos sorpresa. Sigue una lucecita a la vez.",url:"actividades/pixelpaint/",skill:"Ratón · Seguir instrucciones",featured:true},
{id:'puntos',title:'Punto Mágico',icon:'🦊',color:'#ffedcc',description:'Diez dibujos, de 10 a 32 puntos. ¡Cada vez un poco más!',url:'actividades/puntos/?v=reinicio-1',skill:'Números · Precisión',featured:true},
{id:'establo',title:'El Establo',icon:'🐴',color:'#dff1d5',description:'Ayuda a los animales con los botones del ratón.',url:'actividades/establo/?v=reinicio-1',skill:'Ratón · Clasificación'},
{id:'tangram',title:'Tangram y teclado',icon:'🧩',color:'#e4e0fa',description:'Arma figuras y escribe sus nombres.',url:'actividades/tangram/?v=reinicio-1',skill:'Figuras · Teclado'},
{id:'pentagrama',title:'Pentagrama',icon:'🎵',color:'#dcecf9',description:'Estamos buscando el enlace de tu actividad.',skill:'Enlace por confirmar'}
];
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
let visits={},completed=[];
const labels=['🦊 Zorrito','🚀 Cohete','🦕 Dinosaurio','🐟 Pez','⛵ Velero','🦋 Mariposa','🏰 Castillo','🏡 Casita','⭐ Estrella','🤖 Robot'];
for(const a of ACTIVITIES){const card=document.createElement(a.url?'a':'article');card.className='card'+(a.featured?' featured':'')+(!a.url?' pending':'');card.style.setProperty('--tint',a.color);if(a.url){card.href=a.url;card.onclick=()=>{const previous=visits[a.id];visits[a.id]={visits:(Number(previous?.visits)||0)+1,lastOpened:new Date().toISOString()};window.OS1Registro.save('desktop',{visits,stage:0})}}card.innerHTML=`<span class="card-icon" aria-hidden="true">${a.icon}</span><h3>${a.title}</h3><p>${a.description}</p><small>${a.skill}</small>`;document.getElementById('activities').append(card)}
function renderStudentProgress(){document.getElementById('badges').replaceChildren();
document.getElementById('progress-summary').textContent=completed.length?`¡${completed.length} de 10 dibujos descubiertos! Sigue explorando.`:'Diez dibujos te esperan. ¡Empieza por el zorrito!';
labels.forEach((label,i)=>{const badge=document.createElement('span');badge.textContent=(completed.includes(i)?'★ ':'☆ ')+label;badge.className=completed.includes(i)?'earned':'';document.getElementById('badges').append(badge)});
}
renderStudentProgress();
try{localStorage.setItem('os1-storage-check','1');localStorage.removeItem('os1-storage-check')}catch{document.getElementById('storage-note').textContent='Este navegador no permite guardar el progreso. Puedes seguir jugando.'}
const dialog=document.getElementById('record-dialog');document.getElementById('show-record').onclick=()=>{const list=document.getElementById('record-list');list.replaceChildren();for(const a of ACTIVITIES){const h=document.createElement('h3');h.textContent=a.icon+' '+a.title;const p=document.createElement('p');const v=visits[a.id];p.textContent=a.id==='pixelpaint'?`${window.OS1Registro.credits('pixelpaint').length}/10 retos completados aquí · ${Number(v?.visits)||0} visitas`:a.id==='puntos'?`${completed.length}/10 dibujos completados · ${Number(v?.visits)||0} visitas`:a.id==='establo'?`${window.OS1Registro.credits('establo').length}/10 campos completados · ${Number(v?.visits)||0} visitas`:a.id==='tangram'?`${window.OS1Registro.credits('tangram').length}/30 figuras completadas · ${Number(v?.visits)||0} visitas`:a.url?`${Number(v?.visits)||0} visitas · ${a.skill}`:'Pendiente de localizar el enlace original';list.append(h,p)}dialog.showModal()};
document.getElementById('fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{document.getElementById('fullscreen').textContent='Usa F11 para ampliar'}};
document.addEventListener('fullscreenchange',()=>document.getElementById('fullscreen').textContent=document.fullscreenElement?'Salir de pantalla completa':'Pantalla completa');
document.getElementById('export').onclick=()=>{const file=new Blob([JSON.stringify({version:1,grade:1,exportedAt:new Date().toISOString(),activities:ACTIVITIES.map(a=>({id:a.id,title:a.title,...visits[a.id],...(a.id==='pixelpaint'?{completed:window.OS1Registro.credits('pixelpaint'),storage:'local'}:{})})),puntoMagico:{completed:completed.map(i=>labels[i])}},null,2)],{type:'application/json'});const url=URL.createObjectURL(file);const a=document.createElement('a');a.href=url;a.download='expediente-os1.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};

document.querySelector(".primary").addEventListener("click",()=>{const v=visits.pixelpaint;visits.pixelpaint={visits:(Number(v?.visits)||0)+1,lastOpened:new Date().toISOString()};window.OS1Registro.save("desktop",{visits,stage:0})});

function loadRegisteredStudent(){visits=window.OS1Registro.readState('desktop')?.visits||{};const saved=window.OS1Registro.readState('puntos')?.completed||[];completed=Array.isArray(saved)?saved.filter(n=>Number.isInteger(n)&&n>=0&&n<10):[];renderStudentProgress();document.getElementById('storage-note').textContent='Tu avance se registra automáticamente para el profesor.';}
window.OS1Registro.ready.then(()=>{loadRegisteredStudent();window.addEventListener('os1:identity',loadRegisteredStudent)});
