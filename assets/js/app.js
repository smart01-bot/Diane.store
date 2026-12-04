(() => {
'use strict';
const KEY='diane-enquiry-bag-v2', WKEY='diane-wishlist-v1', products=window.DIANE_PRODUCTS||[], byId=new Map(products.map(p=>[+p.id,p]));
const $=s=>document.querySelector(s), all=(s,root=document)=>[...root.querySelectorAll(s)];
const drawer=$('#bag-drawer'), wishDrawer=$('#wishlist-drawer'), modal=$('#product-modal'), overlay=$('#overlay');
let bag=(()=>{try{return [...new Set(JSON.parse(localStorage.getItem(KEY)||'[]').map(Number))].map(id=>byId.get(id)).filter(Boolean)}catch(_){return []}})(), wishes=(()=>{try{return [...new Set(JSON.parse(localStorage.getItem(WKEY)||'[]').map(Number))].map(id=>byId.get(id)).filter(Boolean)}catch(_){return []}})(), active=null,lastFocus=null,timer;
const bg=p=>{const image=String(p.image||'').replace(/['"()\s]/g,c=>'%'+c.charCodeAt(0).toString(16).padStart(2,'0'));const sprite=image.includes('products-sprite.webp');return 'background-image:url("'+image+'");background-position:'+(sprite?(p.position||'center'):'50% 50%')+';background-size:'+(sprite?'400% 500%':'cover')+';background-repeat:no-repeat'};
const T=(k,v)=>{const x=window.DCL&&window.DCL.t(k,v);return x===undefined?undefined:x},TX=(k,v,f)=>{const x=T(k,v);return x===undefined?(f===undefined?k:f):x},catL=c=>TX('cat.'+c,null,c),availL=a=>TX('avail.'+a,null,a),descL=p=>(window.DCL&&window.DCL.lang==='sw'&&p.descriptionSw)?p.descriptionSw:p.description;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const isSoldOut=p=>['Sold out','Out of stock'].includes(String(p&&p.availability||'').trim());
const stockText=p=>availL(p&&p.availability||'Ask for availability');
const productType=p=>['Jewellery','Clothing','Perfumes'].includes(p.productType)?p.productType:'Jewellery';
const womenProducts=()=>products.filter(p=>p.showInWomen!==false);
function productCard(p){
 const sold=isSoldOut(p),price=p.price?'<span class="price-label has-price">'+esc(p.price)+'</span>':'<span class="price-label">'+esc(stockText(p))+'</span>';
 const badge=p.availability&&p.availability!=='Ask for availability'?'<span class="stock-badge'+(sold?' is-out':'')+'">'+esc(stockText(p))+'</span>':'';
 const addLabel=sold?stockText(p):TX('card.add');
 return '<article class="product-card" data-product-card data-product-id="'+esc(p.id)+'" data-name="'+esc(p.name)+'" data-category="'+esc(p.category)+'" data-search="'+esc([p.name,p.category,p.productType,p.description,p.descriptionSw].filter(Boolean).join(' ').toLowerCase())+'">'+
  '<button class="product-photo" type="button" data-view="'+esc(p.id)+'" aria-label="'+esc(TX('card.view.label',{name:p.name}))+'" style="'+bg(p)+'">'+badge+'<span class="photo-cta" aria-hidden="true">'+esc(TX('card.view'))+'</span></button>'+
  '<div class="product-info"><span class="product-category">'+esc(catL(p.category))+'</span><h3 class="product-name">'+esc(p.name)+'</h3><div class="product-meta">'+price+
  '<button class="save-piece" type="button" data-wish="'+esc(p.id)+'" aria-label="'+esc(TX('card.save.label',{name:p.name}))+'" aria-pressed="false">♡</button>'+
  '<button class="quick-add" type="button" data-add="'+esc(p.id)+'" aria-label="'+esc(TX('card.add.label',{name:p.name}))+'"'+(sold?' disabled':'')+'>'+esc(addLabel)+'</button></div></div></article>';
}
function renderProductCards(){
 const byType={Jewellery:[],Clothing:[],Perfumes:[]};
 womenProducts().forEach(p=>byType[productType(p)].push(p));
 Object.keys(byType).forEach(type=>{
  const grid=document.querySelector('[data-product-grid="'+type+'"]');
  if(grid)grid.innerHTML=byType[type].map(productCard).join('');
  const slug=type.toLowerCase(),panel=document.querySelector('[data-category-panel="'+slug+'"]');
  if(type!=='Jewellery'&&panel){
   panel.classList.toggle('has-products',byType[type].length>0);
   const empty=panel.querySelector('.category-coming-copy');
   if(empty)empty.hidden=byType[type].length>0;
   const tab=document.querySelector('[data-category-tab="'+slug+'"] .collection-category-tab-meta');
   if(tab)tab.textContent=byType[type].length?'('+byType[type].length+')':'COMING SOON';
  }
  if(type==='Jewellery'){
   const allCount=document.querySelector('#women-filter-all-count');
   if(allCount)allCount.textContent=String(byType[type].length);
   const tab=document.querySelector('#women-category-tab-jewellery .collection-category-tab-meta');
   if(tab)tab.textContent='('+byType[type].length+')';
  }
 });
 bag=bag.filter(p=>!isSoldOut(p));save();
}
function activeProductType(){
 const selected=document.querySelector('[data-collection-categories] [data-category-tab][aria-selected="true"]');
 const slug=selected?selected.dataset.categoryTab:'jewellery';
 return slug==='clothing'?'Clothing':slug==='perfumes'?'Perfumes':'Jewellery';
}
function save(){try{localStorage.setItem(KEY,JSON.stringify(bag.map(p=>p.id)))}catch(_){}}

function saveWishes(){try{localStorage.setItem(WKEY,JSON.stringify(wishes.map(p=>p.id)))}catch(_){}}
function toggleWish(id){const p=byId.get(+id);if(!p)return;const was=wishes.some(x=>x.id===p.id);wishes=was?wishes.filter(x=>x.id!==p.id):[...wishes,p];saveWishes();renderWishes();all('[data-wish]').filter(b=>+b.dataset.wish===p.id).forEach(b=>{b.setAttribute('aria-pressed',String(!was));b.textContent=was?'♡':'♥'});note(TX(was?'toast.wish.removed':'toast.wish.added',{name:p.name}))}
function renderWishes(){if($('#modal-wish')?.dataset.id)syncModalWish();all('[data-wish]').forEach(b=>{const on=wishes.some(p=>p.id===+b.dataset.wish);b.setAttribute('aria-pressed',String(on));b.textContent=on?'♥':'♡'});const wishCount=$('#wish-count');if(wishCount)wishCount.textContent=String(wishes.length);const wishlistCount=$('#wishlist-count');if(wishlistCount)wishlistCount.textContent='('+wishes.length+')';$('#wishlist-items').innerHTML=wishes.length?wishes.map(p=>'<div class="bag-row"><div class="bag-thumb" style="'+bg(p)+'" role="img" aria-label="'+esc(p.name)+'"></div><div class="bag-row-copy"><strong>'+esc(p.name)+'</strong><small>'+esc(catL(p.category))+' · '+esc(p.price||availL(p.availability||'Ask for availability'))+'</small></div><div class="wish-actions"><button class="remove-item" data-wish-add="'+p.id+'" type="button">'+esc(TX('wish.add'))+'</button><button class="remove-item" data-wish-remove="'+p.id+'" type="button">'+esc(TX('bag.remove'))+'</button></div></div>').join(''):'<p class="bag-empty">'+esc(TX('wish.empty'))+'</p>'}
function note(s){const el=$('#toast');el.textContent=s;el.classList.add('visible');clearTimeout(timer);timer=setTimeout(()=>el.classList.remove('visible'),2600)}
function filter(){
 const type=activeProductType(),grid=document.querySelector('[data-product-grid="'+type+'"]');
 if(!grid)return;
 const search=$('#product-search');
 const term=(search?search.value:'').trim().toLowerCase();
 const cat=type==='Jewellery'?($('#filters .active')?.dataset.filter||'All'):'All';
 const sort=type==='Jewellery'?$('#product-sort').value:'featured';
 let n=0;const cards=all('[data-product-card]',grid);
 cards.forEach(c=>{const ok=(cat==='All'||c.dataset.category===cat)&&(!term||c.dataset.search.includes(term));c.hidden=!ok;if(ok)n++});
 const compare={featured:(a,b)=>products.findIndex(p=>String(p.id)===a.dataset.productId)-products.findIndex(p=>String(p.id)===b.dataset.productId),name:(a,b)=>a.dataset.name.localeCompare(b.dataset.name),reverse:(a,b)=>b.dataset.name.localeCompare(a.dataset.name),category:(a,b)=>a.dataset.category.localeCompare(b.dataset.category)||a.dataset.name.localeCompare(b.dataset.name)}[sort];
 if(compare)cards.sort(compare).forEach(c=>grid.append(c));
 if(type==='Jewellery'){
  $('#results-count').textContent=TX(n===1?'count.one':'count.many',{n});
  $('#no-results').hidden=n!==0;
 }
}
function render(){ $('#bag-count').textContent=bag.length;$('#drawer-count').textContent='('+bag.length+')';$('#bag-items').innerHTML=bag.length?bag.map(p=>`<div class="bag-row"><div class="bag-thumb" style="${bg(p)}" role="img" aria-label="${esc(p.name)}"></div><div class="bag-row-copy"><strong>${esc(p.name)}</strong><small>${esc(catL(p.category))} · ${esc(p.price||TX('price.request'))}</small></div><button class="remove-item" data-remove="${p.id}" type="button" aria-label="${esc(TX('bag.remove.label',{name:p.name}))}">${esc(TX('bag.remove'))}</button></div>`).join(''):'<p class="bag-empty">'+esc(TX('bag.empty'))+'</p>'}
function close(restore=true){[drawer,wishDrawer,modal].forEach(p=>{p.classList.remove('open');p.setAttribute('aria-hidden','true');p.inert=true});active=null;overlay.hidden=true;overlay.classList.remove('open');document.body.classList.remove('panel-open');if(restore&&lastFocus?.focus)lastFocus.focus()}
function open(panel){if(active)close(false);lastFocus=document.activeElement;active=panel;panel.inert=false;panel.setAttribute('aria-hidden','false');panel.classList.add('open');overlay.hidden=false;overlay.classList.add('open');document.body.classList.add('panel-open');requestAnimationFrame(()=>$('#'+(panel===drawer?'bag-close':panel===wishDrawer?'wishlist-close':'modal-close')).focus())}
function add(id){const p=byId.get(+id);if(!p)return;if(isSoldOut(p)){note(stockText(p));return}if(bag.some(x=>x.id===p.id)){note(TX('toast.already'));return}bag.push(p);save();render();note(TX('toast.added',{name:p.name}));bump()}
function view(id){const p=byId.get(+id);if(!p)return;const z=$('#modal-zoom');z.style=bg(p);z.setAttribute('aria-label',p.imageAlt||p.name);setZoom(false);$('#modal-category').textContent=catL(p.category);$('#modal-name').textContent=p.name;$('#modal-description').textContent=descL(p);
const specs=[[TX('spec.material'),p.material],[TX('spec.size'),p.dimensions],[TX('spec.availability'),stockText(p)]].filter(x=>x[1]),dl=$('#modal-specs');dl.innerHTML=specs.map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('');dl.hidden=!specs.length;
$('#modal-price').textContent=p.price||TX('price.request');$('#modal-add').dataset.add=p.id;$('#modal-add').disabled=isSoldOut(p);$('#modal-add').textContent=isSoldOut(p)?stockText(p):TX('modal.add');$('#modal-wish').dataset.id=p.id;syncModalWish();
const phone=(document.body.dataset.whatsapp||'').replace(/\D/g,''),wa=$('#modal-whatsapp');if(phone.length>=8&&phone.length<=15){wa.href='https://wa.me/'+phone+'?text='+encodeURIComponent(TX('wa.piece',{name:p.name,category:catL(p.category)}));wa.hidden=false}else wa.hidden=true;
const rel=products.filter(x=>x.id!==p.id&&x.category===p.category).concat(products.filter(x=>x.id!==p.id&&x.category!==p.category)).slice(0,4);$('#modal-related').innerHTML=rel.map(r=>`<button class="related-item" type="button" data-related="${r.id}"><span class="related-photo" style="${bg(r)}"></span><span class="related-name">${esc(r.name)}</span></button>`).join('');$('#modal-related-wrap').hidden=!rel.length;
modal.scrollTop=0;open(modal)}
function setZoom(on,e){const w=$('#modal-image'),z=$('#modal-zoom');w.classList.toggle('zoomed',on);w.setAttribute('aria-label',TX(on?'modal.unzoom':'modal.zoom'));$('#zoom-hint').textContent=TX(on?'modal.unzoom.hint':'modal.zoom.hint');if(on&&e)moveZoom(e);else z.style.transformOrigin='50% 50%'}
function moveZoom(e){const w=$('#modal-image'),r=w.getBoundingClientRect(),x=e.clientX!=null&&e.clientX!==0?((e.clientX-r.left)/r.width*100):50,y=e.clientY!=null&&e.clientY!==0?((e.clientY-r.top)/r.height*100):50;$('#modal-zoom').style.transformOrigin=Math.max(0,Math.min(100,x))+'% '+Math.max(0,Math.min(100,y))+'%'}
function syncModalWish(){const b=$('#modal-wish'),on=wishes.some(x=>x.id===+b.dataset.id);b.setAttribute('aria-pressed',String(on));b.innerHTML=(on?'<span aria-hidden="true">♥</span> ':'<span aria-hidden="true">♡</span> ')+esc(TX(on?'modal.saved':'modal.save'))}
function bump(){['#bag-open'].forEach(s=>{const b=$(s);if(!b)return;b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')})}
function fallback(text){const t=document.createElement('textarea');t.value=text;t.readOnly=true;t.style='position:fixed;opacity:0';document.body.append(t);t.select();let ok=false;try{ok=document.execCommand('copy')}catch(_){}t.remove();return ok}
async function copy(text){try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(text);return true}}catch(_){}return fallback(text)}
async function send(e){e.preventDefault();const f=$('#enquiry-form');if(!f.reportValidity())return;const d={name:$('#e-name').value.trim(),location:$('#e-location').value.trim(),notes:$('#e-notes').value.trim()},items=bag.map(p=>'• '+p.name+' ('+catL(p.category)+')').join('\n');const msg=(items?TX('wa.list.intro')+'\n\n'+items:TX('wa.list.none'))+'\n\n'+TX('wa.name')+': '+d.name+'\n'+TX('wa.area')+': '+d.location+(d.notes?'\n'+TX('wa.notes')+': '+d.notes:'')+'\n\n'+TX('wa.close'),phone=(document.body.dataset.whatsapp||'').replace(/\D/g,''),status=$('#form-status');if(phone.length>=8&&phone.length<=15){const url='https://wa.me/'+phone+'?text='+encodeURIComponent(msg),w=window.open(url,'_blank');if(w)w.opener=null;else location.assign(url);status.textContent=TX('status.opened')}else{const ok=await copy(msg);status.textContent=TX(ok?'status.copied':'status.nocopy');note(TX(ok?'toast.copied':'toast.nowa'))}}
$('#filters').addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(!b)return;all('#filters .filter').forEach(x=>{const on=x===b;x.classList.toggle('active',on);x.setAttribute('aria-pressed',String(on))});filter()});
$('#product-search').addEventListener('input',filter);$('#product-sort').addEventListener('change',filter);
$('#product-grid').addEventListener('click',e=>{const a=e.target.closest('[data-add]'),v=e.target.closest('[data-view]'),w=e.target.closest('[data-wish]');if(a)add(a.dataset.add);else if(v)view(v.dataset.view);else if(w)toggleWish(w.dataset.wish)});
const listen=(selector,event,handler)=>{const element=$(selector);if(element)element.addEventListener(event,handler)};
listen('#bag-open','click',()=>{render();open(drawer)});listen('#wish-open','click',()=>{renderWishes();open(wishDrawer)});listen('#wishlist-close','click',()=>close());listen('#bag-close','click',()=>close());listen('#modal-close','click',()=>close());if(overlay)overlay.addEventListener('click',()=>close());
$('#wishlist-items').addEventListener('click',e=>{const r=e.target.closest('[data-wish-remove]'),a=e.target.closest('[data-wish-add]');if(r)toggleWish(r.dataset.wishRemove);if(a)add(a.dataset.wishAdd)});
$('#bag-items').addEventListener('click',e=>{const b=e.target.closest('[data-remove]');if(!b)return;bag=bag.filter(p=>p.id!==+b.dataset.remove);save();render();note(TX('toast.removed'))});
$('#enquiry-form').addEventListener('submit',send);
$('#modal-add').addEventListener('click',e=>{add(e.currentTarget.dataset.add);close(false);$('#bag-open').focus();render();open(drawer)});
$('#contact-button').addEventListener('click',()=>{render();open(drawer)});
$('#search-toggle').addEventListener('click',()=>{$('#shop').scrollIntoView({behavior:'smooth'});setTimeout(()=>$('#product-search').focus(),350)});
$('#menu-toggle').addEventListener('click',()=>{const b=$('#menu-toggle'),n=$('#mobile-nav'),on=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',String(on));b.setAttribute('aria-label',TX(on?'menu.close':'menu.open'));n.hidden=!on;n.classList.toggle('open',on)});
all('#mobile-nav a').forEach(a=>a.addEventListener('click',()=>{$('#mobile-nav').hidden=true;$('#mobile-nav').classList.remove('open');$('#menu-toggle').setAttribute('aria-expanded','false')}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(active)close();$('#mobile-nav').hidden=true;$('#mobile-nav').classList.remove('open');$('#menu-toggle').setAttribute('aria-expanded','false')}if(active&&e.key==='Tab'){const f=all('button:not([disabled]),input:not([disabled]),textarea:not([disabled]),a[href]',active),first=f[0],last=f[f.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});
$('#modal-wish').addEventListener('click',e=>toggleWish(e.currentTarget.dataset.id));
$('#modal-related').addEventListener('click',e=>{const b=e.target.closest('[data-related]');if(b)view(b.dataset.related)});
$('#modal-image').addEventListener('click',e=>setZoom(!$('#modal-image').classList.contains('zoomed'),e));
$('#modal-image').addEventListener('pointermove',e=>{if($('#modal-image').classList.contains('zoomed'))moveZoom(e)});
$('#no-results').addEventListener('click',e=>{const b=e.target.closest('[data-suggest]');if(!b)return;$('#product-search').value='';const target=all('#filters .filter').find(x=>x.dataset.filter===b.dataset.suggest);if(target)target.click();else filter();$('#shop').scrollIntoView({behavior:'smooth'})});
(()=>{const g=$('#product-grid'),t=$('#grid-toggle'),GKEY='dcluxe-grid-single';if(!t)return;const set=on=>{g.classList.toggle('is-single',on);t.setAttribute('aria-pressed',String(on));t.setAttribute('aria-label',TX(on?'grid.two':'grid.one'));t.querySelector('.grid-toggle-text').textContent=TX(on?'grid.smaller':'grid.larger');try{localStorage.setItem(GKEY,on?'1':'0')}catch(_){}};let start=false;try{start=localStorage.getItem(GKEY)==='1'}catch(_){}set(start);t.addEventListener('click',()=>set(!g.classList.contains('is-single')));document.addEventListener('dcl:language',()=>set(g.classList.contains('is-single')))})();
(()=>{const g=$('#product-grid'),src=getComputedStyle(all('.product-photo')[0]||document.body).backgroundImage.match(/url\(["']?([^"')]+)/);const done=()=>g.classList.add('photos-ready');if(!src)return done();const img=new Image();img.onload=img.onerror=done;img.src=src[1];setTimeout(done,4000)})();
function relabel(){all('[data-product-card]').forEach(c=>{const p=byId.get(+c.dataset.productId);if(!p)return;const v=c.querySelector('[data-view]'),w=c.querySelector('[data-wish]'),a=c.querySelector('[data-add]');if(v)v.setAttribute('aria-label',TX('card.view.label',{name:p.name}));if(w)w.setAttribute('aria-label',TX('card.save.label',{name:p.name}));if(a)a.setAttribute('aria-label',TX('card.add.label',{name:p.name}))});const wa=$('#wa-float');if(wa){const u=new URL(wa.href);u.search='?text='+encodeURIComponent(TX('wa.general'));wa.href=u.toString()}const z=$('#zoom-hint');if(z&&!$('#modal-image').classList.contains('zoomed'))z.textContent=TX('modal.zoom.hint');const mb=$('#menu-toggle');if(mb)mb.setAttribute('aria-label',TX(mb.getAttribute('aria-expanded')==='true'?'menu.close':'menu.open'))}
document.addEventListener('dcl:language',()=>{renderProductCards();render();renderWishes();filter();relabel();$('#form-status').textContent=''});
document.addEventListener('diane:category-change',()=>filter());
renderProductCards();relabel();render();renderWishes();filter();
})();
