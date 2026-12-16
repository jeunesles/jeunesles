'use strict';
const data={
 living:{title:'Living room',description:'Explore seating and tables for relaxing, entertaining and spending time together.',items:['Sofas and sectionals','Armchairs and accent seating','Coffee tables and side tables']},
 bedroom:{title:'Bedroom',description:'Discover furniture concepts for comfortable, restful and organized bedrooms.',items:['Bed frames','Bedside tables','Dressers and wardrobes']},
 dining:{title:'Dining room',description:'Find inspiration for dining spaces that bring people together.',items:['Dining tables','Dining chairs','Sideboards and serving furniture']},
 office:{title:'Home office',description:'Explore furniture for an organized and comfortable work environment at home.',items:['Writing and work desks','Office seating','Workspace storage']},
 decor:{title:'Home decor',description:'Explore details that add texture, warmth and character to interiors.',items:['Vases and decorative objects','Lighting concepts','Textiles and rugs']},
 storage:{title:'Storage & organization',description:'Explore storage options that help organize a home with style.',items:['Cabinets and sideboards','Bookcases and shelving','Storage furniture']}
};
const products=[...document.querySelectorAll('.product')], filters=[...document.querySelectorAll('.filter')], search=document.getElementById('search'), favorites=[...document.querySelectorAll('.favorite')];
let current='all',saved=new Set();
try{const previous=JSON.parse(localStorage.getItem('jeunesles-saved')||'[]');if(Array.isArray(previous))saved=new Set(previous.filter(key=>Object.hasOwn(data,key)));}catch{}
let dialogKey=null,lastTrigger=null;
const dialog=document.getElementById('dialog'),dialogSave=document.getElementById('dialog-save');
function refresh(){
 const query=search.value.trim().toLowerCase();let count=0;
 for(const p of products){const key=p.dataset.key;const visible=(current==='all'||current===key||(current==='saved'&&saved.has(key)))&&p.dataset.search.includes(query);p.hidden=!visible;if(visible)count++;}
 for(const b of filters){const active=b.dataset.filter===current;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));}
 for(const b of favorites){const k=b.dataset.favorite,active=saved.has(k);b.textContent=active?'♥':'♡';b.setAttribute('aria-pressed',String(active));b.setAttribute('aria-label',(active?'Remove ':'Save ')+data[k].title+' collection');}
 document.getElementById('saved-count').textContent=saved.size;
 document.getElementById('result-count').textContent=count+' '+(count===1?'collection':'collections');
 document.getElementById('empty').hidden=count!==0;
 document.getElementById('empty-message').textContent=current==='saved'&&!saved.size?'Save a collection using its heart button to find it here.':'Try another search or return to all collections.';
 if(dialogKey)dialogSave.textContent=saved.has(dialogKey)?'Remove from saved':'Save collection';
}
function toggle(key){if(saved.has(key))saved.delete(key);else saved.add(key);try{localStorage.setItem('jeunesles-saved',JSON.stringify([...saved]));}catch{}refresh();}
filters.forEach(b=>b.addEventListener('click',()=>{current=b.dataset.filter;refresh();}));
favorites.forEach(b=>b.addEventListener('click',()=>toggle(b.dataset.favorite)));
search.addEventListener('input',refresh);
document.getElementById('reset').addEventListener('click',()=>{current='all';search.value='';refresh();filters[0].focus();});
document.getElementById('saved-shortcut').addEventListener('click',()=>{current='saved';search.value='';refresh();document.getElementById('collection').scrollIntoView({block:'start'});filters.find(b=>b.dataset.filter==='saved').focus({preventScroll:true});});
document.querySelectorAll('.detail').forEach(b=>b.addEventListener('click',()=>{
 const key=b.dataset.detail;dialogKey=key;lastTrigger=b;
 document.getElementById('dialog-title').textContent=data[key].title;
 document.getElementById('dialog-description').textContent=data[key].description;
 const image=document.getElementById('dialog-image');image.src='assets/'+key+'.webp';image.alt=b.closest('.product').querySelector('img').alt;
 document.getElementById('dialog-list').replaceChildren(...data[key].items.map(text=>{const li=document.createElement('li');li.textContent=text;return li;}));
 refresh();dialog.showModal();dialog.querySelector('.close').focus();
}));
dialogSave.addEventListener('click',()=>{if(dialogKey)toggle(dialogKey);});
dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
dialog.addEventListener('close',()=>{dialogKey=null;if(lastTrigger&&!lastTrigger.closest('.product').hidden){lastTrigger.focus();}else{filters.find(b=>b.dataset.filter===current)?.focus();}});
const nav=document.getElementById('navigation'),menu=document.getElementById('menu');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>{if(nav.classList.toggle('open'))menu.setAttribute('aria-expanded','true');else closeMenu();});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
document.getElementById('year').textContent=new Date().getFullYear();
refresh();
