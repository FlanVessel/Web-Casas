'use strict';
const photos = [
  {file:'01', title:'Fachada principal', category:'exterior', alt:'Fachada blanca de dos niveles y jardín frontal'},
  {file:'02', title:'Estacionamiento cubierto', category:'exterior', alt:'Acceso principal y área de estacionamiento techada'},
  {file:'03', title:'Sala de doble altura', category:'social', alt:'Sala amplia con escalera flotante de madera'},
  {file:'04', title:'Medio baño de visitas', category:'social', alt:'Medio baño con lavabo y muro de piedra'},
  {file:'05', title:'Estudio independiente', category:'social', alt:'Estudio iluminado por una ventana'},
  {file:'06', title:'Pasillo de cristal', category:'social', alt:'Pasillo de vidrio en la planta alta con luz cenital'},
  {file:'07', title:'Cocina integral equipada', category:'cocina', alt:'Cocina con barra central, fregadero y área de lavado al fondo'},
  {file:'08', title:'Cocina renovada', category:'cocina', alt:'Vista amplia de la cocina renovada con gabinetes de madera'},
  {file:'09', title:'Comedor', category:'social', alt:'Área de comedor integrada con la cocina'},
  {file:'10', title:'Jardín posterior', category:'exterior', alt:'Jardín con muro llorón de piedra'},
  {file:'11', title:'Sala de TV', category:'social', alt:'Sala de TV en plataforma elevada con barandal de cristal'},
  {file:'12', title:'Distribución de la planta alta', category:'privada', alt:'Distribución de acceso a dos recámaras'},
  {file:'13', title:'Recámara secundaria', category:'privada', alt:'Recámara con piso de madera y clóset'},
  {file:'14', title:'Recámara y clóset', category:'privada', alt:'Recámara secundaria con clóset y acceso al baño'},
  {file:'15', title:'Baño completo', category:'privada', alt:'Baño de una recámara con lavabo y regadera'},
  {file:'16', title:'Recámara principal', category:'privada', alt:'Recámara principal con vista a áreas verdes'},
  {file:'17', title:'Vestidor principal', category:'privada', alt:'Vestidor independiente con amplios espacios de guardado'},
  {file:'18', title:'Baño principal', category:'privada', alt:'Baño principal con doble lavabo y regadera'},
  {file:'19', title:'Tina de hidromasaje y cúpula', category:'privada', alt:'Tina de hidromasaje bajo cúpula de ladrillo'}
];
const path = photo => 'assets/photos/' + photo.file + '.webp';
const curated = [0,2,7,9,5,15,1,6,8,4,3,10,11,12,13,14,16,17,18];
const gallery = document.querySelector('#gallery');
const filters = document.querySelectorAll('.filter');
const showAll = document.querySelector('#show-all');
const dialog = document.querySelector('#lightbox');
const large = document.querySelector('#large-photo');
const caption = document.querySelector('#photo-caption');
const photoCount = document.querySelector('#photo-count');
const prev = document.querySelector('#prev-photo');
const next = document.querySelector('#next-photo');
let category = 'all', expanded = false, current = 0, previousFocus = null;
function filtered(){return category === 'all' ? curated : curated.filter(i=>photos[i].category===category)}
function renderGallery(){
  const filteredIds=filtered();const ids=category === 'all'&&!expanded ? filteredIds.slice(0,6):filteredIds;
  gallery.replaceChildren();
  ids.forEach(i=>{
    const p=photos[i];const card=document.createElement('article');card.className='gallery-card';
    const btn=document.createElement('button');btn.className='image-button';btn.type='button';btn.setAttribute('data-open-photo',String(i));btn.setAttribute('aria-label','Ampliar: '+p.title);
    const image=document.createElement('img');image.src=path(p);image.alt=p.alt;image.loading='lazy';image.decoding='async';btn.append(image);
    const label=document.createElement('div');label.className='gallery-label';label.textContent=p.title;card.append(btn,label);gallery.append(card);
  });
  showAll.hidden=category!=='all';showAll.textContent=expanded?'Mostrar menos fotografías':'Ver las '+photos.length+' fotografías';
}
filters.forEach(btn=>btn.addEventListener('click',()=>{
  category=btn.dataset.category;expanded=false;
  filters.forEach(b=>{const selected=b===btn;b.classList.toggle('active',selected);b.setAttribute('aria-pressed',String(selected));});
  renderGallery();
}));
showAll.addEventListener('click',()=>{expanded=!expanded;renderGallery();});
function displayPhoto(){
  const p=photos[current];large.src=path(p);large.alt=p.alt;caption.textContent=p.title;photoCount.textContent=(current+1)+' / '+photos.length;
  prev.disabled=current===0;next.disabled=current===photos.length-1;
}
function openPhoto(i){
  if(!Number.isInteger(i)||i<0||i>=photos.length)return;
  current=i;displayPhoto();previousFocus=document.activeElement;
  if(!dialog.open){dialog.showModal();document.body.classList.add('modal-open');document.querySelector('#close-lightbox').focus();}
}
function move(delta){current=Math.max(0,Math.min(photos.length-1,current+delta));displayPhoto();}
document.addEventListener('click',e=>{const trigger=e.target.closest('[data-open-photo]');if(trigger){openPhoto(Number(trigger.dataset.openPhoto));}});
prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));
document.querySelector('#close-lightbox').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');if(previousFocus)previousFocus.focus();});
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();move(-1)}else if(e.key==='ArrowRight'){e.preventDefault();move(1);}});
let touchStart=null;large.addEventListener('touchstart',e=>{if(e.touches.length===1)touchStart=e.touches[0].clientX;},{passive:true});
large.addEventListener('touchend',e=>{if(touchStart===null)return;const delta=e.changedTouches[0].clientX-touchStart;touchStart=null;if(Math.abs(delta)>45)move(delta>0?-1:1);},{passive:true});
renderGallery();
