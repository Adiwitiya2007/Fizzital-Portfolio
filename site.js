'use strict';
const $ = s => document.querySelector(s);
const menu = $('#menu');
const toggle = $('#menu-toggle');
const dialog = $('#viewer');
const artwork = $('#artwork');
const gallery = $('#gallery');
const categoryButtons = Array.from(document.querySelectorAll('[data-category]'));
function setMenu(isOpen) {
  toggle.setAttribute('aria-expanded', String(isOpen));
  toggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  menu.classList.toggle('open',isOpen);
}
toggle.onclick = () => setMenu(!menu.classList.contains('open'));
document.addEventListener('click',e => {if(!toggle.contains(e.target))setMenu(false)});
document.addEventListener('focusin',e => {if(!menu.contains(e.target) && !toggle.contains(e.target))setMenu(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && menu.classList.contains('open')){setMenu(false);toggle.focus()}
});
const identity = [
  {name:'Humble Skin Health',kind:'Packaging & identity',images:['cream.jpg','shopper.jpg','logo02.webp'],pdf:'humble'},
  {name:'Sweat Fit',kind:'Sportswear identity',images:['sweat.webp','logo03.webp'],pdf:'logos'},
  {name:'Safeguard Tree Services',kind:'Identity & signage',images:['safe.webp','logo04.webp'],pdf:'safetry'},
  {name:'Energy',kind:'Equestrian identity',images:['energy.webp','logo01.webp'],pdf:'energy'},
  {name:'Sunlight',kind:'Construction identity',images:['logo05.webp','sunlight.webp'],pdf:'sunlight'}
];
const design = [
  {name:'Welka',kind:'Vehicle graphics',images:['graphic09.webp']},
  {name:'Nirvana Fragrances',kind:'Product campaign',images:['graphic08.webp']},
  {name:'World Prosthodontist Day',kind:'Poster design',images:['graphic07.webp']},
  {name:'Party Ice',kind:'Packaging design',images:['graphic06.webp']},
  {name:'Mango Pickle & Murabba',kind:'Label design',images:['graphic05.webp']},
  {name:'Healthcare Brochure',kind:'Editorial design',images:['graphic04.webp']},
  {name:'School Admissions',kind:'Social media design',images:['graphic01.webp']},
  {name:'Welka Water',kind:'Product campaign',images:['graphic03.webp']},
  {name:'Seedhe Maut',kind:'Music artwork',images:['graphic02.webp']}
];
const thumbs = [
 [10,'Kashmir to Kanyakumari'],[5,'Savlya Ghat'],[9,'Truck, Lift and First Love'],[1,'Underground'],[8,'Amritsar'],[4,'A Day We’ll Never Forget'],[2,'15 Days, Zero Budget'],[3,'For Sale'],[12,'The Family Table'],[6,'The Clock Is Ticking'],[7,'How Wall Street Mispriced These Stocks'],[11,'MSTR Falling?']
].map(([n,name])=>({name,kind:'YouTube thumbnail',images:['thumb'+String(n).padStart(2,'0')+'.webp'],thumbnail:true}));
const groups = {featured:[design[0],identity[0],design[3],identity[2],identity[1],thumbs[0]],identity,design,thumbs};
let pieces = [],current=0,slide=0;
function selectCategory(key){
  pieces=groups[key];
  categoryButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.category===key)));
  gallery.dataset.group=key;
  gallery.replaceChildren(...pieces.map((piece,i)=>{
    const card=document.createElement('button');
    card.type='button';card.className='project';card.setAttribute('aria-haspopup','dialog');
    const frame=document.createElement('span');frame.className='photo';
    const image=new Image();
    image.alt='';image.loading=i<3?'eager':'lazy';image.decoding='async';
    image.src='work/'+(piece.thumbnail?'preview/':'')+piece.images[0];
    frame.dataset.image=piece.images[0];
    frame.append(image);
    const label=document.createElement('span');
    label.className='caption';
    const title=document.createElement('strong');
    title.textContent=piece.name;
    const kind=document.createElement('span');kind.textContent=piece.kind;
    label.append(title,kind);card.append(frame,label);
    card.addEventListener('click',()=>{renderProject(i);dialog.showModal()});
    return card;
  }));
  $('#updates').textContent=pieces.length+' projects shown.';
}
categoryButtons.forEach(button=>button.addEventListener('click',()=>selectCategory(button.dataset.category)));
selectCategory('featured');
function showImage(at){
  const {images,name,kind}=pieces[current];
  slide=(at+images.length)%images.length;
  artwork.src='work/'+images[slide];
  artwork.alt=name+', '+kind+', image '+(slide+1)+' of '+images.length;
  document.querySelectorAll('.variants button').forEach((btn,i)=>btn.setAttribute('aria-pressed',String(slide===i)));
}
function renderProject(i){
  current=(i+pieces.length)%pieces.length;
  const piece=pieces[current];
  $('#piece-name').textContent=piece.name;
  $('#piece-type').textContent=piece.kind;
  $('#current').textContent=(current+1)+' / '+pieces.length;
  $('#extras').hidden=!piece.pdf && piece.images.length===1;
  const book=$('#book-link');
  book.hidden=!piece.pdf;
  if(piece.pdf)book.href='https://adiwitiyaportfolio.vercel.app/Logos%20download/'+piece.pdf+'.pdf';
  $('.variants').replaceChildren(...piece.images.map((src,id)=>{
    const item=document.createElement('button');
    item.type='button';
    item.setAttribute('aria-label','View image '+(id+1));
    const img=new Image();img.src='work/'+src;img.alt='';
    item.append(img);item.addEventListener('click',()=>showImage(id));
    return item;
  }));
  showImage(0);dialog.scrollTop=0;
}
$('.close').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
document.querySelectorAll('[data-step]').forEach(button=>button.addEventListener('click',()=>renderProject(current+Number(button.dataset.step))));
dialog.addEventListener('keydown', e=>{
  if(e.key==='ArrowLeft')renderProject(current-1);
  if(e.key==='ArrowRight')renderProject(current+1);
});
let touch;
artwork.addEventListener('touchstart',e=>{touch=e.touches[0]},{passive:true});
artwork.addEventListener('touchend',e=>{
  if(!touch)return;
  const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;
  if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.5)renderProject(current+(dx>0?-1:1));
  touch=null;
},{passive:true});
